import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Tag, AlertCircle, Save, X } from 'lucide-react';
import api from '../../services/api';
import { Brand } from '../../types';

export const AdminBrands: React.FC = () => {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingBrand, setEditingBrand] = useState<Brand | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [sortOrder, setSortOrder] = useState('0');
  const [isActive, setIsActive] = useState(true);

  const fetchBrands = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/brands');
      if (res.data.success) {
        setBrands(res.data.data || []);
      }
    } catch (err) {
      console.error('Failed to load brands:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBrands();
  }, []);

  const openCreateModal = () => {
    setEditingBrand(null);
    setName('');
    setSlug('');
    setDescription('');
    setWebsiteUrl('');
    setSortOrder('0');
    setIsActive(true);
    setErrorMessage(null);
    setIsModalOpen(true);
  };

  const openEditModal = (b: Brand) => {
    setEditingBrand(b);
    setName(b.name);
    setSlug(b.slug);
    setDescription(b.description || '');
    setWebsiteUrl(b.websiteUrl || '');
    setSortOrder(String(b.sortOrder));
    setIsActive(b.isActive);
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
      websiteUrl: websiteUrl.trim() || undefined,
      sortOrder: parseInt(sortOrder, 10) || 0,
      isActive,
    };

    try {
      if (editingBrand) {
        await api.put(`/admin/brands/${editingBrand.id}`, payload);
        setSuccessMessage('Brand updated successfully.');
      } else {
        await api.post('/admin/brands', payload);
        setSuccessMessage('Brand created successfully.');
      }
      setIsModalOpen(false);
      fetchBrands();
    } catch (err: any) {
      setErrorMessage(err.response?.data?.message || 'Failed to save brand.');
    }
  };

  const handleDelete = async (id: string, brandName: string) => {
    if (!window.confirm(`Are you sure you want to delete brand "${brandName}"?`)) {
      return;
    }
    setErrorMessage(null);
    try {
      const res = await api.delete(`/admin/brands/${id}`);
      if (res.data.success) {
        setBrands(brands.filter((b) => b.id !== id));
      }
    } catch (err: any) {
      setErrorMessage(
        err.response?.data?.message || 'Failed to delete brand. Ensure no products are attached.'
      );
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-extrabold uppercase text-white">
            Brand Management
          </h1>
          <p className="text-xs text-supreme-grey mt-0.5">
            Authorized manufacturers (Amaron, Powerzone, Skytech) and dealership links
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-supreme-blue hover:bg-supreme-blue-hover text-white transition-all shadow-glow-blue-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Brand</span>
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
          <Tag className="w-4 h-4 flex-shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Brands Table */}
      <div className="bg-supreme-charcoal border border-supreme-border rounded-xl overflow-hidden shadow-automotive">
        {loading ? (
          <div className="text-center py-20 text-supreme-silver text-xs uppercase tracking-wider">
            Loading brands...
          </div>
        ) : brands.length === 0 ? (
          <div className="text-center py-16 text-supreme-grey text-xs">No brands found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-supreme-surface text-supreme-grey uppercase font-mono tracking-wider border-b border-supreme-border">
                <tr>
                  <th className="py-3 px-4">Brand</th>
                  <th className="py-3 px-4">Slug</th>
                  <th className="py-3 px-4">Products</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-supreme-border/60">
                {brands.map((b) => (
                  <tr key={b.id} className="hover:bg-supreme-surface/50 transition-colors">
                    <td className="py-3.5 px-4">
                      <div>
                        <span className="font-bold text-white text-sm block">{b.name}</span>
                        {b.description && (
                          <span className="text-[11px] text-supreme-silver line-clamp-1">
                            {b.description}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-supreme-grey">{b.slug}</td>
                    <td className="py-3.5 px-4 font-semibold text-supreme-blue">
                      {b._count?.products || 0} Products
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          b.isActive
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'bg-supreme-muted/20 text-supreme-muted'
                        }`}
                      >
                        {b.isActive ? 'Active' : 'Disabled'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEditModal(b)}
                          className="p-1.5 rounded hover:bg-supreme-surface text-supreme-blue"
                          title="Edit Brand"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(b.id, b.name)}
                          className="p-1.5 rounded hover:bg-rose-500/20 text-rose-400"
                          title="Delete Brand"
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

      {/* Brand Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-supreme-charcoal border border-supreme-border rounded-xl max-w-lg w-full p-6 space-y-4 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-supreme-border pb-3">
              <h3 className="font-heading font-bold text-lg uppercase tracking-wider text-white">
                {editingBrand ? 'Edit Brand' : 'Create New Brand'}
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
                  Brand Name <span className="text-supreme-blue">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Amaron"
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
                  placeholder="e.g. amaron"
                  className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1">
                  Brand Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Brief description of brand engineering & warranty..."
                  className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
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

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1">
                    Website URL
                  </label>
                  <input
                    type="url"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    placeholder="https://..."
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
                <span>Active & Visible on Public Site</span>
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
                  Save Brand
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminBrands;
