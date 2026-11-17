import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, MessageSquareQuote, Star, AlertCircle, X } from 'lucide-react';
import api from '../../services/api';
import { Testimonial } from '../../types';

export const AdminTestimonials: React.FC = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Form State
  const [customerName, setCustomerName] = useState('');
  const [customerDesignation, setCustomerDesignation] = useState('');
  const [vehicleOrBatteryModel, setVehicleOrBatteryModel] = useState('');
  const [rating, setRating] = useState('5');
  const [content, setContent] = useState('');
  const [isPublished, setIsPublished] = useState(true);

  const fetchTestimonials = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/testimonials');
      if (res.data.success) {
        setTestimonials(res.data.data || []);
      }
    } catch (err) {
      console.error('Failed to load testimonials:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const openCreateModal = () => {
    setEditingTestimonial(null);
    setCustomerName('');
    setCustomerDesignation('');
    setVehicleOrBatteryModel('');
    setRating('5');
    setContent('');
    setIsPublished(true);
    setErrorMessage(null);
    setIsModalOpen(true);
  };

  const openEditModal = (t: Testimonial) => {
    setEditingTestimonial(t);
    setCustomerName(t.customerName);
    setCustomerDesignation(t.customerDesignation || '');
    setVehicleOrBatteryModel(t.vehicleOrBatteryModel || '');
    setRating(String(t.rating));
    setContent(t.content);
    setIsPublished(t.isPublished);
    setErrorMessage(null);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const payload = {
      customerName: customerName.trim(),
      customerDesignation: customerDesignation.trim() || undefined,
      vehicleOrBatteryModel: vehicleOrBatteryModel.trim() || undefined,
      rating: parseInt(rating, 10) || 5,
      content: content.trim(),
      isPublished,
    };

    try {
      if (editingTestimonial) {
        await api.put(`/admin/testimonials/${editingTestimonial.id}`, payload);
      } else {
        await api.post('/admin/testimonials', payload);
      }
      setIsModalOpen(false);
      fetchTestimonials();
    } catch (err: any) {
      setErrorMessage(err.response?.data?.message || 'Failed to save testimonial.');
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Delete review from "${name}"?`)) return;
    try {
      const res = await api.delete(`/admin/testimonials/${id}`);
      if (res.data.success) {
        setTestimonials(testimonials.filter((t) => t.id !== id));
      }
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to delete testimonial.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-extrabold uppercase text-white">
            Customer Testimonials
          </h1>
          <p className="text-xs text-supreme-grey mt-0.5">
            Record and display authentic customer feedback received for repairs and battery fitments
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-supreme-blue hover:bg-supreme-blue-hover text-white transition-all shadow-glow-blue-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add Real Review</span>
        </button>
      </div>

      {errorMessage && (
        <div className="p-3.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Testimonials List */}
      <div className="bg-supreme-charcoal border border-supreme-border rounded-xl overflow-hidden shadow-automotive">
        {loading ? (
          <div className="text-center py-20 text-supreme-silver text-xs uppercase tracking-wider">
            Loading testimonials...
          </div>
        ) : testimonials.length === 0 ? (
          <div className="text-center py-16 text-supreme-grey text-xs p-6">
            <MessageSquareQuote className="w-10 h-10 text-supreme-muted mx-auto mb-2" />
            <p className="font-semibold text-white">No Testimonials Stored Yet</p>
            <p className="text-supreme-muted text-[11px] mt-1 max-w-sm mx-auto">
              Per strict compliance rules, no fake customer reviews are auto-seeded. Add verified feedback from genuine customers above.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-supreme-border/60">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-supreme-surface/40 transition-colors"
              >
                <div className="space-y-1.5 max-w-2xl">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-white text-sm">{t.customerName}</span>
                    {t.customerDesignation && (
                      <span className="text-xs text-supreme-grey">({t.customerDesignation})</span>
                    )}
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                  </div>

                  {t.vehicleOrBatteryModel && (
                    <span className="text-[11px] text-supreme-blue font-semibold block">
                      Vehicle / Battery: {t.vehicleOrBatteryModel}
                    </span>
                  )}

                  <p className="text-xs text-supreme-silver leading-relaxed italic">
                    "{t.content}"
                  </p>
                </div>

                <div className="flex items-center gap-3 flex-shrink-0">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      t.isPublished
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : 'bg-supreme-muted/20 text-supreme-muted'
                    }`}
                  >
                    {t.isPublished ? 'Published' : 'Draft'}
                  </span>

                  <button
                    onClick={() => openEditModal(t)}
                    className="p-1.5 rounded hover:bg-supreme-surface text-supreme-blue"
                    title="Edit Review"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => handleDelete(t.id, t.customerName)}
                    className="p-1.5 rounded hover:bg-rose-500/20 text-rose-400"
                    title="Delete Review"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-supreme-charcoal border border-supreme-border rounded-xl max-w-lg w-full p-6 space-y-4 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-supreme-border pb-3">
              <h3 className="font-heading font-bold text-lg uppercase tracking-wider text-white">
                {editingTestimonial ? 'Edit Testimonial' : 'Record Customer Testimonial'}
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
                    Customer Name <span className="text-supreme-blue">*</span>
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Anand Kulkarni"
                    required
                    className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1">
                    Location / Designation
                  </label>
                  <input
                    type="text"
                    value={customerDesignation}
                    onChange={(e) => setCustomerDesignation(e.target.value)}
                    placeholder="e.g. Kagal, Kolhapur"
                    className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1">
                    Vehicle / Battery Model
                  </label>
                  <input
                    type="text"
                    value={vehicleOrBatteryModel}
                    onChange={(e) => setVehicleOrBatteryModel(e.target.value)}
                    placeholder="e.g. Amaron Hi-Life Flo / Swift"
                    className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1">
                    Rating (1-5 Stars)
                  </label>
                  <select
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
                  >
                    <option value="5">⭐⭐⭐⭐⭐ (5 Stars)</option>
                    <option value="4">⭐⭐⭐⭐ (4 Stars)</option>
                    <option value="3">⭐⭐⭐ (3 Stars)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1">
                  Customer Testimonial Content <span className="text-supreme-blue">*</span>
                </label>
                <textarea
                  rows={3}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Paste verified feedback provided by customer..."
                  required
                  className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
                />
              </div>

              <label className="flex items-center gap-2 pt-1 text-xs font-bold uppercase text-white cursor-pointer">
                <input
                  type="checkbox"
                  checked={isPublished}
                  onChange={(e) => setIsPublished(e.target.checked)}
                  className="w-4 h-4 rounded text-supreme-blue bg-supreme-dark border-supreme-border"
                />
                <span>Published & Visible on Website</span>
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
                  Save Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminTestimonials;
