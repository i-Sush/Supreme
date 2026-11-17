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
      <div className="text-center py-24 text-supreme-silver">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-supreme-blue border-r-transparent mb-4" />
        <p className="text-xs uppercase tracking-wider">Loading Dashboard Metrics...</p>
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-extrabold uppercase text-white">
            Workshop Dashboard
          </h1>
          <p className="text-xs text-supreme-grey mt-0.5">
            Real-time database metrics for Supreme Batteries (Kagal, Kolhapur)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/admin/products/create"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider bg-supreme-blue hover:bg-supreme-blue-hover text-white transition-all shadow-glow-blue-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Product</span>
          </Link>
          <Link
            to="/admin/enquiries"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider bg-supreme-surface hover:bg-supreme-border text-white border border-supreme-border transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Manage Enquiries</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Products */}
        <div className="bg-supreme-charcoal border border-supreme-border rounded-xl p-5 space-y-2">
          <div className="flex items-center justify-between text-supreme-grey">
            <span className="text-xs font-bold uppercase tracking-wider">Total Products</span>
            <Package className="w-5 h-5 text-supreme-blue" />
          </div>
          <div className="text-3xl font-heading font-bold text-white">
            {counts.totalProducts}
          </div>
          <Link
            to="/admin/products"
            className="text-[11px] text-supreme-blue hover:underline flex items-center gap-1"
          >
            <span>View Catalogue</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {/* Total Services */}
        <div className="bg-supreme-charcoal border border-supreme-border rounded-xl p-5 space-y-2">
          <div className="flex items-center justify-between text-supreme-grey">
            <span className="text-xs font-bold uppercase tracking-wider">Workshop Services</span>
            <Wrench className="w-5 h-5 text-supreme-blue" />
          </div>
          <div className="text-3xl font-heading font-bold text-white">
            {counts.totalServices}
          </div>
          <Link
            to="/admin/services"
            className="text-[11px] text-supreme-blue hover:underline flex items-center gap-1"
          >
            <span>Manage Services</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {/* Total Enquiries */}
        <div className="bg-supreme-charcoal border border-supreme-border rounded-xl p-5 space-y-2">
          <div className="flex items-center justify-between text-supreme-grey">
            <span className="text-xs font-bold uppercase tracking-wider">Total Enquiries</span>
            <Mail className="w-5 h-5 text-supreme-blue" />
          </div>
          <div className="text-3xl font-heading font-bold text-white">
            {counts.totalEnquiries}
          </div>
          <Link
            to="/admin/enquiries"
            className="text-[11px] text-supreme-blue hover:underline flex items-center gap-1"
          >
            <span>All Messages</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {/* Pending Enquiries */}
        <div className="bg-supreme-charcoal border border-supreme-border rounded-xl p-5 space-y-2">
          <div className="flex items-center justify-between text-supreme-grey">
            <span className="text-xs font-bold uppercase tracking-wider">Pending Action</span>
            <Clock className="w-5 h-5 text-amber-400" />
          </div>
          <div className="text-3xl font-heading font-bold text-amber-400">
            {counts.pendingEnquiries}
          </div>
          <Link
            to="/admin/enquiries?status=PENDING"
            className="text-[11px] text-amber-400 hover:underline flex items-center gap-1"
          >
            <span>Respond Now</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* Tables Row: Recent Enquiries & Recent Products */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Recent Enquiries */}
        <div className="lg:col-span-7 bg-supreme-charcoal border border-supreme-border rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-supreme-border pb-3">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-supreme-blue" />
              <h2 className="font-heading font-bold text-lg uppercase tracking-wider text-white">
                Recent Customer Enquiries
              </h2>
            </div>
            <Link
              to="/admin/enquiries"
              className="text-xs font-semibold text-supreme-blue hover:underline"
            >
              View All
            </Link>
          </div>

          {!stats?.recentEnquiries || stats.recentEnquiries.length === 0 ? (
            <p className="text-xs text-supreme-grey py-8 text-center">
              No customer enquiries received yet.
            </p>
          ) : (
            <div className="divide-y divide-supreme-border/60">
              {stats.recentEnquiries.map((enq) => (
                <div key={enq.id} className="py-3.5 flex items-start justify-between gap-4">
                  <div className="space-y-1 truncate">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-white truncate">
                        {enq.customerName}
                      </span>
                      <span className="text-[11px] text-supreme-grey font-mono">{enq.phone}</span>
                    </div>
                    <p className="text-[11px] text-supreme-silver line-clamp-1">{enq.message}</p>
                    {enq.serviceInterested && (
                      <span className="inline-block text-[10px] bg-supreme-surface px-2 py-0.5 rounded text-supreme-blue border border-supreme-border">
                        {enq.serviceInterested}
                      </span>
                    )}
                  </div>

                  <div className="flex-shrink-0 flex flex-col items-end gap-1.5">
                    <select
                      value={enq.status}
                      onChange={(e) => handleQuickStatusChange(enq.id, e.target.value)}
                      className={`text-[10px] font-bold uppercase rounded px-2 py-1 bg-supreme-surface border border-supreme-border cursor-pointer ${
                        enq.status === 'PENDING'
                          ? 'text-amber-400'
                          : enq.status === 'CONTACTED'
                          ? 'text-supreme-blue'
                          : enq.status === 'COMPLETED'
                          ? 'text-emerald-400'
                          : 'text-rose-400'
                      }`}
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="CONTACTED">CONTACTED</option>
                      <option value="COMPLETED">COMPLETED</option>
                      <option value="REJECTED">REJECTED</option>
                    </select>

                    <span className="text-[9px] text-supreme-muted">
                      {new Date(enq.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Recent Products */}
        <div className="lg:col-span-5 bg-supreme-charcoal border border-supreme-border rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-supreme-border pb-3">
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-supreme-blue" />
              <h2 className="font-heading font-bold text-lg uppercase tracking-wider text-white">
                Recently Added Products
              </h2>
            </div>
            <Link
              to="/admin/products"
              className="text-xs font-semibold text-supreme-blue hover:underline"
            >
              View All
            </Link>
          </div>

          {!stats?.recentProducts || stats.recentProducts.length === 0 ? (
            <p className="text-xs text-supreme-grey py-8 text-center">No products added yet.</p>
          ) : (
            <div className="divide-y divide-supreme-border/60">
              {stats.recentProducts.map((prod) => (
                <div key={prod.id} className="py-3 flex items-center justify-between">
                  <div className="truncate pr-2">
                    <h4 className="text-xs font-bold text-white truncate">{prod.name}</h4>
                    <span className="text-[10px] text-supreme-grey">
                      {prod.brand?.name} &bull; {prod.category?.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span
                      className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase ${
                        prod.isAvailable
                          ? 'bg-emerald-500/10 text-emerald-400'
                          : 'bg-amber-500/10 text-amber-400'
                      }`}
                    >
                      {prod.isAvailable ? 'In Stock' : 'Out of Stock'}
                    </span>
                    <Link
                      to={`/admin/products/edit/${prod.id}`}
                      className="text-xs text-supreme-blue hover:underline font-semibold"
                    >
                      Edit
                    </Link>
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
