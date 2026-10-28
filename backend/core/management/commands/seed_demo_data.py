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
            ('inactive_staff@gwaliorfootball.org', 'former_staff', 'FormerPass@2026', User.Role.AUDITOR, 'Former Records', False), # Access Revoked initially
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
        setting.registration_no = 'MP-GWL/SOC/1952/GDFA-04 (Affiliated to MPFA & AIFF)'
        setting.affiliated_to = 'Madhya Pradesh Football Association (MPFA) & All India Football Federation (AIFF)'
        setting.email = 'contact@gwaliorfootball.org'
        setting.phone = '+91 751 244 8890'
        setting.emergency_contact = '+91 94251 88990'
        setting.office_address = 'GDFA Secretariat, Room 14, Captain Roop Singh Stadium Complex, Station Road, Gwalior, Madhya Pradesh - 474002'
        setting.office_hours = 'Monday – Saturday: 10:00 AM – 06:00 PM IST (Match days 08:00 AM – 08:00 PM)'
        setting.facebook_url = 'https://facebook.com/gdfagwalior'
        setting.twitter_url = 'https://twitter.com/gdfagwalior'
        setting.instagram_url = 'https://instagram.com/gdfagwalior'
        setting.youtube_url = 'https://youtube.com/@gdfagwalior'
        setting.announcement_ticker = 'Official: GDFA Gwalior Senior District League 2026 fixtures released. Under-15 Talent Hunt trials scheduled at LNUPE ground this weekend.'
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

        # 4. Hero Slides
        slides_data = [
            ("GDFA Senior District Division League 2026", "Watch Gwalior's premier clubs battle for district supremacy and state qualification.", "View Fixtures & Standings", "/competitions", 1, True, "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1600&q=80"),
            ("Sub-Junior (U-15) Talent Identification Trials", "Open trials for boys and girls born 2011–2013 at LNUPE Football Stadium.", "Register For Trials", "/get-involved", 2, True, "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=1600&q=80"),
            ("Club Accreditation & Affiliation Renewal 2026-27", "Formalize your club registration with GDFA under the AIFF Grassroots Charter.", "Submit Affiliation Enquiry", "/get-involved", 3, True, "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1600&q=80"),
        ]
        for title, sub, cta, url, order, act, img_url in slides_data:
            HeroSlide.objects.update_or_create(
                title=title,
                defaults={'subtitle': sub, 'cta_text': cta, 'cta_url': url, 'display_order': order, 'is_active': act, 'image_url': img_url}
            )

        # 5. Committee Categories and Members
        cat_exec, _ = CommitteeCategory.objects.get_or_create(name='Executive Committee', defaults={'slug': 'executive-committee', 'display_order': 1})
        cat_tech, _ = CommitteeCategory.objects.get_or_create(name='Technical & Coaching Committee', defaults={'slug': 'technical-committee', 'display_order': 2})
        cat_ref, _ = CommitteeCategory.objects.get_or_create(name='Referees Board', defaults={'slug': 'referees-board', 'display_order': 3})
        cat_women, _ = CommitteeCategory.objects.get_or_create(name='Women Football Development Committee', defaults={'slug': 'women-football', 'display_order': 4})

        members_data = [
            ("Shri Yashodhar Scindia", "President", cat_exec, "Prominent sports patron and administrator dedicated to regional youth sports excellence.", True, 1, "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"),
            ("Dr. Arvind Singh Tomar", "Senior Vice President", cat_exec, "Former state footballer and physical education veteran at Jiwaji University.", True, 2, "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80"),
            ("Shri Manoj Sharma", "Honorary General Secretary", cat_exec, "Over 25 years of district football governance, managing state championship delegations.", True, 3, "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80"),
            ("Shri Rajesh Bhargava", "Honorary Treasurer", cat_exec, "Chartered Accountant overseeing GDFA audited accounts and financial compliance.", True, 4, "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80"),
            ("Coach Vikram Rathore", "Technical Director", cat_tech, "AFC 'A' Licensed coach with extensive grassroots player development background.", False, 5, "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80"),
            ("Kavita Yadav", "Chairperson, Women's Football", cat_women, "Former National Games player spearheading inter-college women's leagues in Gwalior.", False, 6, "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80"),
            ("Dharmendra Kushwah", "Chief Referee Inspector", cat_ref, "AIFF National Category 2 Match Commissioner and Referee Assessor.", False, 7, "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80"),
        ]

        for name, desig, cat, bio, exec_officer, order, photo in members_data:
            CommitteeMember.objects.update_or_create(
                name=name,
                defaults={
                    'designation': desig,
                    'committee_category': cat,
                    'bio': bio,
                    'is_executive_officer': exec_officer,
                    'display_order': order,
                    'photo_url': photo,
                    'term_start': '2024',
                    'term_end': '2028',
                    'is_active': True
                }
            )

        # 6. Venues
        v_roop, _ = Venue.objects.get_or_create(name='Captain Roop Singh Stadium Football Arena', defaults={'city': 'Gwalior', 'capacity': 12000, 'surface_type': 'Natural Bermuda Grass', 'address': 'Station Road, Lashkar, Gwalior'})
        v_lnupe, _ = Venue.objects.get_or_create(name='LNUPE Main Football Ground', defaults={'city': 'Gwalior', 'capacity': 4000, 'surface_type': 'FIFA Standard Natural Turf', 'address': 'Shaktinagar, Mela Road, Gwalior'})
        v_jiwaji, _ = Venue.objects.get_or_create(name='Jiwaji University Sports Complex', defaults={'city': 'Gwalior', 'capacity': 3500, 'surface_type': 'Natural Grass', 'address': 'Mahalgaon, Gwalior'})
        v_railway, _ = Venue.objects.get_or_create(name='North Central Railway Ground', defaults={'city': 'Gwalior', 'capacity': 2500, 'surface_type': 'Natural Grass', 'address': 'Padav, Gwalior'})

        # 7. Clubs
        clubs_data = [
            ("Gwalior United FC", "Gwalior Utd", "GUFC", 2012, "Lashkar, Gwalior", "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=200&q=80", v_roop),
            ("Scindia Football Academy", "Scindia FA", "SFA", 2008, "Fort Road, Gwalior", "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=200&q=80", v_lnupe),
            ("Tansen Sporting Club", "Tansen SC", "TSC", 1998, "Hazira, Gwalior", "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?auto=format&fit=crop&w=200&q=80", v_jiwaji),
            ("Gwalior City FC", "Gwalior City", "GCFC", 2016, "Morar, Gwalior", "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=200&q=80", v_roop),
            ("Chambal Tigers SC", "Chambal Tigers", "CTSC", 2014, "Thatipur, Gwalior", "https://images.unsplash.com/photo-1511886929837-354d827aae26?auto=format&fit=crop&w=200&q=80", v_railway),
            ("Fort Rovers FC", "Fort Rovers", "FRFC", 2005, "Gwalior Fort Belt", "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=200&q=80", v_lnupe),
        ]

        clubs_dict = {}
        for name, short, code, est, loc, logo_url, hvenue in clubs_data:
            c, _ = Club.objects.update_or_create(
                name=name,
                defaults={
                    'short_name': short,
                    'code': code,
                    'established_year': est,
                    'location': loc,
                    'logo_url': logo_url,
                    'home_venue': hvenue,
                    'affiliation_status': Club.AffiliationStatus.AFFILIATED,
                    'registration_no': f"GDFA/CLB/{code}/2025",
                    'bio': f"Registered member club of Gwalior District Football Association competing in Senior Division.",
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
        comp_senior, _ = Competition.objects.update_or_create(
            name='GDFA Senior District Division League',
            season='2025-26',
            defaults={
                'category': Competition.Category.SENIOR_MEN,
                'status': Competition.Status.ONGOING,
                'description': 'The premier district football league of Gwalior featuring 6 affiliated clubs in round-robin competition.',
                'points_for_win': 3,
                'points_for_draw': 1,
                'points_for_loss': 0,
                'is_featured': True,
                'banner_url': 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80'
            }
        )

        for code, club in clubs_dict.items():
            CompetitionEntry.objects.get_or_create(competition=comp_senior, club=club)

        # 10. Fixtures & Standings
        now = timezone.now()
        matches_data = [
            (clubs_dict['GUFC'], clubs_dict['TSC'], v_roop, now - timedelta(days=12), 3, 1, Match.Status.FINALIZED, True, 'Matchday 1: Gwalior United dominating midfield possession.'),
            (clubs_dict['SFA'], clubs_dict['GCFC'], v_lnupe, now - timedelta(days=10), 2, 0, Match.Status.FINALIZED, True, 'Matchday 1: Clinical counter-attacking display by Scindia FA.'),
            (clubs_dict['CTSC'], clubs_dict['FRFC'], v_railway, now - timedelta(days=7), 1, 1, Match.Status.FINALIZED, True, 'Matchday 1: Hard-fought draw at Padav grounds.'),
            (clubs_dict['GUFC'], clubs_dict['SFA'], v_roop, now - timedelta(days=4), 2, 2, Match.Status.FINALIZED, True, 'Matchday 2: Thrilling top-of-the-table clash ending in a 2-2 deadlock.'),
            (clubs_dict['TSC'], clubs_dict['CTSC'], v_jiwaji, now - timedelta(days=2), 2, 1, Match.Status.FINALIZED, True, 'Matchday 2: Tansen SC late winner.'),
            (clubs_dict['GCFC'], clubs_dict['FRFC'], v_roop, now + timedelta(days=2, hours=4), 0, 0, Match.Status.UPCOMING, False, 'Matchday 2 upcoming fixture.'),
        ]

        for home, away, ven, match_time, hscore, ascore, mstatus, verified, rpt in matches_data:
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

        recalculate_competition_standings(comp_senior.id)

        # 11. News Articles
        cat_tourn, _ = NewsCategory.objects.get_or_create(name='Tournament Updates', defaults={'slug': 'tournament-updates'})
        cat_grass, _ = NewsCategory.objects.get_or_create(name='Grassroots & Youth', defaults={'slug': 'grassroots-youth'})

        NewsArticle.objects.update_or_create(
            title="Gwalior United and Scindia FA Share Spoils in Dramatic 2-2 Draw",
            defaults={
                'summary': "A packed Captain Roop Singh Stadium witnessed four goals as league leaders Gwalior United and Scindia FA played out a thrilling encounter.",
                'content': "<p>High octane football action under floodlights at Captain Roop Singh Stadium.</p>",
                'category': cat_tourn,
                'is_featured': True,
                'cover_image_url': "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80",
                'status': NewsArticle.Status.PUBLISHED,
                'published_at': now - timedelta(days=2),
                'author_name': 'GDFA Media Bureau'
            }
        )

        NewsArticle.objects.update_or_create(
            title="GDFA Announces Sub-Junior Under-15 Talent Hunt Trials at LNUPE",
            defaults={
                'summary': "Young footballers across Gwalior district are invited to register for comprehensive state championship scouting trials.",
                'content': "<p>Open selection trials for boys and girls born 2011 to 2013 at LNUPE Stadium.</p>",
                'category': cat_grass,
                'is_featured': True,
                'cover_image_url': "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=800&q=80",
                'status': NewsArticle.Status.PUBLISHED,
                'published_at': now - timedelta(days=3),
                'author_name': 'GDFA Media Bureau'
            }
        )

        # 12. Documents & Circulars
        Document.objects.update_or_create(
            title="GDFA Senior Division League Competition Regulations 2025-26",
            defaults={
                'category': Document.Category.REGULATION,
                'description': "Complete official handbook detailing competition rules and tie-breakers.",
                'file_size': "1.8 MB",
                'version': "2.1",
                'issue_date': now.date() - timedelta(days=10),
                'file_url': 'https://www.the-aiff.com/media/uploads/2023/07/AIFF-Constitution-2023.pdf'
            }
        )

        # 13. Initial Master Audit Log
        AuditLog.objects.create(
            actor_email='admin@gwaliorfootball.org',
            action=AuditLog.Action.LOGIN,
            model_name='User',
            object_repr='admin@gwaliorfootball.org',
            changes={'note': 'Master Admin initial configuration with single admin access control'}
        )

        self.stdout.write(self.style.SUCCESS('\nSUCCESS: Single Master Admin configured!'))
        self.stdout.write(self.style.NOTICE('''
Primary Master Admin Credentials:
- Email: admin@gwaliorfootball.org
- Password: GdfaAdmin@2026
- Scope: Full master access over all modules, and ability to grant/revoke admin access to any other user.
'''))
