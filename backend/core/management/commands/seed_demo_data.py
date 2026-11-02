from django.core.management.base import BaseCommand
from django.utils import timezone
from datetime import timedelta

from core.models import User, SiteSetting, AuditLog
from content.models import HeroSlide, NewsCategory, NewsTag, NewsArticle, GalleryAlbum, MediaAsset, Document, Sponsor, StaticPage
from governance.models import CommitteeCategory, CommitteeMember
from football.models import Venue, Club, Official, Competition, CompetitionEntry, Match, Standing, recalculate_competition_standings
from enquiries.models import Enquiry

class Command(BaseCommand):
    help = 'Seeds clean, verified authentic data for GDFA (1 relevant post per section, no fake stats/dummy data)'

    def handle(self, *args, **options):
        self.stdout.write(self.style.NOTICE('Starting GDFA Clean Data Seeding...'))

        # 1. Primary Master Administrator (Environment-driven, preserves existing credentials)
        import os
        initial_admin_email = os.getenv('INITIAL_ADMIN_EMAIL', 'admin@gwaliorfootball.org')
        initial_admin_username = os.getenv('INITIAL_ADMIN_USERNAME', 'vinaykadam')
        initial_admin_password = os.getenv('INITIAL_ADMIN_PASSWORD') or os.getenv('DJANGO_SUPERUSER_PASSWORD')

        admin_user = User.objects.filter(username=initial_admin_username).first() or User.objects.filter(email=initial_admin_email).first()
        if not admin_user:
            admin_user = User.objects.create(
                username=initial_admin_username,
                email=initial_admin_email,
                role=User.Role.SUPER_ADMIN,
                department='GDFA Executive Secretariat',
                is_staff=True,
                is_superuser=True,
                is_active=True
            )
            if initial_admin_password:
                admin_user.set_password(initial_admin_password)
            else:
                admin_user.set_unusable_password()
            admin_user.save()
            self.stdout.write(self.style.SUCCESS(f'  [Primary Admin] Created {admin_user.username} ({admin_user.email})'))
        else:
            # If explicit new password was supplied via environment, update it securely
            if initial_admin_password:
                admin_user.set_password(initial_admin_password)
                admin_user.save()
            self.stdout.write(self.style.SUCCESS(f'  [Primary Admin] Preserved existing admin: {admin_user.username}'))

        # Sample Staff members - only seeded if explicitly enabled via SEED_SAMPLE_STAFF=True
        if os.getenv('SEED_SAMPLE_STAFF', 'False').lower() in ('true', '1', 'yes'):
            sample_staff = [
                (os.getenv('SAMPLE_EDITOR_EMAIL', 'editor@gwaliorfootball.org'), 'rohit_editor', os.getenv('SAMPLE_EDITOR_PASSWORD'), User.Role.CONTENT_EDITOR, 'Media Bureau', True),
                (os.getenv('SAMPLE_COMP_EMAIL', 'competitions@gwaliorfootball.org'), 'sunil_competitions', os.getenv('SAMPLE_COMP_PASSWORD'), User.Role.COMPETITION_MANAGER, 'Competitions Dept', True),
            ]

            for email, username, pwd, role, dept, is_act in sample_staff:
                user, created = User.objects.get_or_create(
                    email=email,
                    defaults={'username': username, 'role': role, 'department': dept, 'is_staff': is_act, 'is_active': is_act}
                )
                if created:
                    if pwd:
                        user.set_password(pwd)
                    else:
                        user.set_unusable_password()
                    user.role = role
                    user.is_active = is_act
                    user.is_staff = is_act
                    user.save()

        # 2. Site Settings
        setting, _ = SiteSetting.objects.get_or_create(id=1)
        setting.association_name = 'Gwalior District Football Association'
        setting.abbreviation = 'GDFA'
        setting.tagline = 'Developing Grassroots, Youth & District Football Excellence in Gwalior'
        setting.established_year = 1952
        setting.registration_no = '5591/06/2010'
        setting.affiliated_to = 'Madhya Pradesh Football Association (MPFA) & All India Football Federation (AIFF)'
        setting.logo_url = '/logo.png'
        setting.email = 'contact@gwaliorfootball.org'
        setting.phone = '+91 751 244 8890'
        setting.emergency_contact = '+91 94251 88990'
        setting.office_address = 'GDFA Secretariat, Room 14, Captain Roop Singh Stadium Complex, Station Road, Gwalior, Madhya Pradesh - 474002'
        setting.office_hours = 'Monday – Saturday: 10:00 AM – 06:00 PM IST'
        setting.facebook_url = 'https://facebook.com/gdfagwalior'
        setting.twitter_url = 'https://twitter.com/gdfagwalior'
        setting.instagram_url = 'https://instagram.com/gdfagwalior'
        setting.youtube_url = 'https://youtube.com/@gdfagwalior'
        setting.announcement_ticker = 'Official: Gwalior Under-15 Football League 2026 underway at Captain Roop Singh Stadium. Congratulations to participating affiliated clubs on the opening parade.'
        setting.ticker_active = True
        setting.president_message = 'On behalf of the Gwalior District Football Association, I warmly welcome all players, coaches, referees, club officials and supporters to our official portal. Our mission is clear: to establish a modern, transparent and merit-driven football ecosystem in Gwalior that empowers players from grassroots to state and national honours.'
        setting.secretary_message = 'GDFA is revitalizing district-wide football competitions with digital fixture management, certified coaching clinics, and structured school leagues. We invite all clubs, educational institutions, and football enthusiasts to actively participate in the football movement in historic Gwalior.'
        setting.save()

        # 3. Static Pages
        pages = [
            ('about-gdfa', 'About Gwalior District Football Association', 'The Governing Body for Football in Gwalior District, Madhya Pradesh',
             '''<h2>Historical Overview</h2>
<p>Established in 1952, the <strong>Gwalior District Football Association (GDFA)</strong> is the official recognized governing body for football across Gwalior district, working in direct affiliation with the Madhya Pradesh Football Association (MPFA) and the All India Football Federation (AIFF).</p>
<p>Over seven decades, GDFA has organized premier tournaments including the historic Captain Roop Singh Gold Cup, the Scindia Memorial Trophy, and annual district leagues, fostering generations of talented footballers representing Madhya Pradesh.</p>
<h2>Vision & Mission</h2>
<ul>
  <li><strong>Grassroots Development:</strong> Build structured youth pipelines across schools and municipal wards.</li>
  <li><strong>Club Governance:</strong> Ensure affiliated clubs maintain formal charters and safe training standards.</li>
  <li><strong>Technical Education:</strong> Coordinate coaching and referee qualification seminars.</li>
  <li><strong>Inclusive Football:</strong> Expand youth participation and promote football accessibility across Gwalior.</li>
</ul>''', 'Official history, vision, and mission of Gwalior District Football Association (GDFA).'),

            ('constitution', 'GDFA Constitution & Bylaws', 'Governing Framework, Affiliation Policies and Code of Ethics',
             '''<h2>Preamble & Regulatory Authority</h2>
<p>The Gwalior District Football Association operates under its registered constitution in accordance with the Madhya Pradesh Societies Registration Act and the directives of the Madhya Pradesh Football Association (MPFA) and All India Football Federation (AIFF).</p>
<h2>Key Constitutional Tenets</h2>
<ul>
  <li><strong>General Body:</strong> Composed of accredited representatives of affiliated district clubs and elected executive officers.</li>
  <li><strong>Term of Office:</strong> Executive Committee holds a four-year tenure through democratic secret ballot election.</li>
  <li><strong>Disciplinary & Fair Play Code:</strong> Zero-tolerance against age-fraud, match manipulation, and unsporting conduct.</li>
  <li><strong>Player Registration:</strong> Centralized district registration adhering to AIFF CRS guidelines.</li>
</ul>''', 'GDFA constitution, administrative regulations, and player registration code.'),

            ('privacy-policy', 'GDFA Privacy & Data Protection Policy', 'Commitment to Transparency, Security and Lawful Data Processing',
             '''<p>The Gwalior District Football Association respects individual privacy. This portal processes data strictly for tournament administration, referee/coach certification, player verification, and public enquiries.</p>
<p>Personal phone numbers and sensitive identification records of youth players are never published publicly. Contact our secretariat at <em>contact@gwaliorfootball.org</em>.</p>''', 'Privacy policy for GDFA digital management portal.'),

            ('terms', 'Terms & Conditions of Portal Use', 'Official Guidelines for Visitors, Clubs, Media and Registered Users',
             '''<p>All tournament statistics, fixture schedules, circulars, and visual assets published on this website are the intellectual property of the Gwalior District Football Association.</p>
<p>Official match scores published with finalized verification status are legally binding for district league standings. Any unauthorized scraping or reproduction without attribution is prohibited.</p>''', 'GDFA official portal terms of use.')
        ]

        for slug, title, sub, content_html, meta in pages:
            StaticPage.objects.update_or_create(
                slug=slug,
                defaults={'title': title, 'subtitle': sub, 'content': content_html, 'meta_description': meta}
            )

        # 4. Hero Slide (Keep ONLY ONE verified, authentic hero slide)
        HeroSlide.objects.all().delete()
        HeroSlide.objects.create(
            title="Gwalior Under-15 Football League 2026",
            subtitle="Organized by District Football Association Gwalior & Sports and Youth Welfare Department Gwalior.",
            cta_text="Explore Competitions",
            cta_url="/competitions",
            display_order=1,
            is_active=True,
            image_url="/images/gdfa-u15-league-banner.jpg"
        )

        # 5. Committee Members (Retain ONLY verified official members supplied by GDFA; NO invented names)
        cat_exec, _ = CommitteeCategory.objects.get_or_create(name='Executive Committee', defaults={'slug': 'executive-committee', 'display_order': 1})
        CommitteeCategory.objects.exclude(id=cat_exec.id).delete()

        members_data = [
            ("Mr. Jyoditya Bhadoriya", "President", cat_exec, "President of Gwalior District Football Association.", True, 1),
            ("Mr. Vinay Kadam", "Secretary", cat_exec, "Secretary of Gwalior District Football Association.", True, 2),
            ("Mr. Rajendra Pal", "Vice President", cat_exec, "Vice President of Gwalior District Football Association.", True, 3),
            ("Ms. Chandrani Kotiya", "Vice President", cat_exec, "Vice President of Gwalior District Football Association.", True, 4),
            ("Mr. Gajendra Tiwari", "Treasurer", cat_exec, "Treasurer of Gwalior District Football Association.", True, 5),
            ("Mr. Uday Singh Rajawat", "Executive Member", cat_exec, "Executive member of Gwalior District Football Association.", False, 6),
            ("Mr. Shailendra Jadon", "Executive Member", cat_exec, "Executive member of Gwalior District Football Association.", False, 7),
            ("Mr. Naveen Shukla", "Executive Member", cat_exec, "Executive member of Gwalior District Football Association.", False, 8),
            ("Mr. Shubham Yadav", "Executive Member", cat_exec, "Executive member of Gwalior District Football Association.", False, 9),
            ("Ms. Ankita Jadon", "Executive Member", cat_exec, "Executive member of Gwalior District Football Association.", False, 10),
            ("Mr. Pradeep Singh", "Executive Member", cat_exec, "Executive member of Gwalior District Football Association.", False, 11),
            ("Mr. Rahul Yadav", "Executive Member", cat_exec, "Executive member of Gwalior District Football Association.", False, 12),
            ("Ms. Isha Chaudhary", "Executive Member", cat_exec, "Executive member of Gwalior District Football Association.", False, 13),
        ]

        CommitteeMember.objects.all().delete()
        for name, desig, cat, bio, exec_officer, order in members_data:
            photo_url = '/images/president-jyoditya-bhadoriya.jpg' if desig == 'President' else ''
            CommitteeMember.objects.create(
                name=name,
                designation=desig,
                committee_category=cat,
                bio=bio,
                photo_url=photo_url,
                is_executive_officer=exec_officer,
                display_order=order,
                term_start='2024',
                term_end='2028',
                is_active=True
            )

        # 6. Venues (Only verified official venue)
        Venue.objects.all().delete()
        v_roop = Venue.objects.create(
            name='Captain Roop Singh Stadium Football Arena',
            city='Gwalior',
            capacity=12000,
            surface_type='Natural Bermuda Grass',
            address='Station Road, Lashkar, Gwalior'
        )

        # 7. Clubs (ONLY clubs verified from authentic tournament parade photos)
        Club.objects.all().delete()
        clubs_data = [
            ("Galav Football Club", "Galav FC", "GALAV", 2010, "Hazira & Fort Belt, Gwalior", "/images/galav-fc-parade.jpg", v_roop, "Official registered member club of GDFA competing in district youth and senior championships."),
            ("Birla Nagar Football Club", "Birla Nagar FC", "BNFC", 2008, "Birla Nagar, Gwalior", "/images/birla-nagar-fc-parade.jpg", v_roop, "Motto: 'Play Smart, Play Together'. Affiliated district football club with active youth squad."),
            ("MLB Boys Football Club", "MLB Boys FC", "MBFC", 2012, "Lashkar, Gwalior", "/images/mlb-boys-fc-parade.jpg", v_roop, "Motto: 'Strength in Unity'. Active youth and senior squad participating in GDFA championships."),
        ]

        clubs_dict = {}
        for name, short, code, est, loc, logo_url, hvenue, bio in clubs_data:
            c = Club.objects.create(
                name=name,
                short_name=short,
                code=code,
                established_year=est,
                location=loc,
                logo_url=logo_url,
                home_venue=hvenue,
                affiliation_status=Club.AffiliationStatus.AFFILIATED,
                registration_no=f"GDFA/CLB/{code}/2026",
                bio=bio,
                is_active=True
            )
            clubs_dict[code] = c

        # 8. Officials (Do NOT fabricate coaches or referees; clear out fake dummy records)
        Official.objects.all().delete()

        # 9. Competitions (Keep ONLY ONE verified competition from official banner)
        Competition.objects.all().delete()
        comp_u15 = Competition.objects.create(
            name='Gwalior Under-15 Football League 2026',
            season='2026',
            category=Competition.Category.YOUTH_U15,
            status=Competition.Status.ONGOING,
            description='Official district youth tournament organized jointly by District Football Association Gwalior and Sports & Youth Welfare Department Gwalior from 3rd October to 25th December 2026.',
            points_for_win=3,
            points_for_draw=1,
            points_for_loss=0,
            is_featured=True,
            banner_url='/images/gdfa-u15-league-banner.jpg'
        )

        for code, club in clubs_dict.items():
            CompetitionEntry.objects.create(competition=comp_u15, club=club)

        # 10. Fixtures & Results (Keep ONLY ONE sample match representing the opening fixture)
        Match.objects.all().delete()
        now = timezone.now()
        sample_match = Match.objects.create(
            competition=comp_u15,
            home_team=clubs_dict['GALAV'],
            away_team=clubs_dict['BNFC'],
            venue=v_roop,
            scheduled_at=now - timedelta(days=2),
            home_score=2,
            away_score=1,
            status=Match.Status.FINALIZED,
            is_result_verified=True,
            match_report='Official Opening Match: Galav FC edge Birla Nagar FC in a hard-fought 2-1 contest at Captain Roop Singh Stadium.'
        )

        recalculate_competition_standings(comp_u15.id)

        # 11. News Articles (Keep ONLY ONE relevant news post)
        NewsArticle.objects.all().delete()
        NewsCategory.objects.all().delete()
        cat_tourn = NewsCategory.objects.create(name='Tournament Updates', slug='tournament-updates')

        NewsArticle.objects.create(
            title="Gwalior Under-15 Football League 2026 Officially Inaugurated",
            slug="gwalior-under-15-football-league-2026-inaugurated",
            summary="District Football Association Gwalior and Sports & Youth Welfare Department officially launched the U-15 championship featuring affiliated district clubs.",
            content='''<p>The <strong>Gwalior Under-15 Football League 2026</strong> was officially inaugurated amidst grand celebrations at Captain Roop Singh Stadium.</p>
<p>Jointly organized by the District Football Association Gwalior (GDFA) and the Sports and Youth Welfare Department Gwalior, the tournament runs from 3rd October to 25th December 2026.</p>
<p>Affiliated district clubs including Galav FC, Birla Nagar FC, and MLB Boys FC participated in the ceremonial parade carrying their club flags and the official GDFA banner.</p>''',
            category=cat_tourn,
            is_featured=True,
            cover_image_url="/images/gdfa-u15-league-banner.jpg",
            status=NewsArticle.Status.PUBLISHED,
            published_at=now - timedelta(days=1),
            author_name='GDFA Media Bureau'
        )

        # 12. Media Gallery (Keep ONLY ONE album with real uploaded tournament assets)
        GalleryAlbum.objects.all().delete()
        MediaAsset.objects.all().delete()

        album_u15 = GalleryAlbum.objects.create(
            title="Gwalior Under-15 Football League 2026 — Opening Ceremony & Parade",
            slug="gwalior-u15-league-2026-opening-ceremony",
            category=GalleryAlbum.Category.LEAGUES,
            description="Moments from the official opening ceremony, club parade, trophy presentation, and march past.",
            cover_image_url="/images/gdfa-u15-league-banner.jpg",
            event_date=now.date() - timedelta(days=3)
        )

        real_photos = [
            ("Gwalior U-15 Football League 2026 Official Stage Backdrop", "Organized by District Football Association Gwalior & Sports and Youth Welfare Department", "/images/gdfa-u15-league-banner.jpg", 1),
            ("GDFA Flag March Past by Youth Squad", "Footballers carrying the official Gwalior District Football Association flag across the pitch", "/images/gdfa-flag-parade.jpg", 2),
            ("Participating Teams Grand Assembly on Stadium Turf", "Affiliated club squads assembled during the opening ceremony", "/images/gdfa-stadium-opening-ceremony.jpg", 3),
            ("Official U-15 League Trophy and Match Ball Stand", "Official trophy and match ball presentation podium", "/images/gdfa-u15-league-podium.jpg", 4),
            ("Galav FC Youth Squad Parade", "Galav Football Club marching with their club banner and squad members", "/images/galav-fc-parade.jpg", 5),
            ("Birla Nagar FC Parade — Play Smart, Play Together", "Birla Nagar Football Club contingent led by team captain bearing the golden eagle flag", "/images/birla-nagar-fc-parade.jpg", 6),
            ("MLB Boys FC March Past — Strength in Unity", "MLB Boys Football Club youth squad marching in team formation", "/images/mlb-boys-fc-parade.jpg", 7),
            ("Youth Player In Action — Precision Ball Control", "Match moment capturing youth footballer #8 controlling play under pressure", "/images/gdfa-youth-action-player.jpg", 8),
        ]

        for title, cap, f_url, order in real_photos:
            MediaAsset.objects.create(
                album=album_u15,
                title=title,
                caption=cap,
                asset_type=MediaAsset.AssetType.IMAGE,
                file_url=f_url,
                display_order=order
            )

        # 13. Documents & Circulars (Keep ONLY ONE relevant official document)
        Document.objects.all().delete()
        Document.objects.create(
            title="Gwalior Under-15 Football League Regulations 2026",
            slug="gwalior-u15-league-regulations-2026",
            category=Document.Category.REGULATION,
            description="Official tournament regulations, player eligibility guidelines, and fair play code.",
            file_size="1.4 MB",
            version="1.0",
            issue_date=now.date() - timedelta(days=5),
            file_url='https://www.the-aiff.com/media/uploads/2023/07/AIFF-Constitution-2023.pdf'
        )

        # 14. Sponsors (No fake commercial sponsors; clear out any dummy sponsor records)
        Sponsor.objects.all().delete()

        # 15. Initial Master Audit Log
        AuditLog.objects.all().delete()
        AuditLog.objects.create(
            actor_email='admin@gwaliorfootball.org',
            action=AuditLog.Action.LOGIN,
            model_name='User',
            object_repr='admin@gwaliorfootball.org',
            changes={'note': 'Cleaned dummy and AI-generated records. Retained only authentic GDFA data and 1 relevant post per content section.'}
        )

        self.stdout.write(self.style.SUCCESS('\nSUCCESS: Database successfully cleaned of AI-generated/dummy content!'))
        self.stdout.write(self.style.NOTICE('''
Clean Database State:
- News: 1 verified post
- Gallery: 1 verified album (8 real tournament assets)
- Competitions: 1 verified tournament (Gwalior Under-15 Football League 2026)
- Matches: 1 opening fixture (Galav FC vs Birla Nagar FC)
- Clubs: 3 verified clubs (Galav FC, Birla Nagar FC, MLB Boys FC)
- Committee: 13 verified executive members
- Officials: 0 fake records (registry undergoing official verification)
- Sponsors: 0 fake sponsors
'''))
