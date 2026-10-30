import React, { useState, useEffect } from 'react';
import { adminUserService } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { 
  UserCog, Plus, Edit2, Trash2, Shield, Lock, CheckCircle2, 
  XCircle, UserCheck, UserX, KeyRound, AlertCircle 
} from 'lucide-react';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Modal } from '../components/common/Modal';
import { Badge } from '../components/common/Badge';

export const UsersManager = () => {
  const { user: currentAdmin } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    role: 'SUPER_ADMIN',
    department: 'Secretariat',
    is_active: true,
  });

  const loadData = async () => {
    try {
      const data = await adminUserService.getUsers();
      setUsers(data?.results || data || []);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch user accounts. Only the Primary Admin has access.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenAdd = () => {
    setEditingUser(null);
    setForm({
      username: '',
      email: '',
      password: '',
      role: 'SUPER_ADMIN',
      department: 'Secretariat',
      is_active: true,
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (user) => {
    setEditingUser(user);
    setForm({
      username: user.username,
      email: user.email,
      password: '',
      role: user.role,
      department: user.department || '',
      is_active: user.is_active,
    });
    setModalOpen(true);
  };

  // One-click Grant or Revoke Admin Access
  const handleToggleAdminAccess = async (user) => {
    if (user.id === currentAdmin?.id || user.username === 'vinaykadam' || user.username === 'adityaahamana') {
      alert("You cannot revoke Master Admin access!");
      return;
    }

    const newActiveState = !user.is_active;
    const confirmText = newActiveState 
      ? `Grant active administrator access to ${user.username} (${user.email})?`
      : `Revoke administrator access for ${user.username} (${user.email})? They will be locked out immediately.`;

    if (!window.confirm(confirmText)) return;

    try {
      await adminUserService.updateUser(user.id, {
        is_active: newActiveState,
      });
      setMsg(newActiveState ? `Admin access granted to ${user.username}` : `Admin access revoked for ${user.username}`);
      setTimeout(() => setMsg(''), 4000);
      loadData();
    } catch (err) {
      alert(err.message || 'Failed to update user access.');
    }
  };

  const handleDeleteUser = async (user) => {
    if (user.id === currentAdmin?.id || user.username === 'vinaykadam' || user.username === 'adityaahamana') {
      alert("You cannot delete a Master Admin account!");
      return;
    }

    if (!window.confirm(`Permanently remove ${user.username} from the administrative system?`)) return;

    try {
      await adminUserService.deleteUser(user.id);
      setMsg(`User ${user.username} removed successfully.`);
      setTimeout(() => setMsg(''), 4000);
      loadData();
    } catch (err) {
      alert(err.message || 'Failed to delete user.');
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (editingUser) {
        const payload = { ...form };
        if (!payload.email) payload.email = `${payload.username}@gwaliorfootball.org`;
        if (!payload.password) delete payload.password;
        await adminUserService.updateUser(editingUser.id, payload);
        setMsg(`Account ${form.username} updated successfully.`);
      } else {
        const payload = { ...form };
        if (!payload.email) payload.email = `${payload.username}@gwaliorfootball.org`;
        await adminUserService.createUser(payload);
        setMsg(`New administrator ${form.username} created and access granted.`);
      }
      setModalOpen(false);
      setTimeout(() => setMsg(''), 4000);
      loadData();
    } catch (err) {
      alert(err.message || 'Failed to save administrative account.');
    }
  };

  if (loading) return <LoadingSpinner fullPage text="Loading Administrator Access Controls..." />;

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-gdfa-red font-bold text-xs uppercase tracking-wider mb-1">
            <KeyRound size={14} />
            <span>Master Admin Access Control</span>
          </div>
          <h1 className="font-heading font-black text-2xl sm:text-3xl text-gdfa-navy uppercase tracking-wide">
            Admin Access & User Permissions
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            As the Primary Admin, you can grant, revoke, or remove administrative access for any staff member at any time.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 bg-gdfa-navy hover:bg-gdfa-blue text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl shadow-xs transition"
        >
          <Plus size={15} />
          <span>Add New Admin / Staff</span>
        </button>
      </div>

      {msg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3.5 rounded-xl text-xs font-semibold flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 size={16} />
          <span>{msg}</span>
        </div>
      )}

      {error && (
        <div className="bg-rose-50 border border-rose-200 text-gdfa-red p-3.5 rounded-xl text-xs font-semibold flex items-center gap-2">
          <AlertCircle size={16} />
          <span>{error}</span>
        </div>
      )}

      {/* Info Notice Box */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Shield size={18} className="text-gdfa-gold" />
            <h3 className="font-heading font-bold text-sm uppercase text-white">
              Single Primary Admin Governance
            </h3>
          </div>
          <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
            You hold master administrative access over all GDFA operations. When you grant admin access to another person, they can log into the portal. You can instantly <strong>Revoke Access</strong> with one click whenever required.
          </p>
        </div>
        <div className="bg-white/10 px-4 py-2.5 rounded-xl text-center shrink-0 border border-white/10">
          <span className="block text-xl font-black text-gdfa-gold">{users.length}</span>
          <span className="text-[10px] text-slate-300 font-semibold uppercase">Total Registered Staff</span>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h2 className="font-heading font-bold text-sm text-gdfa-navy uppercase tracking-wide">
            Administrators & Staff Roster
          </h2>
          <span className="text-xs text-slate-400 font-semibold">
            {users.filter(u => u.is_active).length} Active Admins
          </span>
        </div>

        <div className="md:hidden px-4 py-2 bg-slate-50 border-b border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-semibold">
          <span>Swipe horizontally for full table & controls</span>
          <span className="text-gdfa-accent font-bold">⇄</span>
        </div>

        <div className="overflow-x-auto" style={{ WebkitOverflowScrolling: 'touch' }}>
          <table className="w-full text-left text-xs min-w-[650px]">
            <thead className="bg-slate-900 text-white font-bold uppercase text-[10px]">
              <tr>
                <th className="py-3.5 px-4">Staff Member</th>
                <th className="py-3.5 px-4">Email Address</th>
                <th className="py-3.5 px-3">Authority Level</th>
                <th className="py-3.5 px-3">Department</th>
                <th className="py-3.5 px-3 text-center">Portal Access Status</th>
                <th className="py-3.5 px-4 text-right">Quick Access Control</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => {
                const isPrimary = u.username === 'vinaykadam' || u.username === 'adityaahamana' || u.id === currentAdmin?.id;
                return (
                  <tr key={u.id} className="hover:bg-slate-50 transition">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center space-x-2.5">
                        <div className="w-8 h-8 rounded-full bg-gdfa-blue/10 text-gdfa-blue font-bold flex items-center justify-center uppercase text-xs">
                          {u.username?.slice(0, 2) || 'AD'}
                        </div>
                        <div>
                          <span className="font-bold text-slate-900 block text-xs">{u.username}</span>
                          {isPrimary && (
                            <span className="text-[10px] font-black text-amber-700 bg-amber-50 px-1.5 py-0.2 rounded border border-amber-200">
                              👑 Master Admin
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-600">{u.email}</td>
                    <td className="py-3.5 px-3">
                      <Badge
                        variant={u.role === 'SUPER_ADMIN' ? 'danger' : 'primary'}
                        size="sm"
                      >
                        {u.role === 'SUPER_ADMIN' ? 'Full Administrator' : u.role}
                      </Badge>
                    </td>
                    <td className="py-3.5 px-3 text-slate-500">{u.department || 'Secretariat'}</td>
                    <td className="py-3.5 px-3 text-center">
                      {u.is_active ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                          <CheckCircle2 size={12} />
                          <span>Access Granted</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
                          <XCircle size={12} />
                          <span>Access Revoked</span>
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        {/* Grant / Revoke Access Button */}
                        {!isPrimary && (
                          <button
                            onClick={() => handleToggleAdminAccess(u)}
                            className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
                              u.is_active
                                ? 'bg-rose-50 text-gdfa-red hover:bg-rose-100 border border-rose-200'
                                : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
                            }`}
                          >
                            {u.is_active ? (
                              <>
                                <UserX size={13} />
                                <span>Revoke Access</span>
                              </>
                            ) : (
                              <>
                                <UserCheck size={13} />
                                <span>Grant Access</span>
                              </>
                            )}
                          </button>
                        )}

                        <button
                          onClick={() => handleOpenEdit(u)}
                          className="p-1.5 text-slate-500 hover:text-gdfa-navy hover:bg-slate-100 rounded-lg transition"
                          title="Edit Details"
                        >
                          <Edit2 size={14} />
                        </button>

                        {!isPrimary && (
                          <button
                            onClick={() => handleDeleteUser(u)}
                            className="p-1.5 text-slate-400 hover:text-gdfa-red hover:bg-red-50 rounded-lg transition"
                            title="Remove Account"
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Admin Modal */}
      {modalOpen && (
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editingUser ? `Edit Account: ${editingUser.username}` : 'Create New Administrative Account'}
          maxWidth="max-w-md"
        >
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Username *</label>
              <input
                type="text"
                required
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                placeholder="e.g. rohan_sharma"
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden focus:ring-2 focus:ring-gdfa-accent"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Email Address (Optional)</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Optional - defaults to username@gwaliorfootball.org"
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden focus:ring-2 focus:ring-gdfa-accent"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                Password {editingUser && '(leave blank to keep current)'}
              </label>
              <input
                type="password"
                required={!editingUser}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••••••"
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden focus:ring-2 focus:ring-gdfa-accent"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Role Authority</label>
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden font-semibold"
                >
                  <option value="SUPER_ADMIN">👑 Full Administrator</option>
                  <option value="CONTENT_EDITOR">✍️ Content Editor</option>
                  <option value="COMPETITION_MANAGER">⚽ Competition Manager</option>
                  <option value="COMMITTEE_MANAGER">🏛️ Committee Manager</option>
                  <option value="AUDITOR">👁️ Auditor / Viewer</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Department</label>
                <input
                  type="text"
                  value={form.department}
                  onChange={(e) => setForm({ ...form, department: e.target.value })}
                  placeholder="e.g. Competitions Dept"
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
                />
              </div>
            </div>

            <div className="pt-2">
              <label className="flex items-center space-x-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.is_active}
                  onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                  className="rounded border-slate-300 text-gdfa-accent"
                />
                <span>Grant immediate administrative portal access</span>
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
                {editingUser ? 'Save Changes' : 'Grant Admin Access'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
