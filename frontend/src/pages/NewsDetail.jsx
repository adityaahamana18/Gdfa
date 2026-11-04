import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { contentService } from '../api/client';
import { Calendar, User, Eye, ArrowLeft, Share2, Tag, Shield } from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { SEO } from '../components/common/SEO';

export const NewsDetail = () => {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    contentService.getNewsDetail(slug)
      .then((data) => setArticle(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <LoadingSpinner fullPage text="Retrieving article..." />;
  if (!article) return <div className="text-center py-20 text-slate-500">Article not found.</div>;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    "headline": article.title,
    "description": article.summary || article.title,
    "image": article.cover_image || "https://www.gdfa.in/og-image.jpg",
    "datePublished": article.published_at || article.created_at,
    "dateModified": article.updated_at || article.published_at || article.created_at,
    "author": {
      "@type": "Person",
      "name": article.author_name || "GDFA Media Officer"
    },
    "publisher": {
      "@type": "SportsOrganization",
      "name": "Gwalior District Football Association",
      "logo": "https://www.gdfa.in/logo.png"
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://www.gdfa.in/news/${article.slug}`
    }
  };

  return (
    <article className="space-y-6 sm:space-y-10 pb-20">
      <SEO
        title={`${article.title} | GDFA Official News`}
        description={article.summary ? (article.summary.length > 160 ? article.summary.slice(0, 157) + '...' : article.summary) : 'Official press release and announcement published by Gwalior District Football Association.'}
        canonical={`https://www.gdfa.in/news/${article.slug}`}
        ogType="article"
        ogImage={article.cover_image || "/og-image.jpg"}
        schema={articleSchema}
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "News", url: "/news" },
          { name: article.title, url: `/news/${article.slug}` }
        ]}
        keywords={`GDFA News, ${article.title}, Gwalior District Football, ${article.category_name || 'Football News'}`}
      />
      {/* Banner */}
      <section className="bg-gdfa-navy text-white py-10 sm:py-14 px-3.5 sm:px-6 lg:px-8 border-b-4 border-gdfa-red relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-3 sm:space-y-4">
          <Link
            to="/news"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-gdfa-gold hover:text-white transition"
          >
            <ArrowLeft size={14} />
            <span>Back to All Press Releases</span>
          </Link>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <Badge variant="primary" size="sm">
              {article.category_name || 'News'}
            </Badge>
            <span className="text-[11px] sm:text-xs text-slate-400 font-semibold">
              {new Date(article.published_at || article.created_at).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </span>
          </div>

          <h1 className="font-heading font-black text-2xl xs:text-3xl sm:text-4xl text-white tracking-tight leading-tight">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-2 text-[11px] sm:text-xs text-slate-300 border-t border-slate-800">
            <span className="flex items-center gap-1.5">
              <User size={13} className="text-gdfa-gold" />
              <span>{article.author_name}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Eye size={13} className="text-gdfa-gold" />
              <span>{article.views_count} Views</span>
            </span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-4 sm:p-10 border border-slate-200 shadow-sm space-y-4 sm:space-y-8">
          {/* Cover image */}
          <div className="rounded-2xl overflow-hidden bg-slate-900 h-52 sm:h-96 shadow-xs">
            <img
              src={article.effective_cover || article.cover_image_url}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Excerpt Lead */}
          <p className="text-xs sm:text-base text-slate-700 font-medium leading-relaxed italic border-l-4 border-gdfa-red pl-3 sm:pl-4 py-1 bg-slate-50 rounded-r-xl">
            {article.summary}
          </p>

          {/* HTML Content */}
          <div
            className="prose prose-slate max-w-none text-slate-800 leading-relaxed space-y-3 sm:space-y-4 text-xs sm:text-sm font-sans"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* Footer Metadata */}
          <div className="pt-4 sm:pt-8 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <Shield size={14} className="text-gdfa-blue" />
              <span>Official Release by GDFA Media Bureau</span>
            </div>
            <Link
              to="/news"
              className="font-bold text-gdfa-red hover:text-gdfa-crimson"
            >
              Browse More News & Circulars →
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};

