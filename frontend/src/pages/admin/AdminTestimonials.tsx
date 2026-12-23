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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D5CDC0] pb-6">
        <div>
          <span className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper block">
            Reputation & Feedback
          </span>
          <h1 className="text-3xl font-heading font-extrabold uppercase text-supreme-charcoal tracking-tight">
            Customer Testimonials
          </h1>
          <p className="text-xs text-supreme-grey mt-0.5 font-sans">
            Manage real customer feedback from local drivers, farmers, and commercial transport operators.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xs text-xs font-heading font-bold uppercase tracking-wider bg-supreme-copper hover:bg-supreme-copper-hover text-supreme-ivory transition-colors shadow-copper"
        >
          <Plus className="w-4 h-4" />
          <span>Add Testimonial</span>
        </button>
      </div>

      {errorMessage && (
        <div className="p-3.5 rounded-xs bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Testimonials Table */}
      <div className="bg-white border border-[#D5CDC0] rounded-sm overflow-hidden shadow-sm">
        {loading ? (
          <div className="text-center py-20 text-supreme-grey text-xs font-heading uppercase tracking-wider">
            Loading testimonials...
          </div>
        ) : testimonials.length === 0 ? (
          <div className="text-center py-16 text-supreme-grey text-xs font-sans">
            No testimonials recorded yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF7F0] text-supreme-grey uppercase font-heading tracking-wider border-b border-[#D5CDC0]">
                <tr>
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Vehicle / Application</th>
                  <th className="py-3 px-4">Rating</th>
                  <th className="py-3 px-4">Feedback Content</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE4D7]">
                {testimonials.map((t) => (
                  <tr key={t.id} className="hover:bg-[#FAF7F0]/80 transition-colors">
                    <td className="py-3.5 px-4">
                      <div>
                        <span className="font-heading font-bold text-sm text-supreme-charcoal block">
                          {t.customerName}
                        </span>
                        {t.customerDesignation && (
                          <span className="text-[10px] text-supreme-grey font-sans">
                            {t.customerDesignation}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-supreme-grey">
                      {t.vehicleOrBatteryModel || 'Vehicle Owner'}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center text-amber-500">
                        {Array.from({ length: t.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                        ))}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-supreme-charcoal font-sans max-w-[280px] line-clamp-2">
                      "{t.content}"
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-xs text-[10px] font-heading font-bold uppercase ${
                          t.isPublished
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-300'
                            : 'bg-gray-100 text-gray-500 border border-gray-200'
                        }`}
                      >
                        {t.isPublished ? 'Live' : 'Draft'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => openEditModal(t)}
                          className="p-1.5 rounded-xs hover:bg-[#EAE4D7] text-supreme-copper"
                          title="Edit Testimonial"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(t.id, t.customerName)}
                          className="p-1.5 rounded-xs hover:bg-red-50 text-red-600"
                          title="Delete Testimonial"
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

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-[#D5CDC0] rounded-sm max-w-lg w-full p-6 space-y-4 shadow-2xl relative text-supreme-charcoal">
            <div className="flex items-center justify-between border-b border-[#EAE4D7] pb-3">
              <h3 className="font-heading font-bold text-lg uppercase tracking-wider text-supreme-charcoal">
                {editingTestimonial ? 'Edit Review' : 'Add Customer Review'}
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
                  Customer Name <span className="text-supreme-copper">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Balasaheb Patil"
                  className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper"
                />
              </div>

              <div>
                <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1">
                  Designation / Role / Village
                </label>
                <input
                  type="text"
                  value={customerDesignation}
                  onChange={(e) => setCustomerDesignation(e.target.value)}
                  placeholder="e.g. Farmer / Kagal, Transport Operator / Kolhapur"
                  className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper"
                />
              </div>

              <div>
                <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1">
                  Vehicle or Battery Model
                </label>
                <input
                  type="text"
                  value={vehicleOrBatteryModel}
                  onChange={(e) => setVehicleOrBatteryModel(e.target.value)}
                  placeholder="e.g. Mahindra Tractor (Amaron Pro), Swift VDi"
                  className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper"
                />
              </div>

              <div>
                <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1">
                  Rating (1 to 5 Stars)
                </label>
                <select
                  value={rating}
                  onChange={(e) => setRating(e.target.value)}
                  className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper"
                >
                  <option value="5">★★★★★ (5 Stars)</option>
                  <option value="4">★★★★☆ (4 Stars)</option>
                  <option value="3">★★★☆☆ (3 Stars)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1">
                  Feedback Content <span className="text-supreme-copper">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Quote customer experience with diagnostic accuracy, battery longevity, armature work..."
                  className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper font-sans"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isPublished}
                    onChange={(e) => setIsPublished(e.target.checked)}
                    className="w-4 h-4 rounded text-supreme-copper focus:ring-0"
                  />
                  <span className="text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal">
                    Published on Website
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
