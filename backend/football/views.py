import os
import json
import base64
import urllib.request
from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Q
from django.db import transaction
from django.conf import settings
from .models import Venue, Club, Official, Competition, CompetitionEntry, Match, Standing, recalculate_competition_standings
from .serializers import (
    VenueSerializer, ClubListSerializer, ClubDetailSerializer,
    OfficialSerializer, CompetitionSerializer, CompetitionEntrySerializer,
    MatchSerializer, StandingSerializer
)
from core.permissions import CanManageCompetitions
from core.utils import log_action
from core.models import AuditLog

class VenueViewSet(viewsets.ModelViewSet):
    queryset = Venue.objects.all()
    serializer_class = VenueSerializer
    permission_classes = [CanManageCompetitions]


class ClubViewSet(viewsets.ModelViewSet):
    permission_classes = [CanManageCompetitions]

    def get_serializer_class(self):
        if self.action == 'list':
            return ClubListSerializer
        return ClubDetailSerializer

    def get_queryset(self):
        user = self.request.user
        qs = Club.objects.all().select_related('home_venue')
        
        status_param = self.request.query_params.get('status')
        if status_param:
            qs = qs.filter(affiliation_status=status_param)

        search = self.request.query_params.get('search')
        if search:
            qs = qs.filter(Q(name__icontains=search) | Q(short_name__icontains=search) | Q(location__icontains=search))

        return qs

    def perform_create(self, serializer):
        club = serializer.save()
        log_action(self.request.user, AuditLog.Action.CREATE, 'Club', club.id, club.name, request=self.request)

    def perform_update(self, serializer):
        club = serializer.save()
        log_action(self.request.user, AuditLog.Action.UPDATE, 'Club', club.id, club.name, request=self.request)

    def perform_destroy(self, instance):
        log_action(self.request.user, AuditLog.Action.DELETE, 'Club', instance.id, instance.name, request=self.request)
        instance.delete()


class OfficialViewSet(viewsets.ModelViewSet):
    serializer_class = OfficialSerializer
    permission_classes = [CanManageCompetitions]

    def get_queryset(self):
        user = self.request.user
        qs = Official.objects.all()
        # Keep private registration records out of public responses
        if not (user.is_authenticated and user.can_manage_competitions):
            qs = qs.filter(is_public_authorized=True)

        role = self.request.query_params.get('role')
        if role:
            qs = qs.filter(role=role)

        return qs

    def perform_create(self, serializer):
        off = serializer.save()
        log_action(self.request.user, AuditLog.Action.CREATE, 'Official', off.id, off.name, request=self.request)

    def perform_update(self, serializer):
        off = serializer.save()
        log_action(self.request.user, AuditLog.Action.UPDATE, 'Official', off.id, off.name, request=self.request)


class CompetitionViewSet(viewsets.ModelViewSet):
    serializer_class = CompetitionSerializer
    permission_classes = [CanManageCompetitions]
    lookup_field = 'slug'

    def get_queryset(self):
        qs = Competition.objects.all().prefetch_related('entries')
        season = self.request.query_params.get('season')
        if season:
            qs = qs.filter(season=season)

        category = self.request.query_params.get('category')
        if category:
            qs = qs.filter(category=category)

        status_param = self.request.query_params.get('status')
        if status_param:
            qs = qs.filter(status=status_param)

        return qs

    def perform_create(self, serializer):
        comp = serializer.save()
        log_action(self.request.user, AuditLog.Action.CREATE, 'Competition', comp.id, comp.name, request=self.request)

    def perform_update(self, serializer):
        comp = serializer.save()
        log_action(self.request.user, AuditLog.Action.UPDATE, 'Competition', comp.id, comp.name, request=self.request)

    @action(detail=True, methods=['post'], permission_classes=[CanManageCompetitions])
    def recalculate_standings(self, request, slug=None):
        comp = self.get_object()
        recalculate_competition_standings(comp.id)
        standings = Standing.objects.filter(competition=comp).select_related('club')
        serializer = StandingSerializer(standings, many=True)
        log_action(request.user, AuditLog.Action.UPDATE, 'Standing', comp.id, f"Recalculated standings for {comp.name}", request=request)
        return Response({
            'message': f"Standings recalculated successfully for {comp.name}",
            'standings': serializer.data
        })

    @action(detail=True, methods=['post'], permission_classes=[CanManageCompetitions])
    def ai_scan_standings(self, request, slug=None):
        comp = self.get_object()
        api_key = getattr(settings, 'GEMINI_API_KEY', '') or os.getenv('GEMINI_API_KEY', '')
        if not api_key:
            return Response({'error': 'GEMINI_API_KEY is not configured in backend/.env.'}, status=status.HTTP_400_BAD_REQUEST)

        image_data = request.data.get('image_data')  # data:image/png;base64,... or raw base64
        table_text = request.data.get('table_text', '')
        uploaded_file = request.FILES.get('file')

        inline_data = None
        extracted_doc_text = ''

        if uploaded_file:
            content = uploaded_file.read()
            mime_type = uploaded_file.content_type or ''
            fname = (uploaded_file.name or '').lower()

            # Check if it's a Word document (.docx or zip-based)
            is_docx = fname.endswith('.docx') or fname.endswith('.doc') or 'wordprocessingml' in mime_type
            if is_docx:
                import io, zipfile, xml.etree.ElementTree as ET
                try:
                    with zipfile.ZipFile(io.BytesIO(content)) as z:
                        xml_content = z.read('word/document.xml')
                        tree = ET.fromstring(xml_content)
                        namespaces = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
                        lines = []
                        for p in tree.iterfind('.//w:p', namespaces):
                            line_txt = ''.join(n.text for n in p.iterfind('.//w:t', namespaces) if n.text)
                            if line_txt.strip():
                                lines.append(line_txt.strip())
                        extracted_doc_text = '\n'.join(lines)
                except Exception as docx_err:
                    # Fallback if binary doc or corrupted
                    extracted_doc_text = ''

            # If not docx (or failed docx), check if PDF or Image
            if not extracted_doc_text:
                if fname.endswith('.pdf') or mime_type == 'application/pdf':
                    b64_content = base64.b64encode(content).decode('utf-8')
                    inline_data = {'mime_type': 'application/pdf', 'data': b64_content}
                else:
                    m_type = mime_type if mime_type.startswith('image/') else 'image/jpeg'
                    b64_content = base64.b64encode(content).decode('utf-8')
                    inline_data = {'mime_type': m_type, 'data': b64_content}

        elif image_data:
            if ',' in image_data:
                header, b64_content = image_data.split(',', 1)
                mime_type = header.split(';')[0].replace('data:', '')
            else:
                b64_content = image_data
                mime_type = 'image/jpeg'

            # Check if base64 contains a docx or pdf
            if 'wordprocessingml' in mime_type or 'msword' in mime_type:
                import io, zipfile, xml.etree.ElementTree as ET
                try:
                    raw_bytes = base64.b64decode(b64_content)
                    with zipfile.ZipFile(io.BytesIO(raw_bytes)) as z:
                        xml_content = z.read('word/document.xml')
                        tree = ET.fromstring(xml_content)
                        namespaces = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
                        lines = []
                        for p in tree.iterfind('.//w:p', namespaces):
                            line_txt = ''.join(n.text for n in p.iterfind('.//w:t', namespaces) if n.text)
                            if line_txt.strip():
                                lines.append(line_txt.strip())
                        extracted_doc_text = '\n'.join(lines)
                except Exception:
                    extracted_doc_text = ''
            elif mime_type == 'application/pdf' or mime_type.startswith('application/'):
                inline_data = {'mime_type': 'application/pdf', 'data': b64_content}
            else:
                inline_data = {'mime_type': mime_type, 'data': b64_content}

        if not inline_data and not extracted_doc_text and not table_text:
            return Response({'error': 'Please upload a Word document (.docx), PDF, or image file, or provide table text.'}, status=status.HTTP_400_BAD_REQUEST)

        prompt = (
            "You are an expert sports data analyst for the Gwalior District Football Association (GDFA). "
            "Examine this tournament points table / standings document carefully. "
            "Extract all team rows in exact standing/ranking order (1 to N). "
            "For each row extract: "
            "position (integer, starting at 1), "
            "club_name (string, exact club acronym or name, e.g. 'BNFC', 'GALAV FC'), "
            "played (integer, M or Matches played), "
            "won (integer, W), "
            "drawn (integer, D), "
            "lost (integer, L), "
            "goals_for (integer, GF or GS / goals scored), "
            "goals_against (integer, GA / goals conceded), "
            "goal_difference (integer, GD = GF - GA), "
            "points (integer, PTS or Points). "
            "Also extract 'competition_name' (string) and 'knockouts' (array of strings, e.g. 'Semi Final -1 Match', 'Final Match') if visible. "
            "Return valid JSON matching this schema: "
            "{\"competition_name\": string, \"rows\": [{\"position\": int, \"club_name\": string, \"played\": int, \"won\": int, \"drawn\": int, \"lost\": int, \"goals_for\": int, \"goals_against\": int, \"goal_difference\": int, \"points\": int}], \"knockouts\": [string]}"
        )

        parts = [{'text': prompt}]
        if inline_data:
            parts.append({'inline_data': inline_data})
        if extracted_doc_text:
            parts.append({'text': f"Document content extracted from Word file:\n{extracted_doc_text}"})
        if table_text:
            parts.append({'text': f"Additional pasted data / text context:\n{table_text}"})

        payload = {
            'contents': [{'parts': parts}],
            'generationConfig': {'response_mime_type': 'application/json'}
        }

        # Try gemini-3.1-flash-lite, fallback to gemini-flash-lite-latest, then gemini-flash-latest
        models_to_try = ['gemini-3.1-flash-lite', 'gemini-flash-lite-latest', 'gemini-flash-latest']
        last_error = None
        extracted_json = None

        for m in models_to_try:
            url = f"https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent?key={api_key}"
            req = urllib.request.Request(
                url,
                data=json.dumps(payload).encode('utf-8'),
                headers={'Content-Type': 'application/json'},
                method='POST'
            )
            try:
                with urllib.request.urlopen(req, timeout=35) as resp:
                    res_body = json.loads(resp.read().decode('utf-8'))
                    text_out = res_body['candidates'][0]['content']['parts'][0]['text']
                    extracted_json = json.loads(text_out)
                    break
            except Exception as e:
                last_error = str(e)
                continue

        if not extracted_json:
            return Response({'error': f'AI extraction failed: {last_error}'}, status=status.HTTP_502_BAD_GATEWAY)

        # Enhance rows with club lookup from GDFA database
        existing_clubs = {}
        for c in Club.objects.all():
            existing_clubs[c.name.lower().strip()] = c
            if c.short_name:
                existing_clubs[c.short_name.lower().strip()] = c
            if c.code:
                existing_clubs[c.code.lower().strip()] = c

        enhanced_rows = []
        for r in extracted_json.get('rows', []):
            c_name = str(r.get('club_name', '')).strip()
            matched_club = existing_clubs.get(c_name.lower())
            enhanced_rows.append({
                'position': int(r.get('position', len(enhanced_rows) + 1)),
                'club_name': c_name,
                'club_id': matched_club.id if matched_club else None,
                'club_exists': bool(matched_club),
                'played': int(r.get('played', 0)),
                'won': int(r.get('won', 0)),
                'drawn': int(r.get('drawn', 0)),
                'lost': int(r.get('lost', 0)),
                'goals_for': int(r.get('goals_for', 0)),
                'goals_against': int(r.get('goals_against', 0)),
                'goal_difference': int(r.get('goal_difference', 0)),
                'points': int(r.get('points', 0)),
            })

        return Response({
            'success': True,
            'competition_name': extracted_json.get('competition_name') or comp.name,
            'rows': enhanced_rows,
            'knockouts': extracted_json.get('knockouts', [])
        })

    @action(detail=True, methods=['post'], permission_classes=[CanManageCompetitions])
    def apply_ai_standings(self, request, slug=None):
        comp = self.get_object()
        rows = request.data.get('rows', [])
        if not rows:
            return Response({'error': 'No rows provided to apply.'}, status=status.HTTP_400_BAD_REQUEST)

        with transaction.atomic():
            for idx, r in enumerate(rows, start=1):
                c_name = str(r.get('club_name', '')).strip()
                if not c_name:
                    continue

                # Find or create Club
                club = Club.objects.filter(name__iexact=c_name).first()
                if not club:
                    club = Club.objects.filter(code__iexact=c_name).first()
                if not club and r.get('club_id'):
                    club = Club.objects.filter(pk=r.get('club_id')).first()
                if not club:
                    code_val = c_name[:4].upper()
                    club = Club.objects.create(
                        name=c_name,
                        short_name=c_name,
                        code=code_val,
                        location='Gwalior',
                        affiliation_status=Club.AffiliationStatus.AFFILIATED
                    )

                # Ensure CompetitionEntry exists
                CompetitionEntry.objects.get_or_create(competition=comp, club=club)

                # Upsert into Standing table
                Standing.objects.update_or_create(
                    competition=comp,
                    club=club,
                    defaults={
                        'position': int(r.get('position', idx)),
                        'played': int(r.get('played', 0)),
                        'won': int(r.get('won', 0)),
                        'drawn': int(r.get('drawn', 0)),
                        'lost': int(r.get('lost', 0)),
                        'goals_for': int(r.get('goals_for', 0)),
                        'goals_against': int(r.get('goals_against', 0)),
                        'goal_difference': int(r.get('goal_difference', 0)),
                        'points': int(r.get('points', 0)),
                        'form': 'W,W' if int(r.get('won', 0)) > 0 else 'D'
                    }
                )

            log_action(request.user, AuditLog.Action.UPDATE, 'Standing', comp.id, f"Applied AI-verified standings for {comp.name}", request=request)

        # Return updated standings
        standings = Standing.objects.filter(competition=comp).select_related('club').order_by('position')
        serializer = StandingSerializer(standings, many=True)
        return Response({
            'message': f"Standings successfully updated and locked for {comp.name}!",
            'standings': serializer.data
        })

    @action(detail=True, methods=['get'])
    def full_overview(self, request, slug=None):
        comp = self.get_object()
        matches = Match.objects.filter(competition=comp).select_related('home_team', 'away_team', 'venue').order_by('scheduled_at')
        standings = Standing.objects.filter(competition=comp).select_related('club').order_by('position')
        entries = CompetitionEntry.objects.filter(competition=comp).select_related('club')

        return Response({
            'competition': CompetitionSerializer(comp).data,
            'matches': MatchSerializer(matches, many=True).data,
            'standings': StandingSerializer(standings, many=True).data,
            'clubs': CompetitionEntrySerializer(entries, many=True).data,
        })


class CompetitionEntryViewSet(viewsets.ModelViewSet):
    queryset = CompetitionEntry.objects.all().select_related('club', 'competition')
    serializer_class = CompetitionEntrySerializer
    permission_classes = [CanManageCompetitions]

    def get_queryset(self):
        qs = super().get_queryset()
        comp_id = self.request.query_params.get('competition')
        if comp_id:
            qs = qs.filter(competition_id=comp_id)
        return qs


class MatchViewSet(viewsets.ModelViewSet):
    serializer_class = MatchSerializer
    permission_classes = [CanManageCompetitions]

    def get_queryset(self):
        qs = Match.objects.all().select_related('home_team', 'away_team', 'venue', 'competition')

        comp = self.request.query_params.get('competition')
        if comp:
            if comp.isdigit():
                qs = qs.filter(competition_id=int(comp))
            else:
                qs = qs.filter(competition__slug=comp)

        status_param = self.request.query_params.get('status')
        if status_param:
            qs = qs.filter(status=status_param)

        club_id = self.request.query_params.get('club')
        if club_id:
            qs = qs.filter(Q(home_team_id=club_id) | Q(away_team_id=club_id))

        return qs

    def perform_create(self, serializer):
        match = serializer.save()
        log_action(self.request.user, AuditLog.Action.CREATE, 'Match', match.id, f"{match.home_team.name} vs {match.away_team.name}", request=self.request)
        if match.status == Match.Status.FINALIZED and match.is_result_verified:
            recalculate_competition_standings(match.competition_id)

    def perform_update(self, serializer):
        old_status = serializer.instance.status
        old_score = (serializer.instance.home_score, serializer.instance.away_score)
        match = serializer.save()
        
        changes = {
            'old_score': old_score,
            'new_score': (match.home_score, match.away_score),
            'old_status': old_status,
            'new_status': match.status,
            'verified': match.is_result_verified
        }

        action_type = AuditLog.Action.FINALIZE_SCORE if match.status == Match.Status.FINALIZED else AuditLog.Action.UPDATE
        log_action(self.request.user, action_type, 'Match', match.id, f"{match.home_team.name} {match.home_score} - {match.away_score} {match.away_team.name}", request=self.request, changes=changes)

        # Automatically recalculate standings when verified finalized results change
        recalculate_competition_standings(match.competition_id)

    def perform_destroy(self, instance):
        comp_id = instance.competition_id
        log_action(self.request.user, AuditLog.Action.DELETE, 'Match', instance.id, f"{instance.home_team.name} vs {instance.away_team.name}", request=self.request)
        instance.delete()
        recalculate_competition_standings(comp_id)

    @action(detail=True, methods=['post'], permission_classes=[CanManageCompetitions])
    def record_score(self, request, pk=None):
        match = self.get_object()
        home_score = request.data.get('home_score')
        away_score = request.data.get('away_score')
        finalize = request.data.get('finalize', False)
        report = request.data.get('match_report', '')

        if home_score is None or away_score is None:
            return Response({'error': 'home_score and away_score are required.'}, status=status.HTTP_400_BAD_REQUEST)

        match.home_score = int(home_score)
        match.away_score = int(away_score)
        if report:
            match.match_report = report

        if finalize:
            match.status = Match.Status.FINALIZED
            match.is_result_verified = True
            action_name = AuditLog.Action.FINALIZE_SCORE
        else:
            match.status = Match.Status.LIVE
            action_name = AuditLog.Action.UPDATE

        match.save()
        log_action(request.user, action_name, 'Match', match.id, f"Score updated: {match.home_team.name} {match.home_score}-{match.away_score} {match.away_team.name}", request=request)
        
        # Recalculate
        recalculate_competition_standings(match.competition_id)

        return Response({
            'message': 'Score recorded and standings updated successfully.',
            'match': MatchSerializer(match).data
        })


class StandingViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = StandingSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        qs = Standing.objects.all().select_related('club', 'competition')
        comp = self.request.query_params.get('competition')
        if comp:
            if comp.isdigit():
                qs = qs.filter(competition_id=int(comp))
            else:
                qs = qs.filter(competition__slug=comp)
        return qs
