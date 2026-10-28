from rest_framework import viewsets, permissions, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Q
from .models import HeroSlide, NewsCategory, NewsTag, NewsArticle, GalleryAlbum, MediaAsset, Document, Sponsor, StaticPage
from .serializers import (
    HeroSlideSerializer, NewsCategorySerializer, NewsTagSerializer,
    NewsArticleListSerializer, NewsArticleDetailSerializer,
    GalleryAlbumSerializer, MediaAssetSerializer,
    DocumentSerializer, SponsorSerializer, StaticPageSerializer
)
from core.permissions import CanManageContent
from core.utils import log_action
from core.models import AuditLog

class HeroSlideViewSet(viewsets.ModelViewSet):
    serializer_class = HeroSlideSerializer
    permission_classes = [CanManageContent]

    def get_queryset(self):
        user = self.request.user
        if user.is_authenticated and user.can_manage_content:
            return HeroSlide.objects.all()
        return HeroSlide.objects.filter(is_active=True)

    def perform_create(self, serializer):
        slide = serializer.save()
        log_action(self.request.user, AuditLog.Action.CREATE, 'HeroSlide', slide.id, slide.title, request=self.request)

    def perform_update(self, serializer):
        slide = serializer.save()
        log_action(self.request.user, AuditLog.Action.UPDATE, 'HeroSlide', slide.id, slide.title, request=self.request)

    def perform_destroy(self, instance):
        log_action(self.request.user, AuditLog.Action.DELETE, 'HeroSlide', instance.id, instance.title, request=self.request)
        instance.delete()


class NewsCategoryViewSet(viewsets.ModelViewSet):
    queryset = NewsCategory.objects.all()
    serializer_class = NewsCategorySerializer
    permission_classes = [CanManageContent]


class NewsTagViewSet(viewsets.ModelViewSet):
    queryset = NewsTag.objects.all()
    serializer_class = NewsTagSerializer
    permission_classes = [CanManageContent]


class NewsArticleViewSet(viewsets.ModelViewSet):
    permission_classes = [CanManageContent]
    lookup_field = 'slug'

    def get_serializer_class(self):
        if self.action in ['list']:
            return NewsArticleListSerializer
        return NewsArticleDetailSerializer

    def get_queryset(self):
        user = self.request.user
        qs = NewsArticle.objects.all().select_related('category')
        
        # Public users only see PUBLISHED articles
        if not (user.is_authenticated and user.can_manage_content):
            qs = qs.filter(status=NewsArticle.Status.PUBLISHED)

        # Filters
        category = self.request.query_params.get('category')
        if category:
            qs = qs.filter(Q(category__slug=category) | Q(category__id=category))

        status_param = self.request.query_params.get('status')
        if status_param and user.is_authenticated and user.can_manage_content:
            qs = qs.filter(status=status_param)

        is_featured = self.request.query_params.get('featured')
        if is_featured:
            qs = qs.filter(is_featured=is_featured.lower() in ['1', 'true'])

        search = self.request.query_params.get('search')
        if search:
            qs = qs.filter(Q(title__icontains=search) | Q(summary__icontains=search) | Q(content__icontains=search))

        return qs

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        # Increment view count safely
        NewsArticle.objects.filter(pk=instance.pk).update(views_count=instance.views_count + 1)
        serializer = self.get_serializer(instance)
        return Response(serializer.data)

    def perform_create(self, serializer):
        article = serializer.save()
        log_action(self.request.user, AuditLog.Action.CREATE, 'NewsArticle', article.id, article.title, request=self.request)

    def perform_update(self, serializer):
        article = serializer.save()
        log_action(self.request.user, AuditLog.Action.UPDATE, 'NewsArticle', article.id, article.title, request=self.request)

    def perform_destroy(self, instance):
        log_action(self.request.user, AuditLog.Action.DELETE, 'NewsArticle', instance.id, instance.title, request=self.request)
        instance.delete()

    @action(detail=True, methods=['post'], permission_classes=[CanManageContent])
    def publish(self, request, slug=None):
        article = self.get_object()
        article.status = NewsArticle.Status.PUBLISHED
        article.save()
        log_action(request.user, AuditLog.Action.PUBLISH, 'NewsArticle', article.id, article.title, request=request)
        return Response({'status': 'Article published successfully.', 'article_status': article.status})

    @action(detail=True, methods=['post'], permission_classes=[CanManageContent])
    def unpublish(self, request, slug=None):
        article = self.get_object()
        article.status = NewsArticle.Status.DRAFT
        article.save()
        log_action(request.user, AuditLog.Action.UNPUBLISH, 'NewsArticle', article.id, article.title, request=request)
        return Response({'status': 'Article reverted to draft.', 'article_status': article.status})


class GalleryAlbumViewSet(viewsets.ModelViewSet):
    serializer_class = GalleryAlbumSerializer
    permission_classes = [CanManageContent]
    lookup_field = 'slug'

    def get_queryset(self):
        qs = GalleryAlbum.objects.all().prefetch_related('assets')
        cat = self.request.query_params.get('category')
        if cat:
            qs = qs.filter(category=cat)
        return qs

    def perform_create(self, serializer):
        album = serializer.save()
        log_action(self.request.user, AuditLog.Action.CREATE, 'GalleryAlbum', album.id, album.title, request=self.request)

    def perform_update(self, serializer):
        album = serializer.save()
        log_action(self.request.user, AuditLog.Action.UPDATE, 'GalleryAlbum', album.id, album.title, request=self.request)

    def perform_destroy(self, instance):
        log_action(self.request.user, AuditLog.Action.DELETE, 'GalleryAlbum', instance.id, instance.title, request=self.request)
        instance.delete()


class MediaAssetViewSet(viewsets.ModelViewSet):
    queryset = MediaAsset.objects.all()
    serializer_class = MediaAssetSerializer
    permission_classes = [CanManageContent]

    def get_queryset(self):
        qs = super().get_queryset()
        album_id = self.request.query_params.get('album')
        if album_id:
            qs = qs.filter(album_id=album_id)
        return qs


class DocumentViewSet(viewsets.ModelViewSet):
    serializer_class = DocumentSerializer
    permission_classes = [CanManageContent]
    lookup_field = 'slug'

    def get_queryset(self):
        user = self.request.user
        qs = Document.objects.all()
        if not (user.is_authenticated and user.can_manage_content):
            qs = qs.filter(is_archived=False)

        cat = self.request.query_params.get('category')
        if cat:
            qs = qs.filter(category=cat)

        search = self.request.query_params.get('search')
        if search:
            qs = qs.filter(Q(title__icontains=search) | Q(description__icontains=search))

        return qs

    def perform_create(self, serializer):
        doc = serializer.save()
        log_action(self.request.user, AuditLog.Action.CREATE, 'Document', doc.id, doc.title, request=self.request)

    def perform_update(self, serializer):
        doc = serializer.save()
        log_action(self.request.user, AuditLog.Action.UPDATE, 'Document', doc.id, doc.title, request=self.request)

    def perform_destroy(self, instance):
        log_action(self.request.user, AuditLog.Action.DELETE, 'Document', instance.id, instance.title, request=self.request)
        instance.delete()


class SponsorViewSet(viewsets.ModelViewSet):
    serializer_class = SponsorSerializer
    permission_classes = [CanManageContent]

    def get_queryset(self):
        user = self.request.user
        if user.is_authenticated and user.can_manage_content:
            return Sponsor.objects.all()
        return Sponsor.objects.filter(is_active=True)

    def perform_create(self, serializer):
        s = serializer.save()
        log_action(self.request.user, AuditLog.Action.CREATE, 'Sponsor', s.id, s.name, request=self.request)

    def perform_update(self, serializer):
        s = serializer.save()
        log_action(self.request.user, AuditLog.Action.UPDATE, 'Sponsor', s.id, s.name, request=self.request)

    def perform_destroy(self, instance):
        log_action(self.request.user, AuditLog.Action.DELETE, 'Sponsor', instance.id, instance.name, request=self.request)
        instance.delete()


class StaticPageViewSet(viewsets.ModelViewSet):
    queryset = StaticPage.objects.all()
    serializer_class = StaticPageSerializer
    permission_classes = [CanManageContent]
    lookup_field = 'slug'

    def perform_create(self, serializer):
        p = serializer.save()
        log_action(self.request.user, AuditLog.Action.CREATE, 'StaticPage', p.id, p.title, request=self.request)

    def perform_update(self, serializer):
        p = serializer.save()
        log_action(self.request.user, AuditLog.Action.UPDATE, 'StaticPage', p.id, p.title, request=self.request)
