from rest_framework import serializers
from .models import HeroSlide, NewsCategory, NewsTag, NewsArticle, GalleryAlbum, MediaAsset, Document, Sponsor, StaticPage

class HeroSlideSerializer(serializers.ModelSerializer):
    effective_image = serializers.ReadOnlyField()

    class Meta:
        model = HeroSlide
        fields = '__all__'


class NewsCategorySerializer(serializers.ModelSerializer):
    articles_count = serializers.IntegerField(source='articles.count', read_only=True)

    class Meta:
        model = NewsCategory
        fields = ['id', 'name', 'slug', 'description', 'articles_count']


class NewsTagSerializer(serializers.ModelSerializer):
    class Meta:
        model = NewsTag
        fields = '__all__'


class NewsArticleListSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    category_slug = serializers.CharField(source='category.slug', read_only=True)
    effective_cover = serializers.ReadOnlyField()

    class Meta:
        model = NewsArticle
        fields = [
            'id', 'title', 'slug', 'summary', 'category', 'category_name', 'category_slug',
            'cover_image', 'cover_image_url', 'effective_cover', 'author_name',
            'status', 'is_featured', 'views_count', 'published_at', 'created_at'
        ]


class NewsArticleDetailSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    category_slug = serializers.CharField(source='category.slug', read_only=True)
    effective_cover = serializers.ReadOnlyField()
    tags_list = NewsTagSerializer(source='tags', many=True, read_only=True)

    class Meta:
        model = NewsArticle
        fields = '__all__'


class MediaAssetSerializer(serializers.ModelSerializer):
    class Meta:
        model = MediaAsset
        fields = '__all__'


class GalleryAlbumSerializer(serializers.ModelSerializer):
    assets_count = serializers.IntegerField(source='assets.count', read_only=True)
    assets = MediaAssetSerializer(many=True, read_only=True)

    class Meta:
        model = GalleryAlbum
        fields = '__all__'


class DocumentSerializer(serializers.ModelSerializer):
    category_display = serializers.CharField(source='get_category_display', read_only=True)

    class Meta:
        model = Document
        fields = '__all__'


class SponsorSerializer(serializers.ModelSerializer):
    tier_display = serializers.CharField(source='get_tier_display', read_only=True)

    class Meta:
        model = Sponsor
        fields = '__all__'


class StaticPageSerializer(serializers.ModelSerializer):
    class Meta:
        model = StaticPage
        fields = '__all__'

