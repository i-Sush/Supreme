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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D5CDC0] pb-6">
        <div>
          <span className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper block">
            Inventory & Models
          </span>
          <h1 className="text-3xl font-heading font-extrabold uppercase text-supreme-charcoal tracking-tight">
            Battery Product Management
          </h1>
          <p className="text-xs text-supreme-grey mt-0.5 font-sans">
            Manage authorized battery specifications, vehicle compatibility, and stock statuses.
          </p>
        </div>

        <Link
          to="/admin/products/create"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xs text-xs font-heading font-bold uppercase tracking-wider bg-supreme-copper hover:bg-supreme-copper-hover text-supreme-ivory transition-colors shadow-copper"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Battery</span>
        </Link>
      </div>

      {actionError && (
        <div className="p-3.5 rounded-xs bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{actionError}</span>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="bg-white border border-[#D5CDC0] rounded-sm p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center shadow-sm">
        <form onSubmit={handleSearchSubmit} className="md:col-span-6 relative">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by battery name or slug..."
            className="w-full pl-9 pr-4 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs placeholder:text-supreme-grey focus:outline-none focus:border-supreme-copper"
          />
          <Search className="w-4 h-4 text-supreme-grey absolute left-3 top-2.5" />
        </form>

        <div className="md:col-span-3">
          <select
            value={brandId}
            onChange={(e) => setBrandId(e.target.value)}
            aria-label="Filter by Brand"
            className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper"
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
            aria-label="Filter by Category"
            className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper"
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
      <div className="bg-white border border-[#D5CDC0] rounded-sm overflow-hidden shadow-sm">
        {loading ? (
          <div className="text-center py-20 text-supreme-grey text-xs font-heading uppercase tracking-wider">
            Loading products...
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-16 text-supreme-grey text-xs font-sans">
            No products match the filter criteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF7F0] text-supreme-grey uppercase font-heading tracking-wider border-b border-[#D5CDC0]">
                <tr>
                  <th className="py-3 px-4">Battery Name</th>
                  <th className="py-3 px-4">Brand</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Capacity / Voltage</th>
                  <th className="py-3 px-4">Stock Status</th>
                  <th className="py-3 px-4">Website Live</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE4D7]">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-[#FAF7F0]/80 transition-colors">
                    <td className="py-3.5 px-4">
                      <div>
                        <span className="font-heading font-bold text-sm text-supreme-charcoal block">{p.name}</span>
                        <span className="text-[10px] text-supreme-grey font-mono">{p.slug}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-heading font-bold uppercase text-supreme-copper">
                      {p.brand?.name}
                    </td>
                    <td className="py-3.5 px-4 text-supreme-charcoal font-sans">
                      {p.category?.name}
                    </td>
                    <td className="py-3.5 px-4 text-supreme-grey font-mono">
                      {p.capacityAh || '-'} &bull; {p.voltage || '12V'}
                    </td>
                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => handleToggleStock(p)}
                        className={`px-2 py-0.5 rounded-xs text-[10px] font-heading font-bold uppercase transition-colors ${p.isAvailable
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-300'
                            : 'bg-amber-50 text-amber-700 border border-amber-300'
                          }`}
                      >
                        {p.isAvailable ? 'In Stock' : 'Out of Stock'}
                      </button>
                    </td>
                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => handleTogglePublish(p)}
                        className={`px-2 py-0.5 rounded-xs text-[10px] font-heading font-bold uppercase transition-colors ${p.isPublished
                            ? 'bg-supreme-green/20 text-supreme-green border border-supreme-green/40'
                            : 'bg-gray-100 text-gray-500 border border-gray-200'
                          }`}
                      >
                        {p.isPublished ? 'Live' : 'Draft'}
                      </button>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          to={`/batteries/${p.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-xs hover:bg-[#EAE4D7] text-supreme-grey hover:text-supreme-charcoal"
                          title="View on Public Site"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                        <Link
                          to={`/admin/products/edit/${p.id}`}
                          className="p-1.5 rounded-xs hover:bg-[#EAE4D7] text-supreme-copper"
                          title="Edit Battery"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </Link>
                        <button
                          onClick={() => handleDelete(p.id, p.name)}
                          className="p-1.5 rounded-xs hover:bg-red-50 text-red-600"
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
