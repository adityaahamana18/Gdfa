from rest_framework import serializers
from .models import Venue, Club, Official, Competition, CompetitionEntry, Match, Standing

class VenueSerializer(serializers.ModelSerializer):
    class Meta:
        model = Venue
        fields = '__all__'


class ClubListSerializer(serializers.ModelSerializer):
    effective_logo = serializers.ReadOnlyField()
    affiliation_status_display = serializers.CharField(source='get_affiliation_status_display', read_only=True)
    home_venue_name = serializers.CharField(source='home_venue.name', read_only=True)

    class Meta:
        model = Club
        fields = [
            'id', 'name', 'short_name', 'code', 'established_year', 'location',
            'logo', 'logo_url', 'effective_logo', 'affiliation_status',
            'affiliation_status_display', 'home_venue', 'home_venue_name', 'is_active'
        ]


class ClubDetailSerializer(serializers.ModelSerializer):
    effective_logo = serializers.ReadOnlyField()
    affiliation_status_display = serializers.CharField(source='get_affiliation_status_display', read_only=True)
    home_venue_name = serializers.CharField(source='home_venue.name', read_only=True)

    class Meta:
        model = Club
        fields = '__all__'


class OfficialSerializer(serializers.ModelSerializer):
    effective_photo = serializers.ReadOnlyField()
    role_display = serializers.CharField(source='get_role_display', read_only=True)

    class Meta:
        model = Official
        fields = '__all__'


class CompetitionEntrySerializer(serializers.ModelSerializer):
    club_name = serializers.CharField(source='club.name', read_only=True)
    club_logo = serializers.CharField(source='club.effective_logo', read_only=True)
    club_short = serializers.CharField(source='club.short_name', read_only=True)

    class Meta:
        model = CompetitionEntry
        fields = ['id', 'competition', 'club', 'club_name', 'club_logo', 'club_short', 'group_name']


class MatchSerializer(serializers.ModelSerializer):
    home_team_name = serializers.CharField(source='home_team.name', read_only=True)
    home_team_short = serializers.CharField(source='home_team.short_name', read_only=True)
    home_team_logo = serializers.CharField(source='home_team.effective_logo', read_only=True)
    
    away_team_name = serializers.CharField(source='away_team.name', read_only=True)
    away_team_short = serializers.CharField(source='away_team.short_name', read_only=True)
    away_team_logo = serializers.CharField(source='away_team.effective_logo', read_only=True)

    venue_name = serializers.CharField(source='venue.name', read_only=True)
    venue_city = serializers.CharField(source='venue.city', read_only=True)
    competition_name = serializers.CharField(source='competition.name', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)

    class Meta:
        model = Match
        fields = '__all__'


class StandingSerializer(serializers.ModelSerializer):
    club_name = serializers.CharField(source='club.name', read_only=True)
    club_short = serializers.CharField(source='club.short_name', read_only=True)
    club_logo = serializers.CharField(source='club.effective_logo', read_only=True)

    class Meta:
        model = Standing
        fields = '__all__'


class CompetitionSerializer(serializers.ModelSerializer):
    category_display = serializers.CharField(source='get_category_display', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    entries_count = serializers.IntegerField(source='entries.count', read_only=True)

    class Meta:
        model = Competition
        fields = '__all__'

