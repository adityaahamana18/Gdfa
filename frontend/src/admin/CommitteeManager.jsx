import React, { useState, useEffect } from 'react';
import { governanceService } from '../api/client';
import { Users, Plus, Edit2, Trash2, Archive, CheckCircle2, ShieldAlert } from 'lucide-react';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Modal } from '../components/common/Modal';
import { Badge } from '../components/common/Badge';

export const CommitteeManager = () => {
  const [members, setMembers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState(null);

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
    setForm({
      name: '',
      designation: 'Executive Member',
      committee_category: categories[0]?.id || '',
      bio: 'Member of Gwalior District Football Association.',
      photo_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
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
    try {
      if (editingMember) {
        await governanceService.updateMember(editingMember.id, form);
      } else {
        await governanceService.createMember(form);
      }
      setModalOpen(false);
      loadData();
    } catch (err) {
      alert(err.message || 'Failed to save member.');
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
            Manage elected executive officers, advisory board, and archive former members without destroying history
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
                <th className="py-3 px-4 w-14">Photo</th>
                <th className="py-3 px-4">Member Name</th>
                <th className="py-3 px-3">Designation</th>
                <th className="py-3 px-3">Committee Group</th>
                <th className="py-3 px-3">Term Mandate</th>
                <th className="py-3 px-3 text-center">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {members.map((m) => (
                <tr key={m.id} className="hover:bg-slate-50 transition">
                  <td className="py-3 px-4">
                    <img
                      src={m.effective_photo || m.photo_url || '/placeholder-person.jpg'}
                      alt=""
                      className="w-9 h-9 rounded-full object-cover border"
                    />
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-bold text-slate-900 block text-xs">{m.name}</span>
                    {m.is_executive_officer && (
                      <span className="text-[10px] text-amber-700 bg-amber-50 px-1.5 py-0.2 rounded font-bold">
                        Executive Board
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
                        className="p-1.5 text-slate-500 hover:text-gdfa-navy hover:bg-slate-100 rounded-lg transition"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button
                        onClick={() => handleDelete(m.id)}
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

      {/* Add / Edit Member Modal */}
      {modalOpen && (
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editingMember ? 'Edit Committee Member' : 'Add Committee Member'}
          maxWidth="max-w-lg"
        >
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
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
                  placeholder="e.g. Vice President"
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Committee Group</label>
                <select
                  value={form.committee_category}
                  onChange={(e) => setForm({ ...form, committee_category: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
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
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Term End</label>
                <input
                  type="text"
                  value={form.term_end}
                  onChange={(e) => setForm({ ...form, term_end: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Profile Photo URL</label>
              <input
                type="url"
                value={form.photo_url}
                onChange={(e) => setForm({ ...form, photo_url: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Brief Biography</label>
              <textarea
                rows={3}
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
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
                <span>Executive Council Spotlight</span>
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
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-gdfa-navy hover:bg-gdfa-blue text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-xs"
              >
                Save Member
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

