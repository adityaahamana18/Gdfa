from django.contrib import admin
from django.urls import path, include, re_path
from django.conf import settings
from django.conf.urls.static import static
from rest_framework.routers import DefaultRouter

from core.views import (
    health_check, sitemap_view, robots_view,
    AuthLoginView, AuthMeView, AuthLogoutView,
    AuthPasswordResetView, AuthChangePasswordView,
    AuthRequestOtpView, AuthVerifyOtpResetView,
    UserViewSet, SiteSettingView, AuditLogViewSet, DashboardStatsView
)
from content.views import (
    HeroSlideViewSet, NewsCategoryViewSet, NewsTagViewSet,
    NewsArticleViewSet, GalleryAlbumViewSet, MediaAssetViewSet,
    DocumentViewSet, SponsorViewSet, StaticPageViewSet
)
from governance.views import CommitteeCategoryViewSet, CommitteeMemberViewSet
from football.views import (
    VenueViewSet, ClubViewSet, OfficialViewSet,
    CompetitionViewSet, CompetitionEntryViewSet,
    MatchViewSet, StandingViewSet
)
from enquiries.views import EnquiryViewSet

router = DefaultRouter()

# Core
router.register(r'users', UserViewSet, basename='user')
router.register(r'audit-logs', AuditLogViewSet, basename='audit-log')

# Content
router.register(r'hero-slides', HeroSlideViewSet, basename='hero-slide')
router.register(r'news-categories', NewsCategoryViewSet, basename='news-category')
router.register(r'news-tags', NewsTagViewSet, basename='news-tag')
router.register(r'news', NewsArticleViewSet, basename='news-article')
router.register(r'gallery-albums', GalleryAlbumViewSet, basename='gallery-album')
router.register(r'media-assets', MediaAssetViewSet, basename='media-asset')
router.register(r'documents', DocumentViewSet, basename='document')
router.register(r'sponsors', SponsorViewSet, basename='sponsor')
router.register(r'pages', StaticPageViewSet, basename='page')

# Governance
router.register(r'committee-categories', CommitteeCategoryViewSet, basename='committee-category')
router.register(r'committee-members', CommitteeMemberViewSet, basename='committee-member')

# Football
router.register(r'venues', VenueViewSet, basename='venue')
router.register(r'clubs', ClubViewSet, basename='club')
router.register(r'officials', OfficialViewSet, basename='official')
router.register(r'competitions', CompetitionViewSet, basename='competition')
router.register(r'competition-entries', CompetitionEntryViewSet, basename='competition-entry')
router.register(r'matches', MatchViewSet, basename='match')
router.register(r'standings', StandingViewSet, basename='standing')

# Enquiries
router.register(r'enquiries', EnquiryViewSet, basename='enquiry')

urlpatterns = [
    # Production-ready Health Check endpoint for UptimeRobot / Render monitoring
    re_path(r'^health/?$', health_check, name='health-check'),
    re_path(r'^api/health/?$', health_check, name='api-health-check'),

    # Sitemaps & Robots
    re_path(r'^sitemap\.xml/?$', sitemap_view, name='sitemap-xml'),
    re_path(r'^sitemap\.xmz/?$', sitemap_view, name='sitemap-xmz'),
    re_path(r'^robots\.txt/?$', robots_view, name='robots-txt'),

    path('admin/', admin.site.urls),
    
    # Custom Auth endpoints
    path('api/auth/login/', AuthLoginView.as_view(), name='auth-login'),
    path('api/auth/me/', AuthMeView.as_view(), name='auth-me'),
    path('api/auth/logout/', AuthLogoutView.as_view(), name='auth-logout'),
    path('api/auth/reset-password/', AuthPasswordResetView.as_view(), name='auth-reset-password'),
    path('api/auth/change-password/', AuthChangePasswordView.as_view(), name='auth-change-password'),
    path('api/auth/request-otp/', AuthRequestOtpView.as_view(), name='auth-request-otp'),
    path('api/auth/verify-otp-reset/', AuthVerifyOtpResetView.as_view(), name='auth-verify-otp-reset'),
    
    # System settings & stats
    path('api/settings/', SiteSettingView.as_view(), name='site-settings'),
    path('api/dashboard-stats/', DashboardStatsView.as_view(), name='dashboard-stats'),
    
    # Core API Router
    path('api/', include(router.urls)),
]

from django.views.static import serve
from django.urls import re_path

urlpatterns += [
    re_path(r'^media/(?P<path>.*)$', serve, {'document_root': settings.MEDIA_ROOT}),
]
