from django.core.management.base import BaseCommand
from django.utils import timezone
from datetime import timedelta

from core.models import User, SiteSetting, AuditLog
from content.models import HeroSlide, NewsCategory, NewsTag, NewsArticle, GalleryAlbum, MediaAsset, Document, Sponsor, StaticPage
from governance.models import CommitteeCategory, CommitteeMember
from football.models import Venue, Club, Official, Competition, CompetitionEntry, Match, Standing, recalculate_competition_standings
from enquiries.models import Enquiry

class Command(BaseCommand):
    help = 'Seeds production-grade demo data for Gwalior District Football Association'

    def handle(self, *args, **options):
        self.stdout.write(self.style.NOTICE('Starting GDFA Demo Data Seeding...'))

        # 1. Create Administrative Users with specific Roles
        users_data = [
            ('admin@gwaliorfootball.org', 'gdfa_admin', 'GdfaAdmin@2026', User.Role.SUPER_ADMIN, 'Secretariat', True),
            ('editor@gwaliorfootball.org', 'content_editor', 'EditorPass@2026', User.Role.CONTENT_EDITOR, 'Media Bureau', True),
            ('competitions@gwaliorfootball.org', 'comp_manager', 'CompManager@2026', User.Role.COMPETITION_MANAGER, 'Competitions Dept', True),
            ('governance@gwaliorfootball.org', 'committee_lead', 'GovManager@2026', User.Role.COMMITTEE_MANAGER, 'Governance Board', True),
            ('auditor@gwaliorfootball.org', 'compliance_auditor', 'AuditorPass@2026', User.Role.AUDITOR, 'Internal Audit', True),
        ]

        for email, username, pwd, role, dept, is_staff in users_data:
            user, created = User.objects.get_or_create(
                email=email,
                defaults={'username': username, 'role': role, 'department': dept, 'is_staff': is_staff}
            )
            user.set_password(pwd)
            if role == User.Role.SUPER_ADMIN:
                user.is_superuser = True
            user.save()
            status_text = 'Created' if created else 'Updated password for'
            self.stdout.write(f"  [User] {status_text} {email} ({role})")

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
        self.stdout.write(self.style.SUCCESS('  [Settings] GDFA site settings updated.'))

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
        self.stdout.write(self.style.SUCCESS('  [Pages] Static pages seeded.'))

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
        self.stdout.write(self.style.SUCCESS('  [Hero] Hero slides seeded.'))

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
        self.stdout.write(self.style.SUCCESS('  [Governance] Committee members seeded.'))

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
        self.stdout.write(self.style.SUCCESS('  [Clubs] 6 GDFA clubs seeded.'))

        # 8. Authorized Officials (Referees & Coaches)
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
        self.stdout.write(self.style.SUCCESS('  [Officials] Accredited coaches and referees seeded.'))

        # 9. Competitions
        comp_senior, _ = Competition.objects.update_or_create(
            name='GDFA Senior District Division League',
            season='2025-26',
            defaults={
                'category': Competition.Category.SENIOR_MEN,
                'status': Competition.Status.ONGOING,
                'description': 'The premier district football league of Gwalior featuring 6 affiliated clubs in round-robin competition. The champion qualifies for the MPFA State Super League play-offs.',
                'points_for_win': 3,
                'points_for_draw': 1,
                'points_for_loss': 0,
                'is_featured': True,
                'banner_url': 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80'
            }
        )

        comp_cup, _ = Competition.objects.update_or_create(
            name='Captain Roop Singh Memorial Knockout Cup',
            season='2025-26',
            defaults={
                'category': Competition.Category.DISTRICT_CUP,
                'status': Competition.Status.UPCOMING,
                'description': 'Historic annual knockout tournament commemorating sports icon Captain Roop Singh, open to district clubs and college teams.',
                'is_featured': True,
                'banner_url': 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=1200&q=80'
            }
        )

        # Register clubs into senior competition
        for code, club in clubs_dict.items():
            CompetitionEntry.objects.get_or_create(competition=comp_senior, club=club)

        # 10. Fixtures and Results for Senior League
        now = timezone.now()
        matches_data = [
            # Finalized past matches
            (clubs_dict['GUFC'], clubs_dict['TSC'], v_roop, now - timedelta(days=12), 3, 1, Match.Status.FINALIZED, True, 'Matchday 1: High tempo match with Gwalior United dominating midfield possession.'),
            (clubs_dict['SFA'], clubs_dict['GCFC'], v_lnupe, now - timedelta(days=10), 2, 0, Match.Status.FINALIZED, True, 'Matchday 1: Clinical counter-attacking display by Scindia FA with a clean sheet.'),
            (clubs_dict['CTSC'], clubs_dict['FRFC'], v_railway, now - timedelta(days=7), 1, 1, Match.Status.FINALIZED, True, 'Matchday 1: Hard-fought draw at Padav grounds with both sides sharing spoils.'),
            (clubs_dict['GUFC'], clubs_dict['SFA'], v_roop, now - timedelta(days=4), 2, 2, Match.Status.FINALIZED, True, 'Matchday 2: Thrilling top-of-the-table clash ending in a pulsating 2-2 deadlock.'),
            (clubs_dict['TSC'], clubs_dict['CTSC'], v_jiwaji, now - timedelta(days=2), 2, 1, Match.Status.FINALIZED, True, 'Matchday 2: Tansen SC bounces back with late second-half winner.'),
            
            # Upcoming matches
            (clubs_dict['GCFC'], clubs_dict['FRFC'], v_roop, now + timedelta(days=2, hours=4), 0, 0, Match.Status.UPCOMING, False, 'Matchday 2: Both teams looking for their first league victory.'),
            (clubs_dict['GUFC'], clubs_dict['CTSC'], v_roop, now + timedelta(days=6, hours=3), 0, 0, Match.Status.UPCOMING, False, 'Matchday 3 fixture.'),
            (clubs_dict['SFA'], clubs_dict['FRFC'], v_lnupe, now + timedelta(days=8, hours=4), 0, 0, Match.Status.UPCOMING, False, 'Matchday 3 fixture.'),
        ]

        for home, away, ven, match_time, hscore, ascore, mstatus, verified, rpt in matches_data:
            m, _ = Match.objects.update_or_create(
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

        # Recalculate standings for Senior League
        recalculate_competition_standings(comp_senior.id)
        self.stdout.write(self.style.SUCCESS('  [Competitions] Competitions, fixtures & live standings calculated.'))

        # 11. News Categories and Articles
        cat_tourn, _ = NewsCategory.objects.get_or_create(name='Tournament Updates', defaults={'slug': 'tournament-updates'})
        cat_grass, _ = NewsCategory.objects.get_or_create(name='Grassroots & Youth', defaults={'slug': 'grassroots-youth'})
        cat_notice, _ = NewsCategory.objects.get_or_create(name='Official Circulars', defaults={'slug': 'official-circulars'})
        cat_tech_news, _ = NewsCategory.objects.get_or_create(name='Coaching & Refereeing', defaults={'slug': 'coaching-refereeing'})

        news_data = [
            ("Gwalior United and Scindia FA Share Spoils in Dramatic 2-2 Draw",
             "A packed Captain Roop Singh Stadium witnessed four goals as league leaders Gwalior United and Scindia FA played out a thrilling encounter.",
             '''<p>In what was hailed as the match of the season so far, <strong>Gwalior United FC</strong> and <strong>Scindia Football Academy</strong> shared points following an exhilarating 2-2 draw under floodlights at Captain Roop Singh Stadium.</p>
<p>United striker Aryan Sharma opened the scoring in the 14th minute with a thunderous volley from outside the penalty box. Scindia FA responded before half-time through a composed penalty by captain Rohan Gupta.</p>
<p>The second half saw relentless end-to-end action, with both goalkeepers producing stunning saves. GDFA President commended both teams for an exemplary display of technical football and sportsman spirit.</p>''',
             cat_tourn, True, "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80"),

            ("GDFA Announces Sub-Junior Under-15 Talent Hunt Trials at LNUPE",
             "Young footballers across Gwalior district are invited to register for comprehensive state championship scouting trials starting next week.",
             '''<p>The Gwalior District Football Association has officially published the schedule for the 2026 Sub-Junior Under-15 District Scouting Trials, which will be hosted at the LNUPE Football Stadium.</p>
<p>The selection committee, headed by Technical Director Vikram Rathore, will scout players born between 1st January 2011 and 31st December 2013 to form the official Gwalior District Squad for the upcoming Madhya Pradesh Inter-District Championship.</p>
<p>Interested candidates must submit their birth certificate, school verification letter, and register via the GDFA digital portal under the Get Involved section.</p>''',
             cat_grass, True, "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=800&q=80"),

            ("AIFF 'D' License Coaching Certification Course to be Hosted in Gwalior",
             "GDFA partners with Madhya Pradesh Football Association to conduct official coaching educator clinics for 24 district candidates.",
             '''<p>Aspiring coaches across Gwalior, Chambal and northern Madhya Pradesh will have the opportunity to earn their AIFF 'D' License qualification this March, announced GDFA Honorary General Secretary Manoj Sharma.</p>
<p>The 6-day intensive course covers modern grassroots pedagogy, child safeguarding, session planning, and practical pitch assessments conducted by an AIFF Lead Coach Educator.</p>''',
             cat_tech_news, False, "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=800&q=80"),

            ("Mandatory AIFF CRS Player Registration Circular for 2026 Season",
             "All affiliated clubs are directed to complete digital player verification on the central registration portal before the transfer deadline.",
             '''<p>GDFA Secretariat has issued an official circular reminding all district clubs that only players with verified AIFF CRS (Central Registration System) identification numbers are eligible for official tournament rosters.</p>
<p>Clubs failing to upload player clearance documents by the deadline will forfeit points in upcoming fixtures. Official circular documents are available in the GDFA Documents repository.</p>''',
             cat_notice, False, "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80"),
        ]

        for title, summary, body, category, feat, cover_url in news_data:
            NewsArticle.objects.update_or_create(
                title=title,
                defaults={
                    'summary': summary,
                    'content': body,
                    'category': category,
                    'is_featured': feat,
                    'cover_image_url': cover_url,
                    'status': NewsArticle.Status.PUBLISHED,
                    'published_at': now - timedelta(days=2),
                    'author_name': 'GDFA Media Bureau'
                }
            )
        self.stdout.write(self.style.SUCCESS('  [News] Published articles seeded.'))

        # 12. Media Gallery & Albums
        album_league, _ = GalleryAlbum.objects.update_or_create(
            title='Senior District League 2025-26 Matchday Action',
            defaults={
                'category': GalleryAlbum.Category.LEAGUES,
                'description': 'High-octane football moments, goals and celebration photographs from Captain Roop Singh Stadium.',
                'cover_image_url': 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80',
                'event_date': now.date()
            }
        )

        album_grass, _ = GalleryAlbum.objects.update_or_create(
            title='Grassroots Youth Training Festival at LNUPE',
            defaults={
                'category': GalleryAlbum.Category.TRAINING,
                'description': 'Over 150 young boys and girls participating in fun drills, mini matches and skill challenges.',
                'cover_image_url': 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=800&q=80',
                'event_date': (now - timedelta(days=15)).date()
            }
        )

        assets_data = [
            (album_league, "Opening Matchday Ceremony", "Captain Roop Singh Stadium packed with football enthusiasts.", "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=800&q=80"),
            (album_league, "Gwalior United Midfield Battle", "Tackle and interception during United vs Tansen SC.", "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=800&q=80"),
            (album_grass, "Under-13 Ball Control Drill", "Grassroots participants practicing agility and close dribbling.", "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=800&q=80"),
            (album_grass, "Coach Demonstration Session", "AFC instructor guiding coaches on positional play.", "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=800&q=80"),
        ]
        for alb, atitle, cap, f_url in assets_data:
            MediaAsset.objects.get_or_create(album=alb, title=atitle, defaults={'caption': cap, 'file_url': f_url, 'asset_type': MediaAsset.AssetType.IMAGE})

        # 13. Downloadable Official Documents
        docs_data = [
            ("GDFA Senior Division League Competition Regulations 2025-26", Document.Category.REGULATION, "Complete official handbook detailing competition structure, disciplinary sanctions, substitutions, and tie-breaker guidelines.", "1.8 MB", "2.1"),
            ("Circular 04/2026: AIFF CRS Central Player Registration Protocols", Document.Category.CIRCULAR, "Guidelines for clubs on registering domestic and amateur district players before season deadlines.", "420 KB", "1.0"),
            ("Club Affiliation & Annual Accreditation Renewal Form 2026-27", Document.Category.AFFILIATION_FORM, "Official documentation template required for all football clubs and academies seeking GDFA affiliation.", "850 KB", "3.0"),
            ("GDFA Annual Audited Financial & Activity Report 2024-25", Document.Category.REPORT, "Comprehensive statement of association accounts, grant allocation, grassroots expenditure and competition review.", "3.2 MB", "1.0"),
            ("Constitution & Governance Charter of Gwalior District Football Association", Document.Category.POLICY, "Approved memorandum of association and registered bylaws governing GDFA.", "2.4 MB", "4.0"),
        ]

        for dtitle, dcat, ddesc, dsize, dver in docs_data:
            Document.objects.update_or_create(
                title=dtitle,
                defaults={
                    'category': dcat,
                    'description': ddesc,
                    'file_size': dsize,
                    'version': dver,
                    'issue_date': now.date() - timedelta(days=10),
                    'file_url': 'https://www.the-aiff.com/media/uploads/2023/07/AIFF-Constitution-2023.pdf'
                }
            )
        self.stdout.write(self.style.SUCCESS('  [Documents] Downloadable PDFs & circulars seeded.'))

        # 14. Sponsors and Partners
        sponsors_data = [
            ("Madhya Pradesh Tourism", Sponsor.Tier.TITLE, "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=300&q=80", "https://www.mptourism.com", 1),
            ("Gwalior Smart City Development Corp", Sponsor.Tier.PRINCIPAL, "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&w=300&q=80", "https://gwalior.nic.in", 2),
            ("Nivia Sports India", Sponsor.Tier.OFFICIAL, "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=300&q=80", "https://niviasports.com", 3),
            ("LNUPE Gwalior Sports Foundation", Sponsor.Tier.GRASSROOTS, "https://images.unsplash.com/photo-1517649763962-0c623266ddc0?auto=format&fit=crop&w=300&q=80", "https://lnupe.edu.in", 4),
        ]
        for sname, stier, slogourl, sweb, sorder in sponsors_data:
            Sponsor.objects.update_or_create(
                name=sname,
                defaults={'tier': stier, 'logo_url': slogourl, 'website_url': sweb, 'display_order': sorder, 'is_active': True}
            )
        self.stdout.write(self.style.SUCCESS('  [Sponsors] Sponsors and partners seeded.'))

        # 15. Sample Enquiries
        enquiries_data = [
            (Enquiry.EnquiryType.CLUB_AFFILIATION, "Mahendra Chauhan", "mahendra@morarfc.org", "+91 98260 12345", "Morar United FC", "Application for Club Affiliation 2026", "Our club has maintained active youth squads for 3 years and wishes to apply for formal GDFA affiliation.", Enquiry.Status.PENDING),
            (Enquiry.EnquiryType.TRIALS_REGISTRATION, "Sunita Mishra", "sunita.mishra@gmail.com", "+91 94250 99881", "St. Paul School Gwalior", "Under-15 District Trials Registration for Son", "Requesting registration slot for my son (DOB 14/05/2011) for the upcoming district talent hunt trials.", Enquiry.Status.REVIEWED),
            (Enquiry.EnquiryType.GENERAL_CONTACT, "Deepak Verma", "deepak.verma@sportsmp.in", "+91 751 223344", "Madhya Pradesh Sports Directorate", "Inter-District Match Coordination", "Requesting confirmation regarding match dates at Captain Roop Singh Stadium.", Enquiry.Status.RESOLVED),
        ]
        for etype, ename, eemail, ephone, eorg, esubj, emsg, estat in enquiries_data:
            Enquiry.objects.get_or_create(
                email=eemail,
                subject=esubj,
                defaults={
                    'enquiry_type': etype,
                    'full_name': ename,
                    'phone': ephone,
                    'club_or_organization': eorg,
                    'message': emsg,
                    'status': estat
                }
            )

        # 16. Sample Initial Audit Logs
        AuditLog.objects.create(
            actor_email='admin@gwaliorfootball.org',
            action=AuditLog.Action.LOGIN,
            model_name='User',
            object_repr='admin@gwaliorfootball.org',
            changes={'note': 'Initial system deployment and configuration'}
        )
        AuditLog.objects.create(
            actor_email='admin@gwaliorfootball.org',
            action=AuditLog.Action.PUBLISH,
            model_name='Competition',
            object_repr='GDFA Senior District Division League 2025-26',
            changes={'action': 'Published official season schedule'}
        )

        self.stdout.write(self.style.SUCCESS('\nSUCCESS: All GDFA demo data seeded successfully!'))
        self.stdout.write(self.style.NOTICE('''
Administrative Credentials:
- Super Admin: admin@gwaliorfootball.org / GdfaAdmin@2026
- Content Editor: editor@gwaliorfootball.org / EditorPass@2026
- Competition Manager: competitions@gwaliorfootball.org / CompManager@2026
- Committee Manager: governance@gwaliorfootball.org / GovManager@2026
- Auditor: auditor@gwaliorfootball.org / AuditorPass@2026
'''))
