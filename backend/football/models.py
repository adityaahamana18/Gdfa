from django.db import models, transaction
from django.utils.text import slugify
from django.utils import timezone
from django.utils.translation import gettext_lazy as _

class Venue(models.Model):
    name = models.CharField(max_length=150)
    city = models.CharField(max_length=100, default='Gwalior')
    address = models.TextField(blank=True)
    capacity = models.PositiveIntegerField(default=5000)
    surface_type = models.CharField(max_length=50, default='Natural Grass')
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.name}, {self.city}"


class Club(models.Model):
    class AffiliationStatus(models.TextChoices):
        AFFILIATED = 'AFFILIATED', _('Fully Affiliated')
        PROVISIONAL = 'PROVISIONAL', _('Provisional Affiliation')
        PENDING = 'PENDING', _('Renewal Pending')
        EXPIRED = 'EXPIRED', _('Expired / Inactive')

    name = models.CharField(max_length=150, unique=True)
    short_name = models.CharField(max_length=60, blank=True)
    code = models.CharField(max_length=10, blank=True, help_text='3-4 letter acronym (e.g. GWFC)')
    established_year = models.PositiveIntegerField(default=2010)
    location = models.CharField(max_length=120, default='Gwalior')
    president_name = models.CharField(max_length=120, blank=True)
    secretary_name = models.CharField(max_length=120, blank=True)
    contact_email = models.EmailField(blank=True)
    contact_phone = models.CharField(max_length=30, blank=True)
    website_url = models.URLField(blank=True)
    logo = models.ImageField(upload_to='clubs/logos/', blank=True, null=True)
    logo_url = models.TextField(blank=True, help_text='Static URL, CDN link, or permanent base64 data URI')
    affiliation_status = models.CharField(
        max_length=20,
        choices=AffiliationStatus.choices,
        default=AffiliationStatus.AFFILIATED
    )
    registration_no = models.CharField(max_length=80, blank=True)
    home_venue = models.ForeignKey(Venue, on_delete=models.SET_NULL, null=True, blank=True, related_name='clubs')
    bio = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['name']

    def __str__(self):
        return f"{self.name} ({self.get_affiliation_status_display()})"

    def save(self, *args, **kwargs):
        # Automatically persist uploaded logo files into logo_url as base64 data URI
        # so they survive ephemeral container restarts on cloud hosts (Render, Heroku, etc.)
        if self.logo and not (self.logo_url and self.logo_url.startswith('data:')):
            try:
                import base64
                self.logo.seek(0)
                content = self.logo.read()
                if content:
                    b64 = base64.b64encode(content).decode('utf-8')
                    name = (self.logo.name or '').lower()
                    mime = 'image/jpeg'
                    if name.endswith('.png'):
                        mime = 'image/png'
                    elif name.endswith('.webp'):
                        mime = 'image/webp'
                    elif name.endswith('.svg'):
                        mime = 'image/svg+xml'
                    self.logo_url = f"data:{mime};base64,{b64}"
            except Exception:
                pass
        super().save(*args, **kwargs)

    @property
    def effective_logo(self):
        if self.logo_url:
            return self.logo_url
        if self.logo:
            return self.logo.url
        return '/placeholder-club.png'


class Official(models.Model):
    class Role(models.TextChoices):
        COACH = 'COACH', _('Accredited Coach')
        REFEREE = 'REFEREE', _('Match Official / Referee')

    name = models.CharField(max_length=150)
    role = models.CharField(max_length=20, choices=Role.choices, default=Role.COACH)
    qualification_level = models.CharField(max_length=100, help_text="e.g. AIFF 'D' License, AFC 'C', Cat 3 Referee")
    registration_number = models.CharField(max_length=80, blank=True)
    contact_email = models.EmailField(blank=True)
    bio = models.TextField(blank=True)
    photo = models.ImageField(upload_to='officials/', blank=True, null=True)
    photo_url = models.TextField(blank=True, help_text='Static URL, CDN link, or permanent base64 data URI')
    is_public_authorized = models.BooleanField(
        default=True,
        help_text='Only authorized public profiles are returned in public API responses'
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['role', 'name']

    def __str__(self):
        return f"{self.name} [{self.get_role_display()} - {self.qualification_level}]"

    def save(self, *args, **kwargs):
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


class Competition(models.Model):
    class Category(models.TextChoices):
        SENIOR_MEN = 'SENIOR_MEN', _('Senior Men Division')
        WOMEN = 'WOMEN', _('Women Division')
        YOUTH_U19 = 'YOUTH_U19', _('Youth Under-19')
        YOUTH_U15 = 'YOUTH_U15', _('Sub-Junior Under-15')
        DISTRICT_CUP = 'DISTRICT_CUP', _('District Knockout Cup')
        INTER_SCHOOL = 'INTER_SCHOOL', _('Inter-School Football Trophy')

    class Status(models.TextChoices):
        UPCOMING = 'UPCOMING', _('Upcoming')
        ONGOING = 'ONGOING', _('Ongoing / Live')
        COMPLETED = 'COMPLETED', _('Completed / Concluded')

    name = models.CharField(max_length=180)
    slug = models.SlugField(max_length=200, unique=True, blank=True)
    season = models.CharField(max_length=20, default='2025-26')
    category = models.CharField(max_length=30, choices=Category.choices, default=Category.SENIOR_MEN)
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.ONGOING)
    description = models.TextField(blank=True)
    banner_image = models.ImageField(upload_to='competitions/', blank=True, null=True)
    banner_url = models.URLField(blank=True)
    points_for_win = models.PositiveSmallIntegerField(default=3)
    points_for_draw = models.PositiveSmallIntegerField(default=1)
    points_for_loss = models.PositiveSmallIntegerField(default=0)
    is_featured = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-season', 'name']

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(f"{self.name}-{self.season}")
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.name} ({self.season}) [{self.get_status_display()}]"


class CompetitionEntry(models.Model):
    competition = models.ForeignKey(Competition, on_delete=models.CASCADE, related_name='entries')
    club = models.ForeignKey(Club, on_delete=models.CASCADE, related_name='competition_participations')
    group_name = models.CharField(max_length=50, blank=True, default='')

    class Meta:
        verbose_name_plural = 'Competition Entries'
        unique_together = ('competition', 'club')

    def __str__(self):
        return f"{self.club.name} in {self.competition.name}"


class Match(models.Model):
    class Status(models.TextChoices):
        UPCOMING = 'UPCOMING', _('Upcoming')
        LIVE = 'LIVE', _('Live in Progress')
        FINALIZED = 'FINALIZED', _('Final Result')
        POSTPONED = 'POSTPONED', _('Postponed')
        CANCELLED = 'CANCELLED', _('Cancelled')

    competition = models.ForeignKey(Competition, on_delete=models.CASCADE, related_name='matches')
    round_name = models.CharField(max_length=100, default='Matchday 1')
    home_team = models.ForeignKey(Club, on_delete=models.CASCADE, related_name='home_matches')
    away_team = models.ForeignKey(Club, on_delete=models.CASCADE, related_name='away_matches')
    venue = models.ForeignKey(Venue, on_delete=models.SET_NULL, null=True, related_name='matches')
    scheduled_at = models.DateTimeField(default=timezone.now)
    
    home_score = models.IntegerField(default=0)
    away_score = models.IntegerField(default=0)
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.UPCOMING)
    is_result_verified = models.BooleanField(
        default=False,
        help_text='Only verified final results are officially published and computed in standings'
    )
    match_report = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name_plural = 'Matches'
        ordering = ['scheduled_at']
        indexes = [
            models.Index(fields=['competition', 'status', 'scheduled_at']),
        ]

    def clean(self):
        from django.core.exceptions import ValidationError
        if self.home_team_id and self.away_team_id and self.home_team_id == self.away_team_id:
            raise ValidationError(_('A team cannot play against itself.'))

    def __str__(self):
        return f"{self.home_team.name} vs {self.away_team.name} ({self.competition.name})"


class Standing(models.Model):
    competition = models.ForeignKey(Competition, on_delete=models.CASCADE, related_name='standings')
    club = models.ForeignKey(Club, on_delete=models.CASCADE, related_name='standings')
    position = models.PositiveSmallIntegerField(default=1)
    played = models.PositiveSmallIntegerField(default=0)
    won = models.PositiveSmallIntegerField(default=0)
    drawn = models.PositiveSmallIntegerField(default=0)
    lost = models.PositiveSmallIntegerField(default=0)
    goals_for = models.PositiveSmallIntegerField(default=0)
    goals_against = models.PositiveSmallIntegerField(default=0)
    goal_difference = models.IntegerField(default=0)
    points = models.IntegerField(default=0)
    form = models.CharField(max_length=20, default='', blank=True, help_text="e.g. W,D,L,W,W")
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['position', '-points', '-goal_difference', '-goals_for']
        unique_together = ('competition', 'club')

    def __str__(self):
        return f"#{self.position} {self.club.name} - {self.points} pts ({self.competition.name})"


def recalculate_competition_standings(competition_id):
    """
    Atomic recalculation of competition standings strictly from verified finalized match results.
    Prevents draft/unverified match results from polluting official rankings.
    """
    with transaction.atomic():
        try:
            competition = Competition.objects.get(pk=competition_id)
        except Competition.DoesNotExist:
            return

        entries = CompetitionEntry.objects.filter(competition=competition).select_related('club')
        
        # Initialize stats for each registered team
        table = {}
        for entry in entries:
            table[entry.club.id] = {
                'club': entry.club,
                'played': 0,
                'won': 0,
                'drawn': 0,
                'lost': 0,
                'gf': 0,
                'ga': 0,
                'gd': 0,
                'pts': 0,
                'form_list': []
            }

        # Query all official verified finalized matches
        verified_matches = Match.objects.filter(
            competition=competition,
            status=Match.Status.FINALIZED,
            is_result_verified=True
        ).order_by('scheduled_at')

        for m in verified_matches:
            hid = m.home_team_id
            aid = m.away_team_id

            if hid not in table:
                table[hid] = {'club': m.home_team, 'played': 0, 'won': 0, 'drawn': 0, 'lost': 0, 'gf': 0, 'ga': 0, 'gd': 0, 'pts': 0, 'form_list': []}
            if aid not in table:
                table[aid] = {'club': m.away_team, 'played': 0, 'won': 0, 'drawn': 0, 'lost': 0, 'gf': 0, 'ga': 0, 'gd': 0, 'pts': 0, 'form_list': []}

            table[hid]['played'] += 1
            table[aid]['played'] += 1

            table[hid]['gf'] += m.home_score
            table[hid]['ga'] += m.away_score
            table[aid]['gf'] += m.away_score
            table[aid]['ga'] += m.home_score

            if m.home_score > m.away_score:
                table[hid]['won'] += 1
                table[hid]['pts'] += competition.points_for_win
                table[hid]['form_list'].append('W')

                table[aid]['lost'] += 1
                table[aid]['pts'] += competition.points_for_loss
                table[aid]['form_list'].append('L')
            elif m.home_score < m.away_score:
                table[aid]['won'] += 1
                table[aid]['pts'] += competition.points_for_win
                table[aid]['form_list'].append('W')

                table[hid]['lost'] += 1
                table[hid]['pts'] += competition.points_for_loss
                table[hid]['form_list'].append('L')
            else:
                table[hid]['drawn'] += 1
                table[hid]['pts'] += competition.points_for_draw
                table[hid]['form_list'].append('D')

                table[aid]['drawn'] += 1
                table[aid]['pts'] += competition.points_for_draw
                table[aid]['form_list'].append('D')

        # Compute goal differences
        for row in table.values():
            row['gd'] = row['gf'] - row['ga']
            # Last 5 matches for form
            row['form'] = ','.join(row['form_list'][-5:])

        # Sort: points desc, gd desc, gf desc, name asc
        sorted_rows = sorted(
            table.values(),
            key=lambda x: (x['pts'], x['gd'], x['gf'], -(len(x['club'].name))),
            reverse=True
        )

        # Upsert into Standing table
        for idx, row in enumerate(sorted_rows, start=1):
            Standing.objects.update_or_create(
                competition=competition,
                club=row['club'],
                defaults={
                    'position': idx,
                    'played': row['played'],
                    'won': row['won'],
                    'drawn': row['drawn'],
                    'lost': row['lost'],
                    'goals_for': row['gf'],
                    'goals_against': row['ga'],
                    'goal_difference': row['gd'],
                    'points': row['pts'],
                    'form': row['form'],
                }
            )
