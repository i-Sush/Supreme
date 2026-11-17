import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Layers, AlertCircle, Save, X } from 'lucide-react';
import api from '../../services/api';
import { Category } from '../../types';

export const AdminCategories: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingCat, setEditingCat] = useState<Category | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [icon, setIcon] = useState('Bike');
  const [sortOrder, setSortOrder] = useState('0');
  const [isActive, setIsActive] = useState(true);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/categories');
      if (res.data.success) {
        setCategories(res.data.data || []);
      }
    } catch (err) {
      console.error('Failed to load categories:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const openCreateModal = () => {
    setEditingCat(null);
    setName('');
    setSlug('');
    setDescription('');
    setIcon('Car');
    setSortOrder('0');
    setIsActive(true);
    setErrorMessage(null);
    setIsModalOpen(true);
  };

  const openEditModal = (c: Category) => {
    setEditingCat(c);
    setName(c.name);
    setSlug(c.slug);
    setDescription(c.description || '');
    setIcon(c.icon || 'Car');
    setSortOrder(String(c.sortOrder));
    setIsActive(c.isActive);
    setErrorMessage(null);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    const payload = {
      name: name.trim(),
      slug: slug.trim() || undefined,
      description: description.trim() || undefined,
      icon,
      sortOrder: parseInt(sortOrder, 10) || 0,
      isActive,
    };

    try {
      if (editingCat) {
        await api.put(`/admin/categories/${editingCat.id}`, payload);
        setSuccessMessage('Category updated successfully.');
      } else {
        await api.post('/admin/categories', payload);
        setSuccessMessage('Category created successfully.');
      }
      setIsModalOpen(false);
      fetchCategories();
    } catch (err: any) {
      setErrorMessage(err.response?.data?.message || 'Failed to save category.');
    }
  };

  const handleDelete = async (id: string, catName: string) => {
    if (!window.confirm(`Are you sure you want to delete category "${catName}"?`)) {
      return;
    }
    setErrorMessage(null);
    try {
      const res = await api.delete(`/admin/categories/${id}`);
      if (res.data.success) {
        setCategories(categories.filter((c) => c.id !== id));
      }
    } catch (err: any) {
      setErrorMessage(
        err.response?.data?.message ||
          'Failed to delete category. Ensure no products are attached.'
      );
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-extrabold uppercase text-white">
            Category Management
          </h1>
          <p className="text-xs text-supreme-grey mt-0.5">
            Manage battery vehicle classifications (Two-wheeler, Car, Tractor, Commercial, Inverter)
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-supreme-blue hover:bg-supreme-blue-hover text-white transition-all shadow-glow-blue-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add Category</span>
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
          <Layers className="w-4 h-4 flex-shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Categories Table */}
      <div className="bg-supreme-charcoal border border-supreme-border rounded-xl overflow-hidden shadow-automotive">
        {loading ? (
          <div className="text-center py-20 text-supreme-silver text-xs uppercase tracking-wider">
            Loading categories...
          </div>
        ) : categories.length === 0 ? (
          <div className="text-center py-16 text-supreme-grey text-xs">No categories found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-supreme-surface text-supreme-grey uppercase font-mono tracking-wider border-b border-supreme-border">
                <tr>
                  <th className="py-3 px-4">Category Name</th>
                  <th className="py-3 px-4">Slug</th>
                  <th className="py-3 px-4">Icon</th>
                  <th className="py-3 px-4">Products</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-supreme-border/60">
                {categories.map((c) => (
                  <tr key={c.id} className="hover:bg-supreme-surface/50 transition-colors">
                    <td className="py-3.5 px-4">
                      <div>
                        <span className="font-bold text-white text-sm block">{c.name}</span>
                        {c.description && (
                          <span className="text-[11px] text-supreme-silver line-clamp-1">
                            {c.description}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-supreme-grey">{c.slug}</td>
                    <td className="py-3.5 px-4 text-supreme-blue font-mono font-semibold">
                      {c.icon || 'Car'}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-supreme-blue">
                      {c._count?.products || 0} Products
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          c.isActive
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'bg-supreme-muted/20 text-supreme-muted'
                        }`}
                      >
                        {c.isActive ? 'Active' : 'Disabled'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEditModal(c)}
                          className="p-1.5 rounded hover:bg-supreme-surface text-supreme-blue"
                          title="Edit Category"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(c.id, c.name)}
                          className="p-1.5 rounded hover:bg-rose-500/20 text-rose-400"
                          title="Delete Category"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Category Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-supreme-charcoal border border-supreme-border rounded-xl max-w-lg w-full p-6 space-y-4 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-supreme-border pb-3">
              <h3 className="font-heading font-bold text-lg uppercase tracking-wider text-white">
                {editingCat ? 'Edit Category' : 'Create Category'}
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
                  Category Name <span className="text-supreme-blue">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Four-Wheeler Batteries"
                  required
                  className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1">
                  Slug <span className="text-supreme-muted font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="e.g. four-wheeler-batteries"
                  className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Short description of vehicle category..."
                  className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1">
                    Icon Name
                  </label>
                  <select
                    value={icon}
                    onChange={(e) => setIcon(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
                  >
                    <option value="Bike">Bike</option>
                    <option value="Car">Car</option>
                    <option value="Tractor">Tractor</option>
                    <option value="Truck">Truck</option>
                    <option value="Zap">Zap (Inverter)</option>
                    <option value="Wrench">Wrench</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1">
                    Sort Priority
                  </label>
                  <input
                    type="number"
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 pt-1 text-xs font-bold uppercase text-white cursor-pointer">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="w-4 h-4 rounded text-supreme-blue bg-supreme-dark border-supreme-border"
                />
                <span>Active & Visible on Filters</span>
              </label>

              <div className="flex justify-end gap-2 pt-4 border-t border-supreme-border">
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
                  Save Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCategories;
