import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { contentService } from '../api/client';
import { Image, Video, Calendar, Eye, X, ChevronRight } from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Modal } from '../components/common/Modal';
import { SEO } from '../components/common/SEO';

export const Gallery = () => {
  const [albums, setAlbums] = useState([]);
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [activePhoto, setActivePhoto] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    contentService.getAlbums()
      .then((data) => setAlbums(data?.results || data || []))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner fullPage text="Loading GDFA Photo Gallery..." />;

  return (
    <div className="space-y-8 sm:space-y-12 pb-20">
      <SEO
        title="Official Photo Gallery & Visual Media | GDFA"
        description="Official matchday photography, tournament ceremonies, and grassroots festival photo albums from Gwalior District Football Association."
        canonical="https://www.gdfa.in/gallery"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Media Gallery", url: "/gallery" }
        ]}
        keywords="GDFA Photos, Gwalior Football Images, Tournament Ceremonies, Matchday Gallery, Trophy Presentations"
      />
      {/* Header Banner */}
      <section className="bg-gdfa-navy text-white py-10 sm:py-16 px-3.5 sm:px-6 lg:px-8 border-b-4 border-gdfa-red relative overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-3 relative z-10">
          <div className="flex items-center space-x-2 text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-gdfa-gold">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <span className="text-white">Media Gallery</span>
          </div>
          <h1 className="font-heading font-black text-2xl xs:text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Visual Highlights & Archives
          </h1>
          <p className="text-slate-300 text-xs sm:text-base max-w-3xl leading-relaxed font-normal">
            Capturing the passion, matchday moments, grassroots festivals, and trophy celebrations across Gwalior football.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        <div className={`grid gap-6 sm:gap-8 ${albums.length === 1 ? 'grid-cols-1 max-w-xl mx-auto' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'}`}>
          {albums.map((album) => (
            <div
              key={album.id}
              className="glass-card-interactive rounded-3xl overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-60 bg-slate-900 overflow-hidden">
                  <img
                    src={album.cover_image_url || '/images/gdfa-flag-parade.jpg'}
                    alt={album.title}
                    className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <Badge variant="primary" size="sm">
                      {album.category}
                    </Badge>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                    <span className="flex items-center gap-1.5 font-bold">
                      <Image size={14} className="text-gdfa-gold" />
                      <span>{album.assets_count || album.assets?.length || 0} Photos</span>
                    </span>
                    <span className="text-slate-300 text-[11px] font-mono">
                      {new Date(album.event_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-2">
                  <h3 className="font-heading font-black text-slate-900 text-base sm:text-lg leading-snug group-hover:text-gdfa-red transition-colors">
                    {album.title}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {album.description || 'Collection of match photographs and tournament events.'}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={() => setSelectedAlbum(album)}
                  className="w-full flex items-center justify-center gap-2 bg-slate-100 hover:bg-gdfa-red hover:text-white text-slate-800 text-xs font-extrabold uppercase tracking-wider py-3 rounded-xl transition duration-300 shadow-xs"
                >
                  <Eye size={14} />
                  <span>View Photos</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Album Photos Lightbox Modal */}
      {selectedAlbum && (
        <Modal
          isOpen={!!selectedAlbum}
          onClose={() => {
            setSelectedAlbum(null);
            setActivePhoto(null);
          }}
          title={selectedAlbum.title}
          maxWidth="max-w-4xl"
        >
          <div className="space-y-6">
            <p className="text-xs text-slate-600">{selectedAlbum.description}</p>

            {/* If a photo is enlarged */}
            {activePhoto && (
              <div className="bg-slate-950 rounded-2xl overflow-hidden p-2 space-y-3">
                <div className="relative max-h-[460px] flex items-center justify-center">
                  <img
                    src={activePhoto.file_url || activePhoto.file}
                    alt={activePhoto.title}
                    className="max-h-[450px] w-auto object-contain rounded-lg"
                  />
                  <button
                    onClick={() => setActivePhoto(null)}
                    className="absolute top-2 right-2 bg-slate-900/80 text-white p-1 rounded-full hover:bg-slate-800"
                  >
                    <X size={16} />
                  </button>
                </div>
                <div className="p-3 text-center text-white">
                  <h4 className="font-bold text-sm">{activePhoto.title}</h4>
                  {activePhoto.caption && <p className="text-xs text-slate-400 mt-0.5">{activePhoto.caption}</p>}
                </div>
              </div>
            )}

            {/* Thumbnail Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {selectedAlbum.assets?.map((asset) => (
                <div
                  key={asset.id}
                  onClick={() => setActivePhoto(asset)}
                  className="relative h-28 bg-slate-900 rounded-xl overflow-hidden cursor-pointer group border border-slate-200"
                >
                  <img
                    src={asset.file_url || asset.file}
                    alt={asset.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                  />
                  <div className="absolute inset-0 bg-slate-900/30 group-hover:bg-transparent transition" />
                </div>
              ))}
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

