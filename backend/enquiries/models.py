from django.db import models
from django.utils.translation import gettext_lazy as _

class Enquiry(models.Model):
    class EnquiryType(models.TextChoices):
        CLUB_AFFILIATION = 'CLUB_AFFILIATION', _('Club Affiliation & Accreditation')
        TOURNAMENT_ENTRY = 'TOURNAMENT_ENTRY', _('Tournament / League Entry')
        TRIALS_REGISTRATION = 'TRIALS_REGISTRATION', _('Talent Hunt & Youth Trials')
        COACH_REFEREE = 'COACH_REFEREE', _('Coach / Referee Course Registration')
        VOLUNTEER = 'VOLUNTEER', _('Volunteer & Match Day Support')
        GENERAL_CONTACT = 'GENERAL_CONTACT', _('General Contact & Query')

    class Status(models.TextChoices):
        PENDING = 'PENDING', _('Pending Review')
        REVIEWED = 'REVIEWED', _('Under Review / In Progress')
        RESOLVED = 'RESOLVED', _('Resolved / Processed')
        ARCHIVED = 'ARCHIVED', _('Archived')

    enquiry_type = models.CharField(max_length=30, choices=EnquiryType.choices, default=EnquiryType.GENERAL_CONTACT)
    full_name = models.CharField(max_length=150)
    email = models.EmailField()
    phone = models.CharField(max_length=30)
    club_or_organization = models.CharField(max_length=150, blank=True)
    subject = models.CharField(max_length=200, blank=True)
    message = models.TextField()
    
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.PENDING)
    admin_notes = models.TextField(blank=True, help_text='Internal notes added by GDFA administrative staff')
    ip_address = models.GenericIPAddressField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name_plural = 'Enquiries'
        ordering = ['-created_at']

    def __str__(self):
        return f"[{self.get_enquiry_type_display()}] {self.full_name} ({self.get_status_display()})"
