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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-extrabold uppercase text-white">
            Service Management
          </h1>
          <p className="text-xs text-supreme-grey mt-0.5">
            Manage repair, battery sales, armature, charging and heavy-duty vehicle offerings
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-supreme-blue hover:bg-supreme-blue-hover text-white transition-all shadow-glow-blue-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add Workshop Service</span>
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
          <Wrench className="w-4 h-4 flex-shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Services Table */}
      <div className="bg-supreme-charcoal border border-supreme-border rounded-xl overflow-hidden shadow-automotive">
        {loading ? (
          <div className="text-center py-20 text-supreme-silver text-xs uppercase tracking-wider">
            Loading services...
          </div>
        ) : services.length === 0 ? (
          <div className="text-center py-16 text-supreme-grey text-xs">No services found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-supreme-surface text-supreme-grey uppercase font-mono tracking-wider border-b border-supreme-border">
                <tr>
                  <th className="py-3 px-4">Service Name</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Icon</th>
                  <th className="py-3 px-4">Featured</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-supreme-border/60">
                {services.map((s) => (
                  <tr key={s.id} className="hover:bg-supreme-surface/50 transition-colors">
                    <td className="py-3.5 px-4">
                      <div>
                        <span className="font-bold text-white text-sm block">{s.name}</span>
                        <span className="text-[11px] text-supreme-silver line-clamp-1">
                          {s.shortDescription || s.description}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-supreme-blue">{s.category}</td>
                    <td className="py-3.5 px-4 font-mono text-supreme-grey">{s.icon || 'Wrench'}</td>
                    <td className="py-3.5 px-4">
                      {s.isFeatured ? (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-supreme-blue/15 text-supreme-blue">
                          Featured
                        </span>
                      ) : (
                        <span className="text-[10px] text-supreme-muted">Standard</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          s.isPublished
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'bg-supreme-muted/20 text-supreme-muted'
                        }`}
                      >
                        {s.isPublished ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEditModal(s)}
                          className="p-1.5 rounded hover:bg-supreme-surface text-supreme-blue"
                          title="Edit Service"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(s.id, s.name)}
                          className="p-1.5 rounded hover:bg-rose-500/20 text-rose-400"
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
          <div className="bg-supreme-charcoal border border-supreme-border rounded-xl max-w-xl w-full p-6 space-y-4 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-supreme-border pb-3">
              <h3 className="font-heading font-bold text-lg uppercase tracking-wider text-white">
                {editingService ? 'Edit Service' : 'Create Service'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-supreme-grey hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1">
                    Service Name <span className="text-supreme-blue">*</span>
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Armature Work"
                    required
                    className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1">
                    Category <span className="text-supreme-blue">*</span>
                  </label>
                  <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="e.g. Electrical & Armature"
                    required
                    className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1">
                  URL Slug <span className="text-supreme-muted font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="e.g. armature-work"
                  className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1">
                  Short Summary
                </label>
                <input
                  type="text"
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  placeholder="Brief 1-sentence overview of the service..."
                  className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1">
                  Full Description <span className="text-supreme-blue">*</span>
                </label>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Complete explanation of service steps, testing procedure, tools and benefits..."
                  required
                  className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1">
                    Icon Selector
                  </label>
                  <select
                    value={icon}
                    onChange={(e) => setIcon(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
                  >
                    <option value="Wrench">Wrench (Mechanical)</option>
                    <option value="Car">Car (Four-Wheeler)</option>
                    <option value="BatteryCharging">Battery Charging</option>
                    <option value="Zap">Zap (Bike Battery)</option>
                    <option value="Cpu">Cpu (Armature Work)</option>
                    <option value="Home">Home (Inverter)</option>
                    <option value="Gauge">Gauge (Bench Charge)</option>
                    <option value="Tractor">Tractor</option>
                    <option value="Truck">Truck (Transport Fleet)</option>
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

              <div className="flex flex-wrap gap-4 pt-2">
                <label className="flex items-center gap-2 text-xs font-bold uppercase text-white cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="w-4 h-4 rounded text-supreme-blue bg-supreme-dark border-supreme-border"
                  />
                  <span>Featured on Home Page</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-bold uppercase text-white cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isPublished}
                    onChange={(e) => setIsPublished(e.target.checked)}
                    className="w-4 h-4 rounded text-supreme-blue bg-supreme-dark border-supreme-border"
                  />
                  <span>Published (Live)</span>
                </label>
              </div>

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
                  Save Service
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
