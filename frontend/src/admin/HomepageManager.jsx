import React, { useState, useEffect } from 'react';
import { contentService, siteService } from '../api/client';
import { Plus, Edit2, Trash2, CheckCircle2, Megaphone, Sliders, Image, Save, Upload, X, Link as LinkIcon } from 'lucide-react';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Modal } from '../components/common/Modal';
import { Badge } from '../components/common/Badge';

export const HomepageManager = () => {
  const [slides, setSlides] = useState([]);
  const [settings, setSettings] = useState(null);
  const [tickerText, setTickerText] = useState('');
  const [tickerActive, setTickerActive] = useState(true);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSlide, setEditingSlide] = useState(null);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');
  const [slidePhotoPreview, setSlidePhotoPreview] = useState('');
  const [showManualUrl, setShowManualUrl] = useState(false);

  const [slideForm, setSlideForm] = useState({
    title: '',
    subtitle: '',
    cta_text: 'Explore Competitions',
    cta_url: '/competitions',
    image_url: '',
    display_order: 0,
    is_active: true,
  });

  const compressImageToDataUrl = (file, maxWidth = 1600, maxHeight = 900, quality = 0.85) => {
    return new Promise((resolve, reject) => {
      if (file.type === 'image/svg+xml') {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = (e) => reject(e);
        reader.readAsDataURL(file);
        return;
      }

      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new window.Image();
        img.src = event.target.result;
        img.onload = () => {
          let width = img.width;
          let height = img.height;

          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);

          const outputType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
          resolve(canvas.toDataURL(outputType, quality));
        };
        img.onerror = (err) => reject(err);
      };
      reader.onerror = (err) => reject(err);
    });
  };

  const handleSlidePhotoSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image file (PNG, JPG, WEBP, SVG).');
      return;
    }

    try {
      const dataUrl = await compressImageToDataUrl(file, 1600, 900, 0.85);
      setSlidePhotoPreview(dataUrl);
      setSlideForm((prev) => ({ ...prev, image_url: dataUrl }));
    } catch (err) {
      console.error('Slide photo compression error:', err);
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        const raw = uploadEvent.target.result;
        setSlidePhotoPreview(raw);
        setSlideForm((prev) => ({ ...prev, image_url: raw }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveSlidePhoto = () => {
    setSlidePhotoPreview('');
    setSlideForm((prev) => ({ ...prev, image_url: '' }));
  };

  const loadData = async () => {
    try {
      const [slidesRes, settingsRes] = await Promise.all([
        contentService.getHeroSlides(true),
        siteService.getSettings(),
      ]);
      setSlides(slidesRes?.results || slidesRes || []);
      setSettings(settingsRes);
      setTickerText(settingsRes?.announcement_ticker || '');
      setTickerActive(settingsRes?.ticker_active ?? true);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenAdd = () => {
    setEditingSlide(null);
    setSlidePhotoPreview('/images/gdfa-u15-league-banner.jpg');
    setShowManualUrl(false);
    setSlideForm({
      title: '',
      subtitle: '',
      cta_text: 'Explore Competitions',
      cta_url: '/competitions',
      image_url: '/images/gdfa-u15-league-banner.jpg',
      display_order: slides.length + 1,
      is_active: true,
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (slide) => {
    setEditingSlide(slide);
    const existingImg = slide.effective_image || slide.image_url || '';
    setSlidePhotoPreview(existingImg);
    setShowManualUrl(Boolean(existingImg && !existingImg.startsWith('data:')));
    setSlideForm({
      title: slide.title,
      subtitle: slide.subtitle,
      cta_text: slide.cta_text,
      cta_url: slide.cta_url,
      image_url: existingImg,
      display_order: slide.display_order,
      is_active: slide.is_active,
    });
    setModalOpen(true);
  };

  const handleDeleteSlide = async (id) => {
    if (!window.confirm('Are you sure you want to delete this hero slide?')) return;
    try {
      await contentService.deleteHeroSlide(id);
      loadData();
    } catch (err) {
      alert(err.message || 'Failed to delete slide.');
    }
  };

  const handleSaveSlide = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingSlide) {
        await contentService.updateHeroSlide(editingSlide.id, slideForm);
      } else {
        await contentService.createHeroSlide(slideForm);
      }
      setModalOpen(false);
      loadData();
    } catch (err) {
      alert(err.message || 'Failed to save slide.');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveTicker = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg('');
    try {
      const updated = await siteService.updateSettings({
        announcement_ticker: tickerText,
        ticker_active: tickerActive,
      });
      try {
        localStorage.setItem('gdfa_settings_cache', JSON.stringify(updated));
        window.dispatchEvent(new CustomEvent('gdfa_settings_updated', { detail: updated }));
      } catch (storageErr) {}
      setMsg('Announcement ticker updated successfully!');
      setTimeout(() => setMsg(''), 4000);
    } catch (err) {
      alert('Failed to update ticker.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner fullPage text="Loading Homepage Components..." />;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-heading font-black text-2xl text-gdfa-navy uppercase tracking-wide">
            Homepage Content Manager
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage public hero banner slider, announcement ticker, and featured highlights
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 bg-gdfa-navy hover:bg-gdfa-blue text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl shadow-xs transition"
        >
          <Plus size={15} />
          <span>Add Hero Slide</span>
        </button>
      </div>

      {/* Live Announcement Ticker Section */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center space-x-2 text-gdfa-navy">
          <Megaphone size={18} className="text-gdfa-red" />
          <h2 className="font-heading font-bold text-sm uppercase tracking-wide">
            Live Header Announcement Ticker
          </h2>
        </div>

        {msg && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-xl text-xs font-semibold">
            {msg}
          </div>
        )}

        <form onSubmit={handleSaveTicker} className="space-y-4">
          <div>
            <textarea
              rows={2}
              value={tickerText}
              onChange={(e) => setTickerText(e.target.value)}
              placeholder="Enter announcement text to broadcast on the website header..."
              className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-3 outline-hidden focus:ring-2 focus:ring-gdfa-accent"
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center space-x-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={tickerActive}
                onChange={(e) => setTickerActive(e.target.checked)}
                className="rounded border-slate-300 text-gdfa-accent focus:ring-gdfa-accent"
              />
              <span>Display live ticker on public portal</span>
            </label>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 bg-gdfa-red hover:bg-gdfa-crimson text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-xl shadow-xs transition disabled:opacity-50"
            >
              <Save size={14} />
              <span>{saving ? 'Updating...' : 'Save Ticker'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Hero Slides Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h2 className="font-heading font-bold text-base text-gdfa-navy uppercase tracking-wide">
            Hero Slides Carousel ({slides.length})
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900 text-white font-bold uppercase text-[10px]">
              <tr>
                <th className="py-3 px-4 w-16">Preview</th>
                <th className="py-3 px-4">Title & Subtitle</th>
                <th className="py-3 px-4">Button CTA</th>
                <th className="py-3 px-3 text-center">Order</th>
                <th className="py-3 px-3 text-center">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {slides.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50 transition">
                  <td className="py-3 px-4">
                    <img
                      src={s.effective_image || s.image_url}
                      alt=""
                      className="w-12 h-8 object-cover rounded border border-slate-200"
                    />
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-bold text-slate-800 block text-xs">{s.title}</span>
                    <span className="text-[11px] text-slate-400 line-clamp-1">{s.subtitle}</span>
                  </td>
                  <td className="py-3 px-4 text-slate-600">
                    <span className="font-semibold">{s.cta_text}</span>
                    <span className="text-[10px] text-slate-400 block font-mono">{s.cta_url}</span>
                  </td>
                  <td className="py-3 px-3 text-center font-bold text-slate-700">{s.display_order}</td>
                  <td className="py-3 px-3 text-center">
                    <Badge variant={s.is_active ? 'success' : 'default'} size="sm">
                      {s.is_active ? 'Active' : 'Disabled'}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button
                        onClick={() => handleOpenEdit(s)}
                        className="p-1.5 text-slate-500 hover:text-gdfa-navy hover:bg-slate-100 rounded-lg transition"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button
                        onClick={() => handleDeleteSlide(s.id)}
                        className="p-1.5 text-slate-500 hover:text-gdfa-red hover:bg-red-50 rounded-lg transition"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Slide Modal */}
      {modalOpen && (
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editingSlide ? 'Edit Hero Slide' : 'Add New Hero Slide'}
        >
          <form onSubmit={handleSaveSlide} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Slide Title *</label>
              <input
                type="text"
                required
                value={slideForm.title}
                onChange={(e) => setSlideForm({ ...slideForm, title: e.target.value })}
                placeholder="e.g. GDFA District Senior League 2026"
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl px-3.5 py-2.5 outline-hidden focus:ring-2 focus:ring-gdfa-accent"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Subtitle</label>
              <input
                type="text"
                value={slideForm.subtitle}
                onChange={(e) => setSlideForm({ ...slideForm, subtitle: e.target.value })}
                placeholder="Brief explanatory lead line..."
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl px-3.5 py-2.5 outline-hidden focus:ring-2 focus:ring-gdfa-accent"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Button Label</label>
                <input
                  type="text"
                  value={slideForm.cta_text}
                  onChange={(e) => setSlideForm({ ...slideForm, cta_text: e.target.value })}
                  placeholder="Explore Competitions"
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl px-3.5 py-2.5 outline-hidden focus:ring-2 focus:ring-gdfa-accent"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Destination URL</label>
                <input
                  type="text"
                  value={slideForm.cta_url}
                  onChange={(e) => setSlideForm({ ...slideForm, cta_url: e.target.value })}
                  placeholder="/competitions"
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl px-3.5 py-2.5 outline-hidden focus:ring-2 focus:ring-gdfa-accent"
                />
              </div>
            </div>

            {/* Hero Slide Image Upload & Preview */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase text-slate-700">Hero Slide Photo / Banner *</label>

              {slidePhotoPreview ? (
                <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 group shadow-xs">
                  <div className="w-full h-44 bg-slate-950 flex items-center justify-center overflow-hidden">
                    <img
                      src={slidePhotoPreview}
                      alt="Slide Preview"
                      className="w-full h-full object-cover object-center"
                      onError={() => {
                        // fallback if path not resolved
                      }}
                    />
                  </div>
                  <div className="p-3 bg-white/95 backdrop-blur-xs border-t border-slate-100 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 bg-gdfa-navy hover:bg-gdfa-blue text-white text-xs font-bold rounded-xl shadow-xs transition">
                        <Upload size={13} />
                        <span>Change Photo</span>
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/jpg,image/webp,image/svg+xml"
                          className="hidden"
                          onChange={handleSlidePhotoSelect}
                        />
                      </label>
                      <button
                        type="button"
                        onClick={handleRemoveSlidePhoto}
                        className="px-2.5 py-1.5 text-xs font-semibold text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition"
                      >
                        Remove
                      </button>
                    </div>
                    <span className="text-[10px] text-slate-400 font-medium">16:9 Banner Ready</span>
                  </div>
                </div>
              ) : (
                <label className="cursor-pointer flex flex-col items-center justify-center border-2 border-dashed border-slate-300 hover:border-gdfa-blue rounded-2xl p-6 transition bg-slate-50/60 hover:bg-blue-50/30 group">
                  <div className="w-12 h-12 rounded-2xl bg-blue-100 text-gdfa-blue flex items-center justify-center shadow-xs group-hover:scale-105 transition">
                    <Upload size={22} />
                  </div>
                  <span className="font-heading font-black text-sm text-slate-800 mt-2">
                    Upload Slide Photo
                  </span>
                  <p className="text-[11px] text-slate-500 mt-1 max-w-xs text-center">
                    PNG, JPG, or WEBP (recommended 1920×1080 or 1280×720). Photo will be permanently saved in the database.
                  </p>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/jpg,image/webp,image/svg+xml"
                    className="hidden"
                    onChange={handleSlidePhotoSelect}
                  />
                </label>
              )}

              {/* Optional Manual Path / URL override */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setShowManualUrl(!showManualUrl)}
                  className="text-[11px] text-slate-400 hover:text-gdfa-blue inline-flex items-center gap-1 font-semibold transition"
                >
                  <LinkIcon size={12} />
                  <span>{showManualUrl ? 'Hide manual image path' : 'Or enter / edit image URL or path'}</span>
                </button>

                {showManualUrl && (
                  <div className="mt-1.5 space-y-1">
                    <input
                      type="text"
                      value={slideForm.image_url}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSlideForm({ ...slideForm, image_url: val });
                        setSlidePhotoPreview(val);
                      }}
                      placeholder="e.g. /images/gdfa-youth-action-player.jpg or https://..."
                      className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl px-3.5 py-2.5 outline-hidden focus:ring-2 focus:ring-gdfa-accent font-mono"
                    />
                    <p className="text-[10px] text-slate-400">
                      Supports relative paths (e.g. <span className="font-mono">/images/banner.jpg</span>), absolute URLs, or base64 data.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 items-center pt-2">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Display Order</label>
                <input
                  type="number"
                  value={slideForm.display_order}
                  onChange={(e) => setSlideForm({ ...slideForm, display_order: parseInt(e.target.value) || 0 })}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl px-3.5 py-2.5 outline-hidden"
                />
              </div>

              <div className="pt-4">
                <label className="flex items-center space-x-2 text-xs font-semibold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={slideForm.is_active}
                    onChange={(e) => setSlideForm({ ...slideForm, is_active: e.target.checked })}
                    className="rounded border-slate-300 text-gdfa-accent"
                  />
                  <span>Active & Visible</span>
                </label>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 bg-gdfa-navy hover:bg-gdfa-blue text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-xs"
              >
                {saving ? 'Saving...' : 'Save Hero Slide'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

