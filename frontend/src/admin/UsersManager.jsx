import React, { useState, useEffect } from 'react';
import { adminUserService } from '../api/client';
import { UserCog, Plus, Edit2, Trash2, Shield, Lock, CheckCircle2 } from 'lucide-react';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Modal } from '../components/common/Modal';
import { Badge } from '../components/common/Badge';

export const UsersManager = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    role: 'CONTENT_EDITOR',
    department: 'Secretariat',
    is_active: true,
  });

  const loadData = async () => {
    try {
      const data = await adminUserService.getUsers();
      setUsers(data?.results || data || []);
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
    setEditingUser(null);
    setForm({
      username: '',
      email: '',
      password: '',
      role: 'CONTENT_EDITOR',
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

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this administrative account?')) return;
    try {
      await adminUserService.deleteUser(id);
      loadData();
    } catch (err) {
      alert(err.message || 'Failed to delete user.');
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (editingUser) {
        await adminUserService.updateUser(editingUser.id, form);
      } else {
        await adminUserService.createUser(form);
      }
      setModalOpen(false);
      loadData();
    } catch (err) {
      alert(err.message || 'Failed to save user account.');
    }
  };

  if (loading) return <LoadingSpinner fullPage text="Loading Staff Accounts..." />;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-heading font-black text-2xl text-gdfa-navy uppercase tracking-wide">
            Staff & Role Access Management
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Super Administrator console for creating staff accounts and delegating role-based administrative permissions
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-1.5 bg-gdfa-navy hover:bg-gdfa-blue text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl shadow-xs transition"
        >
          <Plus size={14} />
          <span>Add Staff Account</span>
        </button>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900 text-white font-bold uppercase text-[10px]">
              <tr>
                <th className="py-3 px-4">Staff Member</th>
                <th className="py-3 px-4">Email Address</th>
                <th className="py-3 px-3">Role Authority</th>
                <th className="py-3 px-3">Department</th>
                <th className="py-3 px-3 text-center">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50 transition">
                  <td className="py-3 px-4 font-bold text-slate-900">{u.username}</td>
                  <td className="py-3 px-4 font-mono text-slate-600">{u.email}</td>
                  <td className="py-3 px-3">
                    <Badge
                      variant={
                        u.role === 'SUPER_ADMIN'
                          ? 'danger'
                          : u.role === 'COMPETITION_MANAGER'
                          ? 'primary'
                          : 'gold'
                      }
                      size="sm"
                    >
                      {u.role}
                    </Badge>
                  </td>
                  <td className="py-3 px-3 text-slate-500">{u.department || 'Secretariat'}</td>
                  <td className="py-3 px-3 text-center">
                    <Badge variant={u.is_active ? 'success' : 'default'} size="sm">
                      {u.is_active ? 'Active' : 'Disabled'}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button
                        onClick={() => handleOpenEdit(u)}
                        className="p-1.5 text-slate-500 hover:text-gdfa-navy hover:bg-slate-100 rounded-lg"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button
                        onClick={() => handleDelete(u.id)}
                        className="p-1.5 text-slate-500 hover:text-gdfa-red hover:bg-red-50 rounded-lg"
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

      {/* User Modal */}
      {modalOpen && (
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editingUser ? 'Edit Staff Account' : 'Create Administrative Account'}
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
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Staff Email Address *</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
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
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Assigned Role</label>
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden font-semibold"
                >
                  <option value="SUPER_ADMIN">👑 Super Admin</option>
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
                  placeholder="e.g. Media Bureau"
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
                <span>Account Active & Permitted to Login</span>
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
                Save Account
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
