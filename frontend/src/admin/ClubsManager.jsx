import React, { useState, useEffect } from 'react';
import { footballService } from '../api/client';
import { Users2, Plus, Edit2, Trash2, Shield, Award, CheckCircle2, Upload, X, Image as ImageIcon } from 'lucide-react';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Modal } from '../components/common/Modal';
import { Badge } from '../components/common/Badge';

export const ClubsManager = () => {
  const [activeTab, setActiveTab] = useState('clubs'); // clubs | officials
  const [clubs, setClubs] = useState([]);
  const [officials, setOfficials] = useState([]);
  const [venues, setVenues] = useState([]);
  const [loading, setLoading] = useState(true);

  // Club modal state
  const [clubModalOpen, setClubModalOpen] = useState(false);
  const [editingClub, setEditingClub] = useState(null);
  const [clubLogoPreview, setClubLogoPreview] = useState('');
  const [showManualLogoUrl, setShowManualLogoUrl] = useState(false);
  const [clubForm, setClubForm] = useState({
    name: '',
    short_name: '',
    code: '',
    established_year: 2015,
    location: 'Gwalior',
    affiliation_status: 'AFFILIATED',
    logo_url: '',
    home_venue: '',
    bio: '',
  });

  // Official modal state
  const [officialModalOpen, setOfficialModalOpen] = useState(false);
  const [editingOfficial, setEditingOfficial] = useState(null);
  const [officialPhotoPreview, setOfficialPhotoPreview] = useState('');
  const [showManualPhotoUrl, setShowManualPhotoUrl] = useState(false);
  const [officialForm, setOfficialForm] = useState({
    name: '',
    role: 'COACH',
    qualification_level: "AIFF 'D' License",
    registration_number: '',
    bio: '',
    photo_url: '',
    is_public_authorized: true,
  });

  const loadData = async () => {
    try {
      const [clubsRes, officialsRes, venuesRes] = await Promise.all([
        footballService.getClubs(),
        footballService.getOfficials(),
        footballService.getVenues(),
      ]);
      setClubs(clubsRes?.results || clubsRes || []);
      setOfficials(officialsRes?.results || officialsRes || []);
      setVenues(venuesRes?.results || venuesRes || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const compressImageToDataUrl = (file, maxWidth = 500, maxHeight = 500, quality = 0.88) => {
    return new Promise((resolve, reject) => {
      // If SVG vector, read as Base64 Data URL directly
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

          const isPng = file.type === 'image/png';
          if (!isPng) {
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(0, 0, width, height);
          }
          ctx.drawImage(img, 0, 0, width, height);
          const mimeType = isPng ? 'image/png' : 'image/jpeg';
          const dataUrl = canvas.toDataURL(mimeType, quality);
          resolve(dataUrl);
        };
        img.onerror = (err) => reject(err);
      };
      reader.onerror = (err) => reject(err);
    });
  };

  const handleClubFileSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image file (PNG, JPG, JPEG, WEBP, or SVG).');
      return;
    }

    try {
      const dataUrl = await compressImageToDataUrl(file, 500, 500, 0.9);
      setClubLogoPreview(dataUrl);
      setClubForm((prev) => ({ ...prev, logo_url: dataUrl }));
    } catch (err) {
      console.error('Club logo read error:', err);
      const reader = new FileReader();
      reader.onload = (event) => {
        const raw = event.target.result;
        setClubLogoPreview(raw);
        setClubForm((prev) => ({ ...prev, logo_url: raw }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveClubLogo = () => {
    setClubLogoPreview('');
    setClubForm((prev) => ({ ...prev, logo_url: '' }));
  };

  const handleOfficialFileSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image file (JPG, PNG, WEBP).');
      return;
    }

    try {
      const dataUrl = await compressImageToDataUrl(file, 500, 500, 0.88);
      setOfficialPhotoPreview(dataUrl);
      setOfficialForm((prev) => ({ ...prev, photo_url: dataUrl }));
    } catch (err) {
      console.error('Official photo read error:', err);
      const reader = new FileReader();
      reader.onload = (event) => {
        const raw = event.target.result;
        setOfficialPhotoPreview(raw);
        setOfficialForm((prev) => ({ ...prev, photo_url: raw }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveOfficialPhoto = () => {
    setOfficialPhotoPreview('');
    setOfficialForm((prev) => ({ ...prev, photo_url: '' }));
  };

  const handleOpenAddClub = () => {
    setEditingClub(null);
    setClubLogoPreview('');
    setShowManualLogoUrl(false);
    setClubForm({
      name: '',
      short_name: '',
      code: '',
      established_year: 2015,
      location: 'Gwalior',
      affiliation_status: 'AFFILIATED',
      logo_url: '',
      home_venue: venues[0]?.id || '',
      bio: '',
    });
    setClubModalOpen(true);
  };

  const handleOpenEditClub = (club) => {
    setEditingClub(club);
    const existingLogo = club.effective_logo || club.logo_url || '';
    setClubLogoPreview(existingLogo);
    setShowManualLogoUrl(Boolean(existingLogo && !existingLogo.startsWith('data:')));
    setClubForm({
      name: club.name,
      short_name: club.short_name,
      code: club.code,
      established_year: club.established_year,
      location: club.location,
      affiliation_status: club.affiliation_status,
      logo_url: club.logo_url || '',
      home_venue: club.home_venue || '',
      bio: club.bio || '',
    });
    setClubModalOpen(true);
  };

  const handleSaveClub = async (e) => {
    e.preventDefault();
    try {
      if (editingClub) {
        await footballService.updateClub(editingClub.id, clubForm);
      } else {
        await footballService.createClub(clubForm);
      }
      setClubModalOpen(false);
      loadData();
    } catch (err) {
      alert(err.message || 'Failed to save club.');
    }
  };

  const handleDeleteClub = async (id) => {
    if (!window.confirm('Are you sure you want to delete this club?')) return;
    try {
      await footballService.deleteClub(id);
      loadData();
    } catch (err) {
      alert(err.message || 'Failed to delete club.');
    }
  };

  // Officials handlers
  const handleOpenAddOfficial = () => {
    setEditingOfficial(null);
    setOfficialPhotoPreview('');
    setShowManualPhotoUrl(false);
    setOfficialForm({
      name: '',
      role: 'COACH',
      qualification_level: "AIFF 'D' License",
      registration_number: `GDFA/LIC/2026/${Math.floor(100 + Math.random() * 900)}`,
      bio: 'Accredited coach under GDFA.',
      photo_url: '',
      is_public_authorized: true,
    });
    setOfficialModalOpen(true);
  };

  const handleOpenEditOfficial = (off) => {
    setEditingOfficial(off);
    const existingPhoto = off.effective_photo || off.photo_url || '';
    setOfficialPhotoPreview(existingPhoto);
    setShowManualPhotoUrl(Boolean(existingPhoto && !existingPhoto.startsWith('data:')));
    setOfficialForm({
      name: off.name,
      role: off.role,
      qualification_level: off.qualification_level,
      registration_number: off.registration_number,
      bio: off.bio || '',
      photo_url: off.photo_url || '',
      is_public_authorized: off.is_public_authorized,
    });
    setOfficialModalOpen(true);
  };

  const handleSaveOfficial = async (e) => {
    e.preventDefault();
    try {
      if (editingOfficial) {
        await footballService.updateOfficial(editingOfficial.id, officialForm);
      } else {
        await footballService.createOfficial(officialForm);
      }
      setOfficialModalOpen(false);
      loadData();
    } catch (err) {
      alert(err.message || 'Failed to save official.');
    }
  };

  if (loading) return <LoadingSpinner fullPage text="Loading Clubs & Officials..." />;

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-heading font-black text-2xl text-gdfa-navy uppercase tracking-wide">
            Clubs & Technical Personnel
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage district member clubs, affiliation statuses, and certified coaches/referees
          </p>
        </div>

        <div className="flex items-center space-x-2">
          {activeTab === 'clubs' ? (
            <button
              onClick={handleOpenAddClub}
              className="inline-flex items-center gap-1.5 bg-gdfa-navy hover:bg-gdfa-blue text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl shadow-xs transition"
            >
              <Plus size={14} />
              <span>Register New Club</span>
            </button>
          ) : (
            <button
              onClick={handleOpenAddOfficial}
              className="inline-flex items-center gap-1.5 bg-gdfa-navy hover:bg-gdfa-blue text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl shadow-xs transition"
            >
              <Plus size={14} />
              <span>Add Official</span>
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl p-2 border border-slate-200 shadow-xs flex space-x-2">
        <button
          onClick={() => setActiveTab('clubs')}
          className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition uppercase tracking-wider ${
            activeTab === 'clubs' ? 'bg-gdfa-navy text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Affiliated Clubs & Academies ({clubs.length})
        </button>
        <button
          onClick={() => setActiveTab('officials')}
          className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition uppercase tracking-wider ${
            activeTab === 'officials' ? 'bg-gdfa-navy text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Accredited Coaches & Referees ({officials.length})
        </button>
      </div>

      {/* Tab 1: Clubs Table */}
      {activeTab === 'clubs' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900 text-white font-bold uppercase text-[10px]">
                <tr>
                  <th className="py-3 px-4 w-14">Crest</th>
                  <th className="py-3 px-4">Club Name</th>
                  <th className="py-3 px-3">Code</th>
                  <th className="py-3 px-3">Location</th>
                  <th className="py-3 px-3 text-center">Affiliation Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {clubs.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50 transition">
                    <td className="py-3 px-4">
                      <img src={c.effective_logo || c.logo_url} alt="" className="w-8 h-8 rounded-full object-contain border p-0.5" />
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-bold text-slate-900 block text-xs">{c.name}</span>
                      <span className="text-[11px] text-slate-400">Estd. {c.established_year}</span>
                    </td>
                    <td className="py-3 px-3 font-mono font-bold text-slate-600">{c.code}</td>
                    <td className="py-3 px-3 text-slate-600">{c.location}</td>
                    <td className="py-3 px-3 text-center">
                      <Badge variant={c.affiliation_status === 'AFFILIATED' ? 'success' : 'warning'} size="sm">
                        {c.affiliation_status_display}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button onClick={() => handleOpenEditClub(c)} className="p-1.5 text-slate-500 hover:text-gdfa-navy hover:bg-slate-100 rounded-lg">
                          <Edit2 size={14} />
                        </button>
                        <button onClick={() => handleDeleteClub(c.id)} className="p-1.5 text-slate-500 hover:text-gdfa-red hover:bg-red-50 rounded-lg">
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

      {/* Tab 2: Officials Table */}
      {activeTab === 'officials' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900 text-white font-bold uppercase text-[10px]">
                <tr>
                  <th className="py-3 px-4 w-14">Photo</th>
                  <th className="py-3 px-4">Official Name</th>
                  <th className="py-3 px-3">Role</th>
                  <th className="py-3 px-3">Accreditation Level</th>
                  <th className="py-3 px-3">Registration ID</th>
                  <th className="py-3 px-3 text-center">Public Visibility</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {officials.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-50 transition">
                    <td className="py-3 px-4">
                      <img src={o.effective_photo || o.photo_url || '/placeholder-person.jpg'} alt={o.name || ''} className="w-8 h-8 rounded-full object-cover border" />
                    </td>
                    <td className="py-3 px-4 font-bold text-slate-900">{o.name}</td>
                    <td className="py-3 px-3">
                      <Badge variant={o.role === 'COACH' ? 'primary' : 'warning'} size="sm">
                        {o.role_display}
                      </Badge>
                    </td>
                    <td className="py-3 px-3 font-semibold text-slate-700">{o.qualification_level}</td>
                    <td className="py-3 px-3 font-mono text-[11px] text-slate-500">{o.registration_number}</td>
                    <td className="py-3 px-3 text-center">
                      <Badge variant={o.is_public_authorized ? 'success' : 'default'} size="sm">
                        {o.is_public_authorized ? 'Public' : 'Confidential'}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button onClick={() => handleOpenEditOfficial(o)} className="p-1.5 text-slate-500 hover:text-gdfa-navy hover:bg-slate-100 rounded-lg">
                        <Edit2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add / Edit Club Modal */}
      {clubModalOpen && (
        <Modal
          isOpen={clubModalOpen}
          onClose={() => setClubModalOpen(false)}
          title={editingClub ? 'Edit Club Details' : 'Register New Club'}
          maxWidth="max-w-lg"
        >
          <form onSubmit={handleSaveClub} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Club Full Name *</label>
              <input
                type="text"
                required
                value={clubForm.name}
                onChange={(e) => setClubForm({ ...clubForm, name: e.target.value })}
                placeholder="e.g. Scindia Football Club"
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Short Name</label>
                <input
                  type="text"
                  value={clubForm.short_name}
                  onChange={(e) => setClubForm({ ...clubForm, short_name: e.target.value })}
                  placeholder="e.g. Scindia FC"
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Acronym Code</label>
                <input
                  type="text"
                  value={clubForm.code}
                  onChange={(e) => setClubForm({ ...clubForm, code: e.target.value })}
                  placeholder="e.g. SFC"
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden uppercase"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Established Year</label>
                <input
                  type="number"
                  value={clubForm.established_year}
                  onChange={(e) => setClubForm({ ...clubForm, established_year: parseInt(e.target.value) || 2020 })}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Affiliation Status</label>
                <select
                  value={clubForm.affiliation_status}
                  onChange={(e) => setClubForm({ ...clubForm, affiliation_status: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
                >
                  <option value="AFFILIATED">Fully Affiliated</option>
                  <option value="PROVISIONAL">Provisional</option>
                  <option value="PENDING">Renewal Pending</option>
                  <option value="EXPIRED">Expired</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Location Zone</label>
              <input
                type="text"
                value={clubForm.location}
                onChange={(e) => setClubForm({ ...clubForm, location: e.target.value })}
                placeholder="e.g. Morar / Lashkar, Gwalior"
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
              />
            </div>

            {/* Club Official Crest / Logo Upload */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase text-slate-700">
                Club Logo / Crest (Permanent DB File)
              </label>

              <div className="flex flex-col sm:flex-row items-center gap-4 p-4 bg-slate-50 border border-slate-200 rounded-2xl">
                {/* Logo Preview Circle */}
                <div className="relative group shrink-0">
                  <div className="w-20 h-20 rounded-full bg-white border-2 border-gdfa-gold p-1 shadow-md flex items-center justify-center overflow-hidden">
                    <img
                      src={clubLogoPreview || clubForm.logo_url || '/placeholder-club.png'}
                      alt="Club Logo Preview"
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/placeholder-club.png';
                      }}
                    />
                  </div>
                  {clubForm.logo_url && (
                    <button
                      type="button"
                      onClick={handleRemoveClubLogo}
                      title="Remove Logo"
                      className="absolute -top-1 -right-1 bg-red-600 text-white rounded-full p-1 shadow-md hover:bg-red-700 transition"
                    >
                      <X size={12} />
                    </button>
                  )}
                </div>

                {/* Upload Action & File Input */}
                <div className="flex-1 w-full space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 bg-gdfa-navy hover:bg-gdfa-blue text-white text-xs font-bold rounded-xl shadow-xs transition">
                      <Upload size={14} />
                      <span>{clubForm.logo_url ? 'Change Logo Image' : 'Upload Club Logo File'}</span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/jpg,image/webp,image/svg+xml"
                        className="hidden"
                        onChange={handleClubFileSelect}
                      />
                    </label>

                    {clubForm.logo_url && (
                      <button
                        type="button"
                        onClick={handleRemoveClubLogo}
                        className="px-3 py-2 text-xs font-semibold text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition"
                      >
                        Remove Logo
                      </button>
                    )}
                  </div>

                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Supports transparent PNG, JPG, WEBP, and SVG. <strong className="text-emerald-700 font-bold">Saved permanently in the database</strong> (persists forever even after server restarts).
                  </p>

                  {/* Manual URL fallback */}
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => setShowManualLogoUrl(!showManualLogoUrl)}
                      className="text-[10px] text-slate-400 hover:text-gdfa-navy underline"
                    >
                      {showManualLogoUrl ? 'Hide direct image URL field' : 'Or enter / paste direct image link'}
                    </button>
                    {showManualLogoUrl && (
                      <input
                        type="text"
                        value={clubForm.logo_url}
                        onChange={(e) => {
                          setClubForm({ ...clubForm, logo_url: e.target.value });
                          setClubLogoPreview(e.target.value);
                        }}
                        placeholder="https://example.com/logo.png or data:image/..."
                        className="w-full mt-1.5 bg-white border border-slate-200 text-xs rounded-xl p-2 outline-hidden"
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setClubModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-gdfa-navy hover:bg-gdfa-blue text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-xs"
              >
                Save Club
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Add / Edit Official Modal */}
      {officialModalOpen && (
        <Modal
          isOpen={officialModalOpen}
          onClose={() => setOfficialModalOpen(false)}
          title={editingOfficial ? 'Edit Official Record' : 'Register Technical Official'}
          maxWidth="max-w-md"
        >
          <form onSubmit={handleSaveOfficial} className="space-y-4">
            {/* Official Photo Upload */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase text-slate-700">
                Official Portrait Photograph
              </label>

              <div className="flex flex-col sm:flex-row items-center gap-4 p-4 bg-slate-50 border border-slate-200 rounded-2xl">
                <div className="relative group shrink-0">
                  <div className="w-16 h-16 rounded-full bg-white border-2 border-slate-300 p-0.5 shadow-md flex items-center justify-center overflow-hidden">
                    <img
                      src={officialPhotoPreview || officialForm.photo_url || '/placeholder-person.jpg'}
                      alt="Official Photo Preview"
                      className="w-full h-full object-cover rounded-full"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/placeholder-person.jpg';
                      }}
                    />
                  </div>
                  {officialForm.photo_url && (
                    <button
                      type="button"
                      onClick={handleRemoveOfficialPhoto}
                      title="Remove Photo"
                      className="absolute -top-1 -right-1 bg-red-600 text-white rounded-full p-1 shadow-md hover:bg-red-700 transition"
                    >
                      <X size={12} />
                    </button>
                  )}
                </div>

                <div className="flex-1 w-full space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-xl shadow-xs transition">
                      <Upload size={13} />
                      <span>{officialForm.photo_url ? 'Change Photo' : 'Upload Photo'}</span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/jpg,image/webp"
                        className="hidden"
                        onChange={handleOfficialFileSelect}
                      />
                    </label>

                    {officialForm.photo_url && (
                      <button
                        type="button"
                        onClick={handleRemoveOfficialPhoto}
                        className="px-2.5 py-1.5 text-xs font-semibold text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition"
                      >
                        Remove Photo
                      </button>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Portrait image saved permanently in database.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Official Name *</label>
              <input
                type="text"
                required
                value={officialForm.name}
                onChange={(e) => setOfficialForm({ ...officialForm, name: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Role</label>
                <select
                  value={officialForm.role}
                  onChange={(e) => setOfficialForm({ ...officialForm, role: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
                >
                  <option value="COACH">Accredited Coach</option>
                  <option value="REFEREE">Match Official / Referee</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Qualification Level</label>
                <input
                  type="text"
                  required
                  value={officialForm.qualification_level}
                  onChange={(e) => setOfficialForm({ ...officialForm, qualification_level: e.target.value })}
                  placeholder="e.g. AIFF 'D' License"
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Registration Badge Number</label>
              <input
                type="text"
                value={officialForm.registration_number}
                onChange={(e) => setOfficialForm({ ...officialForm, registration_number: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden font-mono"
              />
            </div>

            <div className="pt-2">
              <label className="flex items-center space-x-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={officialForm.is_public_authorized}
                  onChange={(e) => setOfficialForm({ ...officialForm, is_public_authorized: e.target.checked })}
                  className="rounded border-slate-300 text-gdfa-accent"
                />
                <span>Authorize Public Directory Visibility</span>
              </label>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setOfficialModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-gdfa-navy hover:bg-gdfa-blue text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-xs"
              >
                Save Official
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

