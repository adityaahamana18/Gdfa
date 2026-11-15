from django.db import models
from django.utils.text import slugify
from django.utils import timezone
from django.utils.translation import gettext_lazy as _

class HeroSlide(models.Model):
    title = models.CharField(max_length=200)
    subtitle = models.CharField(max_length=300, blank=True)
    cta_text = models.CharField(max_length=60, default='Explore Competitions')
    cta_url = models.CharField(max_length=255, default='/competitions')
    image = models.ImageField(upload_to='hero_slides/', blank=True, null=True)
    image_url = models.TextField(blank=True, help_text='Fallback, relative path, external image URL, or permanent base64 data URI')
    display_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['display_order', '-created_at']

    def __str__(self):
        return self.title

    def save(self, *args, **kwargs):
        if self.image and not (self.image_url and self.image_url.startswith('data:')):
            try:
                import base64
                self.image.seek(0)
                content = self.image.read()
                if content:
                    b64 = base64.b64encode(content).decode('utf-8')
                    name = (self.image.name or '').lower()
                    mime = 'image/jpeg'
                    if name.endswith('.png'):
                        mime = 'image/png'
                    elif name.endswith('.webp'):
                        mime = 'image/webp'
                    self.image_url = f"data:{mime};base64,{b64}"
            except Exception:
                pass
        super().save(*args, **kwargs)

    @property
    def effective_image(self):
        if self.image_url:
            return self.image_url
        if self.image:
            return self.image.url
        return '/placeholder-hero.jpg'


class NewsCategory(models.Model):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=120, unique=True, blank=True)
    description = models.TextField(blank=True)

    class Meta:
        verbose_name_plural = 'News Categories'
        ordering = ['name']

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class NewsTag(models.Model):
    name = models.CharField(max_length=50, unique=True)
    slug = models.SlugField(max_length=60, unique=True, blank=True)

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class NewsArticle(models.Model):
    class Status(models.TextChoices):
        DRAFT = 'DRAFT', _('Draft')
        REVIEW = 'REVIEW', _('Under Review')
        PUBLISHED = 'PUBLISHED', _('Published')
        SCHEDULED = 'SCHEDULED', _('Scheduled')

    title = models.CharField(max_length=255)
    slug = models.SlugField(max_length=280, unique=True, blank=True)
    summary = models.TextField(help_text='Short excerpt shown in cards and lists')
    content = models.TextField(help_text='Full article content in HTML / Markdown')
    category = models.ForeignKey(NewsCategory, on_delete=models.SET_NULL, null=True, related_name='articles')
    tags = models.ManyToManyField(NewsTag, blank=True, related_name='articles')
    cover_image = models.ImageField(upload_to='news_covers/', blank=True, null=True)
    cover_image_url = models.URLField(blank=True, help_text='Fallback or external image URL')
    author_name = models.CharField(max_length=100, default='GDFA Media Bureau')
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.DRAFT)
    is_featured = models.BooleanField(default=False)
    views_count = models.PositiveIntegerField(default=0)
    published_at = models.DateTimeField(default=timezone.now)
    seo_title = models.CharField(max_length=150, blank=True)
    seo_description = models.CharField(max_length=255, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-published_at']
        indexes = [
            models.Index(fields=['status', '-published_at']),
            models.Index(fields=['slug']),
        ]

    def save(self, *args, **kwargs):
        if not self.slug:
            base_slug = slugify(self.title) or 'news-item'
            candidate = base_slug
            idx = 1
            while NewsArticle.objects.filter(slug=candidate).exclude(pk=self.pk).exists():
                candidate = f"{base_slug}-{idx}"
                idx += 1
            self.slug = candidate
        if not self.seo_title:
            self.seo_title = self.title[:150]
        if not self.seo_description:
            self.seo_description = self.summary[:255]
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.title} [{self.status}]"

    @property
    def effective_cover(self):
        if self.cover_image:
            return self.cover_image.url
        return self.cover_image_url or '/placeholder-news.jpg'


class GalleryAlbum(models.Model):
    class Category(models.TextChoices):
        TOURNAMENTS = 'TOURNAMENTS', _('Tournaments & Cups')
        LEAGUES = 'LEAGUES', _('District Leagues')
        TRAINING = 'TRAINING', _('Coaching & Trials')
        EVENTS = 'EVENTS', _('Ceremonies & General Events')

    title = models.CharField(max_length=200)
    slug = models.SlugField(max_length=220, unique=True, blank=True)
    category = models.CharField(max_length=30, choices=Category.choices, default=Category.TOURNAMENTS)
    description = models.TextField(blank=True)
    cover_image = models.ImageField(upload_to='gallery_covers/', blank=True, null=True)
    cover_image_url = models.URLField(blank=True)
    event_date = models.DateField(default=timezone.now)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-event_date']

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title


class MediaAsset(models.Model):
    class AssetType(models.TextChoices):
        IMAGE = 'IMAGE', _('Photograph')
        VIDEO = 'VIDEO', _('Video Embed')

    album = models.ForeignKey(GalleryAlbum, on_delete=models.CASCADE, related_name='assets')
    title = models.CharField(max_length=200)
    caption = models.CharField(max_length=350, blank=True)
    asset_type = models.CharField(max_length=10, choices=AssetType.choices, default=AssetType.IMAGE)
    file = models.ImageField(upload_to='gallery_photos/', blank=True, null=True)
    file_url = models.URLField(blank=True)
    video_url = models.URLField(blank=True, help_text='YouTube embed or streaming URL')
    display_order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['display_order', '-created_at']

    def __str__(self):
        return f"{self.title} ({self.album.title})"


class Document(models.Model):
    class Category(models.TextChoices):
        REGULATION = 'REGULATION', _('Rules & Competition Regulations')
        CIRCULAR = 'CIRCULAR', _('Official Circulars & Notices')
        REPORT = 'REPORT', _('Annual & Financial Reports')
        AFFILIATION_FORM = 'AFFILIATION_FORM', _('Registration & Forms')
        POLICY = 'POLICY', _('Association Constitution & Policies')

    title = models.CharField(max_length=255)
    slug = models.SlugField(max_length=280, unique=True, blank=True)
    category = models.CharField(max_length=30, choices=Category.choices, default=Category.CIRCULAR)
    description = models.TextField(blank=True)
    file = models.FileField(upload_to='documents/', blank=True, null=True)
    file_url = models.URLField(blank=True, help_text='External download link if hosted on object storage')
    file_size = models.CharField(max_length=20, default='1.2 MB', help_text='Display size (e.g. 520 KB, 2.4 MB)')
    issue_date = models.DateField(default=timezone.now)
    version = models.CharField(max_length=20, default='1.0')
    is_archived = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-issue_date']

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.title} ({self.get_category_display()})"


class Sponsor(models.Model):
    class Tier(models.TextChoices):
        TITLE = 'TITLE', _('Title Sponsor')
        PRINCIPAL = 'PRINCIPAL', _('Principal Partner')
        OFFICIAL = 'OFFICIAL', _('Official Partner')
        GRASSROOTS = 'GRASSROOTS', _('Grassroots & Community Supporter')

    name = models.CharField(max_length=150)
    tier = models.CharField(max_length=30, choices=Tier.choices, default=Tier.OFFICIAL)
    logo = models.ImageField(upload_to='sponsors/', blank=True, null=True)
    logo_url = models.URLField(blank=True)
    website_url = models.URLField(blank=True)
    display_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['display_order', 'name']

    def __str__(self):
        return f"{self.name} ({self.get_tier_display()})"


class StaticPage(models.Model):
    slug = models.SlugField(max_length=100, unique=True)
    title = models.CharField(max_length=200)
    subtitle = models.CharField(max_length=300, blank=True)
    content = models.TextField(help_text='HTML or Markdown content')
    meta_description = models.CharField(max_length=255, blank=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title
