from rest_framework import viewsets, permissions, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.authtoken.models import Token
from rest_framework.throttling import AnonRateThrottle
from django.contrib.auth import authenticate
from django.http import JsonResponse, HttpResponse
from django.views.decorators.http import require_GET
from .models import User, SiteSetting, AuditLog
from .serializers import UserSerializer, UserCreateUpdateSerializer, SiteSettingSerializer, AuditLogSerializer
from .permissions import IsSuperAdmin, CanManageContent
from .utils import log_action

from content.models import NewsArticle, GalleryAlbum, Document
from football.models import Match, Competition, Club
from governance.models import CommitteeMember
from enquiries.models import Enquiry

SITEMAP_XML_CONTENT = """<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://gdfagwalior.com/</loc><lastmod>2026-11-04</lastmod><changefreq>daily</changefreq><priority>1.0</priority></url>
  <url><loc>https://gdfagwalior.com/about</loc><lastmod>2026-11-04</lastmod><changefreq>weekly</changefreq><priority>0.9</priority></url>
  <url><loc>https://gdfagwalior.com/governance</loc><lastmod>2026-11-04</lastmod><changefreq>weekly</changefreq><priority>0.9</priority></url>
  <url><loc>https://gdfagwalior.com/constitution</loc><lastmod>2026-11-04</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>
  <url><loc>https://gdfagwalior.com/competitions</loc><lastmod>2026-11-04</lastmod><changefreq>daily</changefreq><priority>0.9</priority></url>
  <url><loc>https://gdfagwalior.com/matches</loc><lastmod>2026-11-04</lastmod><changefreq>daily</changefreq><priority>0.9</priority></url>
  <url><loc>https://gdfagwalior.com/clubs</loc><lastmod>2026-11-04</lastmod><changefreq>weekly</changefreq><priority>0.9</priority></url>
  <url><loc>https://gdfagwalior.com/officials</loc><lastmod>2026-11-04</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>
  <url><loc>https://gdfagwalior.com/news</loc><lastmod>2026-11-04</lastmod><changefreq>daily</changefreq><priority>0.9</priority></url>
  <url><loc>https://gdfagwalior.com/news/gwalior-under-15-football-league-2026-inaugurated</loc><lastmod>2026-11-04</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>
  <url><loc>https://gdfagwalior.com/gallery</loc><lastmod>2026-11-04</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>
  <url><loc>https://gdfagwalior.com/documents</loc><lastmod>2026-11-04</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>
  <url><loc>https://gdfagwalior.com/get-involved</loc><lastmod>2026-11-04</lastmod><changefreq>weekly</changefreq><priority>0.9</priority></url>
  <url><loc>https://gdfagwalior.com/contact</loc><lastmod>2026-11-04</lastmod><changefreq>weekly</changefreq><priority>0.9</priority></url>
  <url><loc>https://gdfagwalior.com/privacy-policy</loc><lastmod>2026-11-04</lastmod><changefreq>yearly</changefreq><priority>0.4</priority></url>
  <url><loc>https://gdfagwalior.com/terms</loc><lastmod>2026-11-04</lastmod><changefreq>yearly</changefreq><priority>0.4</priority></url>
</urlset>"""

@require_GET
def sitemap_view(request):
    return HttpResponse(SITEMAP_XML_CONTENT, content_type='application/xml')

@require_GET
def robots_view(request):
    content = "User-agent: *\nAllow: /\nDisallow: /admin-portal/\nDisallow: /api/\n\nSitemap: https://gdfagwalior.com/sitemap.xml\nSitemap: https://gdfagwalior.com/sitemap.xmz\n"
    return HttpResponse(content, content_type='text/plain')

class LoginRateThrottle(AnonRateThrottle):
    scope = 'login'
    rate = '5/minute'

@require_GET
def health_check(request):
    """
    Lightweight production-ready health check endpoint for monitoring services (e.g., UptimeRobot, Render).
    Returns HTTP 200 OK with no authentication required and zero database latency.
    """
    return JsonResponse(
        {
            "status": "OK",
            "message": "Backend is running"
        },
        status=200
    )

class AuthLoginView(APIView):
    permission_classes = [permissions.AllowAny]
    throttle_classes = [LoginRateThrottle]

    def post(self, request):
        login_id = request.data.get('username', '').strip() or request.data.get('email', '').strip()
        password = request.data.get('password', '')

        if not login_id or not password:
            return Response({'error': 'Username and password are required.'}, status=status.HTTP_400_BAD_REQUEST)

        # Authenticate with username or email
        user = None
        try:
            if '@' in login_id:
                user_obj = User.objects.filter(email__iexact=login_id).first()
            else:
                user_obj = User.objects.filter(username__iexact=login_id).first() or User.objects.filter(email__iexact=login_id).first()

            if user_obj:
                user = authenticate(request, username=user_obj.email, password=password)
                if not user:
                    user = authenticate(request, username=user_obj.username, password=password)
            
            if not user:
                user = authenticate(request, username=login_id, password=password)
        except Exception as e:
            user = None

        if not user:
            return Response({'error': 'Invalid credentials. Please verify your administrative username and password.'}, status=status.HTTP_401_UNAUTHORIZED)

        if not user.is_active:
            return Response({'error': 'Your administrator account has been deactivated.'}, status=status.HTTP_403_FORBIDDEN)

        token, _ = Token.objects.get_or_create(user=user)
        log_action(user, AuditLog.Action.LOGIN, 'User', user.id, user.email, request=request)

        return Response({
            'token': token.key,
            'user': {
                'id': user.id,
                'username': user.username,
                'email': user.email,
                'role': user.role,
                'role_display': user.get_role_display(),
                'permissions': {
                    'is_super_admin': user.is_super_admin,
                    'can_manage_content': user.can_manage_content,
                    'can_manage_competitions': user.can_manage_competitions,
                    'can_manage_committee': user.can_manage_committee,
                }
            }
        })


class AuthMeView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user = request.user
        return Response({
            'id': user.id,
            'username': user.username,
            'email': user.email,
            'role': user.role,
            'role_display': user.get_role_display(),
            'phone_number': user.phone_number,
            'department': user.department,
            'permissions': {
                'is_super_admin': user.is_super_admin,
                'can_manage_content': user.can_manage_content,
                'can_manage_competitions': user.can_manage_competitions,
                'can_manage_committee': user.can_manage_committee,
            }
        })


class AuthLogoutView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        try:
            request.user.auth_token.delete()
        except Exception:
            pass
        return Response({'message': 'Logged out successfully.'})


class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all().order_by('-created_at')
    permission_classes = [IsSuperAdmin]

    def get_serializer_class(self):
        if self.action in ['create', 'update', 'partial_update']:
            return UserCreateUpdateSerializer
        return UserSerializer

    def perform_create(self, serializer):
        user = serializer.save()
        log_action(self.request.user, AuditLog.Action.CREATE, 'User', user.id, user.email, request=self.request)

    def perform_update(self, serializer):
        user = serializer.save()
        log_action(self.request.user, AuditLog.Action.UPDATE, 'User', user.id, user.email, request=self.request)

    def perform_destroy(self, instance):
        log_action(self.request.user, AuditLog.Action.DELETE, 'User', instance.id, instance.email, request=self.request)
        instance.delete()


class SiteSettingView(APIView):
    def get_permissions(self):
        if self.request.method in permissions.SAFE_METHODS:
            return [permissions.AllowAny()]
        return [CanManageContent()]

    def get(self, request):
        setting, _ = SiteSetting.objects.get_or_create(id=1)
        serializer = SiteSettingSerializer(setting)
        return Response(serializer.data)

    def put(self, request):
        setting, _ = SiteSetting.objects.get_or_create(id=1)
        serializer = SiteSettingSerializer(setting, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            log_action(request.user, AuditLog.Action.UPDATE, 'SiteSetting', setting.id, 'Site Settings Updated', request=request)
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class AuditLogViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = AuditLog.objects.all()
    serializer_class = AuditLogSerializer
    permission_classes = [permissions.IsAuthenticated]
    filterset_fields = ['action', 'model_name']


class DashboardStatsView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        stats = {
            'news_total': NewsArticle.objects.count(),
            'news_published': NewsArticle.objects.filter(status=NewsArticle.Status.PUBLISHED).count(),
            'competitions_active': Competition.objects.filter(status=Competition.Status.ONGOING).count(),
            'competitions_total': Competition.objects.count(),
            'matches_upcoming': Match.objects.filter(status=Match.Status.UPCOMING).count(),
            'matches_completed': Match.objects.filter(status=Match.Status.FINALIZED).count(),
            'clubs_affiliated': Club.objects.filter(affiliation_status=Club.AffiliationStatus.AFFILIATED).count(),
            'clubs_total': Club.objects.count(),
            'committee_members': CommitteeMember.objects.filter(is_active=True).count(),
            'enquiries_pending': Enquiry.objects.filter(status=Enquiry.Status.PENDING).count(),
            'documents_count': Document.objects.filter(is_archived=False).count(),
            'gallery_albums': GalleryAlbum.objects.count(),
            'recent_logs': AuditLogSerializer(AuditLog.objects.all()[:8], many=True).data
        }
        return Response(stats)
