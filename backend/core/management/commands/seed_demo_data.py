from django.core.management.base import BaseCommand
from django.utils import timezone
from datetime import timedelta

from core.models import User, SiteSetting, AuditLog
from content.models import HeroSlide, NewsCategory, NewsTag, NewsArticle, GalleryAlbum, MediaAsset, Document, Sponsor, StaticPage
from governance.models import CommitteeCategory, CommitteeMember
from football.models import Venue, Club, Official, Competition, CompetitionEntry, Match, Standing, recalculate_competition_standings
from enquiries.models import Enquiry

class Command(BaseCommand):
    help = 'Seeds production-grade demo data for Gwalior District Football Association with Single Primary Admin'

    def handle(self, *args, **options):
        self.stdout.write(self.style.NOTICE('Starting GDFA Demo Data Seeding...'))

        # 1. Primary Master Administrator (Single Admin with full control)
        admin_user, _ = User.objects.get_or_create(
            email='admin@gwaliorfootball.org',
            defaults={
                'username': 'gdfa_master_admin',
                'role': User.Role.SUPER_ADMIN,
                'department': 'GDFA Executive Secretariat',
                'is_staff': True,
                'is_superuser': True,
                'is_active': True
            }
        )
        admin_user.set_password('GdfaAdmin@2026')
        admin_user.role = User.Role.SUPER_ADMIN
        admin_user.is_staff = True
        admin_user.is_superuser = True
        admin_user.is_active = True
        admin_user.save()
        self.stdout.write(self.style.SUCCESS('  [Primary Admin] admin@gwaliorfootball.org (Full Master Control)'))

        # Sample Staff members who can have admin access granted or revoked by the Primary Admin
        sample_staff = [
            ('editor@gwaliorfootball.org', 'rohit_editor', 'EditorPass@2026', User.Role.CONTENT_EDITOR, 'Media Bureau', True),
            ('competitions@gwaliorfootball.org', 'sunil_competitions', 'CompManager@2026', User.Role.COMPETITION_MANAGER, 'Competitions Dept', True),
            ('governance@gwaliorfootball.org', 'manoj_governance', 'GovManager@2026', User.Role.COMMITTEE_MANAGER, 'Governance Board', True),
            ('inactive_staff@gwaliorfootball.org', 'former_staff', 'FormerPass@2026', User.Role.AUDITOR, 'Former Records', False),
        ]

        for email, username, pwd, role, dept, is_act in sample_staff:
            user, _ = User.objects.get_or_create(
                email=email,
                defaults={'username': username, 'role': role, 'department': dept, 'is_staff': is_act, 'is_active': is_act}
            )
            user.set_password(pwd)
            user.role = role
            user.is_active = is_act
            user.is_staff = is_act
            user.save()
            status_text = "Access Active" if is_act else "Access Revoked"
            self.stdout.write(f"  [Staff] {email} ({status_text})")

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
        setting.office_hours = 'Monday – Saturday: 10:00 AM – 06:00 PM IST (Match days 08:00 AM – 08:00 PM)'
        setting.facebook_url = 'https://facebook.com/gdfagwalior'
        setting.twitter_url = 'https://twitter.com/gdfagwalior'
        setting.instagram_url = 'https://instagram.com/gdfagwalior'
        setting.youtube_url = 'https://youtube.com/@gdfagwalior'
        setting.announcement_ticker = 'Official: Gwalior Under-15 Football League 2026 underway at Captain Roop Singh Stadium. Congratulations to Galav FC, Birla Nagar FC, and MLB Boys FC on magnificent parade.'
        setting.ticker_active = True
        setting.president_message = 'On behalf of the Gwalior District Football Association, I warmly welcome all players, coaches, referees, club officials and supporters to our official portal. Our mission is clear: to establish a modern, transparent and merit-driven football ecosystem in Gwalior that empowers players from grassroots to state and national honours.'
        setting.secretary_message = 'GDFA is revitalizing district-wide football competitions with digital fixture management, certified coaching clinics, and structured school leagues. We invite all clubs, educational institutions, and football enthusiasts to actively participate in the football revolution in historic Gwalior.'
        setting.save()

        # 3. Static Pages
        pages = [
            ('about-gdfa', 'About Gwalior District Football Association', 'The Governing Body for Football in Gwalior District, Madhya Pradesh',
             '''<h2>Historical Overview</h2>
<p>Established in 1952, the <strong>Gwalior District Football Association (GDFA)</strong> is the official recognized governing body for football across Gwalior district, working in direct affiliation with the Madhya Pradesh Football Association (MPFA) and the All India Football Federation (AIFF).</p>
<p>Over seven decades, GDFA has organized premier tournaments including the historic Captain Roop Singh Gold Cup, the Scindia Memorial Trophy, and the annual District Senior Division League, fostering generations of talented footballers who have represented Madhya Pradesh and national teams.</p>
<h2>Vision & Mission</h2>
<ul>
  <li><strong>Grassroots Development:</strong> Build structured youth pipelines from age 6 to 19 across schools and municipal wards.</li>
  <li><strong>Club Governance:</strong> Ensure affiliated clubs maintain formal charters, accredited coaching personnel, and safe training standards.</li>
  <li><strong>Technical Education:</strong> Conduct regular AIFF 'E', 'D', and 'C' coaching courses and state referee qualification seminars.</li>
  <li><strong>Inclusive Football:</strong> Expand women’s district leagues and promote football accessibility in rural and suburban belts of Gwalior.</li>
</ul>''', 'Official history, vision, and mission of Gwalior District Football Association (GDFA).'),

            ('constitution', 'GDFA Constitution & Bylaws', 'Governing Framework, Affiliation Policies and Code of Ethics',
             '''<h2>Preamble & Regulatory Authority</h2>
<p>The Gwalior District Football Association operates under its registered constitution in accordance with the Madhya Pradesh Societies Registration Act and the directives of the Madhya Pradesh Football Association (MPFA) and All India Football Federation (AIFF).</p>
<h2>Key Constitutional Tenets</h2>
<ul>
  <li><strong>General Body:</strong> Composed of accredited representatives of affiliated district clubs and elected executive officers.</li>
  <li><strong>Term of Office:</strong> Executive Committee holds a four-year mandate through democratic secret ballot election.</li>
  <li><strong>Disciplinary & Fair Play Code:</strong> Zero-tolerance against age-fraud, match manipulation, and unsporting conduct.</li>
  <li><strong>Player Registration:</strong> Mandatory centralized district registration adhering to AIFF CRS (Central Registration System).</li>
</ul>''', 'GDFA constitution, administrative regulations, and player registration code.'),

            ('privacy-policy', 'GDFA Privacy & Data Protection Policy', 'Commitment to Transparency, Security and Lawful Data Processing',
             '''<p>The Gwalior District Football Association respects individual privacy. This portal processes data strictly for tournament administration, referee/coach certification, player verification, and public enquiries.</p>
<p>Personal phone numbers and sensitive identification records of youth players are never published publicly. You may contact our data grievance officer at <em>contact@gwaliorfootball.org</em>.</p>''', 'Privacy policy for GDFA digital management portal.'),

            ('terms', 'Terms & Conditions of Portal Use', 'Official Guidelines for Visitors, Clubs, Media and Registered Users',
             '''<p>All tournament statistics, fixture schedules, circulars, and visual assets published on this website are the intellectual property of the Gwalior District Football Association.</p>
<p>Official match scores published with finalized verification status are legally binding for district league standings. Any unauthorized scraping or reproduction without attribution is prohibited.</p>''', 'GDFA official portal terms of use.')
        ]

        for slug, title, sub, content_html, meta in pages:
            StaticPage.objects.update_or_create(
                slug=slug,
                defaults={'title': title, 'subtitle': sub, 'content': content_html, 'meta_description': meta}
            )

        # 4. Hero Slides (Using authentic GDFA tournament photography)
        HeroSlide.objects.all().delete()
        slides_data = [
            ("Gwalior Under-15 Football League 2026", "Organized by District Football Association Gwalior & Sports and Youth Welfare Department Gwalior.", "Explore Competitions", "/competitions", 1, True, "/images/gdfa-u15-league-banner.jpg"),
            ("GDFA Senior District Division League 2026", "Watch Gwalior's premier clubs battle for district supremacy and state championship qualification.", "View Fixtures & Standings", "/matches", 2, True, "/images/gdfa-stadium-opening-ceremony.jpg"),
            ("Official GDFA March & District Club Parades", "Empowering youth football excellence across Galav FC, Birla Nagar FC, MLB Boys FC and affiliated academies.", "Meet The Clubs", "/clubs", 3, True, "/images/gdfa-flag-parade.jpg"),
            ("Empowering Grassroots & Sub-Junior Football", "Comprehensive talent identification, state championship scouting trials, and certified coaching.", "Get Involved", "/get-involved", 4, True, "/images/gdfa-youth-action-player.jpg"),
        ]
        for title, sub, cta, url, order, act, img_url in slides_data:
            HeroSlide.objects.create(
                title=title,
                subtitle=sub,
                cta_text=cta,
                cta_url=url,
                display_order=order,
                is_active=act,
                image_url=img_url
            )

        # 5. Committee Categories and Members
        cat_exec, _ = CommitteeCategory.objects.get_or_create(name='Executive Committee', defaults={'slug': 'executive-committee', 'display_order': 1})
        cat_tech, _ = CommitteeCategory.objects.get_or_create(name='Technical & Coaching Committee', defaults={'slug': 'technical-committee', 'display_order': 2})
        cat_ref, _ = CommitteeCategory.objects.get_or_create(name='Referees Board', defaults={'slug': 'referees-board', 'display_order': 3})
        cat_women, _ = CommitteeCategory.objects.get_or_create(name='Women Football Development Committee', defaults={'slug': 'women-football', 'display_order': 4})

        members_data = [
            ("Mr. Jyoditya Bhadoriya", "President", cat_exec, "President of Gwalior District Football Association.", True, 1, ""),
            ("Mr. Vinay Kadam", "Secretary", cat_exec, "Secretary of Gwalior District Football Association.", True, 2, ""),
            ("Mr. Rajendra Pal", "Vice President", cat_exec, "Vice President of Gwalior District Football Association.", True, 3, ""),
            ("Ms. Chandrani Kotiya", "Vice President", cat_exec, "Vice President of Gwalior District Football Association.", True, 4, ""),
            ("Mr. Gajendra Tiwari", "Treasurer", cat_exec, "Treasurer of Gwalior District Football Association.", True, 5, ""),
            ("Mr. Uday Singh Rajawat", "Member", cat_exec, "Executive member of Gwalior District Football Association.", False, 6, ""),
            ("Mr. Shailendra Jadon", "Member", cat_exec, "Executive member of Gwalior District Football Association.", False, 7, ""),
            ("Mr. Naveen Shukla", "Member", cat_exec, "Executive member of Gwalior District Football Association.", False, 8, ""),
            ("Mr. Shubham Yadav", "Member", cat_exec, "Executive member of Gwalior District Football Association.", False, 9, ""),
            ("Ms. Ankita Jadon", "Member", cat_exec, "Executive member of Gwalior District Football Association.", False, 10, ""),
            ("Mr. Pradeep Singh", "Member", cat_exec, "Executive member of Gwalior District Football Association.", False, 11, ""),
            ("Mr. Rahul Yadav", "Member", cat_exec, "Executive member of Gwalior District Football Association.", False, 12, ""),
            ("Ms. Isha Chaudhary", "Member", cat_exec, "Executive member of Gwalior District Football Association.", False, 13, ""),
        ]

        CommitteeMember.objects.all().delete()
        for name, desig, cat, bio, exec_officer, order, photo in members_data:
            CommitteeMember.objects.create(
                name=name,
                designation=desig,
                committee_category=cat,
                bio=bio,
                is_executive_officer=exec_officer,
                display_order=order,
                photo_url=photo,
                term_start='2024',
                term_end='2028',
                is_active=True
            )

        # 6. Venues
        v_roop, _ = Venue.objects.get_or_create(name='Captain Roop Singh Stadium Football Arena', defaults={'city': 'Gwalior', 'capacity': 12000, 'surface_type': 'Natural Bermuda Grass', 'address': 'Station Road, Lashkar, Gwalior'})
        v_lnupe, _ = Venue.objects.get_or_create(name='LNUPE Main Football Ground', defaults={'city': 'Gwalior', 'capacity': 4000, 'surface_type': 'FIFA Standard Natural Turf', 'address': 'Shaktinagar, Mela Road, Gwalior'})
        v_jiwaji, _ = Venue.objects.get_or_create(name='Jiwaji University Sports Complex', defaults={'city': 'Gwalior', 'capacity': 3500, 'surface_type': 'Natural Grass', 'address': 'Mahalgaon, Gwalior'})
        v_railway, _ = Venue.objects.get_or_create(name='North Central Railway Ground', defaults={'city': 'Gwalior', 'capacity': 2500, 'surface_type': 'Natural Grass', 'address': 'Padav, Gwalior'})

        # 7. Clubs (Featuring authentic GDFA affiliated clubs verified from tournament photos)
        clubs_data = [
            ("Galav Football Club", "Galav FC", "GALAV", 2010, "Hazira & Fort Belt, Gwalior", "/images/galav-fc-parade.jpg", v_roop, "Official registered member club of GDFA with youth academies and senior division team."),
            ("Birla Nagar Football Club", "Birla Nagar FC", "BNFC", 2008, "Birla Nagar, Gwalior", "/images/birla-nagar-fc-parade.jpg", v_railway, "Motto: 'Play Smart, Play Together'. Prominent district club with strong youth representation."),
            ("MLB Boys Football Club", "MLB Boys FC", "MBFC", 2012, "Lashkar, Gwalior", "/images/mlb-boys-fc-parade.jpg", v_roop, "Strength in Unity. Dynamic youth and senior football squad in Gwalior district championships."),
            ("Gwalior City Football Club", "Gwalior City FC", "GCFC", 2016, "Morar, Gwalior", "/images/gdfa-u15-league-podium.jpg", v_lnupe, "Premier district contender competing across senior league and U-15 youth championships."),
            ("RKM Football Club", "RKM FC", "RKMFC", 2014, "Mahalgaon, Gwalior", "/images/gdfa-u15-league-podium.jpg", v_jiwaji, "Affiliated GDFA club renowned for grassroots talent development and attacking play."),
            ("Scindia Football Academy", "Scindia FA", "SFA", 2005, "Fort Road, Gwalior", "/images/gdfa-youth-action-player.jpg", v_lnupe, "Pioneering youth academy nurturing state-level football prodigies in Gwalior."),
            ("Gwalior United FC", "Gwalior United", "GUFC", 2002, "Lashkar, Gwalior", "/images/gdfa-stadium-opening-ceremony.jpg", v_roop, "Veteran district championship contender with multiple regional silverware."),
        ]

        clubs_dict = {}
        for name, short, code, est, loc, logo_url, hvenue, bio in clubs_data:
            c, _ = Club.objects.update_or_create(
                code=code,
                defaults={
                    'name': name,
                    'short_name': short,
                    'established_year': est,
                    'location': loc,
                    'logo_url': logo_url,
                    'home_venue': hvenue,
                    'affiliation_status': Club.AffiliationStatus.AFFILIATED,
                    'registration_no': f"GDFA/CLB/{code}/2026",
                    'bio': bio,
                    'is_active': True
                }
            )
            clubs_dict[code] = c

        # 8. Authorized Officials
        officials_data = [
            ("Suresh Narwariya", Official.Role.COACH, "AIFF 'C' License", "GDFA/COA/2022/012", "Head youth coach at Scindia FA with 12 years of youth training experience.", "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"),
            ("Anoop Dandotiya", Official.Role.REFEREE, "National Category 3 Referee", "GDFA/REF/2021/004", "Active officiating member in MP State Super League and District Leagues.", "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80"),
            ("Pooja Sikarwar", Official.Role.COACH, "AIFF 'D' License & Grassroots Leader", "GDFA/COA/2023/045", "Specialist in grassroots girls football and physical training.", "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80"),
            ("Kailash Chand Jain", Official.Role.REFEREE, "State Grade 1 Referee", "GDFA/REF/2019/018", "Senior referee educator conducting annual laws of the game seminars.", "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80"),
        ]
        for name, role, qual, regno, bio, photo in officials_data:
            Official.objects.update_or_create(
                name=name,
                defaults={'role': role, 'qualification_level': qual, 'registration_number': regno, 'bio': bio, 'photo_url': photo, 'is_public_authorized': True}
            )

        # 9. Competitions
        comp_u15, _ = Competition.objects.update_or_create(
            name='Gwalior Under-15 Football League 2026',
            season='2026',
            defaults={
                'category': Competition.Category.YOUTH_U15,
                'status': Competition.Status.ONGOING,
                'description': 'Official district youth tournament organized jointly by District Football Association Gwalior and Sports & Youth Welfare Department Gwalior from 3rd October to 25th December 2026.',
                'points_for_win': 3,
                'points_for_draw': 1,
                'points_for_loss': 0,
                'is_featured': True,
                'banner_url': '/images/gdfa-u15-league-banner.jpg'
            }
        )

        comp_senior, _ = Competition.objects.update_or_create(
            name='GDFA Senior District Division League 2025-26',
            season='2025-26',
            defaults={
                'category': Competition.Category.SENIOR_MEN,
                'status': Competition.Status.ONGOING,
                'description': 'The premier district football championship of Gwalior featuring leading affiliated clubs in round-robin competition.',
                'points_for_win': 3,
                'points_for_draw': 1,
                'points_for_loss': 0,
                'is_featured': True,
                'banner_url': '/images/gdfa-stadium-opening-ceremony.jpg'
            }
        )

        for code, club in clubs_dict.items():
            CompetitionEntry.objects.get_or_create(competition=comp_u15, club=club)
            CompetitionEntry.objects.get_or_create(competition=comp_senior, club=club)

        # 10. Fixtures & Standings
        now = timezone.now()
        
        # Matches for U-15 League
        u15_matches = [
            (clubs_dict['GALAV'], clubs_dict['BNFC'], v_roop, now - timedelta(days=5), 2, 1, Match.Status.FINALIZED, True, 'Opening Match: Galav FC edge Birla Nagar FC in a hard-fought 2-1 encounter.'),
            (clubs_dict['MBFC'], clubs_dict['GCFC'], v_roop, now - timedelta(days=4), 3, 0, Match.Status.FINALIZED, True, 'MLB Boys FC deliver an emphatic 3-0 clean sheet performance.'),
            (clubs_dict['RKMFC'], clubs_dict['SFA'], v_lnupe, now - timedelta(days=2), 1, 1, Match.Status.FINALIZED, True, 'End-to-end clash between RKM FC and Scindia FA ends in 1-1 draw.'),
            (clubs_dict['BNFC'], clubs_dict['MBFC'], v_roop, now - timedelta(days=1), 2, 2, Match.Status.FINALIZED, True, 'Thrilling 4-goal derby between Birla Nagar FC and MLB Boys FC.'),
            (clubs_dict['GALAV'], clubs_dict['RKMFC'], v_roop, now + timedelta(days=2, hours=3), 0, 0, Match.Status.UPCOMING, False, 'Matchday 3 upcoming high-stakes clash.'),
            (clubs_dict['GCFC'], clubs_dict['SFA'], v_lnupe, now + timedelta(days=3, hours=5), 0, 0, Match.Status.UPCOMING, False, 'Matchday 3 upcoming fixture.'),
        ]

        for home, away, ven, match_time, hscore, ascore, mstatus, verified, rpt in u15_matches:
            Match.objects.update_or_create(
                competition=comp_u15,
                home_team=home,
                away_team=away,
                scheduled_at=match_time,
                defaults={
                    'venue': ven,
                    'home_score': hscore,
                    'away_score': ascore,
                    'status': mstatus,
                    'is_result_verified': verified,
                    'match_report': rpt
                }
            )

        # Matches for Senior League
        senior_matches = [
            (clubs_dict['GUFC'], clubs_dict['GALAV'], v_roop, now - timedelta(days=12), 3, 1, Match.Status.FINALIZED, True, 'Senior Matchday 1: Gwalior United dominating midfield possession.'),
            (clubs_dict['SFA'], clubs_dict['GCFC'], v_lnupe, now - timedelta(days=10), 2, 0, Match.Status.FINALIZED, True, 'Senior Matchday 1: Clinical counter-attacking display by Scindia FA.'),
            (clubs_dict['BNFC'], clubs_dict['MBFC'], v_railway, now - timedelta(days=7), 2, 1, Match.Status.FINALIZED, True, 'Senior Matchday 1: Birla Nagar FC snatch victory in dying minutes.'),
            (clubs_dict['GUFC'], clubs_dict['SFA'], v_roop, now - timedelta(days=4), 2, 2, Match.Status.FINALIZED, True, 'Senior Matchday 2: Thrilling top-of-the-table clash ending in a 2-2 deadlock.'),
            (clubs_dict['GALAV'], clubs_dict['BNFC'], v_jiwaji, now - timedelta(days=2), 2, 0, Match.Status.FINALIZED, True, 'Senior Matchday 2: Galav FC defensive resilience seals victory.'),
            (clubs_dict['GCFC'], clubs_dict['MBFC'], v_roop, now + timedelta(days=4, hours=4), 0, 0, Match.Status.UPCOMING, False, 'Senior Matchday 3 upcoming fixture.'),
        ]

        for home, away, ven, match_time, hscore, ascore, mstatus, verified, rpt in senior_matches:
            Match.objects.update_or_create(
                competition=comp_senior,
                home_team=home,
                away_team=away,
                scheduled_at=match_time,
                defaults={
                    'venue': ven,
                    'home_score': hscore,
                    'away_score': ascore,
                    'status': mstatus,
                    'is_result_verified': verified,
                    'match_report': rpt
                }
            )

        recalculate_competition_standings(comp_u15.id)
        recalculate_competition_standings(comp_senior.id)

        # 11. News Articles with authentic photography
        cat_tourn, _ = NewsCategory.objects.get_or_create(name='Tournament Updates', defaults={'slug': 'tournament-updates'})
        cat_grass, _ = NewsCategory.objects.get_or_create(name='Grassroots & Youth', defaults={'slug': 'grassroots-youth'})

        NewsArticle.objects.update_or_create(
            title="Gwalior Under-15 Football League 2026 Inaugurated in Grand Ceremony",
            defaults={
                'summary': "The District Football Association Gwalior and Sports & Youth Welfare Department officially launched the U-15 championship spanning October to December 2026.",
                'content': '''<p>In a historic step forward for district football, the <strong>Gwalior Under-15 Football League 2026</strong> was officially inaugurated today amidst great fanfare.</p>
<p>Jointly organized by the District Football Association Gwalior (GDFA) and the Sports and Youth Welfare Department Gwalior, the tournament features the district's finest youth talent representing clubs including Galav FC, Birla Nagar FC, MLB Boys FC, RKM FC, Gwalior City FC, and Scindia FA.</p>
<p>The tournament runs through December 25th, providing an official pathway toward the Madhya Pradesh Sub-Junior State Football Championship squad selection.</p>''',
                'category': cat_tourn,
                'is_featured': True,
                'cover_image_url': "/images/gdfa-u15-league-banner.jpg",
                'status': NewsArticle.Status.PUBLISHED,
                'published_at': now - timedelta(days=1),
                'author_name': 'GDFA Media Bureau'
            }
        )

        NewsArticle.objects.update_or_create(
            title="Galav FC, Birla Nagar FC and MLB Boys FC Lead Spectacular Opening Day Parade",
            defaults={
                'summary': "Affiliated club squads march with team flags and official GDFA banners across Captain Roop Singh Stadium in an inspiring display of sportsmanship.",
                'content': '''<p>Captain Roop Singh Stadium was vibrant with energy and passion as youth squads from affiliated GDFA clubs participated in the grand ceremonial parade.</p>
<p>Dressed in pristine kit colours, Galav FC proudly marched behind their golden lion banner, followed by Birla Nagar FC bearing their 'Play Smart, Play Together' crest, and MLB Boys FC showcasing their united strength. Youth captains together held high the official Gwalior District Football Association flag to inaugurate the 2026 season.</p>''',
                'category': cat_grass,
                'is_featured': True,
                'cover_image_url': "/images/gdfa-flag-parade.jpg",
                'status': NewsArticle.Status.PUBLISHED,
                'published_at': now - timedelta(days=2),
                'author_name': 'GDFA Media Bureau'
            }
        )

        NewsArticle.objects.update_or_create(
            title="GDFA Sub-Junior Talent Hunt & State Championship Trials Underway",
            defaults={
                'summary': "Certified scouts and AIFF licensed coaches assess over 200 aspiring players for district squad spots and state competition training camps.",
                'content': '''<p>Under the auspices of the Madhya Pradesh Football Association (MPFA), GDFA technical selectors have commenced intensive screening sessions for eligible boys and girls.</p>
<p>With emphasis on tactical awareness, first touch, and match conditioning, the coaching panel reported high enthusiasm and outstanding grassroots technical quality among participating players.</p>''',
                'category': cat_grass,
                'is_featured': True,
                'cover_image_url': "/images/gdfa-youth-action-player.jpg",
                'status': NewsArticle.Status.PUBLISHED,
                'published_at': now - timedelta(days=4),
                'author_name': 'GDFA Technical Panel'
            }
        )

        # 12. Media Gallery Albums & Real Photo Assets
        GalleryAlbum.objects.all().delete()
        MediaAsset.objects.all().delete()

        album_u15 = GalleryAlbum.objects.create(
            title="Gwalior Under-15 Football League 2026 — Opening Ceremony & Parade",
            slug="gwalior-u15-league-2026-opening-ceremony",
            category=GalleryAlbum.Category.LEAGUES,
            description="Spectacular moments from the official opening ceremony, club parade, trophy presentation, and march past.",
            cover_image_url="/images/gdfa-u15-league-banner.jpg",
            event_date=now.date() - timedelta(days=5)
        )

        album_action = GalleryAlbum.objects.create(
            title="GDFA Youth Championship — Match Action & Training",
            slug="gdfa-youth-championship-match-action",
            category=GalleryAlbum.Category.TOURNAMENTS,
            description="Action shots, skill drills, and matchday highlights from Captain Roop Singh Stadium.",
            cover_image_url="/images/gdfa-youth-action-player.jpg",
            event_date=now.date() - timedelta(days=2)
        )

        photos_data = [
            (album_u15, "Gwalior U-15 Football League 2026 Official Stage Backdrop", "Organized by District Football Association Gwalior & Sports and Youth Welfare Department", "/images/gdfa-u15-league-banner.jpg", 1),
            (album_u15, "GDFA Flag March Past by Youth Squad", "Footballers carrying the official Gwalior District Football Association flag across the pitch", "/images/gdfa-flag-parade.jpg", 2),
            (album_u15, "Participating Teams Grand Assembly on Stadium Turf", "All affiliated club squads assembled during the national anthem and opening declarations", "/images/gdfa-stadium-opening-ceremony.jpg", 3),
            (album_u15, "Official U-15 League Trophy and Match Ball Stand", "Featuring MPFA emblem, Gwalior City FC and RKM FC club crests", "/images/gdfa-u15-league-podium.jpg", 4),
            (album_u15, "Galav FC Youth Squad Parade", "Galav Football Club marching with their club banner and proud squad members", "/images/galav-fc-parade.jpg", 5),
            (album_u15, "Birla Nagar FC Parade — Play Smart, Play Together", "Birla Nagar Football Club contingent led by team captain bearing the golden eagle flag", "/images/birla-nagar-fc-parade.jpg", 6),
            (album_u15, "MLB Boys FC March Past — Strength in Unity", "MLB Boys Football Club youth squad marching in disciplined team formation", "/images/mlb-boys-fc-parade.jpg", 7),
            (album_action, "Youth Player In Action — Precision Ball Control", "Dynamic match moment capturing youth footballer #8 controlling play under pressure", "/images/gdfa-youth-action-player.jpg", 1),
            (album_action, "Roop Singh Stadium Matchday Opening", "Participating teams lining up for official kick-off under sunny skies in Gwalior", "/images/gdfa-stadium-opening-ceremony.jpg", 2),
        ]

        for alb, title, cap, f_url, order in photos_data:
            MediaAsset.objects.create(
                album=alb,
                title=title,
                caption=cap,
                asset_type=MediaAsset.AssetType.IMAGE,
                file_url=f_url,
                display_order=order
            )

        # 13. Documents & Circulars
        Document.objects.update_or_create(
            title="Gwalior Under-15 Football League Regulations & Code of Conduct 2026",
            defaults={
                'category': Document.Category.REGULATION,
                'description': "Official tournament rules, eligibility criteria, and fair play disciplinary handbook.",
                'file_size': "2.4 MB",
                'version': "1.0",
                'issue_date': now.date() - timedelta(days=10),
                'file_url': 'https://www.the-aiff.com/media/uploads/2023/07/AIFF-Constitution-2023.pdf'
            }
        )

        Document.objects.update_or_create(
            title="GDFA Club Affiliation & Renewal Circular 2026",
            defaults={
                'category': Document.Category.CIRCULAR,
                'description': "Guidelines for registration renewal, player transfers, and CRS verification.",
                'file_size': "1.1 MB",
                'version': "1.2",
                'issue_date': now.date() - timedelta(days=15),
                'file_url': 'https://www.the-aiff.com/media/uploads/2023/07/AIFF-Constitution-2023.pdf'
            }
        )

        # 14. Initial Master Audit Log
        AuditLog.objects.create(
            actor_email='admin@gwaliorfootball.org',
            action=AuditLog.Action.LOGIN,
            model_name='User',
            object_repr='admin@gwaliorfootball.org',
            changes={'note': 'Master Admin initial configuration with single admin access control and genuine GDFA tournament photography'}
        )

        self.stdout.write(self.style.SUCCESS('\nSUCCESS: GDFA data seeded successfully with authentic tournament assets!'))
        self.stdout.write(self.style.NOTICE('''
Primary Master Admin Credentials:
- Email: admin@gwaliorfootball.org
- Password: GdfaAdmin@2026
- Scope: Full master control with user access delegation and authentic GDFA photography.
'''))
