import React, { useState, useEffect } from 'react';
import { Users, Plus, Edit, Trash2, Shield, AlertCircle, CheckCircle2, X } from 'lucide-react';
import api from '../../services/api';
import { User } from '../../types';
import { useAuth } from '../../context/AuthContext';

export const AdminUsers: React.FC = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Form State
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'ADMIN' | 'SUPERADMIN'>('ADMIN');
  const [isActive, setIsActive] = useState(true);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/users');
      if (res.data.success) {
        setUsers(res.data.data || []);
      }
    } catch (err: any) {
      setErrorMessage(err.response?.data?.message || 'Failed to load admin users.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const openCreateModal = () => {
    setEditingUser(null);
    setEmail('');
    setName('');
    setPassword('');
    setRole('ADMIN');
    setIsActive(true);
    setErrorMessage(null);
    setIsModalOpen(true);
  };

  const openEditModal = (u: User) => {
    setEditingUser(u);
    setEmail(u.email);
    setName(u.name);
    setPassword('');
    setRole(u.role);
    setIsActive(u.isActive);
    setErrorMessage(null);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    const payload: any = {
      email: email.trim(),
      name: name.trim(),
      role,
      isActive,
    };
    if (password.trim()) {
      payload.password = password.trim();
    }

    try {
      if (editingUser) {
        await api.put(`/admin/users/${editingUser.id}`, payload);
        setSuccessMessage('Admin account updated successfully.');
      } else {
        if (!password.trim()) {
          setErrorMessage('Password is required for new admin users.');
          return;
        }
        await api.post('/admin/users', payload);
        setSuccessMessage('New admin user created successfully.');
      }
      setIsModalOpen(false);
      fetchUsers();
    } catch (err: any) {
      setErrorMessage(err.response?.data?.message || 'Failed to save admin user.');
    }
  };

  const handleDelete = async (id: string, adminName: string) => {
    if (id === currentUser?.id) {
      alert('You cannot delete your own account.');
      return;
    }
    if (!window.confirm(`Permanently remove admin "${adminName}"?`)) return;

    try {
      const res = await api.delete(`/admin/users/${id}`);
      if (res.data.success) {
        setUsers(users.filter((u) => u.id !== id));
      }
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to delete user.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-extrabold uppercase text-white">
            Admin User Management
          </h1>
          <p className="text-xs text-supreme-grey mt-0.5">
            Role-based authorization and security controls for Supreme Batteries dashboard
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-supreme-blue hover:bg-supreme-blue-hover text-white transition-all shadow-glow-blue-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add Admin User</span>
        </button>
      </div>

      {errorMessage && (
        <div className="p-3.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {successMessage && (
        <div className="p-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Users Table */}
      <div className="bg-supreme-charcoal border border-supreme-border rounded-xl overflow-hidden shadow-automotive">
        {loading ? (
          <div className="text-center py-20 text-supreme-silver text-xs uppercase tracking-wider">
            Loading admin users...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-supreme-surface text-supreme-grey uppercase font-mono tracking-wider border-b border-supreme-border">
                <tr>
                  <th className="py-3 px-4">Name</th>
                  <th className="py-3 px-4">Email</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Last Login</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-supreme-border/60">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-supreme-surface/50 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-white">{u.name}</td>
                    <td className="py-3.5 px-4 font-mono text-supreme-silver">{u.email}</td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          u.role === 'SUPERADMIN'
                            ? 'bg-supreme-blue/20 text-supreme-blue border border-supreme-blue/40'
                            : 'bg-supreme-surface text-supreme-silver border border-supreme-border'
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          u.isActive
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                        }`}
                      >
                        {u.isActive ? 'Active' : 'Disabled'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-supreme-muted font-mono">
                      {u.lastLoginAt ? new Date(u.lastLoginAt).toLocaleString() : 'Never'}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEditModal(u)}
                          className="p-1.5 rounded hover:bg-supreme-surface text-supreme-blue"
                          title="Edit Admin User"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        {u.id !== currentUser?.id && (
                          <button
                            onClick={() => handleDelete(u.id, u.name)}
                            className="p-1.5 rounded hover:bg-rose-500/20 text-rose-400"
                            title="Delete Admin User"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* User Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-supreme-charcoal border border-supreme-border rounded-xl max-w-md w-full p-6 space-y-4 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-supreme-border pb-3">
              <h3 className="font-heading font-bold text-lg uppercase tracking-wider text-white">
                {editingUser ? 'Edit Admin User' : 'Create New Admin'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-supreme-grey hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1">
                  Full Name <span className="text-supreme-blue">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Workshop Supervisor"
                  required
                  className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1">
                  Email Address <span className="text-supreme-blue">*</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@supremebatteries.com"
                  required
                  className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1">
                  {editingUser
                    ? 'New Password (Leave blank to keep current)'
                    : 'Password (Minimum 8 chars)'}{' '}
                  {!editingUser && <span className="text-supreme-blue">*</span>}
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  minLength={editingUser ? 0 : 8}
                  className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1">
                  Role
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
                >
                  <option value="ADMIN">ADMIN (Catalog & Enquiry Operations)</option>
                  <option value="SUPERADMIN">SUPERADMIN (Full Privileges & User Management)</option>
                </select>
              </div>

              <label className="flex items-center gap-2 pt-1 text-xs font-bold uppercase text-white cursor-pointer">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="w-4 h-4 rounded text-supreme-blue bg-supreme-dark border-supreme-border"
                />
                <span>Account Enabled (Can log in)</span>
              </label>

              <div className="flex justify-end gap-2 pt-3 border-t border-supreme-border">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-bold uppercase bg-supreme-surface text-supreme-silver border border-supreme-border"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg text-xs font-bold uppercase bg-supreme-blue hover:bg-supreme-blue-hover text-white shadow-glow-blue-sm"
                >
                  Save User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
