import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { contentService } from '../api/client';
import { Calendar, Search, ArrowRight, Eye, Tag, Newspaper } from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { SEO } from '../components/common/SEO';

export const News = () => {
  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCat, setSelectedCat] = useState('ALL');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      contentService.getNews(),
      contentService.getCategories(),
    ])
      .then(([newsRes, catsRes]) => {
        setArticles(newsRes?.results || newsRes || []);
        setCategories(catsRes?.results || catsRes || []);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner fullPage text="Loading GDFA News..." />;

  const filteredArticles = articles.filter((a) => {
    const matchesCat = selectedCat === 'ALL' || String(a.category) === String(selectedCat);
    const matchesSearch = !search || a.title.toLowerCase().includes(search.toLowerCase()) || a.summary.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const featured = articles.find((a) => a.is_featured) || articles[0];
  const otherArticles = filteredArticles.filter((a) => a.id !== featured?.id);

  return (
    <div className="space-y-8 sm:space-y-12 pb-20">
      <SEO
        title="News & Press Releases | GDFA Official Media"
        description="Stay updated with official news, district tournament match reports, trial notices, and press releases from Gwalior District Football Association."
        canonical="https://www.gdfa.in/news"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Press & News", url: "/news" }
        ]}
        keywords="GDFA News, Gwalior Football Announcements, District Tournament Reports, Football Trials Notice, GDFA Press Release"
      />
      {/* Header Banner */}
      <section className="bg-gdfa-navy text-white py-10 sm:py-16 px-3.5 sm:px-6 lg:px-8 border-b-4 border-gdfa-red relative overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-3 relative z-10">
          <div className="flex items-center space-x-2 text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-gdfa-gold">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <span className="text-white">Press & Media</span>
          </div>
          <h1 className="font-heading font-black text-2xl xs:text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            News & Press Releases
          </h1>
          <p className="text-slate-300 text-xs sm:text-base max-w-3xl leading-relaxed font-normal">
            Official announcements, tournament match reports, trial notices, and administrative circulars released by the GDFA media bureau.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-6 sm:space-y-10">
        {/* Featured Story Hero */}
        {featured && (
          <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-0 card-hover">
            <div className="lg:col-span-7 relative h-56 sm:h-96 bg-slate-900 overflow-hidden">
              <img
                src={featured.effective_cover || featured.cover_image_url}
                alt={featured.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                <span className="bg-gdfa-red text-white text-[9px] sm:text-[10px] font-black uppercase tracking-wider px-2.5 sm:px-3 py-1 rounded shadow-xs">
                  Spotlight Story
                </span>
              </div>
            </div>
            <div className="lg:col-span-5 p-4 sm:p-8 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-slate-400 font-semibold">
                  <span>{new Date(featured.published_at || featured.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                  <span>•</span>
                  <span className="text-gdfa-blue font-bold">{featured.category_name}</span>
                </div>
                <h2 className="font-heading font-black text-slate-900 text-2xl sm:text-3xl leading-snug hover:text-gdfa-red transition">
                  <Link to={`/news/${featured.slug}`}>{featured.title}</Link>
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {featured.summary}
                </p>
              </div>

              <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">By {featured.author_name}</span>
                <Link
                  to={`/news/${featured.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-gdfa-red hover:text-gdfa-crimson"
                >
                  <span>Read Full Article</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Filter & Search Bar */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
            <button
              onClick={() => setSelectedCat('ALL')}
              className={`shrink-0 px-4 py-2.5 rounded-xl text-xs font-bold transition ${
                selectedCat === 'ALL'
                  ? 'bg-gdfa-navy text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              All News
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCat(c.id)}
                className={`shrink-0 px-4 py-2.5 rounded-xl text-xs font-bold transition ${
                  selectedCat === c.id
                    ? 'bg-gdfa-navy text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search news & circulars..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-base sm:text-sm rounded-xl pl-10 pr-4 py-3 sm:py-2.5 outline-hidden focus:ring-2 focus:ring-gdfa-accent transition"
            />
          </div>
        </div>

        {/* Articles Grid */}
        {otherArticles.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {otherArticles.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs card-hover flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 bg-slate-900 overflow-hidden">
                    <img
                      src={item.effective_cover || item.cover_image_url}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute top-3 left-3">
                      <Badge variant="primary" size="sm">
                        {item.category_name}
                      </Badge>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 space-y-3">
                    <span className="text-[11px] font-semibold text-slate-400 block">
                      {new Date(item.published_at || item.created_at).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                    <h3 className="font-heading font-black text-slate-900 text-base leading-snug line-clamp-2 hover:text-gdfa-red transition">
                      <Link to={`/news/${item.slug}`}>{item.title}</Link>
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="p-5 sm:p-6 pt-0 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span className="truncate max-w-[140px]">{item.author_name}</span>
                  <Link
                    to={`/news/${item.slug}`}
                    className="text-xs font-bold text-gdfa-navy hover:text-gdfa-red flex items-center gap-1 shrink-0"
                  >
                    <span>Read Article</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {filteredArticles.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 space-y-2">
            <Newspaper size={40} className="mx-auto text-slate-300" />
            <h4 className="font-heading font-bold text-slate-700">No articles found</h4>
            <p className="text-xs text-slate-400">Try searching with a different term or clear category filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

