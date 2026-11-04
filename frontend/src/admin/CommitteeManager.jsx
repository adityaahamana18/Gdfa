import React, { useState, useEffect, useRef } from 'react';
import { governanceService } from '../api/client';
import { Users, Plus, Edit2, Trash2, Archive, CheckCircle2, ShieldAlert, Upload, Image as ImageIcon, Camera, X, Sparkles } from 'lucide-react';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Modal } from '../components/common/Modal';
import { Badge } from '../components/common/Badge';

export const CommitteeManager = () => {
  const [members, setMembers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [saving, setSaving] = useState(false);

  // Photo management state
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState('');
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    name: '',
    designation: '',
    committee_category: '',
    bio: '',
    photo_url: '',
    term_start: '2024',
    term_end: '2028',
    is_executive_officer: false,
    display_order: 1,
    is_active: true,
  });

  const loadData = async () => {
    try {
      const [membersRes, catsRes] = await Promise.all([
        governanceService.getMembers(),
        governanceService.getCategories(),
      ]);
      setMembers(membersRes?.results || membersRes || []);
      const cats = catsRes?.results || catsRes || [];
      setCategories(cats);
      if (cats.length > 0 && !form.committee_category) {
        setForm((prev) => ({ ...prev, committee_category: cats[0].id }));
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
    setEditingMember(null);
    setPhotoFile(null);
    setPhotoPreview('');
    if (fileInputRef.current) fileInputRef.current.value = '';
    setForm({
      name: '',
      designation: 'Executive Member',
      committee_category: categories[0]?.id || '',
      bio: 'Member of Gwalior District Football Association.',
      photo_url: '',
      term_start: '2024',
      term_end: '2028',
      is_executive_officer: false,
      display_order: members.length + 1,
      is_active: true,
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (m) => {
    setEditingMember(m);
    setPhotoFile(null);
    setPhotoPreview(m.effective_photo || m.photo_url || m.photo || '');
    if (fileInputRef.current) fileInputRef.current.value = '';
    setForm({
      name: m.name,
      designation: m.designation,
      committee_category: m.committee_category,
      bio: m.bio || '',
      photo_url: m.photo_url || '',
      term_start: m.term_start,
      term_end: m.term_end,
      is_executive_officer: m.is_executive_officer,
      display_order: m.display_order,
      is_active: m.is_active,
    });
    setModalOpen(true);
  };

  const compressImageToDataUrl = (file, maxWidth = 600, maxHeight = 600, quality = 0.85) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;
        img.onload = () => {
          let width = img.width;
          let height = img.height;
          if (width > height) {
            if (width > maxWidth) {
              height = Math.round((height * maxWidth) / width);
              width = maxWidth;
            }
          } else {
            if (height > maxHeight) {
              width = Math.round((width * maxHeight) / height);
              height = maxHeight;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', quality);
          resolve(dataUrl);
        };
        img.onerror = (err) => reject(err);
      };
      reader.onerror = (err) => reject(err);
    });
  };

  const handleFileSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image file (JPG, PNG, WEBP).');
      return;
    }

    try {
      // Compress and convert to persistent Base64 Data URI that saves directly into PostgreSQL
      const compressedDataUrl = await compressImageToDataUrl(file, 600, 600, 0.85);
      setPhotoFile(file);
      setPhotoPreview(compressedDataUrl);
      setForm((prev) => ({ ...prev, photo_url: compressedDataUrl }));
    } catch (err) {
      console.error('Compression error:', err);
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        const rawData = uploadEvent.target.result;
        setPhotoFile(file);
        setPhotoPreview(rawData);
        setForm((prev) => ({ ...prev, photo_url: rawData }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUsePresidentPhoto = () => {
    setPhotoFile(null);
    setPhotoPreview('/images/president-jyoditya-bhadoriya.jpg');
    setForm((prev) => ({ ...prev, photo_url: '/images/president-jyoditya-bhadoriya.jpg' }));
  };

  const handleClearPhoto = () => {
    setPhotoFile(null);
    setPhotoPreview('');
    setForm((prev) => ({ ...prev, photo_url: '' }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleToggleArchive = async (id) => {
    try {
      await governanceService.toggleArchiveMember(id);
      loadData();
    } catch (err) {
      alert(err.message || 'Failed to update member status.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to permanently delete this member record?')) return;
    try {
      await governanceService.deleteMember(id);
      loadData();
    } catch (err) {
      alert(err.message || 'Failed to delete member.');
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      // Send JSON payload with permanent photo_url (Base64 or static CDN path)
      // This is persistently saved in Neon PostgreSQL and never wiped on container restarts
      const payload = {
        name: form.name,
        designation: form.designation,
        committee_category: form.committee_category,
        bio: form.bio || '',
        term_start: form.term_start || '2024',
        term_end: form.term_end || '2028',
        is_executive_officer: Boolean(form.is_executive_officer),
        is_active: Boolean(form.is_active),
        display_order: parseInt(form.display_order, 10) || 0,
        photo_url: form.photo_url || '',
      };

      if (editingMember) {
        await governanceService.updateMember(editingMember.id, payload);
      } else {
        await governanceService.createMember(payload);
      }
      setModalOpen(false);
      loadData();
    } catch (err) {
      console.error(err);
      alert(err.message || 'Failed to save member.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner fullPage text="Loading Committee Roster..." />;

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-heading font-black text-2xl text-gdfa-navy uppercase tracking-wide">
            Committee & Governance Roster
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage elected executive committee officers, designations, profile photos, and active status
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-1.5 bg-gdfa-navy hover:bg-gdfa-blue text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl shadow-xs transition"
        >
          <Plus size={14} />
          <span>Add Committee Member</span>
        </button>
      </div>

      {/* Members Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900 text-white font-bold uppercase text-[10px]">
              <tr>
                <th className="py-3 px-4 w-16 text-center">Photo</th>
                <th className="py-3 px-4">Member Name</th>
                <th className="py-3 px-3">Designation</th>
                <th className="py-3 px-3">Committee Group</th>
                <th className="py-3 px-3">Term of Office</th>
                <th className="py-3 px-3 text-center">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {members.map((m) => {
                const photoSrc = m.effective_photo || m.photo_url || m.photo;
                return (
                  <tr key={m.id} className="hover:bg-slate-50 transition group">
                    <td className="py-3 px-4 text-center">
                      <div className="relative inline-block">
                        {photoSrc ? (
                          <div className="w-10 h-12 rounded-lg overflow-hidden bg-slate-900 border border-slate-200 shadow-xs mx-auto flex items-center justify-center">
                            <img
                              src={photoSrc}
                              alt={m.name}
                              className="w-full h-full object-contain"
                              onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.src = '/placeholder-person.jpg';
                              }}
                            />
                          </div>
                        ) : (
                          <div className="w-10 h-12 rounded-lg bg-slate-100 border border-dashed border-slate-300 flex items-center justify-center text-slate-400 mx-auto">
                            <Camera size={14} />
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(m)}
                          title="Change Photo"
                          className="absolute -bottom-1 -right-1 bg-white hover:bg-gdfa-gold text-slate-700 hover:text-gdfa-navy p-1 rounded-full border border-slate-200 shadow-xs opacity-0 group-hover:opacity-100 transition"
                        >
                          <Camera size={10} />
                        </button>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-bold text-slate-900 block text-xs">{m.name}</span>
                      {m.is_executive_officer && (
                        <span className="inline-block mt-0.5 text-[9px] uppercase tracking-wider text-amber-800 bg-amber-100/80 px-1.5 py-0.5 rounded font-bold">
                          Executive Committee
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-3 font-semibold text-slate-700">{m.designation}</td>
                    <td className="py-3 px-3 text-slate-600">{m.category_name}</td>
                    <td className="py-3 px-3 font-mono text-slate-500">{m.term_start} – {m.term_end}</td>
                    <td className="py-3 px-3 text-center">
                      <Badge variant={m.is_active ? 'success' : 'default'} size="sm">
                        {m.is_active ? 'Active' : 'Archived'}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => handleToggleArchive(m.id)}
                          title={m.is_active ? 'Archive member' : 'Restore member'}
                          className="p-1.5 text-slate-500 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition"
                        >
                          <Archive size={14} />
                        </button>
                        <button
                          onClick={() => handleOpenEdit(m)}
                          title="Edit member details & photo"
                          className="p-1.5 text-slate-500 hover:text-gdfa-navy hover:bg-slate-100 rounded-lg transition"
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          onClick={() => handleDelete(m.id)}
                          title="Delete member"
                          className="p-1.5 text-slate-500 hover:text-gdfa-red hover:bg-red-50 rounded-lg transition"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Member Modal */}
      {modalOpen && (
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editingMember ? `Edit Member: ${editingMember.name}` : 'Add New Committee Member'}
          maxWidth="max-w-xl"
        >
          <form onSubmit={handleSave} className="space-y-5">
            {/* Photo Upload & Preview Section */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
              <label className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-2">
                Member Profile Photo
              </label>

              <div className="flex flex-col sm:flex-row items-center gap-4">
                {/* Photo Preview Card */}
                <div className="relative group shrink-0">
                  <div className="w-20 sm:w-24 aspect-[3/4] rounded-2xl overflow-hidden bg-slate-900 border-2 border-slate-300 shadow-md flex items-center justify-center relative">
                    {photoPreview ? (
                      <>
                        <img
                          src={photoPreview}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover blur-sm opacity-35"
                        />
                        <img
                          src={photoPreview}
                          alt="Preview"
                          className="relative z-10 w-full h-full object-contain p-0.5"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = '/placeholder-person.jpg';
                          }}
                        />
                      </>
                    ) : (
                      <div className="flex flex-col items-center justify-center text-slate-400 p-2">
                        <Camera size={22} />
                        <span className="text-[9px] mt-1 font-bold uppercase">No Photo</span>
                      </div>
                    )}
                  </div>

                  {photoPreview && (
                    <button
                      type="button"
                      onClick={handleClearPhoto}
                      title="Remove Photo"
                      className="absolute -top-1 -right-1 bg-red-600 hover:bg-red-700 text-white rounded-full p-1 shadow transition"
                    >
                      <X size={12} />
                    </button>
                  )}
                </div>

                {/* Photo Upload Actions */}
                <div className="flex-1 space-y-2 w-full text-center sm:text-left">
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/jpg"
                      onChange={handleFileSelect}
                      className="hidden"
                      id="committee-photo-upload"
                    />
                    <label
                      htmlFor="committee-photo-upload"
                      className="inline-flex items-center gap-1.5 bg-gdfa-navy hover:bg-gdfa-blue text-white text-xs font-bold px-3.5 py-2 rounded-xl cursor-pointer shadow-xs transition"
                    >
                      <Upload size={13} />
                      <span>Upload Photo from Device</span>
                    </label>

                    {/* Quick Preset for President Photo */}
                    {((form.designation.toLowerCase().includes('president') &&
                      !form.designation.toLowerCase().includes('vice')) ||
                      form.name.toLowerCase().includes('jyoditya')) && (
                      <button
                        type="button"
                        onClick={handleUsePresidentPhoto}
                        className="inline-flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold px-3 py-2 rounded-xl shadow-xs transition"
                      >
                        <Sparkles size={13} />
                        <span>Use Official President Photo</span>
                      </button>
                    )}
                  </div>

                  <p className="text-[11px] text-slate-500">
                    Supports JPG, PNG or WEBP (Max 5MB). Photo will be centered and cropped into circle.
                  </p>

                  {/* Or External Photo URL */}
                  <div className="pt-1">
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-slate-400">
                        <ImageIcon size={13} />
                      </span>
                      <input
                        type="text"
                        placeholder="Or enter direct photo URL / path (e.g. /images/...)"
                        value={form.photo_url}
                        onChange={(e) => {
                          setForm({ ...form, photo_url: e.target.value });
                          if (!photoFile) setPhotoPreview(e.target.value);
                        }}
                        className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 text-xs rounded-xl outline-hidden focus:border-gdfa-blue"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Member Details */}
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden focus:border-gdfa-blue"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Designation *</label>
                <input
                  type="text"
                  required
                  value={form.designation}
                  onChange={(e) => setForm({ ...form, designation: e.target.value })}
                  placeholder="e.g. President, Vice President"
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden focus:border-gdfa-blue"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Committee Group</label>
                <select
                  value={form.committee_category}
                  onChange={(e) => setForm({ ...form, committee_category: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden focus:border-gdfa-blue"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Term Start</label>
                <input
                  type="text"
                  value={form.term_start}
                  onChange={(e) => setForm({ ...form, term_start: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden focus:border-gdfa-blue"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Term End</label>
                <input
                  type="text"
                  value={form.term_end}
                  onChange={(e) => setForm({ ...form, term_end: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden focus:border-gdfa-blue"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Brief Biography</label>
              <textarea
                rows={3}
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden focus:border-gdfa-blue"
              />
            </div>

            <div className="flex items-center space-x-6 pt-2">
              <label className="flex items-center space-x-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.is_executive_officer}
                  onChange={(e) => setForm({ ...form, is_executive_officer: e.target.checked })}
                  className="rounded border-slate-300 text-gdfa-accent"
                />
                <span>Executive Committee Spotlight</span>
              </label>

              <label className="flex items-center space-x-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.is_active}
                  onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                  className="rounded border-slate-300 text-gdfa-accent"
                />
                <span>Currently Active</span>
              </label>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                disabled={saving}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-5 py-2 bg-gdfa-navy hover:bg-gdfa-blue text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-xs transition disabled:opacity-50"
              >
                {saving ? (
                  <span>Saving...</span>
                ) : (
                  <>
                    <CheckCircle2 size={14} />
                    <span>Save Member</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
