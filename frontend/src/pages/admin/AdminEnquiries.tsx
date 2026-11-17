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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-extrabold uppercase text-white">
            Enquiry Management
          </h1>
          <p className="text-xs text-supreme-grey mt-0.5">
            Monitor and respond to customer battery sales requests and workshop repair bookings
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-supreme-charcoal border border-supreme-border rounded-xl p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        <form onSubmit={handleSearchSubmit} className="md:col-span-8 relative">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by customer name, phone, message content..."
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs placeholder-supreme-grey focus:outline-none focus:border-supreme-blue"
          />
          <Search className="w-4 h-4 text-supreme-grey absolute left-3 top-2.5" />
        </form>

        <div className="md:col-span-4">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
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
      <div className="bg-supreme-charcoal border border-supreme-border rounded-xl overflow-hidden shadow-automotive">
        {loading ? (
          <div className="text-center py-20 text-supreme-silver text-xs uppercase tracking-wider">
            Loading enquiries...
          </div>
        ) : enquiries.length === 0 ? (
          <div className="text-center py-16 text-supreme-grey text-xs">
            No customer enquiries match criteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-supreme-surface text-supreme-grey uppercase font-mono tracking-wider border-b border-supreme-border">
                <tr>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Phone / Contact</th>
                  <th className="py-3 px-4">Interest / Subject</th>
                  <th className="py-3 px-4">Message Snippet</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-supreme-border/60">
                {enquiries.map((enq) => (
                  <tr key={enq.id} className="hover:bg-supreme-surface/50 transition-colors">
                    <td className="py-3.5 px-4 font-mono text-supreme-muted whitespace-nowrap">
                      {new Date(enq.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-white whitespace-nowrap">
                      {enq.customerName}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-supreme-blue whitespace-nowrap">
                      <a href={`tel:${enq.phone}`} className="hover:underline">
                        {enq.phone}
                      </a>
                    </td>
                    <td className="py-3.5 px-4 text-supreme-silver max-w-[150px] truncate">
                      {enq.serviceInterested || enq.vehicleType || 'General'}
                    </td>
                    <td className="py-3.5 px-4 text-supreme-silver max-w-[220px] truncate">
                      {enq.message}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          enq.status === 'PENDING'
                            ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                            : enq.status === 'CONTACTED'
                            ? 'bg-supreme-blue/15 text-supreme-blue border border-supreme-blue/30'
                            : enq.status === 'COMPLETED'
                            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                            : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                        }`}
                      >
                        {enq.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openDetailModal(enq)}
                          className="p-1.5 rounded hover:bg-supreme-surface text-supreme-blue"
                          title="View & Update Enquiry"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(enq.id, enq.customerName)}
                          className="p-1.5 rounded hover:bg-rose-500/20 text-rose-400"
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
          <div className="bg-supreme-charcoal border border-supreme-border rounded-xl max-w-lg w-full p-6 space-y-4 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-supreme-border pb-3">
              <div>
                <h3 className="font-heading font-bold text-lg uppercase tracking-wider text-white">
                  Enquiry Details
                </h3>
                <span className="text-[10px] text-supreme-grey font-mono">
                  Received: {new Date(selectedEnquiry.createdAt).toLocaleString()}
                </span>
              </div>
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="text-supreme-grey hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {actionMessage && (
              <div className="p-2.5 rounded bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs">
                {actionMessage}
              </div>
            )}

            {/* Customer Information Cards */}
            <div className="bg-supreme-surface p-4 rounded-lg border border-supreme-border space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-supreme-grey">Customer Name:</span>
                <span className="font-bold text-white">{selectedEnquiry.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-supreme-grey">Phone Number:</span>
                <a
                  href={`tel:${selectedEnquiry.phone}`}
                  className="font-mono text-supreme-blue font-bold hover:underline"
                >
                  {selectedEnquiry.phone}
                </a>
              </div>
              {selectedEnquiry.email && (
                <div className="flex justify-between">
                  <span className="text-supreme-grey">Email:</span>
                  <a
                    href={`mailto:${selectedEnquiry.email}`}
                    className="text-white hover:underline"
                  >
                    {selectedEnquiry.email}
                  </a>
                </div>
              )}
              {selectedEnquiry.vehicleType && (
                <div className="flex justify-between">
                  <span className="text-supreme-grey">Vehicle Model:</span>
                  <span className="text-white font-medium">{selectedEnquiry.vehicleType}</span>
                </div>
              )}
              {selectedEnquiry.serviceInterested && (
                <div className="flex justify-between">
                  <span className="text-supreme-grey">Subject / Service:</span>
                  <span className="text-supreme-blue font-semibold">
                    {selectedEnquiry.serviceInterested}
                  </span>
                </div>
              )}
            </div>

            {/* Message Body */}
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-supreme-silver block mb-1">
                Customer Message:
              </span>
              <div className="p-3.5 rounded-lg bg-supreme-dark border border-supreme-border text-xs text-supreme-silver whitespace-pre-wrap leading-relaxed">
                {selectedEnquiry.message}
              </div>
            </div>

            {/* Status Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1">
                Enquiry Status
              </label>
              <select
                value={modalStatus}
                onChange={(e) => setModalStatus(e.target.value as any)}
                className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
              >
                <option value="PENDING">PENDING (Action Required)</option>
                <option value="CONTACTED">CONTACTED (Followed up with customer)</option>
                <option value="COMPLETED">COMPLETED (Battery sold / Service done)</option>
                <option value="REJECTED">REJECTED (Spam / Invalid)</option>
              </select>
            </div>

            {/* Admin Notes */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1">
                Internal Admin Notes
              </label>
              <textarea
                rows={2}
                value={adminNotesInput}
                onChange={(e) => setAdminNotesInput(e.target.value)}
                placeholder="Log customer contact notes, battery price quoted, warranty agreed..."
                className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
              />
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-supreme-border">
              <button
                type="button"
                onClick={() => setSelectedEnquiry(null)}
                className="px-4 py-2 rounded-lg text-xs font-bold uppercase bg-supreme-surface text-supreme-silver border border-supreme-border"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleSaveModal}
                disabled={updating}
                className="px-5 py-2 rounded-lg text-xs font-bold uppercase bg-supreme-blue hover:bg-supreme-blue-hover text-white shadow-glow-blue-sm disabled:opacity-50"
              >
                {updating ? 'Saving...' : 'Update Enquiry'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminEnquiries;
