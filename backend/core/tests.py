from django.test import TestCase
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APIClient
from core.models import User, SiteSetting, AuditLog
from content.models import NewsArticle, NewsCategory
from football.models import Competition, Club, Venue, Match, Standing, recalculate_competition_standings
from enquiries.models import Enquiry

class GDFASystemTests(TestCase):
    def setUp(self):
        self.client = APIClient()

        # Users with distinct roles
        self.superadmin = User.objects.create_superuser(
            email='admin@test.org', username='admin', password='Password123!', role=User.Role.SUPER_ADMIN
        )
        self.editor = User.objects.create_user(
            email='editor@test.org', username='editor', password='Password123!', role=User.Role.CONTENT_EDITOR
        )
        self.comp_manager = User.objects.create_user(
            email='comp@test.org', username='comp', password='Password123!', role=User.Role.COMPETITION_MANAGER
        )
        self.auditor = User.objects.create_user(
            email='auditor@test.org', username='auditor', password='Password123!', role=User.Role.AUDITOR
        )

        # Basic infrastructure
        self.venue = Venue.objects.create(name='Test Stadium', city='Gwalior')
        self.club_a = Club.objects.create(name='Club Alpha', short_name='Alpha', code='CLA')
        self.club_b = Club.objects.create(name='Club Beta', short_name='Beta', code='CLB')

        self.competition = Competition.objects.create(
            name='Test District Cup',
            season='2026',
            status=Competition.Status.ONGOING,
            points_for_win=3,
            points_for_draw=1,
            points_for_loss=0
        )

    def test_auth_login_success_and_failure(self):
        # Invalid credentials
        res = self.client.post(reverse('auth-login'), {'email': 'admin@test.org', 'password': 'WrongPassword'})
        self.assertEqual(res.status_code, status.HTTP_401_UNAUTHORIZED)

        # Valid credentials
        res = self.client.post(reverse('auth-login'), {'email': 'admin@test.org', 'password': 'Password123!'})
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertIn('token', res.data)
        self.assertEqual(res.data['user']['role'], User.Role.SUPER_ADMIN)

    def test_public_cannot_create_news_or_competitions(self):
        # Anonymous user cannot create news
        res = self.client.post('/api/news/', {'title': 'Hack News', 'summary': 'Summary', 'content': 'Content'})
        self.assertEqual(res.status_code, status.HTTP_401_UNAUTHORIZED)

        # Anonymous user cannot create match
        res = self.client.post('/api/matches/', {'competition': self.competition.id, 'home_team': self.club_a.id, 'away_team': self.club_b.id})
        self.assertEqual(res.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_role_based_permissions(self):
        # Editor CANNOT create matches
        self.client.force_authenticate(user=self.editor)
        res = self.client.post('/api/matches/', {'competition': self.competition.id, 'home_team': self.club_a.id, 'away_team': self.club_b.id})
        self.assertEqual(res.status_code, status.HTTP_403_FORBIDDEN)

        # Editor CAN create news
        cat = NewsCategory.objects.create(name='Test Cat')
        res = self.client.post('/api/news/', {
            'title': 'New Stadium Built',
            'summary': 'New stadium in Gwalior',
            'content': '<p>Full content</p>',
            'category': cat.id
        })
        self.assertEqual(res.status_code, status.HTTP_201_CREATED)

        # Competition manager CAN create matches
        self.client.force_authenticate(user=self.comp_manager)
        res = self.client.post('/api/matches/', {
            'competition': self.competition.id,
            'home_team': self.club_a.id,
            'away_team': self.club_b.id,
            'venue': self.venue.id
        })
        self.assertEqual(res.status_code, status.HTTP_201_CREATED)

    def test_match_score_finalization_recalculates_standings(self):
        # Create match
        match = Match.objects.create(
            competition=self.competition,
            home_team=self.club_a,
            away_team=self.club_b,
            venue=self.venue,
            home_score=0,
            away_score=0,
            status=Match.Status.UPCOMING
        )

        self.client.force_authenticate(user=self.comp_manager)

        # Record final score: Club Alpha wins 3 - 1
        res = self.client.post(f'/api/matches/{match.id}/record_score/', {
            'home_score': 3,
            'away_score': 1,
            'finalize': True,
            'match_report': 'Spectacular victory for Club Alpha.'
        })
        self.assertEqual(res.status_code, status.HTTP_200_OK)

        # Check that standings exist and reflect the points
        standing_a = Standing.objects.get(competition=self.competition, club=self.club_a)
        standing_b = Standing.objects.get(competition=self.competition, club=self.club_b)

        self.assertEqual(standing_a.position, 1)
        self.assertEqual(standing_a.played, 1)
        self.assertEqual(standing_a.won, 1)
        self.assertEqual(standing_a.points, 3)
        self.assertEqual(standing_a.goal_difference, 2)

        self.assertEqual(standing_b.position, 2)
        self.assertEqual(standing_b.played, 1)
        self.assertEqual(standing_b.lost, 1)
        self.assertEqual(standing_b.points, 0)
        self.assertEqual(standing_b.goal_difference, -2)

        # Verify audit log was created
        log = AuditLog.objects.filter(model_name='Match', action=AuditLog.Action.FINALIZE_SCORE).first()
        self.assertIsNotNone(log)
        self.assertEqual(log.actor, self.comp_manager)

    def test_draft_news_isolation_from_public(self):
        # Create draft news article
        article = NewsArticle.objects.create(
            title='Confidential Internal Memo',
            summary='Draft summary',
            content='Internal notes',
            status=NewsArticle.Status.DRAFT
        )

        # Public list
        self.client.force_authenticate(user=None)
        res = self.client.get('/api/news/')
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        slugs = [item['slug'] for item in res.data['results']]
        self.assertNotIn(article.slug, slugs)

        # Authenticated editor sees the draft
        self.client.force_authenticate(user=self.editor)
        res = self.client.get('/api/news/')
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        slugs = [item['slug'] for item in res.data['results']]
        self.assertIn(article.slug, slugs)

    def test_enquiry_spam_protection(self):
        # Honest enquiry passes
        res = self.client.post('/api/enquiries/', {
            'enquiry_type': Enquiry.EnquiryType.GENERAL_CONTACT,
            'full_name': 'Ramesh Kumar',
            'email': 'ramesh@example.com',
            'phone': '+91 9826112233',
            'message': 'Query regarding upcoming season tickets'
        })
        self.assertEqual(res.status_code, status.HTTP_201_CREATED)

        # Honeypot filled triggers spam rejection
        res = self.client.post('/api/enquiries/', {
            'enquiry_type': Enquiry.EnquiryType.GENERAL_CONTACT,
            'full_name': 'Spambot',
            'email': 'bot@spam.com',
            'phone': '1234567890',
            'message': 'Buy cheap watches',
            'honeypot': 'I am a spambot filling hidden fields'
        })
        self.assertEqual(res.status_code, status.HTTP_400_BAD_REQUEST)
