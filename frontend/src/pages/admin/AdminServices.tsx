import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Wrench, AlertCircle, Save, X, ExternalLink } from 'lucide-react';
import api from '../../services/api';
import { Service } from '../../types';

export const AdminServices: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [category, setCategory] = useState('Vehicle Repair');
  const [shortDescription, setShortDescription] = useState('');
  const [description, setDescription] = useState('');
  const [icon, setIcon] = useState('Wrench');
  const [imageUrl, setImageUrl] = useState('');
  const [sortOrder, setSortOrder] = useState('0');
  const [isFeatured, setIsFeatured] = useState(false);
  const [isPublished, setIsPublished] = useState(true);

  const fetchServices = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/services');
      if (res.data.success) {
        setServices(res.data.data || []);
      }
    } catch (err) {
      console.error('Failed to load services:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const openCreateModal = () => {
    setEditingService(null);
    setName('');
    setSlug('');
    setCategory('Vehicle Repair');
    setShortDescription('');
    setDescription('');
    setIcon('Wrench');
    setImageUrl('');
    setSortOrder('0');
    setIsFeatured(false);
    setIsPublished(true);
    setErrorMessage(null);
    setIsModalOpen(true);
  };

  const openEditModal = (s: Service) => {
    setEditingService(s);
    setName(s.name);
    setSlug(s.slug);
    setCategory(s.category);
    setShortDescription(s.shortDescription || '');
    setDescription(s.description);
    setIcon(s.icon || 'Wrench');
    setImageUrl(s.imageUrl || '');
    setSortOrder(String(s.sortOrder));
    setIsFeatured(s.isFeatured);
    setIsPublished(s.isPublished);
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
      category: category.trim(),
      shortDescription: shortDescription.trim() || undefined,
      description: description.trim(),
      icon,
      imageUrl: imageUrl.trim() || undefined,
      sortOrder: parseInt(sortOrder, 10) || 0,
      isFeatured,
      isPublished,
    };

    try {
      if (editingService) {
        await api.put(`/admin/services/${editingService.id}`, payload);
        setSuccessMessage('Service updated successfully.');
      } else {
        await api.post('/admin/services', payload);
        setSuccessMessage('Service created successfully.');
      }
      setIsModalOpen(false);
      fetchServices();
    } catch (err: any) {
      setErrorMessage(err.response?.data?.message || 'Failed to save service.');
    }
  };

  const handleDelete = async (id: string, sName: string) => {
    if (!window.confirm(`Are you sure you want to delete service "${sName}"?`)) {
      return;
    }
    setErrorMessage(null);
    try {
      const res = await api.delete(`/admin/services/${id}`);
      if (res.data.success) {
        setServices(services.filter((s) => s.id !== id));
      }
    } catch (err: any) {
      setErrorMessage(err.response?.data?.message || 'Failed to delete service.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D5CDC0] pb-6">
        <div>
          <span className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper block">
            Technical Disciplines
          </span>
          <h1 className="text-3xl font-heading font-extrabold uppercase text-supreme-charcoal tracking-tight">
            Workshop Services Management
          </h1>
          <p className="text-xs text-supreme-grey mt-0.5 font-sans">
            Manage repair, battery distribution, armature turning, bench charging, and tractor electrical offerings.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xs text-xs font-heading font-bold uppercase tracking-wider bg-supreme-copper hover:bg-supreme-copper-hover text-supreme-ivory transition-colors shadow-copper"
        >
          <Plus className="w-4 h-4" />
          <span>Add Workshop Service</span>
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
          <Wrench className="w-4 h-4 flex-shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Services Table */}
      <div className="bg-white border border-[#D5CDC0] rounded-sm overflow-hidden shadow-sm">
        {loading ? (
          <div className="text-center py-20 text-supreme-grey text-xs font-heading uppercase tracking-wider">
            Loading services...
          </div>
        ) : services.length === 0 ? (
          <div className="text-center py-16 text-supreme-grey text-xs font-sans">No services found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF7F0] text-supreme-grey uppercase font-heading tracking-wider border-b border-[#D5CDC0]">
                <tr>
                  <th className="py-3 px-4">Service Discipline</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Icon Key</th>
                  <th className="py-3 px-4">Featured</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE4D7]">
                {services.map((s) => (
                  <tr key={s.id} className="hover:bg-[#FAF7F0]/80 transition-colors">
                    <td className="py-3.5 px-4">
                      <div>
                        <span className="font-heading font-bold text-sm text-supreme-charcoal uppercase block">
                          {s.name}
                        </span>
                        <span className="text-[11px] text-supreme-grey line-clamp-1 font-sans">
                          {s.shortDescription || s.description}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-heading font-bold uppercase text-supreme-copper">{s.category}</td>
                    <td className="py-3.5 px-4 font-mono text-supreme-grey">{s.icon || 'Wrench'}</td>
                    <td className="py-3.5 px-4">
                      {s.isFeatured ? (
                        <span className="px-2 py-0.5 rounded-xs text-[10px] font-heading font-bold uppercase bg-supreme-copper/15 text-supreme-copper border border-supreme-copper/30">
                          Featured
                        </span>
                      ) : (
                        <span className="text-[10px] font-mono text-supreme-grey">Standard</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-xs text-[10px] font-heading font-bold uppercase ${s.isPublished
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-300'
                          : 'bg-gray-100 text-gray-500 border border-gray-200'
                          }`}
                      >
                        {s.isPublished ? 'Live' : 'Draft'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => openEditModal(s)}
                          className="p-1.5 rounded-xs hover:bg-[#EAE4D7] text-supreme-copper"
                          title="Edit Service"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(s.id, s.name)}
                          className="p-1.5 rounded-xs hover:bg-red-50 text-red-600"
                          title="Delete Service"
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

      {/* Service Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-[#D5CDC0] rounded-sm max-w-lg w-full p-6 space-y-4 shadow-2xl relative text-supreme-charcoal max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#EAE4D7] pb-3">
              <h3 className="font-heading font-bold text-lg uppercase tracking-wider text-supreme-charcoal">
                {editingService ? 'Modify Service' : 'Add Workshop Service'}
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
                  Service Name <span className="text-supreme-copper">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Armature Work, Two-Wheeler Repair"
                  className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs sm:text-sm focus:outline-none focus:border-supreme-copper"
                />
              </div>

              <div>
                <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1">
                  Category Group <span className="text-supreme-copper">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="e.g. Repairs, Sales, Electrical"
                  className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper"
                />
              </div>

              <div>
                <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1">
                  Icon Identifier
                </label>
                <select
                  value={icon}
                  onChange={(e) => setIcon(e.target.value)}
                  className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper"
                >
                  <option value="Wrench">Wrench (Mechanical Repairs)</option>
                  <option value="Car">Car (Four-Wheeler)</option>
                  <option value="BatteryCharging">BatteryCharging (Bench Charge)</option>
                  <option value="Zap">Zap (Electrical / High Voltage)</option>
                  <option value="Cpu">Cpu (Armature / Electronics)</option>
                  <option value="Home">Home (Inverter Systems)</option>
                  <option value="Tractor">Tractor (Agricultural)</option>
                  <option value="Truck">Truck (Transport Vehicle)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1">
                  Summary Line
                </label>
                <input
                  type="text"
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  placeholder="Quick 1-sentence synopsis..."
                  className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper"
                />
              </div>

              <div>
                <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1">
                  Detailed Diagnostic Description <span className="text-supreme-copper">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe tools used, lathe techniques, turnaround time, testing procedures..."
                  className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper font-sans"
                />
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="w-4 h-4 rounded text-supreme-copper focus:ring-0"
                  />
                  <span className="text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal">
                    Feature on Homepage
                  </span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isPublished}
                    onChange={(e) => setIsPublished(e.target.checked)}
                    className="w-4 h-4 rounded text-supreme-copper focus:ring-0"
                  />
                  <span className="text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal">
                    Published Live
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
                  <span>Save Service</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminServices;
