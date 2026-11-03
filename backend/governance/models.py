from django.db import models
from django.utils.translation import gettext_lazy as _

class CommitteeCategory(models.Model):
    name = models.CharField(max_length=120, unique=True)
    slug = models.SlugField(max_length=150, unique=True, blank=True)
    description = models.TextField(blank=True)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        verbose_name_plural = 'Committee Categories'
        ordering = ['display_order', 'name']

    def __str__(self):
        return self.name


class CommitteeMember(models.Model):
    name = models.CharField(max_length=150)
    designation = models.CharField(max_length=120, help_text='e.g. President, General Secretary, Treasurer')
    committee_category = models.ForeignKey(CommitteeCategory, on_delete=models.CASCADE, related_name='members')
    bio = models.TextField(blank=True)
    photo = models.ImageField(upload_to='committee/', blank=True, null=True)
    photo_url = models.TextField(blank=True, help_text='Static URL, CDN link, or permanent base64 data URI')
    contact_email = models.EmailField(blank=True)
    contact_phone = models.CharField(max_length=30, blank=True)
    term_start = models.CharField(max_length=50, default='2024')
    term_end = models.CharField(max_length=50, default='2028')
    is_executive_officer = models.BooleanField(
        default=False,
        help_text='Spotlight member on homepage executive board overview'
    )
    is_active = models.BooleanField(
        default=True,
        help_text='Uncheck to archive former committee members while preserving historical records'
    )
    display_order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['display_order', 'name']

    def __str__(self):
        return f"{self.name} - {self.designation} ({self.committee_category.name})"

    def save(self, *args, **kwargs):
        # Automatically persist uploaded photo files into photo_url as base64 data URI
        # so they survive ephemeral container restarts on cloud hosts (Render, Heroku, etc.)
        if self.photo and not (self.photo_url and self.photo_url.startswith('data:')):
            try:
                import base64
                self.photo.seek(0)
                content = self.photo.read()
                if content:
                    b64 = base64.b64encode(content).decode('utf-8')
                    name = (self.photo.name or '').lower()
                    mime = 'image/jpeg'
                    if name.endswith('.png'):
                        mime = 'image/png'
                    elif name.endswith('.webp'):
                        mime = 'image/webp'
                    self.photo_url = f"data:{mime};base64,{b64}"
            except Exception:
                pass
        super().save(*args, **kwargs)

    @property
    def effective_photo(self):
        if self.photo_url:
            return self.photo_url
        if self.photo:
            return self.photo.url
        return '/placeholder-person.jpg'
