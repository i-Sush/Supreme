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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D5CDC0] pb-6">
        <div>
          <span className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper block">
            Manufacturer Partners
          </span>
          <h1 className="text-3xl font-heading font-extrabold uppercase text-supreme-charcoal tracking-tight">
            Battery Brand Management
          </h1>
          <p className="text-xs text-supreme-grey mt-0.5 font-sans">
            Authorized supply lines (Amaron, Powerzone, Skytech) and official warranty links.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xs text-xs font-heading font-bold uppercase tracking-wider bg-supreme-copper hover:bg-supreme-copper-hover text-supreme-ivory transition-colors shadow-copper"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Brand</span>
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
          <Tag className="w-4 h-4 flex-shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Brands Table */}
      <div className="bg-white border border-[#D5CDC0] rounded-sm overflow-hidden shadow-sm">
        {loading ? (
          <div className="text-center py-20 text-supreme-grey text-xs font-heading uppercase tracking-wider">
            Loading brands...
          </div>
        ) : brands.length === 0 ? (
          <div className="text-center py-16 text-supreme-grey text-xs font-sans">No brands found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF7F0] text-supreme-grey uppercase font-heading tracking-wider border-b border-[#D5CDC0]">
                <tr>
                  <th className="py-3 px-4">Brand</th>
                  <th className="py-3 px-4">Slug</th>
                  <th className="py-3 px-4">Products</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE4D7]">
                {brands.map((b) => (
                  <tr key={b.id} className="hover:bg-[#FAF7F0]/80 transition-colors">
                    <td className="py-3.5 px-4">
                      <div>
                        <span className="font-heading font-bold text-sm text-supreme-charcoal uppercase block">
                          {b.name}
                        </span>
                        {b.description && (
                          <span className="text-[11px] text-supreme-grey line-clamp-1 font-sans">
                            {b.description}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-supreme-grey">{b.slug}</td>
                    <td className="py-3.5 px-4 font-heading font-bold uppercase text-supreme-copper">
                      {b._count?.products || 0} Models
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-xs text-[10px] font-heading font-bold uppercase ${
                          b.isActive
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-300'
                            : 'bg-gray-100 text-gray-500 border border-gray-200'
                        }`}
                      >
                        {b.isActive ? 'Active' : 'Disabled'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => openEditModal(b)}
                          className="p-1.5 rounded-xs hover:bg-[#EAE4D7] text-supreme-copper"
                          title="Edit Brand"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(b.id, b.name)}
                          className="p-1.5 rounded-xs hover:bg-red-50 text-red-600"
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
          <div className="bg-white border border-[#D5CDC0] rounded-sm max-w-lg w-full p-6 space-y-4 shadow-2xl relative text-supreme-charcoal">
            <div className="flex items-center justify-between border-b border-[#EAE4D7] pb-3">
              <h3 className="font-heading font-bold text-lg uppercase tracking-wider text-supreme-charcoal">
                {editingBrand ? 'Modify Brand Details' : 'Register New Brand'}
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
                  Brand Name <span className="text-supreme-copper">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Amaron, Powerzone, Skytech"
                  className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs sm:text-sm focus:outline-none focus:border-supreme-copper"
                />
              </div>

              <div>
                <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1">
                  Slug (Auto-generated if empty)
                </label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="e.g. amaron"
                  className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs font-mono focus:outline-none focus:border-supreme-copper"
                />
              </div>

              <div>
                <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1">
                  Brand Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Official dealership relationship and technology notes..."
                  className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper font-sans"
                />
              </div>

              <div>
                <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1">
                  Manufacturer Website URL
                </label>
                <input
                  type="url"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs font-mono focus:outline-none focus:border-supreme-copper"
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
                    Brand Active in Store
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
                  <span>Save Brand</span>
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
