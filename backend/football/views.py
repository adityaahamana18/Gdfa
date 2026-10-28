from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Q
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
