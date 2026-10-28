import React, { useState, useEffect } from 'react';
import { contentService } from '../api/client';
import { Plus, Edit2, Trash2, CheckCircle2, XCircle, Search, Filter, Eye } from 'lucide-react';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Modal } from '../components/common/Modal';
import { Badge } from '../components/common/Badge';

export const NewsManager = () => {
  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState(null);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    title: '',
    summary: '',
    content: '',
    category: '',
    cover_image_url: '',
    author_name: 'GDFA Media Bureau',
    status: 'DRAFT',
    is_featured: false,
  });

  const loadData = async () => {
    try {
      const [articlesRes, catsRes] = await Promise.all([
        contentService.getNews(),
        contentService.getCategories(),
      ]);
      setArticles(articlesRes?.results || articlesRes || []);
      const cats = catsRes?.results || catsRes || [];
      setCategories(cats);
      if (cats.length > 0 && !form.category) {
        setForm((prev) => ({ ...prev, category: cats[0].id }));
      }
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
    setEditingArticle(null);
    setForm({
      title: '',
      summary: '',
      content: '<p>Write official news release content here...</p>',
      category: categories[0]?.id || '',
      cover_image_url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80',
      author_name: 'GDFA Media Bureau',
      status: 'PUBLISHED',
      is_featured: false,
    });
    setModalOpen(true);
  };

  const handleOpenEdit = async (article) => {
    try {
      const full = await contentService.getNewsDetail(article.slug);
      setEditingArticle(full);
      setForm({
        title: full.title,
        summary: full.summary,
        content: full.content,
        category: full.category || '',
        cover_image_url: full.cover_image_url || '',
        author_name: full.author_name || 'GDFA Media Bureau',
        status: full.status,
        is_featured: full.is_featured,
      });
      setModalOpen(true);
    } catch (err) {
      alert('Failed to load article detail.');
    }
  };

  const handleTogglePublish = async (article) => {
    try {
      if (article.status === 'PUBLISHED') {
        await contentService.unpublishNews(article.slug);
      } else {
        await contentService.publishNews(article.slug);
      }
      loadData();
    } catch (err) {
      alert(err.message || 'Failed to update publication status.');
    }
  };

  const handleDelete = async (slug) => {
    if (!window.confirm('Are you sure you want to delete this news article?')) return;
    try {
      await contentService.deleteNews(slug);
      loadData();
    } catch (err) {
      alert(err.message || 'Failed to delete article.');
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingArticle) {
        await contentService.updateNews(editingArticle.slug, form);
      } else {
        await contentService.createNews(form);
      }
      setModalOpen(false);
      loadData();
    } catch (err) {
      alert(err.message || 'Failed to save news article.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner fullPage text="Loading Articles..." />;

  const filtered = articles.filter(
    (a) => !search || a.title.toLowerCase().includes(search.toLowerCase()) || a.summary.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-heading font-black text-2xl text-gdfa-navy uppercase tracking-wide">
            News & Press Releases Manager
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Create, publish, edit, and organize official district press bulletins and announcements
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 bg-gdfa-navy hover:bg-gdfa-blue text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl shadow-xs transition"
        >
          <Plus size={15} />
          <span>Create Article</span>
        </button>
      </div>

      {/* Filter / Search Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search size={15} className="absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search articles by title or keyword..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl pl-9 pr-3.5 py-2.5 outline-hidden focus:ring-2 focus:ring-gdfa-accent"
          />
        </div>
        <span className="text-xs font-semibold text-slate-400 hidden sm:inline">
          {filtered.length} Articles Recorded
        </span>
      </div>

      {/* Articles Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900 text-white font-bold uppercase text-[10px]">
              <tr>
                <th className="py-3 px-4 w-16">Cover</th>
                <th className="py-3 px-4">Article Title</th>
                <th className="py-3 px-3">Category</th>
                <th className="py-3 px-3 text-center">Status</th>
                <th className="py-3 px-3 text-center">Featured</th>
                <th className="py-3 px-3">Published Date</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 transition">
                  <td className="py-3 px-4">
                    <img
                      src={item.effective_cover || item.cover_image_url}
                      alt=""
                      className="w-12 h-8 object-cover rounded border border-slate-200"
                    />
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-bold text-slate-900 block text-xs">{item.title}</span>
                    <span className="text-[11px] text-slate-400 line-clamp-1">{item.summary}</span>
                  </td>
                  <td className="py-3 px-3 text-slate-600 font-semibold">{item.category_name}</td>
                  <td className="py-3 px-3 text-center">
                    <button
                      onClick={() => handleTogglePublish(item)}
                      title="Click to toggle publish status"
                      className="focus:outline-hidden"
                    >
                      <Badge
                        variant={item.status === 'PUBLISHED' ? 'success' : item.status === 'REVIEW' ? 'warning' : 'default'}
                        size="sm"
                      >
                        {item.status}
                      </Badge>
                    </button>
                  </td>
                  <td className="py-3 px-3 text-center">
                    {item.is_featured ? (
                      <span className="text-[10px] font-black text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                        Spotlight
                      </span>
                    ) : (
                      <span className="text-slate-300">-</span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-slate-500 font-mono text-[11px]">
                    {new Date(item.published_at || item.created_at).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button
                        onClick={() => handleOpenEdit(item)}
                        className="p-1.5 text-slate-500 hover:text-gdfa-navy hover:bg-slate-100 rounded-lg transition"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button
                        onClick={() => handleDelete(item.slug)}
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

      {/* Add / Edit Article Modal */}
      {modalOpen && (
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editingArticle ? 'Edit Article' : 'Create Official Press Release'}
          maxWidth="max-w-3xl"
        >
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Article Headline *</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Headline..."
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl px-3.5 py-2.5 outline-hidden focus:ring-2 focus:ring-gdfa-accent"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl px-3.5 py-2.5 outline-hidden focus:ring-2 focus:ring-gdfa-accent"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Publication Status</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl px-3.5 py-2.5 outline-hidden focus:ring-2 focus:ring-gdfa-accent"
                >
                  <option value="DRAFT">Draft</option>
                  <option value="REVIEW">Under Review</option>
                  <option value="PUBLISHED">Published</option>
                  <option value="SCHEDULED">Scheduled</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Summary / Lead Excerpt *</label>
              <textarea
                rows={2}
                required
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
                placeholder="Short lead paragraph..."
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-3 outline-hidden focus:ring-2 focus:ring-gdfa-accent"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Full Article Content (HTML / Markdown) *</label>
              <textarea
                rows={6}
                required
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                placeholder="Full article content in HTML tags (<p>, <strong>, etc)..."
                className="w-full bg-slate-50 border border-slate-200 text-xs font-mono rounded-xl p-3 outline-hidden focus:ring-2 focus:ring-gdfa-accent"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Cover Image URL</label>
                <input
                  type="url"
                  value={form.cover_image_url}
                  onChange={(e) => setForm({ ...form, cover_image_url: e.target.value })}
                  placeholder="https://..."
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl px-3.5 py-2.5 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Author Attribution</label>
                <input
                  type="text"
                  value={form.author_name}
                  onChange={(e) => setForm({ ...form, author_name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl px-3.5 py-2.5 outline-hidden"
                />
              </div>
            </div>

            <div className="pt-2">
              <label className="flex items-center space-x-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.is_featured}
                  onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
                  className="rounded border-slate-300 text-gdfa-accent"
                />
                <span>Set as Spotlight / Featured article on homepage</span>
              </label>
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
                {saving ? 'Saving...' : 'Save Article'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

