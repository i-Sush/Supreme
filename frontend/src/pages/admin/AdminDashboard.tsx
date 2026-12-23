import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  Wrench,
  Mail,
  Clock,
  Tag,
  Layers,
  ArrowRight,
  Plus,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import api from '../../services/api';
import { DashboardStats, Enquiry } from '../../types';

export const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const res = await api.get('/admin/dashboard');
      if (res.data.success) {
        setStats(res.data.data);
      }
    } catch (err) {
      console.error('Failed to load dashboard stats:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleQuickStatusChange = async (enquiryId: string, newStatus: string) => {
    try {
      await api.patch(`/admin/enquiries/${enquiryId}`, { status: newStatus });
      fetchStats();
    } catch (err) {
      console.error('Failed to update enquiry status:', err);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-24 text-supreme-grey">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-supreme-copper border-r-transparent mb-4" />
        <p className="text-xs font-heading uppercase tracking-wider text-supreme-charcoal">
          Loading Workshop Metrics...
        </p>
      </div>
    );
  }

  const counts = stats?.counts || {
    totalProducts: 0,
    totalServices: 0,
    totalEnquiries: 0,
    pendingEnquiries: 0,
    totalBrands: 0,
    totalCategories: 0,
  };

  return (
    <div className="space-y-8">
      {/* Page Title & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D5CDC0] pb-6">
        <div>
          <span className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper block">
            Kagal Workshop Dispatch
          </span>
          <h1 className="text-3xl font-heading font-extrabold uppercase text-supreme-charcoal tracking-tight">
            Administrative Control Center
          </h1>
          <p className="text-xs text-supreme-grey mt-0.5 font-sans">
            Inventory, workshop services, brand relations, and customer enquiries management.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/admin/products/create"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xs text-xs font-heading font-bold uppercase tracking-wider bg-supreme-copper hover:bg-supreme-copper-hover text-supreme-ivory transition-colors shadow-copper"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add New Battery</span>
          </Link>
          <Link
            to="/admin/enquiries"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xs text-xs font-heading font-bold uppercase tracking-wider bg-white hover:bg-[#FAF7F0] text-supreme-charcoal border border-[#D5CDC0] transition-colors shadow-sm"
          >
            <Mail className="w-3.5 h-3.5 text-supreme-copper" />
            <span>Manage Enquiries</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Products */}
        <div className="bg-white border border-[#D5CDC0] rounded-sm p-5 space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-supreme-grey">
            <span className="text-xs font-heading font-bold uppercase tracking-wider">Batteries in Stock</span>
            <Package className="w-5 h-5 text-supreme-copper" />
          </div>
          <div className="text-3xl font-heading font-extrabold text-supreme-charcoal">
            {counts.totalProducts}
          </div>
          <Link
            to="/admin/products"
            className="text-[11px] font-heading font-bold uppercase tracking-wider text-supreme-copper hover:underline flex items-center gap-1"
          >
            <span>View Catalogue</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {/* Total Services */}
        <div className="bg-white border border-[#D5CDC0] rounded-sm p-5 space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-supreme-grey">
            <span className="text-xs font-heading font-bold uppercase tracking-wider">Active Services</span>
            <Wrench className="w-5 h-5 text-supreme-copper" />
          </div>
          <div className="text-3xl font-heading font-extrabold text-supreme-charcoal">
            {counts.totalServices}
          </div>
          <Link
            to="/admin/services"
            className="text-[11px] font-heading font-bold uppercase tracking-wider text-supreme-copper hover:underline flex items-center gap-1"
          >
            <span>Manage Services</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {/* Total Enquiries */}
        <div className="bg-white border border-[#D5CDC0] rounded-sm p-5 space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-supreme-grey">
            <span className="text-xs font-heading font-bold uppercase tracking-wider">Logged Enquiries</span>
            <Mail className="w-5 h-5 text-supreme-copper" />
          </div>
          <div className="text-3xl font-heading font-extrabold text-supreme-charcoal">
            {counts.totalEnquiries}
          </div>
          <Link
            to="/admin/enquiries"
            className="text-[11px] font-heading font-bold uppercase tracking-wider text-supreme-copper hover:underline flex items-center gap-1"
          >
            <span>All Requests</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {/* Pending Enquiries */}
        <div className="bg-white border border-[#D5CDC0] rounded-sm p-5 space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-supreme-grey">
            <span className="text-xs font-heading font-bold uppercase tracking-wider">Awaiting Call</span>
            <Clock className="w-5 h-5 text-amber-600" />
          </div>
          <div className="text-3xl font-heading font-extrabold text-amber-600">
            {counts.pendingEnquiries}
          </div>
          <Link
            to="/admin/enquiries?status=PENDING"
            className="text-[11px] font-heading font-bold uppercase tracking-wider text-amber-700 hover:underline flex items-center gap-1"
          >
            <span>Respond Now</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* Tables Row: Recent Enquiries & Recent Products */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Recent Enquiries */}
        <div className="lg:col-span-7 bg-white border border-[#D5CDC0] rounded-sm p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#EAE4D7] pb-3">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-supreme-copper" />
              <h2 className="font-heading font-bold text-lg uppercase tracking-wider text-supreme-charcoal">
                Recent Customer Inquiries
              </h2>
            </div>
            <Link
              to="/admin/enquiries"
              className="text-xs font-heading font-bold uppercase tracking-wider text-supreme-copper hover:underline"
            >
              View All
            </Link>
          </div>

          {!stats?.recentEnquiries || stats.recentEnquiries.length === 0 ? (
            <p className="text-xs text-supreme-grey py-8 text-center font-sans">
              No customer inquiries logged in system yet.
            </p>
          ) : (
            <div className="divide-y divide-[#EAE4D7]">
              {stats.recentEnquiries.map((enq) => (
                <div key={enq.id} className="py-3.5 flex items-start justify-between gap-4">
                  <div className="space-y-1 truncate">
                    <div className="flex items-center gap-2">
                      <span className="font-heading font-bold text-sm text-supreme-charcoal truncate">
                        {enq.customerName}
                      </span>
                      <span className="text-[11px] text-supreme-grey font-mono">{enq.phone}</span>
                    </div>
                    <p className="text-xs text-[#55544E] line-clamp-1 font-sans">{enq.message}</p>
                    {enq.serviceInterested && (
                      <span className="inline-block text-[10px] bg-[#FAF7F0] px-2 py-0.5 rounded-xs text-supreme-charcoal border border-[#D5CDC0] font-mono">
                        {enq.serviceInterested}
                      </span>
                    )}
                  </div>

                  <div className="flex-shrink-0 flex flex-col items-end gap-1.5">
                    <select
                      value={enq.status}
                      onChange={(e) => handleQuickStatusChange(enq.id, e.target.value)}
                      aria-label="Enquiry status"
                      className={`text-[10px] font-heading font-bold uppercase rounded-xs px-2 py-1 border cursor-pointer ${
                        enq.status === 'PENDING'
                          ? 'bg-amber-50 text-amber-700 border-amber-300'
                          : enq.status === 'CONTACTED'
                          ? 'bg-sky-50 text-sky-700 border-sky-300'
                          : enq.status === 'COMPLETED'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                          : 'bg-rose-50 text-rose-700 border-rose-300'
                      }`}
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="CONTACTED">CONTACTED</option>
                      <option value="COMPLETED">COMPLETED</option>
                      <option value="REJECTED">REJECTED</option>
                    </select>

                    <span className="text-[10px] font-mono text-supreme-grey">
                      {new Date(enq.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Recent Products */}
        <div className="lg:col-span-5 bg-white border border-[#D5CDC0] rounded-sm p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#EAE4D7] pb-3">
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-supreme-copper" />
              <h2 className="font-heading font-bold text-lg uppercase tracking-wider text-supreme-charcoal">
                Recently Added Batteries
              </h2>
            </div>
            <Link
              to="/admin/products"
              className="text-xs font-heading font-bold uppercase tracking-wider text-supreme-copper hover:underline"
            >
              Catalogue
            </Link>
          </div>

          {!stats?.recentProducts || stats.recentProducts.length === 0 ? (
            <p className="text-xs text-supreme-grey py-8 text-center font-sans">
              No batteries in database yet.
            </p>
          ) : (
            <div className="divide-y divide-[#EAE4D7]">
              {stats.recentProducts.map((prod) => (
                <div key={prod.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="truncate">
                    <span className="font-heading font-bold text-sm text-supreme-charcoal block truncate">
                      {prod.name}
                    </span>
                    <span className="text-[10px] font-mono text-supreme-grey">
                      {prod.brand?.name} &bull; {prod.category?.name}
                    </span>
                  </div>

                  <div className="flex-shrink-0 text-right">
                    <span className="text-xs font-mono font-bold text-supreme-charcoal block">
                      {prod.capacityAh || '12V'}
                    </span>
                    <span
                      className={`text-[9px] font-heading uppercase px-1.5 py-0.5 rounded-xs ${
                        prod.isAvailable
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {prod.isAvailable ? 'In Stock' : 'Order'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
