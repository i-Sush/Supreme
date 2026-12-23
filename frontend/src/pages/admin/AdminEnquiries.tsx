import React, { useState, useEffect } from 'react';
import {
  Mail,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Trash2,
  Eye,
  AlertCircle,
  X,
  Phone,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import api from '../../services/api';
import { Enquiry } from '../../types';

export const AdminEnquiries: React.FC = () => {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
  const [adminNotesInput, setAdminNotesInput] = useState('');
  const [modalStatus, setModalStatus] = useState<Enquiry['status']>('PENDING');
  const [updating, setUpdating] = useState(false);
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  const fetchEnquiries = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (statusFilter) params.set('status', statusFilter);
      if (search) params.set('search', search);

      const res = await api.get(`/admin/enquiries?${params.toString()}`);
      if (res.data.success) {
        setEnquiries(res.data.data.enquiries || []);
      }
    } catch (err) {
      console.error('Failed to load enquiries:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, [statusFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchEnquiries();
  };

  const openDetailModal = (enq: Enquiry) => {
    setSelectedEnquiry(enq);
    setAdminNotesInput(enq.adminNotes || '');
    setModalStatus(enq.status);
    setActionMessage(null);
  };

  const handleSaveModal = async () => {
    if (!selectedEnquiry) return;
    setUpdating(true);
    try {
      const res = await api.patch(`/admin/enquiries/${selectedEnquiry.id}`, {
        status: modalStatus,
        adminNotes: adminNotesInput.trim() || undefined,
      });
      if (res.data.success) {
        setSelectedEnquiry(null);
        fetchEnquiries();
      }
    } catch (err: any) {
      setActionMessage(err.response?.data?.message || 'Failed to update enquiry.');
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async (id: string, customerName: string) => {
    if (!window.confirm(`Delete enquiry from "${customerName}"?`)) return;
    try {
      const res = await api.delete(`/admin/enquiries/${id}`);
      if (res.data.success) {
        setEnquiries(enquiries.filter((e) => e.id !== id));
        if (selectedEnquiry?.id === id) setSelectedEnquiry(null);
      }
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to delete enquiry.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D5CDC0] pb-6">
        <div>
          <span className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper block">
            Customer Inquiries & Bookings
          </span>
          <h1 className="text-3xl font-heading font-extrabold uppercase text-supreme-charcoal tracking-tight">
            Enquiry Dispatch Center
          </h1>
          <p className="text-xs text-supreme-grey mt-0.5 font-sans">
            Review customer service requests, vehicle symptoms, phone contacts, and follow-up notes.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-[#D5CDC0] rounded-sm p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center shadow-sm">
        <form onSubmit={handleSearchSubmit} className="md:col-span-8 relative">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by customer name, phone number, vehicle type or message..."
            className="w-full pl-9 pr-4 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs placeholder:text-supreme-grey focus:outline-none focus:border-supreme-copper"
          />
          <Search className="w-4 h-4 text-supreme-grey absolute left-3 top-2.5" />
        </form>

        <div className="md:col-span-4">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by Status"
            className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper font-heading uppercase"
          >
            <option value="">All Statuses</option>
            <option value="PENDING">PENDING</option>
            <option value="CONTACTED">CONTACTED</option>
            <option value="COMPLETED">COMPLETED</option>
            <option value="REJECTED">REJECTED</option>
          </select>
        </div>
      </div>

      {/* Enquiries Table */}
      <div className="bg-white border border-[#D5CDC0] rounded-sm overflow-hidden shadow-sm">
        {loading ? (
          <div className="text-center py-20 text-supreme-grey text-xs font-heading uppercase tracking-wider">
            Loading customer enquiries...
          </div>
        ) : enquiries.length === 0 ? (
          <div className="text-center py-16 text-supreme-grey text-xs font-sans">
            No customer enquiries match criteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF7F0] text-supreme-grey uppercase font-heading tracking-wider border-b border-[#D5CDC0]">
                <tr>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Phone / Contact</th>
                  <th className="py-3 px-4">Subject / Vehicle</th>
                  <th className="py-3 px-4">Message Snippet</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE4D7]">
                {enquiries.map((enq) => (
                  <tr key={enq.id} className="hover:bg-[#FAF7F0]/80 transition-colors">
                    <td className="py-3.5 px-4 font-mono text-supreme-grey whitespace-nowrap">
                      {new Date(enq.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3.5 px-4 font-heading font-bold text-sm text-supreme-charcoal whitespace-nowrap">
                      {enq.customerName}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-supreme-copper font-bold whitespace-nowrap">
                      <a href={`tel:${enq.phone}`} className="hover:underline">
                        {enq.phone}
                      </a>
                    </td>
                    <td className="py-3.5 px-4 text-supreme-charcoal font-sans max-w-[150px] truncate">
                      {enq.serviceInterested || enq.vehicleType || 'General Enquiry'}
                    </td>
                    <td className="py-3.5 px-4 text-supreme-grey font-sans max-w-[220px] truncate">
                      {enq.message}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-0.5 rounded-xs text-[10px] font-heading font-bold uppercase ${
                          enq.status === 'PENDING'
                            ? 'bg-amber-50 text-amber-700 border border-amber-300'
                            : enq.status === 'CONTACTED'
                            ? 'bg-sky-50 text-sky-700 border border-sky-300'
                            : enq.status === 'COMPLETED'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-300'
                            : 'bg-rose-50 text-rose-700 border border-rose-300'
                        }`}
                      >
                        {enq.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => openDetailModal(enq)}
                          className="p-1.5 rounded-xs hover:bg-[#EAE4D7] text-supreme-copper"
                          title="View & Update Enquiry"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(enq.id, enq.customerName)}
                          className="p-1.5 rounded-xs hover:bg-red-50 text-red-600"
                          title="Delete Enquiry"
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

      {/* Enquiry Detail Modal */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-[#D5CDC0] rounded-sm max-w-lg w-full p-6 space-y-4 shadow-2xl relative text-supreme-charcoal">
            <div className="flex items-center justify-between border-b border-[#EAE4D7] pb-3">
              <div>
                <h3 className="font-heading font-bold text-lg uppercase tracking-wider text-supreme-charcoal">
                  Customer Enquiry Details
                </h3>
                <span className="text-[10px] text-supreme-grey font-mono">
                  Logged: {new Date(selectedEnquiry.createdAt).toLocaleString()}
                </span>
              </div>
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="text-supreme-grey hover:text-supreme-charcoal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {actionMessage && (
              <div className="p-3 rounded-xs bg-red-50 border border-red-200 text-red-700 text-xs">
                {actionMessage}
              </div>
            )}

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-[#FAF7F0] rounded-xs border border-[#D5CDC0] space-y-1">
                <span className="text-supreme-grey uppercase font-heading font-bold block text-[10px]">
                  Customer Contact
                </span>
                <p className="font-heading font-bold text-sm text-supreme-charcoal">
                  {selectedEnquiry.customerName}
                </p>
                <div className="flex items-center gap-4 text-xs font-mono pt-1">
                  <a
                    href={`tel:${selectedEnquiry.phone}`}
                    className="text-supreme-copper hover:underline flex items-center gap-1 font-bold"
                  >
                    <Phone className="w-3 h-3" />
                    <span>{selectedEnquiry.phone}</span>
                  </a>
                  {selectedEnquiry.email && (
                    <span className="text-supreme-grey font-sans">{selectedEnquiry.email}</span>
                  )}
                </div>
              </div>

              {(selectedEnquiry.serviceInterested || selectedEnquiry.vehicleType) && (
                <div className="p-3 bg-[#FAF7F0] rounded-xs border border-[#D5CDC0] space-y-1">
                  <span className="text-supreme-grey uppercase font-heading font-bold block text-[10px]">
                    Vehicle & Required Work
                  </span>
                  {selectedEnquiry.serviceInterested && (
                    <p className="text-xs font-semibold text-supreme-charcoal">
                      Service/Product: {selectedEnquiry.serviceInterested}
                    </p>
                  )}
                  {selectedEnquiry.vehicleType && (
                    <p className="text-xs text-supreme-grey">
                      Vehicle: {selectedEnquiry.vehicleType}
                    </p>
                  )}
                </div>
              )}

              <div className="p-3 bg-[#FAF7F0] rounded-xs border border-[#D5CDC0] space-y-1">
                <span className="text-supreme-grey uppercase font-heading font-bold block text-[10px]">
                  Customer Message / Issue Description
                </span>
                <p className="text-xs text-[#4A4B45] leading-relaxed font-sans">
                  {selectedEnquiry.message}
                </p>
              </div>

              {/* Status Select */}
              <div>
                <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1">
                  Update Processing Status
                </label>
                <select
                  value={modalStatus}
                  onChange={(e) => setModalStatus(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs font-heading uppercase focus:outline-none focus:border-supreme-copper"
                >
                  <option value="PENDING">PENDING (Awaiting Initial Call)</option>
                  <option value="CONTACTED">CONTACTED (Spoke with Customer)</option>
                  <option value="COMPLETED">COMPLETED (Serviced / Battery Fitted)</option>
                  <option value="REJECTED">REJECTED (Out of Scope / Cancelled)</option>
                </select>
              </div>

              {/* Workshop Internal Notes */}
              <div>
                <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1">
                  Workshop Technician Notes
                </label>
                <textarea
                  rows={3}
                  value={adminNotesInput}
                  onChange={(e) => setAdminNotesInput(e.target.value)}
                  placeholder="Record customer discussion, quoted battery price, scheduled workshop slot..."
                  className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper font-sans"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#EAE4D7]">
              <button
                type="button"
                onClick={() => setSelectedEnquiry(null)}
                className="px-4 py-2 rounded-xs text-xs font-heading font-bold uppercase tracking-wider bg-white hover:bg-[#FAF7F0] text-supreme-grey border border-[#D5CDC0]"
              >
                Close
              </button>
              <button
                type="button"
                disabled={updating}
                onClick={handleSaveModal}
                className="px-5 py-2 rounded-xs text-xs font-heading font-bold uppercase tracking-wider bg-supreme-copper hover:bg-supreme-copper-hover text-supreme-ivory transition-colors shadow-copper disabled:opacity-50"
              >
                {updating ? 'Saving...' : 'Update Record'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminEnquiries;
