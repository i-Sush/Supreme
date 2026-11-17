import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Search,
  Filter,
  Zap,
  ShieldCheck,
  Check,
  ArrowRight,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import api from '../../services/api';
import { Product, Brand, Category } from '../../types';

export const Batteries: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters from query params
  const brandParam = searchParams.get('brand') || '';
  const categoryParam = searchParams.get('category') || '';
  const searchParam = searchParams.get('search') || '';
  const availableParam = searchParams.get('available') || '';

  const [searchInput, setSearchInput] = useState(searchParam);

  // Fetch filter options once
  useEffect(() => {
    const fetchFilters = async () => {
      try {
        const [brandsRes, categoriesRes] = await Promise.all([
          api.get('/brands'),
          api.get('/categories'),
        ]);
        if (brandsRes.data.success) setBrands(brandsRes.data.data || []);
        if (categoriesRes.data.success) setCategories(categoriesRes.data.data || []);
      } catch (err) {
        console.error('Failed to load filter options:', err);
      }
    };
    fetchFilters();
  }, []);

  // Fetch products whenever filters change
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (brandParam) params.set('brand', brandParam);
        if (categoryParam) params.set('category', categoryParam);
        if (searchParam) params.set('search', searchParam);
        if (availableParam) params.set('available', availableParam);

        const res = await api.get(`/products?${params.toString()}`);
        if (res.data.success) {
          setProducts(res.data.data.products || []);
        }
      } catch (err) {
        console.error('Failed to load products:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [brandParam, categoryParam, searchParam, availableParam]);

  const updateFilter = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (!value) {
      newParams.delete(key);
    } else {
      newParams.set(key, value);
    }
    setSearchParams(newParams);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateFilter('search', searchInput);
  };

  const clearAllFilters = () => {
    setSearchInput('');
    setSearchParams(new URLSearchParams());
  };

  const hasActiveFilters = brandParam || categoryParam || searchParam || availableParam;

  return (
    <div className="space-y-12 pb-20">
      {/* Header */}
      <section className="relative py-16 bg-supreme-charcoal border-b border-supreme-border overflow-hidden">
        <div className="absolute inset-0 bg-automotive-grid opacity-20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-supreme-blue">
            Genuine Power Units
          </span>
          <h1 className="text-4xl sm:text-5xl font-heading font-extrabold uppercase text-white mt-2">
            Automotive Battery Catalogue
          </h1>
          <p className="text-supreme-silver text-sm sm:text-base max-w-2xl mx-auto mt-3">
            Explore authorized Amaron, Powerzone, and Skytech batteries designed for high endurance, vibration tolerance, and quick cold starts.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search & Filter Bar */}
        <div className="bg-supreme-charcoal border border-supreme-border rounded-xl p-4 sm:p-6 mb-8 shadow-automotive space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            {/* Search Input */}
            <form onSubmit={handleSearchSubmit} className="md:col-span-6 relative">
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search battery model, capacity, or vehicle compatibility..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-supreme-surface border border-supreme-border text-white placeholder-supreme-grey text-xs sm:text-sm focus:outline-none focus:border-supreme-blue transition-colors"
              />
              <Search className="w-4 h-4 text-supreme-grey absolute left-3.5 top-3" />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput('');
                    updateFilter('search', '');
                  }}
                  className="absolute right-3 top-3 text-supreme-grey hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </form>

            {/* Brand Dropdown Filter */}
            <div className="md:col-span-3">
              <select
                value={brandParam}
                onChange={(e) => updateFilter('brand', e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs sm:text-sm focus:outline-none focus:border-supreme-blue"
              >
                <option value="">All Brands</option>
                {brands.map((b) => (
                  <option key={b.id} value={b.slug}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Category Dropdown Filter */}
            <div className="md:col-span-3">
              <select
                value={categoryParam}
                onChange={(e) => updateFilter('category', e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs sm:text-sm focus:outline-none focus:border-supreme-blue"
              >
                <option value="">All Categories</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Quick Category Chips & Reset */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-supreme-border/50 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-supreme-grey uppercase tracking-wider font-semibold mr-1">
                Categories:
              </span>
              <button
                onClick={() => updateFilter('category', '')}
                className={`px-3 py-1 rounded text-xs font-semibold ${
                  !categoryParam
                    ? 'bg-supreme-blue text-white'
                    : 'bg-supreme-surface text-supreme-silver hover:bg-supreme-border'
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => updateFilter('category', cat.slug)}
                  className={`px-3 py-1 rounded text-xs font-semibold ${
                    categoryParam === cat.slug
                      ? 'bg-supreme-blue text-white'
                      : 'bg-supreme-surface text-supreme-silver hover:bg-supreme-border'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {hasActiveFilters && (
              <button
                onClick={clearAllFilters}
                className="text-xs text-supreme-blue hover:underline font-semibold flex items-center gap-1"
              >
                <X className="w-3.5 h-3.5" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Product Cards Grid */}
        {loading ? (
          <div className="text-center py-24 text-supreme-silver">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-supreme-blue border-r-transparent mb-4" />
            <p className="text-xs uppercase tracking-wider">Loading Battery Models...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 bg-supreme-charcoal rounded-xl border border-supreme-border p-8">
            <Zap className="w-10 h-10 text-supreme-grey mx-auto mb-3" />
            <h3 className="font-heading font-bold text-xl text-white">No Batteries Found</h3>
            <p className="text-supreme-silver text-xs max-w-md mx-auto mt-1 mb-6">
              We couldn't find any products matching your selected search or filter criteria.
            </p>
            <button
              onClick={clearAllFilters}
              className="px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider bg-supreme-blue text-white"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-supreme-charcoal border border-supreme-border rounded-xl p-5 flex flex-col justify-between hover:border-supreme-blue/50 transition-all hover:-translate-y-1 shadow-sm"
              >
                <div>
                  {/* Top Status & Brand Badge */}
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="font-bold text-supreme-blue uppercase tracking-wider">
                      {product.brand?.name}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                        product.isAvailable
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      }`}
                    >
                      {product.isAvailable ? 'In Stock' : 'Call to Order'}
                    </span>
                  </div>

                  {/* Product Title */}
                  <h3 className="font-heading font-bold text-lg text-white mb-1 line-clamp-1">
                    {product.name}
                  </h3>

                  {/* Category Pill */}
                  <span className="inline-block text-[10px] font-mono uppercase text-supreme-grey mb-3">
                    {product.category?.name}
                  </span>

                  {/* Description */}
                  <p className="text-supreme-silver text-xs line-clamp-2 mb-4 leading-relaxed">
                    {product.shortDescription || product.description}
                  </p>

                  {/* Quick Specs */}
                  <div className="bg-supreme-surface p-3 rounded-lg border border-supreme-border text-[11px] space-y-1.5 mb-4">
                    <div className="flex justify-between text-supreme-grey">
                      <span>Capacity:</span>
                      <span className="text-white font-medium">{product.capacityAh || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between text-supreme-grey">
                      <span>Voltage:</span>
                      <span className="text-white font-medium">{product.voltage || '12V'}</span>
                    </div>
                    <div className="flex justify-between text-supreme-grey">
                      <span>Warranty:</span>
                      <span className="text-white font-medium">
                        {product.warrantyMonths ? `${product.warrantyMonths} Months` : 'Standard'}
                      </span>
                    </div>
                  </div>

                  {/* Vehicle Compatibility Preview (if available) */}
                  {Array.isArray(product.vehicleCompatibility) &&
                    product.vehicleCompatibility.length > 0 && (
                      <div className="mb-4">
                        <span className="text-[10px] uppercase font-bold text-supreme-grey block mb-1">
                          Compatible With:
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {product.vehicleCompatibility.slice(0, 2).map((v: string, i: number) => (
                            <span
                              key={i}
                              className="text-[10px] px-2 py-0.5 rounded bg-supreme-dark text-supreme-silver border border-supreme-border truncate max-w-[150px]"
                            >
                              {v}
                            </span>
                          ))}
                          {product.vehicleCompatibility.length > 2 && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-supreme-dark text-supreme-grey">
                              +{product.vehicleCompatibility.length - 2} more
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                </div>

                {/* Bottom Actions */}
                <div className="pt-3 border-t border-supreme-border/60 flex items-center justify-between gap-2">
                  <Link
                    to={`/batteries/${product.slug}`}
                    className="text-xs font-bold uppercase tracking-wider text-white hover:text-supreme-blue transition-colors"
                  >
                    Details &rarr;
                  </Link>

                  <Link
                    to={`/contact?product=${encodeURIComponent(product.name)}`}
                    className="px-3.5 py-1.5 rounded text-xs font-bold uppercase tracking-wider bg-supreme-blue hover:bg-supreme-blue-hover text-white transition-colors"
                  >
                    Enquire
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Batteries;
