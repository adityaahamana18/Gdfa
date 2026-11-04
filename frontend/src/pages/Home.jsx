import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trophy, Calendar, Users, ArrowRight, ChevronLeft, ChevronRight, 
  MapPin, Shield, CheckCircle2, Award, FileText, Play, Pause, ExternalLink,
  Sparkles, Clock, ArrowUpRight, Flame, ChevronRight as ChevronIcon,
  Crown, Briefcase
} from 'lucide-react';
import { 
  contentService, footballService, governanceService, siteService 
} from '../api/client';
import { Badge } from '../components/common/Badge';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { InfiniteMarquee } from '../components/common/InfiniteMarquee';
import { SEO } from '../components/common/SEO';
import { 
  Reveal, 
  StaggerContainer, 
  StaggerItem, 
  ImageReveal, 
  AnimatedHeading, 
  MotionButton,
  ParallaxLayer,
  TacticalPitchGraphics,
  CrazyOrbitalRings,
  MOTION_EASE 
} from '../components/motion/Motion';
import { FootballKickTransition } from '../components/motion/FootballKickTransition';

export const Home = () => {
  const cachedHome = React.useMemo(() => {
    try {
      const raw = localStorage.getItem('gdfa_home_cache');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }, []);

  const [heroSlides, setHeroSlides] = useState(cachedHome?.heroSlides || []);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [news, setNews] = useState(cachedHome?.news || []);
  const [matches, setMatches] = useState(cachedHome?.matches || []);
  const [featuredComp, setFeaturedComp] = useState(cachedHome?.featuredComp || null);
  const [standings, setStandings] = useState(cachedHome?.standings || []);
  const [clubs, setClubs] = useState(cachedHome?.clubs || []);
  const [gallery, setGallery] = useState(cachedHome?.gallery || []);
  const [sponsors, setSponsors] = useState(cachedHome?.sponsors || []);
  const [settings, setSettings] = useState(cachedHome?.settings || null);
  const [loading, setLoading] = useState(!cachedHome);

  // Cold-start protection: Never lock user in loading state for more than 3.5s
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [
          slidesRes,
          newsRes,
          matchesRes,
          compsRes,
          clubsRes,
          galleryRes,
          sponsorsRes,
          settingsRes,
        ] = await Promise.all([
          contentService.getHeroSlides(),
          contentService.getNews({ limit: 4 }),
          footballService.getMatches({ limit: 6 }),
          footballService.getCompetitions({ featured: true }),
          footballService.getClubs({ limit: 6 }),
          contentService.getAlbums({ limit: 4 }),
          contentService.getSponsors(),
          siteService.getSettings(),
        ]);

        const slidesData = slidesRes?.results || slidesRes || [];
        const newsData = newsRes?.results || newsRes || [];
        const matchesData = matchesRes?.results || matchesRes || [];
        const clubsData = clubsRes?.results || clubsRes || [];
        const galleryData = galleryRes?.results || galleryRes || [];
        const sponsorsData = sponsorsRes?.results || sponsorsRes || [];

        setHeroSlides(slidesData);
        setNews(newsData);
        setMatches(matchesData);
        setClubs(clubsData);
        setGallery(galleryData);
        setSponsors(sponsorsData);
        setSettings(settingsRes);

        const compList = compsRes?.results || compsRes || [];
        let mainComp = null;
        let standingsData = [];
        if (compList.length > 0) {
          mainComp = compList[0];
          setFeaturedComp(mainComp);
          const standingsRes = await footballService.getStandings({ competition: mainComp.id });
          standingsData = standingsRes?.results || standingsRes || [];
          setStandings(standingsData);
        }

        // Save fresh snapshot to cache for instant sub-second future loads
        try {
          localStorage.setItem('gdfa_home_cache', JSON.stringify({
            heroSlides: slidesData,
            news: newsData,
            matches: matchesData,
            clubs: clubsData,
            gallery: galleryData,
            sponsors: sponsorsData,
            settings: settingsRes,
            featuredComp: mainComp,
            standings: standingsData,
          }));
        } catch (e) {
          // ignore localStorage quota errors
        }
      } catch (err) {
        console.error('Failed to load homepage data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Fallback authentic tournament ceremony slides if database is initializing
  const fallbackTournamentSlides = [
    {
      id: 1,
      image: '/images/gdfa-u15-league-banner.jpg',
      title: 'Gwalior Under-15 Football League 2026',
      subtitle: 'Official tournament stage backdrop organized by GDFA & Sports and Youth Welfare Department Gwalior.',
      tag: 'Stage Backdrop Banner',
      venue: 'Captain Roop Singh Stadium'
    },
    {
      id: 2,
      image: '/images/gdfa-flag-parade.jpg',
      title: 'GDFA Official Crest Flag March',
      subtitle: 'Youth footballers carrying the official association crest flag across the stadium pitch.',
      tag: 'GDFA Flag March-Past',
      venue: 'Captain Roop Singh Stadium'
    },
    {
      id: 3,
      image: '/images/gdfa-stadium-opening-ceremony.jpg',
      title: 'Participating Teams Grand Assembly',
      subtitle: 'All affiliated club squads assembled on stadium turf during opening declarations.',
      tag: 'Grand Team Lineup',
      venue: 'Captain Roop Singh Stadium Arena'
    },
    {
      id: 4,
      image: '/images/gdfa-u15-league-podium.jpg',
      title: 'Official Trophy & Match Ball Stand',
      subtitle: 'Official tournament match ball and trophy presentation podium stand.',
      tag: 'Trophy & Match Ball Stand',
      venue: 'Captain Roop Singh Stadium'
    },
    {
      id: 5,
      image: '/images/galav-fc-parade.jpg',
      title: 'Galav Football Club Youth Parade',
      subtitle: 'Galav FC youth squad parading proudly with their golden lion standard.',
      tag: 'Galav FC Squad Parade',
      venue: 'Opening Ceremony Parade'
    },
    {
      id: 6,
      image: '/images/birla-nagar-fc-parade.jpg',
      title: 'Birla Nagar FC — Play Smart, Play Together',
      subtitle: 'Birla Nagar FC contingent led by team captain bearing the golden eagle banner.',
      tag: 'Birla Nagar FC Parade',
      venue: 'Opening Ceremony Parade'
    },
    {
      id: 7,
      image: '/images/mlb-boys-fc-parade.jpg',
      title: 'MLB Boys FC — Strength in Unity',
      subtitle: 'MLB Boys Football Club squad marching in disciplined team formation.',
      tag: 'MLB Boys FC March Past',
      venue: 'Opening Ceremony Parade'
    },
    {
      id: 8,
      image: '/images/gdfa-youth-action-player.jpg',
      title: 'Under-15 Match Action & Ball Control',
      subtitle: 'Dynamic match moment capturing youth footballer #8 controlling play under pressure.',
      tag: 'Championship Match Action',
      venue: 'U-15 District Championship'
    },
  ];

  // Dynamic database-driven media assets extracted from backend Gallery Albums
  const activeGalleryAssets = React.useMemo(() => {
    const assets = [];
    gallery.forEach((alb) => {
      if (alb.assets && Array.isArray(alb.assets)) {
        alb.assets.forEach((ast) => {
          assets.push({
            id: ast.id,
            image: ast.file || ast.file_url,
            title: ast.title,
            subtitle: ast.caption || alb.description || 'Gwalior District Football Association Tournament Photography',
            tag: alb.category || 'Official Tournament Photo',
            venue: alb.title || 'Captain Roop Singh Stadium',
          });
        });
      }
    });
    return assets.length > 0 ? assets : fallbackTournamentSlides;
  }, [gallery]);

  // Dynamic database-driven hero slides (always ensures all 8 tournament ceremony photos are present)
  const activeHeroSlides = heroSlides.length >= 8 ? heroSlides : fallbackTournamentSlides;

  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [gallerySlideIdx, setGallerySlideIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [expandedClubId, setExpandedClubId] = useState(null);

  // Mobile Touch Swipe support for Gallery Theater slideshow
  const [galleryTouchStart, setGalleryTouchStart] = useState(null);
  const handleGalleryTouchStart = (e) => setGalleryTouchStart(e.targetTouches[0].clientX);
  const handleGalleryTouchEnd = (e) => {
    if (galleryTouchStart === null) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = galleryTouchStart - touchEnd;
    if (diff > 40) {
      // Swiped left -> next
      setGallerySlideIdx((prev) => (prev + 1) % activeGalleryAssets.length);
    } else if (diff < -40) {
      // Swiped right -> prev
      setGallerySlideIdx((prev) => (prev - 1 + activeGalleryAssets.length) % activeGalleryAssets.length);
    }
    setGalleryTouchStart(null);
  };

  // Continuous auto-sliding for Hero section every 3.8s (animating way without manual options)
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlideIdx((prev) => (prev + 1) % activeHeroSlides.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [activeHeroSlides.length]);

  // Auto-advance for Gallery Theater slideshow (every 5 seconds, pausable)
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setGallerySlideIdx((prev) => (prev + 1) % activeGalleryAssets.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPlaying, activeGalleryAssets.length]);

  // Auto-advance for Gallery Theater slideshow (every 5 seconds, pausable)
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setGallerySlideIdx((prev) => (prev + 1) % activeGalleryAssets.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPlaying, activeGalleryAssets.length]);

  if (loading) return <LoadingSpinner fullPage text="Loading GDFA Official Federation Portal..." />;

  const currentHeroSlide = activeHeroSlides[heroSlideIdx % activeHeroSlides.length];
  const currentGalleryItem = activeGalleryAssets[gallerySlideIdx % activeGalleryAssets.length];
  const featuredNews = news[0];
  const supportingNews = news.slice(1, 4);

  return (
    <div className="space-y-16 sm:space-y-24 pb-20 overflow-x-hidden">
      <SEO
        title="GDFA – Gwalior District Football Association | Official Website"
        description="Official website of the Gwalior District Football Association (GDFA). Governing district football, official leagues, club affiliations, referee accreditation, and executive leadership in Gwalior, Madhya Pradesh."
        canonical="https://www.gdfa.in/"
        ogType="website"
        ogImage="/logo.png"
        keywords="GDFA, GDFA Gwalior, Gwalior District Football Association, GDFA Secretary, GDFA Secretary Vinay Kadam, Vinay Kadam, GDFA President, GDFA Office Bearers, GDFA Football Association, MPFA, AIFF"
      />

      {/* ========================================================
          1. CINEMATIC FOOTBALL HERO BANNER (TEXT OVERLAID ON IMAGE)
         ======================================================== */}
      <section className="bg-gdfa-dark text-white relative overflow-hidden pt-3 sm:pt-5 pb-10 sm:pb-14 border-b border-white/10">
        {/* Subtle dark texture background with Stadium Floodlight radial beam */}
        <div className="absolute inset-0 bg-gradient-to-br from-gdfa-dark via-gdfa-navy to-gdfa-dark opacity-98 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_65%_25%,rgba(230,57,70,0.22)_0%,rgba(10,17,40,0.92)_55%,#060B1A_100%)] pointer-events-none" />
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        {/* Tactical Pitch Graphics */}
        <TacticalPitchGraphics className="opacity-15 text-white/50" />

        <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 w-full">
          {/* Top Federation Status Bar */}
          <div className="flex items-center justify-between gap-2 mb-2.5 sm:mb-3.5">
            <div className="inline-flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-gdfa-red animate-pulse shrink-0" />
              <span className="text-white text-[10px] sm:text-xs font-black uppercase tracking-[0.14em] sm:tracking-[0.18em] truncate">
                {settings?.association_name || 'Gwalior District Football Association'} • Estd. {settings?.established_year || '1952'}
              </span>
            </div>
            <div className="hidden sm:inline-flex items-center gap-1.5 text-gdfa-gold font-bold text-xs bg-white/5 px-3 py-1 rounded-full border border-white/10 shrink-0">
              <Award size={13} />
              <span>AIFF & MPFA Sanctioned</span>
            </div>
          </div>

          {/* Master Hero Banner: Full-Width Image with Dynamic Animated Text Card */}
          <div className="relative w-full h-[480px] xs:h-[520px] sm:h-[550px] lg:h-[600px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-white/20 bg-slate-950 group select-none">
            {/* 1. Ambient Lighting Glow */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
              <AnimatePresence initial={false}>
                <motion.img
                  key={`ambient-${currentHeroSlide?.image || currentHeroSlide?.effective_image || currentHeroSlide?.image_url}`}
                  src={currentHeroSlide?.image || currentHeroSlide?.effective_image || currentHeroSlide?.image_url}
                  alt=""
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.4 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7 }}
                  className="w-full h-full object-cover scale-150 blur-3xl select-none"
                />
              </AnimatePresence>
            </div>

            {/* 2. Slide Image: High-Visibility, Bright & Crisp */}
            <AnimatePresence initial={false}>
              <motion.div
                key={currentHeroSlide?.image || currentHeroSlide?.effective_image || currentHeroSlide?.image_url}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <img
                  src={currentHeroSlide?.image || currentHeroSlide?.effective_image || currentHeroSlide?.image_url}
                  alt={currentHeroSlide?.title}
                  className="w-full h-full object-cover object-center brightness-105 contrast-105 saturate-110"
                />
              </motion.div>
            </AnimatePresence>

            {/* 3. Soft Bottom-Only Vignette Gradient (Top 60% of Image is Completely Open & Bright) */}
            <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-transparent z-10 pointer-events-none" />

            {/* 4. Top Tag Bar Overlaid on the Image */}
            <div className="absolute top-3.5 sm:top-5 left-3.5 sm:left-6 right-3.5 sm:right-6 z-20 flex items-center justify-between gap-2 pointer-events-none">
              <div className="hidden xs:inline-flex items-center gap-1.5 bg-slate-950/80 backdrop-blur-md text-slate-200 text-[10px] sm:text-xs font-bold px-3 py-1.5 rounded-full border border-white/20 shadow-lg">
                <MapPin size={12} className="text-gdfa-red shrink-0" />
                <span className="truncate">{currentHeroSlide?.venue || 'Captain Roop Singh Stadium'}</span>
              </div>
            </div>

            {/* 5. Seamless Integrated Editorial Content Directly on Image (Zero Box / No Card) */}
            <div className="absolute bottom-5 sm:bottom-8 left-4 sm:left-8 right-4 sm:right-8 z-20 max-w-3xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentHeroSlide?.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: MOTION_EASE }}
                  className="space-y-2.5 sm:space-y-3.5"
                >
                  {/* Subtle Pill Tag */}
                  <div className="inline-flex items-center gap-2 bg-slate-950/60 backdrop-blur-xs text-gdfa-gold text-[10px] sm:text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full border border-white/20 shadow-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-gdfa-red animate-ping shrink-0" />
                    <span className="truncate">0{(heroSlideIdx % activeHeroSlides.length) + 1} / 0{activeHeroSlides.length} — {currentHeroSlide?.tag || 'Official Tournament Showcase'}</span>
                  </div>

                  {/* Big Crisp Typography Directly Over Image */}
                  <h1 className="font-heading font-black text-2xl xs:text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-[1.08] drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
                    {currentHeroSlide?.title}
                  </h1>

                  {/* Red Accent Reveal Line */}
                  <div className="h-1 w-20 bg-gradient-to-r from-gdfa-red to-gdfa-gold rounded-full shadow-lg" />

                  {/* Subtitle with Drop Shadow */}
                  <p className="text-xs sm:text-sm lg:text-base text-slate-100 leading-relaxed font-medium drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] line-clamp-2 sm:line-clamp-3 max-w-2xl">
                    {currentHeroSlide?.subtitle}
                  </p>

                  {/* Action CTA Buttons Directly on Image */}
                  <div className="pt-1.5 flex flex-col xs:flex-row items-stretch xs:items-center gap-2.5 sm:gap-3">
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Link
                        to={currentHeroSlide?.cta_url || '/competitions'}
                        className="w-full xs:w-auto inline-flex items-center justify-center gap-2 shimmer-button text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider px-5 sm:px-6 py-3 rounded-xl shadow-xl shadow-red-950/60 transition text-center"
                      >
                        <span>{currentHeroSlide?.cta_text || 'Match Centre & Scores'}</span>
                        <ArrowRight size={15} />
                      </Link>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Link
                        to="/get-involved"
                        className="w-full xs:w-auto inline-flex items-center justify-center gap-2 bg-white/20 hover:bg-white/30 text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider px-4 sm:px-5 py-3 rounded-xl border border-white/25 backdrop-blur-sm transition text-center shadow-lg"
                      >
                        <Sparkles size={14} className="text-gdfa-gold" />
                        <span>Join GDFA / Trials</span>
                      </Link>
                    </motion.div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* 6. Navigation Controls: Next / Prev Arrows */}
            <button
              type="button"
              onClick={() => setHeroSlideIdx((prev) => (prev - 1 + activeHeroSlides.length) % activeHeroSlides.length)}
              className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-950/60 hover:bg-gdfa-red text-white flex items-center justify-center backdrop-blur-md border border-white/20 transition active:scale-95 opacity-0 group-hover:opacity-100 focus:opacity-100 shadow-xl"
              aria-label="Previous slide"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => setHeroSlideIdx((prev) => (prev + 1) % activeHeroSlides.length)}
              className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-950/60 hover:bg-gdfa-red text-white flex items-center justify-center backdrop-blur-md border border-white/20 transition active:scale-95 opacity-0 group-hover:opacity-100 focus:opacity-100 shadow-xl"
              aria-label="Next slide"
            >
              <ChevronRight size={20} />
            </button>

            {/* 7. Slide Indicator Dots */}
            <div className="absolute bottom-3 sm:bottom-4 right-3.5 sm:right-7 z-20 hidden xs:flex items-center gap-1.5 bg-slate-950/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20">
              {activeHeroSlides.map((s, idx) => (
                <button
                  key={s.id || idx}
                  type="button"
                  onClick={() => setHeroSlideIdx(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === (heroSlideIdx % activeHeroSlides.length)
                      ? 'w-6 bg-gdfa-red shadow-sm shadow-red-500/80'
                      : 'w-2 bg-white/40 hover:bg-white/80'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                  title={s.title}
                />
              ))}
            </div>

            {/* 8. Minimalist Red & Gold Progress Laser Line at Bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/15 z-30 overflow-hidden">
              <motion.div
                key={heroSlideIdx}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 3.8, ease: 'linear' }}
                className="h-full bg-gradient-to-r from-gdfa-red via-gdfa-gold to-gdfa-crimson"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          1.5 FEDERATION IMPACT METRICS (VIBRANT & INSTANT)
         ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-10 relative z-30">
        {/* Animated 4-Metric Stats Bar with Glowing Hover Accents */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
          <motion.div 
            whileHover={{ y: -5, scale: 1.02 }}
            className="bg-gradient-to-br from-white via-red-50/30 to-white backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-red-200/80 shadow-lg hover:shadow-xl hover:shadow-red-500/10 hover:border-gdfa-red transition-all flex items-center gap-3.5"
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-red-500 to-rose-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-red-500/30">
              <Shield size={22} className="stroke-[2.2]" />
            </div>
            <div className="min-w-0">
              <span className="font-heading font-black text-xl sm:text-2xl text-gdfa-navy block tracking-tight leading-none">
                {settings?.established_year || '1952'}
              </span>
              <span className="text-[10px] sm:text-[11px] font-extrabold text-red-700/80 uppercase tracking-wider block mt-1 truncate">
                Estd. Legacy (74+ Yrs)
              </span>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5, scale: 1.02 }}
            className="bg-gradient-to-br from-white via-amber-50/30 to-white backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-amber-200/80 shadow-lg hover:shadow-xl hover:shadow-amber-500/10 hover:border-amber-500 transition-all flex items-center gap-3.5"
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 text-white flex items-center justify-center shrink-0 shadow-md shadow-amber-500/30">
              <Users size={22} className="stroke-[2.2]" />
            </div>
            <div className="min-w-0">
              <span className="font-heading font-black text-xl sm:text-2xl text-gdfa-navy block tracking-tight leading-none">
                1,200+
              </span>
              <span className="text-[10px] sm:text-[11px] font-extrabold text-amber-700/80 uppercase tracking-wider block mt-1 truncate">
                Registered Athletes
              </span>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5, scale: 1.02 }}
            className="bg-gradient-to-br from-white via-blue-50/30 to-white backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-blue-200/80 shadow-lg hover:shadow-xl hover:shadow-blue-500/10 hover:border-gdfa-blue transition-all flex items-center gap-3.5"
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-blue-500/30">
              <Trophy size={22} className="stroke-[2.2]" />
            </div>
            <div className="min-w-0">
              <span className="font-heading font-black text-xl sm:text-2xl text-gdfa-navy block tracking-tight leading-none">
                30+
              </span>
              <span className="text-[10px] sm:text-[11px] font-extrabold text-blue-700/80 uppercase tracking-wider block mt-1 truncate">
                Affiliated Clubs
              </span>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5, scale: 1.02 }}
            className="bg-gradient-to-br from-white via-emerald-50/30 to-white backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-emerald-200/80 shadow-lg hover:shadow-xl hover:shadow-emerald-500/10 hover:border-emerald-500 transition-all flex items-center gap-3.5"
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-emerald-500/30">
              <CheckCircle2 size={22} className="stroke-[2.2]" />
            </div>
            <div className="min-w-0">
              <span className="font-heading font-black text-xl sm:text-2xl text-gdfa-navy block tracking-tight leading-none">
                AIFF & MPFA
              </span>
              <span className="text-[10px] sm:text-[11px] font-extrabold text-emerald-700/80 uppercase tracking-wider block mt-1 truncate">
                Sanctioned Body
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Infinite Editorial Text Marquee Ribbon */}
      <InfiniteMarquee speed={22} variant="dark" className="my-2 shadow-sm" />

      {/* ========================================================
          2. OFFICIAL MATCH CENTRE (Scoreboard Cards)
         ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <Reveal direction="up">
          <div className="bg-white rounded-xl shadow-xl border border-gdfa-border p-5 sm:p-7">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b border-slate-100 gap-2">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-gdfa-red animate-pulse" />
                <h2 className="font-heading font-black text-gdfa-navy text-sm sm:text-base tracking-wide uppercase">
                  GDFA Official Match Centre
                </h2>
              </div>
              <Link
                to="/matches"
                className="text-xs font-extrabold text-gdfa-red hover:text-gdfa-crimson inline-flex items-center gap-1 uppercase tracking-wider group"
              >
                <span>View Full Fixtures & Standings</span>
                <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            {matches.length > 0 ? (
              <StaggerContainer className={`grid gap-4 pt-5 ${matches.length === 1 ? 'grid-cols-1 max-w-xl mx-auto' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'}`}>
                {matches.slice(0, 3).map((m) => (
                  <StaggerItem
                    key={m.id}
                    className="bg-slate-50 hover:bg-white rounded-xl p-4 sm:p-5 border border-slate-200 hover:border-gdfa-red/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                  >
                    {/* Competition Header */}
                    <div className="flex justify-between items-center text-[11px] text-slate-500 mb-3">
                      <span className="font-bold text-gdfa-navy truncate max-w-[180px]">
                        {m.competition_name || 'Senior District League'}
                      </span>
                      <Badge
                        variant={m.status === 'FINALIZED' ? 'success' : m.status === 'LIVE' ? 'live' : 'default'}
                        size="sm"
                      >
                        {m.status_display}
                      </Badge>
                    </div>

                    {/* Teams & Scoreboard Numbers */}
                    <div className="space-y-2.5 my-1">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2.5 truncate">
                          <img
                            src={m.home_team_logo || '/placeholder-club.png'}
                            alt={m.home_team_name}
                            className="w-7 h-7 object-contain rounded-full bg-white p-0.5 border border-slate-200 shrink-0"
                          />
                          <span className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                            {m.home_team_name}
                          </span>
                        </div>
                        <span className="text-base font-black text-gdfa-navy px-2.5 py-0.5 rounded-sm bg-white border border-slate-200 shadow-2xs font-mono shrink-0">
                          {m.status === 'UPCOMING' ? '-' : m.home_score}
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2.5 truncate">
                          <img
                            src={m.away_team_logo || '/placeholder-club.png'}
                            alt={m.away_team_name}
                            className="w-7 h-7 object-contain rounded-full bg-white p-0.5 border border-slate-200 shrink-0"
                          />
                          <span className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                            {m.away_team_name}
                          </span>
                        </div>
                        <span className="text-base font-black text-gdfa-navy px-2.5 py-0.5 rounded-sm bg-white border border-slate-200 shadow-2xs font-mono shrink-0">
                          {m.status === 'UPCOMING' ? '-' : m.away_score}
                        </span>
                      </div>
                    </div>

                    {/* Venue & Kickoff Footer */}
                    <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between text-[11px] text-slate-500">
                      <span className="flex items-center gap-1 truncate text-slate-600">
                        <MapPin size={12} className="text-gdfa-red shrink-0" />
                        <span className="truncate">{m.venue_name || 'Captain Roop Singh Stadium'}</span>
                      </span>
                      <span className="font-semibold text-slate-800 shrink-0">
                        {new Date(m.scheduled_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                      </span>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            ) : (
              <div className="text-center py-10 text-slate-500 text-xs">
                No live matches currently in session. View our season fixture calendar.
              </div>
            )}
          </div>
        </Reveal>
      </section>

      {/* ========================================================
          3. FEATURED LEAGUE & POINTS TABLE (AIFF Style Standings)
          OCCASIONAL SIGNATURE FOOTBALL KICK TRANSITION
         ======================================================== */}
      {featuredComp && (
        <FootballKickTransition>
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Tournament Spotlight Card */}
              <div className="lg:col-span-4">
              <Reveal direction="left">
                <div className="bg-gdfa-navy text-white rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl border-t-4 border-gdfa-red relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-gdfa-navy via-slate-900 to-gdfa-navy opacity-90 pointer-events-none" />
                  <div className="relative z-10 space-y-5">
                    <div>
                      <span className="inline-block bg-gdfa-red text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-xs mb-2 shadow-xs">
                        Official Sanctioned League
                      </span>
                      <h3 className="font-heading font-black text-2xl sm:text-3xl text-white leading-tight">
                        {featuredComp.name}
                      </h3>
                      <p className="text-xs text-gdfa-gold font-bold uppercase tracking-wider mt-1">
                        Season {featuredComp.season} • {featuredComp.category_display}
                      </p>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed">
                      {featuredComp.description || 'The premier division district football league of Gwalior, featuring registered clubs competing for state qualification.'}
                    </p>

                    {/* Tournament Scoring Rules */}
                    <div className="grid grid-cols-3 gap-2 bg-white/10 p-3 rounded-xl text-center border border-white/10">
                      <div>
                        <span className="block text-xs font-black text-gdfa-gold">+{featuredComp.points_for_win}</span>
                        <span className="text-[10px] text-slate-300 uppercase">Win Pts</span>
                      </div>
                      <div>
                        <span className="block text-xs font-black text-white">+{featuredComp.points_for_draw}</span>
                        <span className="text-[10px] text-slate-300 uppercase">Draw Pt</span>
                      </div>
                      <div>
                        <span className="block text-xs font-black text-slate-400">+{featuredComp.points_for_loss}</span>
                        <span className="text-[10px] text-slate-300 uppercase">Loss</span>
                      </div>
                    </div>

                    <div className="pt-2">
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Link
                          to="/competitions"
                          className="w-full flex items-center justify-center gap-2 bg-white text-gdfa-navy hover:bg-gdfa-red hover:text-white text-xs font-extrabold uppercase tracking-wider py-3 rounded-md transition shadow-md"
                        >
                          <Trophy size={14} />
                          <span>Competition Regulations</span>
                        </Link>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right: Official Standings Table */}
            <div className="lg:col-span-8">
              <Reveal direction="right">
                <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
                  <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                    <div>
                      <h4 className="font-heading font-black text-gdfa-navy text-base uppercase tracking-wide">
                        Live League Standings
                      </h4>
                      <span className="text-[11px] text-slate-500 font-semibold">
                        Computed exclusively from finalized and verified match scorecards
                      </span>
                    </div>
                    <Link
                      to="/matches"
                      className="text-xs font-extrabold text-gdfa-red hover:text-gdfa-crimson inline-flex items-center gap-1 uppercase tracking-wider group"
                    >
                      <span>Full Table & Tiebreaks</span>
                      <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>

                  {/* 1. Mobile-Native Standings List (Visible strictly on mobile screens < 640px) */}
                  <div className="block sm:hidden divide-y divide-slate-100">
                    <div className="bg-slate-900 text-white p-3.5 flex items-center justify-between text-xs font-heading font-black uppercase tracking-wider">
                      <span>Club Ranking</span>
                      <span className="text-gdfa-gold">P / GD / PTS</span>
                    </div>

                    {standings.map((row) => {
                      const isExpanded = expandedClubId === row.id;
                      return (
                        <div key={row.id} className="p-3.5 bg-white transition hover:bg-slate-50">
                          <div 
                            onClick={() => setExpandedClubId(isExpanded ? null : row.id)}
                            className="flex items-center justify-between gap-3 cursor-pointer select-none"
                          >
                            {/* Left: Position & Club */}
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span className={`w-7 h-7 rounded-lg text-xs font-black flex items-center justify-center shrink-0 ${
                                row.position === 1 
                                  ? 'bg-gdfa-gold text-gdfa-navy font-black shadow-xs' 
                                  : row.position <= 3
                                  ? 'bg-slate-100 text-gdfa-navy font-bold'
                                  : 'bg-slate-50 text-slate-500'
                              }`}>
                                {row.position}
                              </span>

                              <img
                                src={row.club_logo || '/placeholder-club.png'}
                                alt={row.club_name}
                                className="w-8 h-8 object-contain rounded-full bg-slate-50 border border-slate-200 p-0.5 shrink-0"
                              />

                              <div className="min-w-0 truncate">
                                <span className="font-heading font-black text-xs text-slate-900 block truncate">
                                  {row.club_name}
                                </span>
                                <span className="text-[10px] text-slate-400 font-semibold block uppercase">
                                  Tap for match stats
                                </span>
                              </div>
                            </div>

                            {/* Right: Summary Metrics Pills */}
                            <div className="flex items-center gap-1.5 shrink-0">
                              <span className="text-[11px] font-bold text-slate-500 px-2 py-1 rounded-md bg-slate-100">
                                P:{row.played}
                              </span>
                              <span className="text-[11px] font-bold text-slate-600 px-2 py-1 rounded-md bg-slate-100">
                                {row.goal_difference > 0 ? `+${row.goal_difference}` : row.goal_difference}
                              </span>
                              <span className="text-xs font-black text-white px-2.5 py-1 rounded-md bg-gdfa-navy font-mono shadow-2xs">
                                {row.points} <span className="text-[9px] text-gdfa-gold font-bold">PTS</span>
                              </span>
                            </div>
                          </div>

                          {/* Expandable Match Breakdown Drawer */}
                          {isExpanded && (
                            <div className="mt-3 pt-3 border-t border-slate-100 bg-slate-50/80 rounded-xl p-3 space-y-2.5 animate-in fade-in duration-150">
                              <div className="grid grid-cols-4 gap-2 text-center text-xs">
                                <div className="bg-white p-2 rounded-lg border border-slate-200">
                                  <span className="block text-[10px] text-slate-400 font-bold uppercase">Won</span>
                                  <span className="font-black text-emerald-700">{row.won}</span>
                                </div>
                                <div className="bg-white p-2 rounded-lg border border-slate-200">
                                  <span className="block text-[10px] text-slate-400 font-bold uppercase">Drawn</span>
                                  <span className="font-black text-amber-600">{row.drawn}</span>
                                </div>
                                <div className="bg-white p-2 rounded-lg border border-slate-200">
                                  <span className="block text-[10px] text-slate-400 font-bold uppercase">Lost</span>
                                  <span className="font-black text-rose-600">{row.lost}</span>
                                </div>
                                <div className="bg-white p-2 rounded-lg border border-slate-200">
                                  <span className="block text-[10px] text-slate-400 font-bold uppercase">Goals</span>
                                  <span className="font-bold text-slate-700">{row.goals_for}:{row.goals_against}</span>
                                </div>
                              </div>

                              {/* Form Last 5 */}
                              <div className="flex items-center justify-between pt-1 text-[11px]">
                                <span className="font-bold text-slate-500 uppercase tracking-wide">Form:</span>
                                <div className="flex items-center gap-1">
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
                                    <span className="text-slate-400">-</span>
                                  )}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* 2. Desktop Full Table (Visible on sm: 640px and up) */}
                  <div className="hidden sm:block table-scrollable">
                    <table className="w-full text-left text-xs sm:text-sm min-w-[580px]">
                      <thead className="bg-slate-900 text-white font-heading font-bold uppercase text-[10px] tracking-wider">
                        <tr>
                          <th className="py-3 px-3 text-center w-10">Pos</th>
                          <th className="py-3 px-4">Club</th>
                          <th className="py-3 px-2 text-center">P</th>
                          <th className="py-3 px-2 text-center">W</th>
                          <th className="py-3 px-2 text-center">D</th>
                          <th className="py-3 px-2 text-center">L</th>
                          <th className="py-3 px-2 text-center">GF</th>
                          <th className="py-3 px-2 text-center">GA</th>
                          <th className="py-3 px-2 text-center">GD</th>
                          <th className="py-3 px-4 text-center font-black text-gdfa-gold bg-slate-800">Pts</th>
                          <th className="py-3 px-3 text-center">Form</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {standings.map((row) => (
                          <tr
                            key={row.id}
                            className="hover:bg-blue-50/60 transition-colors duration-150"
                          >
                            <td className="py-3 px-3 text-center font-bold text-slate-800">
                              {row.position}
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center space-x-2.5">
                                <img
                                  src={row.club_logo || '/placeholder-club.png'}
                                  alt={row.club_name}
                                  className="w-6 h-6 object-contain rounded-full bg-slate-50 border border-slate-200 p-0.5 shrink-0"
                                />
                                <span className="font-bold text-slate-900 truncate">{row.club_name}</span>
                              </div>
                            </td>
                            <td className="py-3 px-2 text-center text-slate-600 font-semibold">{row.played}</td>
                            <td className="py-3 px-2 text-center text-slate-600 font-semibold">{row.won}</td>
                            <td className="py-3 px-2 text-center text-slate-600 font-semibold">{row.drawn}</td>
                            <td className="py-3 px-2 text-center text-slate-600 font-semibold">{row.lost}</td>
                            <td className="py-3 px-2 text-center text-slate-500">{row.goals_for}</td>
                            <td className="py-3 px-2 text-center text-slate-500">{row.goals_against}</td>
                            <td className="py-3 px-2 text-center font-bold text-slate-700">
                              {row.goal_difference > 0 ? `+${row.goal_difference}` : row.goal_difference}
                            </td>
                            <td className="py-3 px-4 text-center font-black text-gdfa-navy text-sm bg-slate-50">
                              {row.points}
                            </td>
                            <td className="py-3 px-3 text-center">
                              <div className="flex items-center justify-center space-x-1">
                                {row.form ? (
                                  row.form.split(',').map((char, i) => (
                                    <span
                                      key={i}
                                      className={`w-4 h-4 rounded-xs text-[9px] font-black flex items-center justify-center text-white ${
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
              </Reveal>
            </div>
          </div>
        </section>
      </FootballKickTransition>
    )}

      {/* ========================================================
          4. LATEST NEWS & PRESS (Editorial Magazine Layout)
         ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedHeading
          subtitle="Press Bureau & Announcements"
          title="Latest News & Circulars"
          action={
            <Link
              to="/news"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-gdfa-red hover:text-gdfa-crimson uppercase tracking-wider group"
            >
              <span>View All Press Releases</span>
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          }
        />

        {featuredNews ? (
          <div className={`grid gap-6 lg:gap-8 items-start mt-6 sm:mt-8 ${supportingNews.length > 0 ? 'grid-cols-1 lg:grid-cols-12' : 'grid-cols-1 max-w-4xl mx-auto'}`}>
            {/* Spotlight Featured Article */}
            <div className={supportingNews.length > 0 ? 'lg:col-span-7' : 'w-full'}>
              <Reveal direction="up">
                <article className="group bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <Link to={`/news/${featuredNews.slug}`} className="block relative bg-slate-900 overflow-hidden aspect-16/10 sm:aspect-16/9">
                      <ImageReveal>
                        <img
                          src={featuredNews.effective_cover || featuredNews.cover_image_url}
                          alt={featuredNews.title}
                          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-103"
                        />
                      </ImageReveal>
                      <div className="absolute top-4 left-4 z-10">
                        <span className="bg-gdfa-red text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-sm shadow-xs">
                          Official Press Release
                        </span>
                      </div>
                    </Link>

                    <div className="p-6 sm:p-8 space-y-3">
                      <span className="text-[11px] font-bold text-slate-400 block">
                        {new Date(featuredNews.published_at || featuredNews.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </span>
                      <h3 className="font-heading text-xl sm:text-2xl font-black text-slate-900 leading-snug group-hover:text-gdfa-red transition">
                        <Link to={`/news/${featuredNews.slug}`}>{featuredNews.title}</Link>
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                        {featuredNews.summary}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 pt-0 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>By {featuredNews.author_name}</span>
                    <Link to={`/news/${featuredNews.slug}`} className="text-xs font-extrabold uppercase tracking-wider text-gdfa-red hover:text-gdfa-crimson inline-flex items-center gap-1.5 group">
                      <span>Read full story</span>
                      <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            </div>

            {/* Supporting Editorial Articles (Only rendered if present) */}
            {supportingNews.length > 0 && (
              <StaggerContainer className="lg:col-span-5 space-y-4">
                {supportingNews.map((item) => (
                  <StaggerItem key={item.id}>
                    <article className="group bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs hover:shadow-md hover:border-gdfa-red/40 transition-all duration-300 flex gap-4 items-center justify-between">
                      <div className="min-w-0 space-y-1.5">
                        <span className="text-[10px] text-gdfa-red font-black uppercase tracking-wider">
                          {item.category_name || 'Circular'}
                        </span>
                        <h4 className="font-heading text-sm sm:text-base font-bold text-slate-900 leading-snug group-hover:text-gdfa-red transition line-clamp-2">
                          <Link to={`/news/${item.slug}`}>{item.title}</Link>
                        </h4>
                        <span className="text-[11px] text-slate-400 font-semibold block">
                          {new Date(item.published_at || item.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </span>
                      </div>
                      <Link to={`/news/${item.slug}`} className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                        <img 
                          src={item.effective_cover || item.cover_image_url} 
                          alt="" 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                        />
                      </Link>
                    </article>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            )}
          </div>
        ) : (
          <div className="text-center py-12 text-slate-500 text-xs">
            No press releases currently published.
          </div>
        )}
      </section>

      {/* ========================================================
          5. ABOUT GDFA & STRATEGIC PILLARS (Federation Profile)
         ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Narrative */}
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-flex items-center gap-1.5 text-gdfa-red font-extrabold text-xs uppercase tracking-widest">
                  <Shield size={14} />
                  <span>Association Heritage & Purpose</span>
                </span>
                <h2 className="font-heading font-black text-gdfa-navy text-2xl sm:text-4xl tracking-tight leading-tight">
                  Seven Decades of Gwalior Football Excellence
                </h2>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Founded in {settings?.established_year || 1952}, the <strong>{settings?.association_name || 'Gwalior District Football Association (GDFA)'}</strong> serves as the official district governing body affiliated to the {settings?.affiliated_to || 'Madhya Pradesh Football Association (MPFA) and the All India Football Federation (AIFF)'}.
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Over seventy years, GDFA has organized landmark tournaments including the historic Captain Roop Singh Gold Cup and Scindia Memorial Trophy, cultivating generations of athletes who have represented Madhya Pradesh and Indian national squads.
                </p>

                {/* Official Leadership Spotlight: President & Secretary */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
                  {/* President Directive */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-slate-50 via-white to-amber-50/30 border border-slate-200/80 border-l-4 border-l-amber-500 shadow-xs flex flex-col xs:flex-row items-center xs:items-start gap-4">
                    <div className="relative shrink-0">
                      <div className="w-20 sm:w-22 aspect-[3/4] rounded-2xl overflow-hidden ring-2 ring-amber-400 shadow-md bg-slate-900 relative flex items-center justify-center">
                        <img 
                          src="/images/president-jyoditya-bhadoriya.jpg" 
                          alt="Mr. Jyoditya Bhadoriya – President GDFA" 
                          className="w-full h-full object-cover"
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = '/placeholder-person.jpg';
                          }}
                        />
                      </div>
                      <span className="absolute -bottom-1.5 -right-1.5 bg-amber-500 text-white rounded-full p-1 shadow-xs z-20" title="GDFA President">
                        <Crown size={12} />
                      </span>
                    </div>
                    <div className="space-y-1 text-center xs:text-left flex-1 min-w-0">
                      <span className="text-[10px] text-amber-700 font-black uppercase tracking-widest block">Executive Board Chair</span>
                      <p className="text-[11px] text-slate-700 italic leading-relaxed font-serif line-clamp-3">
                        "{settings?.president_message || 'Our mission is to establish a modern, transparent and merit-driven football ecosystem in Gwalior that empowers players from grassroots to state and national honours.'}"
                      </p>
                      <div className="pt-1">
                        <span className="text-xs font-heading font-black text-gdfa-navy block">Mr. Jyoditya Bhadoriya</span>
                        <Link to="/president" className="text-[10px] font-bold text-amber-800 hover:text-gdfa-red uppercase tracking-wider inline-flex items-center gap-1 transition">
                          <span>GDFA President Profile</span>
                          <ArrowRight size={10} />
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Secretary Directive */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-slate-50 via-white to-red-50/30 border border-slate-200/80 border-l-4 border-l-gdfa-red shadow-xs flex flex-col xs:flex-row items-center xs:items-start gap-4">
                    <div className="relative shrink-0">
                      <div className="w-20 sm:w-22 aspect-[3/4] rounded-2xl overflow-hidden ring-2 ring-red-400 shadow-md bg-slate-900 relative flex items-center justify-center">
                        <img 
                          src="/images/secretary-vinay-kadam.jpg" 
                          alt="Mr. Vinay Kadam – Secretary GDFA" 
                          className="w-full h-full object-cover"
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = '/placeholder-person.jpg';
                          }}
                        />
                      </div>
                      <span className="absolute -bottom-1.5 -right-1.5 bg-gdfa-red text-white rounded-full p-1 shadow-xs z-20" title="GDFA Secretary">
                        <Briefcase size={12} />
                      </span>
                    </div>
                    <div className="space-y-1 text-center xs:text-left flex-1 min-w-0">
                      <span className="text-[10px] text-gdfa-red font-black uppercase tracking-widest block">District Secretariat Head</span>
                      <p className="text-[11px] text-slate-700 italic leading-relaxed font-serif line-clamp-3">
                        "{settings?.secretary_message || 'Through structured district leagues, grassroots coaching clinics, and transparent administration, GDFA strives to elevate Gwalior football.'}"
                      </p>
                      <div className="pt-1">
                        <span className="text-xs font-heading font-black text-gdfa-navy block">Mr. Vinay Kadam</span>
                        <Link to="/secretary-vinay-kadam" className="text-[10px] font-bold text-gdfa-red hover:text-gdfa-crimson uppercase tracking-wider inline-flex items-center gap-1 transition">
                          <span>GDFA Secretary Vinay Kadam Profile</span>
                          <ArrowRight size={10} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Office Bearers Quick Link Bar */}
                <div className="flex items-center justify-between p-3 bg-slate-100 rounded-xl border border-slate-200 text-xs">
                  <span className="font-bold text-slate-700">Official Leadership Directory:</span>
                  <Link to="/office-bearers" className="font-extrabold text-gdfa-red hover:underline inline-flex items-center gap-1">
                    <span>View All GDFA Office Bearers & Committee Members</span>
                    <ArrowRight size={12} />
                  </Link>
                </div>

                {/* 4 Strategic Pillars */}
                <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-3">
                  <StaggerItem className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-gdfa-red/30 transition">
                    <h5 className="font-bold text-xs text-gdfa-navy flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-gdfa-red" />
                      <span>Grassroots Pipelines</span>
                    </h5>
                    <p className="text-[11px] text-slate-500 mt-1">U-13 to U-19 talent identification in schools and municipal zones.</p>
                  </StaggerItem>
                  <StaggerItem className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-gdfa-red/30 transition">
                    <h5 className="font-bold text-xs text-gdfa-navy flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-gdfa-red" />
                      <span>Accredited Coaching</span>
                    </h5>
                    <p className="text-[11px] text-slate-500 mt-1">AIFF D-License and C-License coaching certification programs.</p>
                  </StaggerItem>
                  <StaggerItem className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-gdfa-red/30 transition">
                    <h5 className="font-bold text-xs text-gdfa-navy flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-gdfa-red" />
                      <span>Certified Referees</span>
                    </h5>
                    <p className="text-[11px] text-slate-500 mt-1">Cat-5 and Cat-4 referee clinics for fair district officiation.</p>
                  </StaggerItem>
                  <StaggerItem className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-gdfa-red/30 transition">
                    <h5 className="font-bold text-xs text-gdfa-navy flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-gdfa-red" />
                      <span>Inclusive Football</span>
                    </h5>
                    <p className="text-[11px] text-slate-500 mt-1">District women's leagues and rural football outreach expansion.</p>
                  </StaggerItem>
                </StaggerContainer>

                <div className="pt-2">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-gdfa-navy hover:text-gdfa-red transition group"
                  >
                    <span>Read Complete Association Charter</span>
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Verified Credentials Card */}
              <div className="lg:col-span-5 bg-gdfa-navy text-white rounded-2xl p-6 sm:p-8 space-y-5 border-l-4 border-gdfa-gold shadow-xl">
                <div className="flex items-center space-x-3 pb-3 border-b border-white/10">
                  <Award size={26} className="text-gdfa-gold" />
                  <div>
                    <h4 className="font-heading font-black text-sm uppercase text-white">
                      Verified District Charter
                    </h4>
                    <span className="text-[11px] text-slate-400">Governance Credentials</span>
                  </div>
                </div>

                <div className="space-y-3 text-xs text-slate-300">
                  <div>
                    <span className="text-slate-400 block font-semibold text-[11px]">State Governing Body:</span>
                    <span className="text-white font-bold">Madhya Pradesh Football Association (MPFA)</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold text-[11px]">National Governing Body:</span>
                    <span className="text-white font-bold">All India Football Federation (AIFF)</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold text-[11px]">Registration No:</span>
                    <span className="text-gdfa-gold font-mono">{settings?.registration_no || 'MP-GWL/SOC/1952/GDFA-04'}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold text-[11px]">Official Venue:</span>
                    <span className="text-white">Captain Roop Singh Stadium, Gwalior</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-white/10">
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Link
                      to="/governance"
                      className="w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider py-2.5 rounded-sm transition border border-white/15"
                    >
                      <span>Meet Executive Committee</span>
                    </Link>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ========================================================
          6. AFFILIATED CLUBS & FOOTBALL COMMUNITY
         ======================================================== */}
      <section className="bg-slate-100/70 py-14 sm:py-20 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedHeading
            subtitle="District Football Fraternity"
            title="Affiliated Clubs & Academies"
            action={
              <Link
                to="/clubs"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-gdfa-red hover:text-gdfa-crimson uppercase tracking-wider group"
              >
                <span>Explore All Clubs ({clubs.length})</span>
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            }
          />

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-8">
            {clubs.map((c) => (
              <StaggerItem key={c.id}>
                <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-gdfa-red/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-between shadow-xs group h-full">
                  {/* Real Team Parade Photo Shown Clearly & Fully */}
                  <div className="relative aspect-[16/11] bg-slate-900 overflow-hidden">
                    <img
                      src={c.effective_logo || c.logo_url}
                      alt={c.name}
                      className="w-full h-full object-cover group-hover:scale-104 transition duration-500"
                    />
                    <div className="absolute top-3 right-3">
                      <Badge variant="success" size="sm">
                        {c.affiliation_status_display || 'Affiliated'}
                      </Badge>
                    </div>
                  </div>

                  <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-heading font-black text-slate-900 text-base leading-tight group-hover:text-gdfa-red transition">
                        {c.name}
                      </h4>
                      <span className="text-[11px] text-gdfa-red font-bold uppercase tracking-wider block mt-1">
                        Code: {c.code} • Estd. {c.established_year}
                      </span>
                      <p className="text-xs text-slate-600 line-clamp-2 mt-2 leading-relaxed">
                        {c.bio}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
                      <span>{c.location}</span>
                      <Link to="/clubs" className="font-bold text-gdfa-navy hover:text-gdfa-red inline-flex items-center gap-1 group/link">
                        <span>Club Details</span>
                        <ArrowRight size={12} className="transition-transform group-hover/link:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ========================================================
          7. VISUAL MEDIA & 8-PHOTO SLIDESHOW THEATER
         ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-3 border-b border-slate-200 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-gdfa-red animate-pulse" />
                <span className="text-xs font-extrabold text-gdfa-red uppercase tracking-wider block">
                  Official Tournament Photography Slideshow
                </span>
              </div>
              <h2 className="font-heading font-black text-gdfa-navy text-2xl sm:text-3xl tracking-tight mt-1">
                Gwalior Under-15 League — Opening Ceremony & Highlights
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-gdfa-navy bg-slate-100 hover:bg-slate-200 px-3.5 py-2 rounded-sm border border-slate-200 transition"
                title="Toggle slideshow autoplay"
              >
                {isPlaying ? <Pause size={13} className="text-gdfa-red" /> : <Play size={13} className="text-emerald-600" />}
                <span>{isPlaying ? 'Pause Slideshow' : 'Play Slideshow'}</span>
              </button>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-gdfa-red hover:text-gdfa-crimson uppercase tracking-wider group"
              >
                <span>Full Archives</span>
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Big Theater Showcase Card */}
          <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-xl">
            {/* Main Photo Display Area with Mobile Touch Swipe Gestures */}
            <div 
              className="relative bg-slate-950 flex items-center justify-center min-h-[280px] sm:min-h-[480px] lg:min-h-[560px] overflow-hidden group touch-pan-y select-none"
              onTouchStart={handleGalleryTouchStart}
              onTouchEnd={handleGalleryTouchEnd}
            >
              {/* Ambient blurred backdrop for seamless edge matching */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-25">
                <img
                  src={currentGalleryItem?.image}
                  alt=""
                  className="w-full h-full object-cover scale-125 blur-3xl"
                />
              </div>

              <AnimatePresence mode="wait">
                <motion.img
                  key={currentGalleryItem?.image}
                  src={currentGalleryItem?.image}
                  alt={currentGalleryItem?.title}
                  initial={{ opacity: 0.35, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.35 }}
                  transition={{ duration: 0.45, ease: MOTION_EASE }}
                  className="w-full h-auto max-h-[560px] object-contain object-center pointer-events-none relative z-10"
                />
              </AnimatePresence>

              {/* Previous & Next Navigation Arrows (44px min tap targets) */}
              <button
                type="button"
                onClick={() => setGallerySlideIdx((prev) => (prev - 1 + activeGalleryAssets.length) % activeGalleryAssets.length)}
                className="absolute left-2.5 sm:left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-slate-900/85 hover:bg-gdfa-red active:scale-90 text-white flex items-center justify-center backdrop-blur-md transition border border-white/20 shadow-xl opacity-90 group-hover:opacity-100 z-10"
                aria-label="Previous Slide"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                type="button"
                onClick={() => setGallerySlideIdx((prev) => (prev + 1) % activeGalleryAssets.length)}
                className="absolute right-2.5 sm:right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-slate-900/85 hover:bg-gdfa-red active:scale-90 text-white flex items-center justify-center backdrop-blur-md transition border border-white/20 shadow-xl opacity-90 group-hover:opacity-100 z-10"
                aria-label="Next Slide"
              >
                <ChevronRight size={24} />
              </button>

              {/* Slide Index Badge & Mobile Swipe hint */}
              <div className="absolute top-4 right-4 bg-slate-900/85 text-white text-xs font-mono font-bold px-3 py-1.5 rounded-sm border border-white/15 backdrop-blur-sm shadow-md flex items-center gap-1.5">
                <span className="sm:hidden text-[10px] text-gdfa-gold font-sans font-bold">Swipe ⇄</span>
                <span>Photo {(gallerySlideIdx % activeGalleryAssets.length) + 1} of {activeGalleryAssets.length}</span>
              </div>

              {/* Category Tag Badge */}
              <div className="absolute top-4 left-4">
                <span className="bg-gdfa-red text-white text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-sm shadow-md">
                  {currentGalleryItem?.tag || 'GDFA Media'}
                </span>
              </div>
            </div>

            {/* Caption & Metadata Bar */}
            <div className="p-4 sm:p-6 bg-white border-t border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
              <div className="space-y-1">
                <h3 className="font-heading font-black text-slate-900 text-base sm:text-xl">
                  {currentGalleryItem?.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
                  {currentGalleryItem?.subtitle}
                </p>
              </div>
              <div className="text-xs text-slate-400 font-mono shrink-0">
                Venue: <span className="text-gdfa-navy font-bold">{currentGalleryItem?.venue || 'Captain Roop Singh Stadium'}</span>
              </div>
            </div>

            {/* Dynamic Photo Thumbnail Carousel Bar (Touch horizontal snap scroll on mobile) */}
            <div className="p-3 sm:p-5 bg-slate-50 border-t border-slate-200">
              <div className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider mb-2 sm:mb-3 flex items-center justify-between">
                <span>Select photo to preview ({activeGalleryAssets.length} Official Ceremony Photos):</span>
                <span className="text-gdfa-red font-bold">Active: #{(gallerySlideIdx % activeGalleryAssets.length) + 1}</span>
              </div>
              <div className="flex sm:grid sm:grid-cols-8 gap-2 sm:gap-2.5 overflow-x-auto pb-2 sm:pb-0 scrollbar-none snap-x">
                {activeGalleryAssets.map((thumb, tIdx) => (
                  <motion.button
                    key={thumb.id || tIdx}
                    type="button"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setGallerySlideIdx(tIdx)}
                    className={`relative shrink-0 w-24 sm:w-auto aspect-[4/3] snap-start rounded-xl overflow-hidden border-2 transition ${
                      tIdx === (gallerySlideIdx % activeGalleryAssets.length)
                        ? 'border-gdfa-red ring-2 ring-gdfa-red/30 shadow-md'
                        : 'border-slate-200 opacity-70 hover:opacity-100'
                    }`}
                    aria-label={`Show ${thumb.title}`}
                  >
                    <img
                      src={thumb.image}
                      alt={thumb.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-1 right-1 bg-slate-950/80 text-white font-mono text-[9px] font-bold px-1 rounded-xs">
                      {tIdx + 1}
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ========================================================
          8. ASSOCIATION CALL TO ACTION (Trials & Affiliations)
         ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <div className="bg-gdfa-navy text-white rounded-3xl p-6 sm:p-12 lg:p-14 relative overflow-hidden border-t-4 border-gdfa-red shadow-2xl">
            {/* Ambient floodlight & pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(214,40,57,0.25)_0%,rgba(16,29,53,0.92)_60%,rgba(16,29,53,1)_100%)] pointer-events-none" />
            <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-red-600/10 blur-3xl pointer-events-none" />
            
            <div className="relative z-10 space-y-8">
              <div className="max-w-2xl space-y-3">
                <span className="inline-flex items-center gap-2 bg-gdfa-red text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                  <span>District Player & Club Pathways 2026</span>
                </span>
                <h2 className="font-heading font-black text-2xl sm:text-4xl text-white tracking-tight leading-tight">
                  Get Involved with Gwalior District Football
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                  Whether you are an aspiring youth footballer aiming for state trials, an academy seeking official GDFA accreditation, or a referee looking to officiate tournaments, our secretariat invites your participation.
                </p>
              </div>

              {/* 3 Interactive Pathway Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <motion.div 
                  whileHover={{ y: -4, borderColor: 'rgba(214,40,57,0.6)' }}
                  className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/15 space-y-3 flex flex-col justify-between transition-all"
                >
                  <div className="space-y-2">
                    <div className="w-10 h-10 rounded-xl bg-gdfa-red/20 text-gdfa-red flex items-center justify-center font-bold">
                      <Users size={20} className="text-red-400" />
                    </div>
                    <h3 className="font-heading font-bold text-white text-base">For Players & Athletes</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Register for district league trials, scout camps, and AIFF CRS digital football credentials.
                    </p>
                  </div>
                  <Link
                    to="/get-involved"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-gdfa-gold hover:text-white transition group pt-2"
                  >
                    <span>Player Registration</span>
                    <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </motion.div>

                <motion.div 
                  whileHover={{ y: -4, borderColor: 'rgba(214,40,57,0.6)' }}
                  className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/15 space-y-3 flex flex-col justify-between transition-all"
                >
                  <div className="space-y-2">
                    <div className="w-10 h-10 rounded-xl bg-gdfa-gold/20 text-gdfa-gold flex items-center justify-center font-bold">
                      <Shield size={20} className="text-amber-400" />
                    </div>
                    <h3 className="font-heading font-bold text-white text-base">For Clubs & Academies</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Affiliate your football club, register academy rosters, and participate in sanctioned leagues.
                    </p>
                  </div>
                  <Link
                    to="/get-involved"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-gdfa-gold hover:text-white transition group pt-2"
                  >
                    <span>Club Affiliation</span>
                    <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </motion.div>

                <motion.div 
                  whileHover={{ y: -4, borderColor: 'rgba(214,40,57,0.6)' }}
                  className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/15 space-y-3 flex flex-col justify-between transition-all"
                >
                  <div className="space-y-2">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
                      <Award size={20} className="text-blue-400" />
                    </div>
                    <h3 className="font-heading font-bold text-white text-base">For Referees & Coaches</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Enroll in AIFF D-License clinics, Cat-5 referee workshops, and technical seminars.
                    </p>
                  </div>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-gdfa-gold hover:text-white transition group pt-2"
                  >
                    <span>Technical Desk</span>
                    <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </motion.div>
              </div>

              {/* Main CTA Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/get-involved"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 shimmer-button text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider px-7 py-3.5 rounded-lg shadow-xl shadow-red-950/40 transition hover:shadow-red-900/60"
                  >
                    <span>Register for Trials & Affiliation</span>
                    <ArrowRight size={15} />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider px-6 py-3.5 rounded-lg border border-white/20 backdrop-blur-md transition"
                  >
                    <span>Contact Secretariat</span>
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ========================================================
          9. SPONSORS & PATRONS
         ======================================================== */}
      {sponsors.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal direction="up">
            <div className="text-center mb-6 sm:mb-8">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">
                Supporting District Football Excellence
              </span>
              <h2 className="font-heading font-bold text-gdfa-navy text-lg sm:text-2xl mt-1">
                Official Partners & Patrons
              </h2>
            </div>

            <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 items-center">
              {sponsors.map((s) => (
                <StaggerItem key={s.id}>
                  <a
                    href={s.website_url || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white rounded-2xl p-5 border border-slate-200 flex flex-col items-center justify-center text-center hover:border-gdfa-red hover:shadow-md transition group h-28 sm:h-32 shadow-xs"
                  >
                    <img
                      src={s.logo_url || '/placeholder-sponsor.png'}
                      alt={s.name}
                      className="max-h-10 sm:max-h-12 max-w-[130px] object-contain grayscale group-hover:grayscale-0 transition duration-300"
                    />
                    <span className="text-[11px] font-bold text-slate-500 mt-2 block truncate max-w-full">
                      {s.name}
                    </span>
                  </a>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </Reveal>
        </section>
      )}
    </div>
  );
};
