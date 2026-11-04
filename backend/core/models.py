from django.db import models
from django.contrib.auth.models import AbstractUser, BaseUserManager
from django.utils.translation import gettext_lazy as _

class CustomUserManager(BaseUserManager):
    def create_user(self, email, username, password=None, **extra_fields):
        if not email:
            raise ValueError(_('The Email field must be set'))
        email = self.normalize_email(email)
        user = self.model(email=email, username=username, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, email, username, password=None, **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        extra_fields.setdefault('role', User.Role.SUPER_ADMIN)

        if extra_fields.get('is_staff') is not True:
            raise ValueError(_('Superuser must have is_staff=True.'))
        if extra_fields.get('is_superuser') is not True:
            raise ValueError(_('Superuser must have is_superuser=True.'))

        return self.create_user(email, username, password, **extra_fields)


class User(AbstractUser):
    class Role(models.TextChoices):
        SUPER_ADMIN = 'SUPER_ADMIN', _('Super Admin')
        CONTENT_EDITOR = 'CONTENT_EDITOR', _('Content Editor')
        COMPETITION_MANAGER = 'COMPETITION_MANAGER', _('Competition Manager')
        COMMITTEE_MANAGER = 'COMMITTEE_MANAGER', _('Committee Manager')
        AUDITOR = 'AUDITOR', _('Viewer / Auditor')

    email = models.EmailField(_('email address'), unique=True)
    role = models.CharField(
        max_length=30,
        choices=Role.choices,
        default=Role.AUDITOR,
        help_text=_('Role assigns administrative access within GDFA Management Portal')
    )
    phone_number = models.CharField(max_length=20, blank=True)
    department = models.CharField(max_length=100, blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    objects = CustomUserManager()

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username']

    def __str__(self):
        return f"{self.username} ({self.get_role_display()})"

    @property
    def is_super_admin(self):
        return self.role == self.Role.SUPER_ADMIN or self.is_superuser

    @property
    def can_manage_content(self):
        return self.is_super_admin or self.role == self.Role.CONTENT_EDITOR

    @property
    def can_manage_competitions(self):
        return self.is_super_admin or self.role == self.Role.COMPETITION_MANAGER

    @property
    def can_manage_committee(self):
        return self.is_super_admin or self.role == self.Role.COMMITTEE_MANAGER

    @property
    def can_audit(self):
        return True


class SiteSetting(models.Model):
    association_name = models.CharField(max_length=200, default='Gwalior District Football Association')
    abbreviation = models.CharField(max_length=20, default='GDFA')
    tagline = models.CharField(max_length=255, default='Developing Grassroots & District Football Excellence')
    established_year = models.PositiveIntegerField(default=1952)
    registration_no = models.CharField(max_length=100, default='5591/06/2010')
    affiliated_to = models.CharField(max_length=255, default='Madhya Pradesh Football Association (MPFA) & AIFF')
    
    email = models.EmailField(blank=True, default='')
    phone = models.CharField(max_length=30, blank=True, default='')
    emergency_contact = models.CharField(max_length=30, blank=True, default='')
    office_address = models.TextField(blank=True, default='')
    office_hours = models.CharField(max_length=150, default='Monday – Saturday: 10:00 AM – 06:00 PM IST')
    
    facebook_url = models.URLField(blank=True, default='https://facebook.com/gdfagwalior')
    twitter_url = models.URLField(blank=True, default='https://twitter.com/gdfagwalior')
    instagram_url = models.URLField(blank=True, default='https://instagram.com/gdfagwalior')
    youtube_url = models.URLField(blank=True, default='https://youtube.com/@gdfagwalior')
    
    announcement_ticker = models.CharField(
        max_length=500,
        default='Registrations open for GDFA Gwalior Senior District League 2026. Sub-Junior Under-15 Trials to begin at LNUPE ground from next Monday.',
        help_text='Live banner ticker message displayed at the top of the website'
    )
    ticker_active = models.BooleanField(default=True)
    president_message = models.TextField(
        blank=True,
        default='Welcome to the official digital portal of the Gwalior District Football Association. GDFA remains committed to nurturing youth grassroots talent, developing accredited coaches and referees, and conducting premier football leagues across Gwalior district.'
    )
    secretary_message = models.TextField(
        blank=True,
        default='Through structured district leagues, school football initiatives, and transparent governance, GDFA strives to elevate Gwalior football to the state and national spotlight.'
    )
    
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = 'Site Setting'
        verbose_name_plural = 'Site Settings'

    def __str__(self):
        return f"{self.association_name} Settings (v{self.id})"


class AuditLog(models.Model):
    class Action(models.TextChoices):
        CREATE = 'CREATE', _('Created')
        UPDATE = 'UPDATE', _('Updated')
        DELETE = 'DELETE', _('Deleted')
        PUBLISH = 'PUBLISH', _('Published')
        UNPUBLISH = 'UNPUBLISH', _('Unpublished')
        FINALIZE_SCORE = 'FINALIZE_SCORE', _('Finalized Match Score')
        REVERT_SCORE = 'REVERT_SCORE', _('Reverted Match Score')
        STATUS_CHANGE = 'STATUS_CHANGE', _('Status Changed')
        LOGIN = 'LOGIN', _('Admin Login')

    actor = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='audit_logs')
    actor_email = models.EmailField(blank=True)
    action = models.CharField(max_length=30, choices=Action.choices)
    model_name = models.CharField(max_length=80)
    object_id = models.CharField(max_length=64, blank=True)
    object_repr = models.CharField(max_length=255, blank=True)
    ip_address = models.GenericIPAddressField(null=True, blank=True)
    changes = models.JSONField(default=dict, blank=True)
    timestamp = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-timestamp']
        indexes = [
            models.Index(fields=['-timestamp']),
            models.Index(fields=['model_name', 'action']),
        ]

    def __str__(self):
        return f"[{self.timestamp.strftime('%Y-%m-%d %H:%M')}] {self.actor_email or 'System'} - {self.action} on {self.model_name}: {self.object_repr}"


class PasswordResetOTP(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='reset_otps')
    otp_code = models.CharField(max_length=6)
    created_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField()
    is_used = models.BooleanField(default=False)
    attempts = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"OTP for {self.user.username} - Used: {self.is_used}"

    def is_valid(self):
        from django.utils import timezone
        return not self.is_used and timezone.now() <= self.expires_at and self.attempts < 5
