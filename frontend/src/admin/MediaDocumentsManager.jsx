import React, { useState, useEffect } from 'react';
import { contentService } from '../api/client';
import { FileText, Image, Plus, Edit2, Trash2, Download, ExternalLink } from 'lucide-react';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Modal } from '../components/common/Modal';
import { Badge } from '../components/common/Badge';

export const MediaDocumentsManager = () => {
  const [activeTab, setActiveTab] = useState('documents'); // documents | gallery
  const [documents, setDocuments] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);

  // Document Modal
  const [docModalOpen, setDocModalOpen] = useState(false);
  const [editingDoc, setEditingDoc] = useState(null);
  const [docForm, setDocForm] = useState({
    title: '',
    category: 'CIRCULAR',
    description: '',
    file_size: '1.2 MB',
    version: '1.0',
    file_url: 'https://www.the-aiff.com/media/uploads/2023/07/AIFF-Constitution-2023.pdf',
    is_archived: false,
  });

  // Album Modal
  const [albumModalOpen, setAlbumModalOpen] = useState(false);
  const [editingAlbum, setEditingAlbum] = useState(null);
  const [albumForm, setAlbumForm] = useState({
    title: '',
    category: 'TOURNAMENTS',
    description: '',
    cover_image_url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80',
    event_date: new Date().toISOString().slice(0, 10),
  });

  const loadData = async () => {
    try {
      const [docsRes, albumsRes] = await Promise.all([
        contentService.getDocuments(),
        contentService.getAlbums(),
      ]);
      setDocuments(docsRes?.results || docsRes || []);
      setAlbums(albumsRes?.results || albumsRes || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Doc Handlers
  const handleOpenAddDoc = () => {
    setEditingDoc(null);
    setDocForm({
      title: '',
      category: 'CIRCULAR',
      description: 'Official GDFA circular.',
      file_size: '1.0 MB',
      version: '1.0',
      file_url: 'https://www.the-aiff.com/media/uploads/2023/07/AIFF-Constitution-2023.pdf',
      is_archived: false,
    });
    setDocModalOpen(true);
  };

  const handleOpenEditDoc = (doc) => {
    setEditingDoc(doc);
    setDocForm({
      title: doc.title,
      category: doc.category,
      description: doc.description || '',
      file_size: doc.file_size || '1.0 MB',
      version: doc.version || '1.0',
      file_url: doc.file_url || '',
      is_archived: doc.is_archived,
    });
    setDocModalOpen(true);
  };

  const handleSaveDoc = async (e) => {
    e.preventDefault();
    try {
      if (editingDoc) {
        await contentService.updateDocument(editingDoc.slug, docForm);
      } else {
        await contentService.createDocument(docForm);
      }
      setDocModalOpen(false);
      loadData();
    } catch (err) {
      alert(err.message || 'Failed to save document.');
    }
  };

  const handleDeleteDoc = async (slug) => {
    if (!window.confirm('Are you sure you want to delete this document?')) return;
    try {
      await contentService.deleteDocument(slug);
      loadData();
    } catch (err) {
      alert(err.message || 'Failed to delete document.');
    }
  };

  // Album Handlers
  const handleOpenAddAlbum = () => {
    setEditingAlbum(null);
    setAlbumForm({
      title: '',
      category: 'TOURNAMENTS',
      description: 'Tournament photographs.',
      cover_image_url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80',
      event_date: new Date().toISOString().slice(0, 10),
    });
    setAlbumModalOpen(true);
  };

  const handleSaveAlbum = async (e) => {
    e.preventDefault();
    try {
      if (editingAlbum) {
        await contentService.updateAlbum(editingAlbum.slug, albumForm);
      } else {
        await contentService.createAlbum(albumForm);
      }
      setAlbumModalOpen(false);
      loadData();
    } catch (err) {
      alert(err.message || 'Failed to save album.');
    }
  };

  const handleDeleteAlbum = async (slug) => {
    if (!window.confirm('Are you sure you want to delete this album?')) return;
    try {
      await contentService.deleteAlbum(slug);
      loadData();
    } catch (err) {
      alert(err.message || 'Failed to delete album.');
    }
  };

  if (loading) return <LoadingSpinner fullPage text="Loading Media & Documents..." />;

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-heading font-black text-2xl text-gdfa-navy uppercase tracking-wide">
            Media & Document Repository
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage official downloadable circulars, PDFs, guidelines, and tournament gallery albums
          </p>
        </div>

        <div className="flex items-center space-x-2">
          {activeTab === 'documents' ? (
            <button
              onClick={handleOpenAddDoc}
              className="inline-flex items-center gap-1.5 bg-gdfa-navy hover:bg-gdfa-blue text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl shadow-xs transition"
            >
              <Plus size={14} />
              <span>Upload Document</span>
            </button>
          ) : (
            <button
              onClick={handleOpenAddAlbum}
              className="inline-flex items-center gap-1.5 bg-gdfa-navy hover:bg-gdfa-blue text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl shadow-xs transition"
            >
              <Plus size={14} />
              <span>Create Album</span>
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl p-2 border border-slate-200 shadow-xs flex space-x-2">
        <button
          onClick={() => setActiveTab('documents')}
          className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition uppercase tracking-wider ${
            activeTab === 'documents' ? 'bg-gdfa-navy text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Official Circulars & Documents ({documents.length})
        </button>
        <button
          onClick={() => setActiveTab('gallery')}
          className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition uppercase tracking-wider ${
            activeTab === 'gallery' ? 'bg-gdfa-navy text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Photo Gallery Albums ({albums.length})
        </button>
      </div>

      {/* Tab 1: Documents */}
      {activeTab === 'documents' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900 text-white font-bold uppercase text-[10px]">
                <tr>
                  <th className="py-3 px-4">Title</th>
                  <th className="py-3 px-3">Category</th>
                  <th className="py-3 px-3">Size</th>
                  <th className="py-3 px-3">Version</th>
                  <th className="py-3 px-3">Issue Date</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {documents.map((d) => (
                  <tr key={d.id} className="hover:bg-slate-50 transition">
                    <td className="py-3 px-4 font-bold text-slate-900">
                      <span>{d.title}</span>
                      <span className="text-[11px] text-slate-400 font-normal block">{d.description}</span>
                    </td>
                    <td className="py-3 px-3 font-semibold text-slate-600">{d.category_display}</td>
                    <td className="py-3 px-3 font-mono text-slate-500">{d.file_size}</td>
                    <td className="py-3 px-3 font-mono text-slate-500">v{d.version}</td>
                    <td className="py-3 px-3 text-slate-500 font-mono text-[11px]">
                      {new Date(d.issue_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <a href={d.file_url || '#'} target="_blank" rel="noopener noreferrer" className="p-1.5 text-slate-400 hover:text-gdfa-blue rounded-lg">
                          <ExternalLink size={14} />
                        </a>
                        <button onClick={() => handleOpenEditDoc(d)} className="p-1.5 text-slate-500 hover:text-gdfa-navy rounded-lg">
                          <Edit2 size={14} />
                        </button>
                        <button onClick={() => handleDeleteDoc(d.slug)} className="p-1.5 text-slate-500 hover:text-gdfa-red rounded-lg">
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
      )}

      {/* Tab 2: Gallery Albums */}
      {activeTab === 'gallery' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {albums.map((alb) => (
            <div key={alb.id} className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs flex flex-col justify-between">
              <div>
                <img src={alb.cover_image_url} alt="" className="h-44 w-full object-cover" />
                <div className="p-5 space-y-2">
                  <Badge variant="primary" size="sm">{alb.category}</Badge>
                  <h3 className="font-heading font-black text-slate-900 text-base">{alb.title}</h3>
                  <p className="text-xs text-slate-500 line-clamp-2">{alb.description}</p>
                </div>
              </div>
              <div className="p-5 pt-0 border-t border-slate-50 flex items-center justify-between text-xs text-slate-400">
                <span>{alb.assets_count || 0} Assets</span>
                <button onClick={() => handleDeleteAlbum(alb.slug)} className="text-gdfa-red hover:underline font-bold text-[11px]">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Document Modal */}
      {docModalOpen && (
        <Modal
          isOpen={docModalOpen}
          onClose={() => setDocModalOpen(false)}
          title={editingDoc ? 'Edit Document' : 'Upload Official Document'}
          maxWidth="max-w-md"
        >
          <form onSubmit={handleSaveDoc} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Title *</label>
              <input
                type="text"
                required
                value={docForm.title}
                onChange={(e) => setDocForm({ ...docForm, title: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Category</label>
                <select
                  value={docForm.category}
                  onChange={(e) => setDocForm({ ...docForm, category: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
                >
                  <option value="REGULATION">Rules & Regulations</option>
                  <option value="CIRCULAR">Circulars & Notices</option>
                  <option value="REPORT">Annual Reports</option>
                  <option value="AFFILIATION_FORM">Registration Forms</option>
                  <option value="POLICY">Association Policies</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">File Size</label>
                <input
                  type="text"
                  value={docForm.file_size}
                  onChange={(e) => setDocForm({ ...docForm, file_size: e.target.value })}
                  placeholder="e.g. 1.8 MB"
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">File Download URL</label>
              <input
                type="url"
                required
                value={docForm.file_url}
                onChange={(e) => setDocForm({ ...docForm, file_url: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Brief Description</label>
              <textarea
                rows={2}
                value={docForm.description}
                onChange={(e) => setDocForm({ ...docForm, description: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
              />
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end space-x-3">
              <button type="button" onClick={() => setDocModalOpen(false)} className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg">
                Cancel
              </button>
              <button type="submit" className="px-5 py-2 bg-gdfa-navy hover:bg-gdfa-blue text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-xs">
                Save Document
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Album Modal */}
      {albumModalOpen && (
        <Modal
          isOpen={albumModalOpen}
          onClose={() => setAlbumModalOpen(false)}
          title="Create Media Album"
          maxWidth="max-w-md"
        >
          <form onSubmit={handleSaveAlbum} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Album Title *</label>
              <input
                type="text"
                required
                value={albumForm.title}
                onChange={(e) => setAlbumForm({ ...albumForm, title: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Cover Image URL</label>
              <input
                type="url"
                required
                value={albumForm.cover_image_url}
                onChange={(e) => setAlbumForm({ ...albumForm, cover_image_url: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Description</label>
              <textarea
                rows={2}
                value={albumForm.description}
                onChange={(e) => setAlbumForm({ ...albumForm, description: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
              />
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end space-x-3">
              <button type="button" onClick={() => setAlbumModalOpen(false)} className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg">
                Cancel
              </button>
              <button type="submit" className="px-5 py-2 bg-gdfa-navy hover:bg-gdfa-blue text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-xs">
                Create Album
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

