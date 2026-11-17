import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Search,
  Edit,
  Trash2,
  CheckCircle2,
  XCircle,
  ExternalLink,
  Tag,
  Layers,
  AlertCircle,
} from 'lucide-react';
import api from '../../services/api';
import { Product, Brand, Category } from '../../types';

export const AdminProducts: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [brandId, setBrandId] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [actionError, setActionError] = useState<string | null>(null);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set('search', search);
      if (brandId) params.set('brandId', brandId);
      if (categoryId) params.set('categoryId', categoryId);

      const res = await api.get(`/admin/products?${params.toString()}`);
      if (res.data.success) {
        setProducts(res.data.data.products || []);
      }
    } catch (err: any) {
      console.error('Failed to load admin products:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Fetch filter options
    api.get('/brands').then((res) => {
      if (res.data.success) setBrands(res.data.data || []);
    });
    api.get('/categories').then((res) => {
      if (res.data.success) setCategories(res.data.data || []);
    });
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [brandId, categoryId]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchProducts();
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) {
      return;
    }
    setActionError(null);
    try {
      const res = await api.delete(`/admin/products/${id}`);
      if (res.data.success) {
        setProducts(products.filter((p) => p.id !== id));
      }
    } catch (err: any) {
      setActionError(err.response?.data?.message || 'Failed to delete product.');
    }
  };

  const handleTogglePublish = async (product: Product) => {
    try {
      const res = await api.put(`/admin/products/${product.id}`, {
        isPublished: !product.isPublished,
      });
      if (res.data.success) {
        setProducts(
          products.map((p) => (p.id === product.id ? { ...p, isPublished: !p.isPublished } : p))
        );
      }
    } catch (err) {
      console.error('Failed to update published status:', err);
    }
  };

  const handleToggleStock = async (product: Product) => {
    try {
      const res = await api.put(`/admin/products/${product.id}`, {
        isAvailable: !product.isAvailable,
      });
      if (res.data.success) {
        setProducts(
          products.map((p) => (p.id === product.id ? { ...p, isAvailable: !p.isAvailable } : p))
        );
      }
    } catch (err) {
      console.error('Failed to update stock status:', err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-extrabold uppercase text-white">
            Product Management
          </h1>
          <p className="text-xs text-supreme-grey mt-0.5">
            Manage battery catalogue, specifications, vehicle compatibility & stock status
          </p>
        </div>

        <Link
          to="/admin/products/create"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-supreme-blue hover:bg-supreme-blue-hover text-white transition-all shadow-glow-blue-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Battery</span>
        </Link>
      </div>

      {actionError && (
        <div className="p-3.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{actionError}</span>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="bg-supreme-charcoal border border-supreme-border rounded-xl p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        <form onSubmit={handleSearchSubmit} className="md:col-span-6 relative">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by battery name or slug..."
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs placeholder-supreme-grey focus:outline-none focus:border-supreme-blue"
          />
          <Search className="w-4 h-4 text-supreme-grey absolute left-3 top-2.5" />
        </form>

        <div className="md:col-span-3">
          <select
            value={brandId}
            onChange={(e) => setBrandId(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
          >
            <option value="">All Brands</option>
            {brands.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3">
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-supreme-charcoal border border-supreme-border rounded-xl overflow-hidden shadow-automotive">
        {loading ? (
          <div className="text-center py-20 text-supreme-silver text-xs uppercase tracking-wider">
            Loading products...
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-16 text-supreme-grey text-xs">
            No products match the filter criteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-supreme-surface text-supreme-grey uppercase font-mono tracking-wider border-b border-supreme-border">
                <tr>
                  <th className="py-3 px-4">Battery Name</th>
                  <th className="py-3 px-4">Brand</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Capacity / Voltage</th>
                  <th className="py-3 px-4">Availability</th>
                  <th className="py-3 px-4">Published</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-supreme-border/60">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-supreme-surface/50 transition-colors">
                    <td className="py-3.5 px-4">
                      <div>
                        <span className="font-bold text-white block">{p.name}</span>
                        <span className="text-[10px] text-supreme-muted font-mono">{p.slug}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-supreme-blue">
                      {p.brand?.name}
                    </td>
                    <td className="py-3.5 px-4 text-supreme-silver">
                      {p.category?.name}
                    </td>
                    <td className="py-3.5 px-4 text-supreme-silver">
                      {p.capacityAh || '-'} &bull; {p.voltage || '12V'}
                    </td>
                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => handleToggleStock(p)}
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase transition-colors ${
                          p.isAvailable
                            ? 'bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25'
                            : 'bg-amber-500/15 text-amber-400 hover:bg-amber-500/25'
                        }`}
                      >
                        {p.isAvailable ? 'In Stock' : 'Out of Stock'}
                      </button>
                    </td>
                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => handleTogglePublish(p)}
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase transition-colors ${
                          p.isPublished
                            ? 'bg-supreme-blue/15 text-supreme-blue hover:bg-supreme-blue/25'
                            : 'bg-supreme-muted/20 text-supreme-muted hover:bg-supreme-muted/30'
                        }`}
                      >
                        {p.isPublished ? 'Live' : 'Draft'}
                      </button>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/batteries/${p.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded hover:bg-supreme-surface text-supreme-grey hover:text-white"
                          title="View on Public Site"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                        <Link
                          to={`/admin/products/edit/${p.id}`}
                          className="p-1.5 rounded hover:bg-supreme-surface text-supreme-blue"
                          title="Edit Battery"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </Link>
                        <button
                          onClick={() => handleDelete(p.id, p.name)}
                          className="p-1.5 rounded hover:bg-rose-500/20 text-rose-400"
                          title="Delete Battery"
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
    </div>
  );
};

export default AdminProducts;
