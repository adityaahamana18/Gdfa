import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Trophy, Calendar, Users, ArrowRight, ChevronLeft, ChevronRight, 
  MapPin, Shield, CheckCircle2, Award, FileText, Play, ExternalLink
} from 'lucide-react';
import { 
  contentService, footballService, governanceService, siteService 
} from '../api/client';
import { Badge } from '../components/common/Badge';
import { LoadingSpinner } from '../components/common/LoadingSpinner';

export const Home = () => {
  const [heroSlides, setHeroSlides] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [news, setNews] = useState([]);
  const [matches, setMatches] = useState([]);
  const [featuredComp, setFeaturedComp] = useState(null);
  const [standings, setStandings] = useState([]);
  const [executiveMembers, setExecutiveMembers] = useState([]);
  const [clubs, setClubs] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [sponsors, setSponsors] = useState([]);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [
          slidesRes,
          newsRes,
          matchesRes,
          compsRes,
          membersRes,
          clubsRes,
          galleryRes,
          sponsorsRes,
          settingsRes,
        ] = await Promise.all([
          contentService.getHeroSlides(),
          contentService.getNews({ limit: 4 }),
          footballService.getMatches({ limit: 6 }),
          footballService.getCompetitions({ featured: true }),
          governanceService.getMembers({ executive: true }),
          footballService.getClubs({ limit: 6 }),
          contentService.getAlbums({ limit: 3 }),
          contentService.getSponsors(),
          siteService.getSettings(),
        ]);

        setHeroSlides(slidesRes?.results || slidesRes || []);
        setNews(newsRes?.results || newsRes || []);
        setMatches(matchesRes?.results || matchesRes || []);
        setExecutiveMembers(membersRes?.results || membersRes || []);
        setClubs(clubsRes?.results || clubsRes || []);
        setGallery(galleryRes?.results || galleryRes || []);
        setSponsors(sponsorsRes?.results || sponsorsRes || []);
        setSettings(settingsRes);

        const compList = compsRes?.results || compsRes || [];
        if (compList.length > 0) {
          const mainComp = compList[0];
          setFeaturedComp(mainComp);
          const standingsRes = await footballService.getStandings({ competition: mainComp.id });
          setStandings(standingsRes?.results || standingsRes || []);
        }
      } catch (err) {
        console.error('Failed to load homepage data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Slide carousel timer
  useEffect(() => {
    if (heroSlides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  if (loading) return <LoadingSpinner fullPage text="Loading GDFA Official Portal..." />;

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  const activeSlide = heroSlides[currentSlide] || null;

  return (
    <div className="space-y-16 pb-16">
      {/* 1. Hero Image Slider */}
      {activeSlide && (
        <section className="relative bg-gdfa-dark text-white overflow-hidden min-h-[460px] sm:min-h-[540px] flex items-center">
          <div className="absolute inset-0 z-0">
            <img
              src={activeSlide.effective_image || activeSlide.image_url}
              alt={activeSlide.title}
              className="w-full h-full object-cover opacity-35 transform scale-105 transition-all duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-gdfa-dark via-gdfa-dark/80 to-transparent" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="max-w-2xl space-y-4">
              <span className="inline-block bg-gdfa-red text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-sm shadow-xs">
                Official Announcement
              </span>
              <h1 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight leading-tight">
                {activeSlide.title}
              </h1>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
                {activeSlide.subtitle}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to={activeSlide.cta_url || '/competitions'}
                  className="inline-flex items-center gap-2 bg-gdfa-red hover:bg-gdfa-crimson text-white text-sm font-bold uppercase tracking-wider px-6 py-3.5 rounded-lg shadow-md transition transform hover:-translate-y-0.5"
                >
                  <span>{activeSlide.cta_text || 'Explore Details'}</span>
                  <ArrowRight size={16} />
                </Link>
                <Link
                  to="/get-involved"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold px-5 py-3.5 rounded-lg border border-white/20 backdrop-blur-xs transition"
                >
                  <span>Get Involved</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Carousel Controls */}
          {heroSlides.length > 1 && (
            <div className="absolute bottom-6 right-6 z-20 flex items-center space-x-2">
              <button
                onClick={prevSlide}
                className="w-10 h-10 rounded-full bg-slate-900/60 hover:bg-gdfa-red text-white flex items-center justify-center transition border border-white/20"
                aria-label="Previous Slide"
              >
                <ChevronLeft size={20} />
              </button>
              <span className="text-xs font-semibold px-2">
                {currentSlide + 1} / {heroSlides.length}
              </span>
              <button
                onClick={nextSlide}
                className="w-10 h-10 rounded-full bg-slate-900/60 hover:bg-gdfa-red text-white flex items-center justify-center transition border border-white/20"
                aria-label="Next Slide"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </section>
      )}

      {/* 2. Match Center Ticker (Upcoming & Completed Matches) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-5">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b border-slate-100 gap-2">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-gdfa-red animate-pulse" />
              <h2 className="font-heading font-black text-gdfa-navy text-base sm:text-lg tracking-wide uppercase">
                GDFA Match Center
              </h2>
            </div>
            <Link
              to="/matches"
              className="text-xs font-bold text-gdfa-accent hover:text-gdfa-navy flex items-center gap-1"
            >
              <span>View Full Fixtures & Standings</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-4">
            {matches.slice(0, 3).map((m) => (
              <div
                key={m.id}
                className="bg-slate-50 hover:bg-white rounded-xl p-4 border border-slate-200 transition card-hover flex flex-col justify-between"
              >
                <div className="flex justify-between items-center text-[11px] text-slate-500 mb-3">
                  <span className="font-bold text-gdfa-blue truncate max-w-[160px]">
                    {m.competition_name || 'Senior District League'}
                  </span>
                  <Badge
                    variant={m.status === 'FINALIZED' ? 'success' : m.status === 'LIVE' ? 'live' : 'default'}
                    size="sm"
                  >
                    {m.status_display}
                  </Badge>
                </div>

                {/* Teams & Score */}
                <div className="space-y-2.5 my-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2.5 truncate">
                      <img
                        src={m.home_team_logo || '/placeholder-club.png'}
                        alt={m.home_team_name}
                        className="w-7 h-7 object-contain rounded-full bg-white p-0.5 border border-slate-200"
                      />
                      <span className="text-sm font-bold text-slate-800 truncate">
                        {m.home_team_name}
                      </span>
                    </div>
                    <span className="text-base font-black text-gdfa-navy px-2 py-0.5 rounded bg-white border border-slate-200">
                      {m.status === 'UPCOMING' ? '-' : m.home_score}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2.5 truncate">
                      <img
                        src={m.away_team_logo || '/placeholder-club.png'}
                        alt={m.away_team_name}
                        className="w-7 h-7 object-contain rounded-full bg-white p-0.5 border border-slate-200"
                      />
                      <span className="text-sm font-bold text-slate-800 truncate">
                        {m.away_team_name}
                      </span>
                    </div>
                    <span className="text-base font-black text-gdfa-navy px-2 py-0.5 rounded bg-white border border-slate-200">
                      {m.status === 'UPCOMING' ? '-' : m.away_score}
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between text-[11px] text-slate-500">
                  <span className="flex items-center gap-1 truncate">
                    <MapPin size={11} className="text-gdfa-red shrink-0" />
                    {m.venue_name || 'Captain Roop Singh Stadium'}
                  </span>
                  <span>{new Date(m.scheduled_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. President's & Secretary's Message (Association Spotlight) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white rounded-2xl p-8 shadow-sm border border-slate-200 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-gdfa-red font-bold text-xs uppercase tracking-wider">
                <Shield size={14} />
                <span>Association Vision & Leadership</span>
              </div>
              <h2 className="font-heading font-black text-gdfa-navy text-2xl sm:text-3xl">
                Nurturing Gwalior's Next Generation of Footballers
              </h2>
              <blockquote className="text-slate-600 leading-relaxed text-sm italic border-l-4 border-gdfa-gold pl-4 py-1">
                "{settings?.president_message || 'GDFA remains committed to nurturing youth grassroots talent, developing accredited coaches and referees, and conducting premier football leagues across Gwalior district.'}"
              </blockquote>
              <p className="text-slate-500 text-xs leading-relaxed">
                {settings?.secretary_message || 'Through structured district leagues, school football initiatives, and transparent governance, GDFA strives to elevate Gwalior football to the state and national spotlight.'}
              </p>
            </div>

            <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
                  alt="GDFA President"
                  className="w-12 h-12 rounded-full object-cover border-2 border-gdfa-gold"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-800">Shri Yashodhar Scindia</h4>
                  <p className="text-xs text-slate-500">President, GDFA</p>
                </div>
              </div>
              <Link
                to="/about"
                className="text-xs font-bold text-gdfa-accent hover:text-gdfa-navy flex items-center gap-1"
              >
                <span>Read Association Charter</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-gdfa-navy to-gdfa-blue rounded-2xl p-8 text-white flex flex-col justify-between shadow-md">
            <div>
              <span className="text-gdfa-gold font-bold text-xs uppercase tracking-widest">
                Quick Facts
              </span>
              <h3 className="font-heading font-black text-2xl text-white mt-1 mb-6">
                GDFA at a Glance
              </h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white/10 rounded-xl p-4 backdrop-blur-xs border border-white/10">
                  <span className="block text-3xl font-black text-gdfa-gold">1952</span>
                  <span className="text-xs text-slate-300 font-medium">Established Year</span>
                </div>
                <div className="bg-white/10 rounded-xl p-4 backdrop-blur-xs border border-white/10">
                  <span className="block text-3xl font-black text-gdfa-gold">12+</span>
                  <span className="text-xs text-slate-300 font-medium">Affiliated Clubs</span>
                </div>
                <div className="bg-white/10 rounded-xl p-4 backdrop-blur-xs border border-white/10">
                  <span className="block text-3xl font-black text-gdfa-gold">600+</span>
                  <span className="text-xs text-slate-300 font-medium">Registered Youth</span>
                </div>
                <div className="bg-white/10 rounded-xl p-4 backdrop-blur-xs border border-white/10">
                  <span className="block text-3xl font-black text-gdfa-gold">4</span>
                  <span className="text-xs text-slate-300 font-medium">Premier Venues</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-white/15">
              <Link
                to="/get-involved"
                className="w-full flex items-center justify-center gap-2 bg-gdfa-red hover:bg-gdfa-crimson text-white text-xs font-bold uppercase tracking-wider py-3 rounded-lg shadow-sm transition"
              >
                <span>Join Grassroots Scouting Trials</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Competition & Standings Spotlight */}
      {featuredComp && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-2">
            <div>
              <span className="text-xs font-bold text-gdfa-red uppercase tracking-wider">
                Premier Tournament
              </span>
              <h2 className="font-heading font-black text-gdfa-navy text-2xl sm:text-3xl">
                {featuredComp.name} ({featuredComp.season})
              </h2>
            </div>
            <Link
              to="/matches"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-gdfa-accent hover:text-gdfa-navy"
            >
              <span>Full Standings & Rules</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-900 text-white font-heading font-bold uppercase text-[11px] tracking-wider">
                  <tr>
                    <th className="py-3 px-4 text-center w-12">Pos</th>
                    <th className="py-3 px-4">Club</th>
                    <th className="py-3 px-3 text-center">P</th>
                    <th className="py-3 px-3 text-center">W</th>
                    <th className="py-3 px-3 text-center">D</th>
                    <th className="py-3 px-3 text-center">L</th>
                    <th className="py-3 px-3 text-center hidden sm:table-cell">GF</th>
                    <th className="py-3 px-3 text-center hidden sm:table-cell">GA</th>
                    <th className="py-3 px-3 text-center">GD</th>
                    <th className="py-3 px-4 text-center font-black text-gdfa-gold">Pts</th>
                    <th className="py-3 px-4 text-center hidden md:table-cell">Form</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {standings.map((row) => (
                    <tr
                      key={row.id}
                      className="hover:bg-blue-50/40 transition duration-150"
                    >
                      <td className="py-3 px-4 text-center font-bold text-slate-700">
                        {row.position}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-3">
                          <img
                            src={row.club_logo || '/placeholder-club.png'}
                            alt={row.club_name}
                            className="w-6 h-6 object-contain rounded-full bg-slate-50 border border-slate-200 p-0.5"
                          />
                          <span className="font-bold text-slate-800">{row.club_name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-center text-slate-600">{row.played}</td>
                      <td className="py-3 px-3 text-center text-slate-600">{row.won}</td>
                      <td className="py-3 px-3 text-center text-slate-600">{row.drawn}</td>
                      <td className="py-3 px-3 text-center text-slate-600">{row.lost}</td>
                      <td className="py-3 px-3 text-center text-slate-500 hidden sm:table-cell">{row.goals_for}</td>
                      <td className="py-3 px-3 text-center text-slate-500 hidden sm:table-cell">{row.goals_against}</td>
                      <td className="py-3 px-3 text-center font-semibold text-slate-700">
                        {row.goal_difference > 0 ? `+${row.goal_difference}` : row.goal_difference}
                      </td>
                      <td className="py-3 px-4 text-center font-black text-gdfa-navy text-sm bg-slate-50/80">
                        {row.points}
                      </td>
                      <td className="py-3 px-4 text-center hidden md:table-cell">
                        <div className="flex items-center justify-center space-x-1">
                          {row.form ? (
                            row.form.split(',').map((char, i) => (
                              <span
                                key={i}
                                className={`w-5 h-5 rounded-xs text-[10px] font-black flex items-center justify-center text-white ${
                                  char === 'W'
                                    ? 'bg-emerald-600'
                                    : char === 'D'
                                    ? 'bg-amber-500'
                                    : 'bg-rose-500'
                                }`}
                              >
                                {char}
                              </span>
                            ))
                          ) : (
                            <span className="text-slate-400 text-xs">-</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* 5. Latest News & Announcements */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-2">
          <div>
            <span className="text-xs font-bold text-gdfa-red uppercase tracking-wider">
              Press & Bulletins
            </span>
            <h2 className="font-heading font-black text-gdfa-navy text-2xl sm:text-3xl">
              Latest News & Circulars
            </h2>
          </div>
          <Link
            to="/news"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-gdfa-accent hover:text-gdfa-navy"
          >
            <span>View All Press Releases</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {news.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 card-hover flex flex-col justify-between"
            >
              <div>
                <div className="relative h-44 overflow-hidden bg-slate-900">
                  <img
                    src={item.effective_cover || item.cover_image_url}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge variant="primary" size="sm">
                      {item.category_name || 'News'}
                    </Badge>
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <span className="text-[11px] font-semibold text-slate-400 block">
                    {new Date(item.published_at || item.created_at).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                  <h3 className="font-heading font-bold text-slate-900 text-base line-clamp-2 leading-snug hover:text-gdfa-red transition">
                    <Link to={`/news/${item.slug}`}>{item.title}</Link>
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0">
                <Link
                  to={`/news/${item.slug}`}
                  className="text-xs font-bold text-gdfa-navy hover:text-gdfa-red inline-flex items-center gap-1"
                >
                  <span>Read Article</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. Affiliated Clubs Spotlight */}
      <section className="bg-slate-100/70 py-16 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-2">
            <div>
              <span className="text-xs font-bold text-gdfa-red uppercase tracking-wider">
                District Football Roster
              </span>
              <h2 className="font-heading font-black text-gdfa-navy text-2xl sm:text-3xl">
                Affiliated Clubs & Academies
              </h2>
            </div>
            <Link
              to="/clubs"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-gdfa-accent hover:text-gdfa-navy"
            >
              <span>Explore All Clubs</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {clubs.map((c) => (
              <div
                key={c.id}
                className="bg-white rounded-xl p-5 text-center border border-slate-200 card-hover flex flex-col items-center justify-between"
              >
                <div className="w-16 h-16 rounded-full bg-slate-50 border border-slate-100 p-2 mb-3 flex items-center justify-center">
                  <img
                    src={c.effective_logo || c.logo_url}
                    alt={c.name}
                    className="max-h-full object-contain"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-xs sm:text-sm line-clamp-1">
                    {c.name}
                  </h4>
                  <span className="text-[11px] text-slate-400 font-semibold block mt-0.5">
                    Estd. {c.established_year}
                  </span>
                </div>
                <div className="mt-3">
                  <Badge variant="success" size="sm">
                    {c.affiliation_status_display || 'Affiliated'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Sponsors & Federation Partners */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Supporting District Football Excellence
          </span>
          <h2 className="font-heading font-bold text-gdfa-navy text-xl sm:text-2xl mt-1">
            Our Official Partners & Patrons
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
          {sponsors.map((s) => (
            <a
              key={s.id}
              href={s.website_url || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-xl p-6 border border-slate-200 flex flex-col items-center justify-center text-center hover:border-gdfa-accent transition group h-32"
            >
              <img
                src={s.logo_url || '/placeholder-sponsor.png'}
                alt={s.name}
                className="max-h-12 max-w-[140px] object-contain grayscale group-hover:grayscale-0 transition"
              />
              <span className="text-[11px] font-bold text-slate-500 mt-2 block">
                {s.name}
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};

