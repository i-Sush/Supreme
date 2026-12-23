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
        err.response?.data?.message || 'Failed to delete category. Ensure no products are attached.'
      );
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D5CDC0] pb-6">
        <div>
          <span className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper block">
            Vehicle Taxonomy
          </span>
          <h1 className="text-3xl font-heading font-extrabold uppercase text-supreme-charcoal tracking-tight">
            Application Category Management
          </h1>
          <p className="text-xs text-supreme-grey mt-0.5 font-sans">
            Configure vehicle classifications: Two-Wheeler, Four-Wheeler, Tractor, Commercial, and Inverter systems.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xs text-xs font-heading font-bold uppercase tracking-wider bg-supreme-copper hover:bg-supreme-copper-hover text-supreme-ivory transition-colors shadow-copper"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Category</span>
        </button>
      </div>

      {errorMessage && (
        <div className="p-3.5 rounded-xs bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {successMessage && (
        <div className="p-3.5 rounded-xs bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs flex items-center gap-2">
          <Layers className="w-4 h-4 flex-shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Categories Table */}
      <div className="bg-white border border-[#D5CDC0] rounded-sm overflow-hidden shadow-sm">
        {loading ? (
          <div className="text-center py-20 text-supreme-grey text-xs font-heading uppercase tracking-wider">
            Loading categories...
          </div>
        ) : categories.length === 0 ? (
          <div className="text-center py-16 text-supreme-grey text-xs font-sans">No categories found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF7F0] text-supreme-grey uppercase font-heading tracking-wider border-b border-[#D5CDC0]">
                <tr>
                  <th className="py-3 px-4">Category Name</th>
                  <th className="py-3 px-4">Slug</th>
                  <th className="py-3 px-4">Attached Products</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE4D7]">
                {categories.map((c) => (
                  <tr key={c.id} className="hover:bg-[#FAF7F0]/80 transition-colors">
                    <td className="py-3.5 px-4">
                      <div>
                        <span className="font-heading font-bold text-sm text-supreme-charcoal uppercase block">
                          {c.name}
                        </span>
                        {c.description && (
                          <span className="text-[11px] text-supreme-grey line-clamp-1 font-sans">
                            {c.description}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-supreme-grey">{c.slug}</td>
                    <td className="py-3.5 px-4 font-heading font-bold uppercase text-supreme-copper">
                      {c._count?.products || 0} Models
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-xs text-[10px] font-heading font-bold uppercase ${
                          c.isActive
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-300'
                            : 'bg-gray-100 text-gray-500 border border-gray-200'
                        }`}
                      >
                        {c.isActive ? 'Active' : 'Disabled'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => openEditModal(c)}
                          className="p-1.5 rounded-xs hover:bg-[#EAE4D7] text-supreme-copper"
                          title="Edit Category"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(c.id, c.name)}
                          className="p-1.5 rounded-xs hover:bg-red-50 text-red-600"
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
          <div className="bg-white border border-[#D5CDC0] rounded-sm max-w-lg w-full p-6 space-y-4 shadow-2xl relative text-supreme-charcoal">
            <div className="flex items-center justify-between border-b border-[#EAE4D7] pb-3">
              <h3 className="font-heading font-bold text-lg uppercase tracking-wider text-supreme-charcoal">
                {editingCat ? 'Modify Category' : 'Create New Category'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-supreme-grey hover:text-supreme-charcoal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1">
                  Category Name <span className="text-supreme-copper">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Two-Wheeler Batteries, Tractor & Farm"
                  className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs sm:text-sm focus:outline-none focus:border-supreme-copper"
                />
              </div>

              <div>
                <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1">
                  Slug (Auto-generated if blank)
                </label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="e.g. two-wheeler-batteries"
                  className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs font-mono focus:outline-none focus:border-supreme-copper"
                />
              </div>

              <div>
                <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1">
                  Category Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Vehicle scope, plate ratings, and suitability..."
                  className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper font-sans"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                    className="w-4 h-4 rounded text-supreme-copper focus:ring-0"
                  />
                  <span className="text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal">
                    Category Active in Catalogue
                  </span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-[#EAE4D7]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xs text-xs font-heading font-bold uppercase tracking-wider bg-white hover:bg-[#FAF7F0] text-supreme-grey border border-[#D5CDC0]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xs text-xs font-heading font-bold uppercase tracking-wider bg-supreme-copper hover:bg-supreme-copper-hover text-supreme-ivory transition-colors shadow-copper"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Category</span>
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
