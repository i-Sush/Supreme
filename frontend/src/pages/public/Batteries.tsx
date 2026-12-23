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
  Sparkles,
  RefreshCw,
} from 'lucide-react';
import api from '../../services/api';
import { Product, Brand, Category } from '../../types';
import { IMAGES, getProductImageUrl } from '../../utils/images';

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
    <div className="space-y-0">
      {/* 1. Header Banner - Industrial Dark */}
      <section className="relative py-24 sm:py-28 bg-supreme-dark border-b border-supreme-charcoal-border overflow-hidden">
        <div
          className="absolute inset-0 opacity-15 bg-cover bg-center mix-blend-luminosity filter contrast-125"
          style={{ backgroundImage: `url(${IMAGES.products.default})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-supreme-dark via-supreme-dark/90 to-supreme-dark/70" />
        <div className="absolute inset-0 bg-industrial-grain opacity-40 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm bg-supreme-green/40 border border-supreme-green text-[11px] font-heading uppercase tracking-badge text-supreme-silver">
            <span className="w-1.5 h-1.5 rounded-full bg-supreme-copper animate-pulse" />
            <span>Authorized Dealership • Amaron • Powerzone • Skytech</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-heading font-extrabold uppercase tracking-tight text-supreme-ivory max-w-4xl mx-auto leading-tight">
            Automotive & Industrial Battery Catalogue
          </h1>

          <p className="text-supreme-silver font-sans text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            High-discharge starter batteries engineered for high heat tolerance, severe vibration resistance, and instant cold cranking in all Indian driving conditions.
          </p>
        </div>
      </section>

      {/* 2. Filter Deck & Catalogue Grid - Warm Ivory Background */}
      <section className="section-ivory py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Filter Bar */}
          <div className="bg-white rounded-sm border border-[#D5CDC0] p-6 shadow-sm space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              {/* Search Field */}
              <form onSubmit={handleSearchSubmit} className="md:col-span-6 relative">
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search model, vehicle type, or capacity (e.g. 35AH, Splendor, Scorpio)..."
                  className="w-full pl-10 pr-10 py-3 rounded-sm bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal placeholder:text-supreme-grey text-xs sm:text-sm focus:outline-none focus:border-supreme-copper transition-colors"
                />
                <Search className="w-4 h-4 text-supreme-grey absolute left-3.5 top-3.5" />
                {searchInput && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchInput('');
                      updateFilter('search', '');
                    }}
                    className="absolute right-3.5 top-3.5 text-supreme-grey hover:text-supreme-charcoal"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </form>

              {/* Brand Filter */}
              <div className="md:col-span-3">
                <select
                  value={brandParam}
                  onChange={(e) => updateFilter('brand', e.target.value)}
                  aria-label="Filter by Brand"
                  className="w-full px-3.5 py-3 rounded-sm bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs sm:text-sm focus:outline-none focus:border-supreme-copper"
                >
                  <option value="">All Brands (Amaron, Powerzone, Skytech)</option>
                  {brands.map((b) => (
                    <option key={b.id} value={b.slug}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Category Filter */}
              <div className="md:col-span-3">
                <select
                  value={categoryParam}
                  onChange={(e) => updateFilter('category', e.target.value)}
                  aria-label="Filter by Category"
                  className="w-full px-3.5 py-3 rounded-sm bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs sm:text-sm focus:outline-none focus:border-supreme-copper"
                >
                  <option value="">All Applications (Bikes, Cars, Tractors...)</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Quick Category Chips & Active Reset */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#EAE4D7] text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-heading uppercase tracking-wider text-supreme-grey font-bold mr-1">
                  Applications:
                </span>
                <button
                  onClick={() => updateFilter('category', '')}
                  className={`px-3 py-1.5 rounded-sm text-xs font-heading uppercase tracking-wider transition-all ${!categoryParam
                    ? 'bg-supreme-charcoal text-supreme-ivory font-bold shadow-workshop-sm'
                    : 'bg-[#E5DEC9] text-supreme-charcoal hover:bg-[#D8D0BA]'
                    }`}
                >
                  All
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => updateFilter('category', cat.slug)}
                    className={`px-3 py-1.5 rounded-sm text-xs font-heading uppercase tracking-wider transition-all ${categoryParam === cat.slug
                      ? 'bg-supreme-charcoal text-supreme-ivory font-bold shadow-workshop-sm'
                      : 'bg-[#E5DEC9] text-supreme-charcoal hover:bg-[#D8D0BA]'
                      }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

              {hasActiveFilters && (
                <button
                  onClick={clearAllFilters}
                  className="inline-flex items-center gap-1.5 text-xs font-heading uppercase tracking-wider text-supreme-copper hover:text-supreme-copper-hover font-bold"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Reset All Filters</span>
                </button>
              )}
            </div>
          </div>

          {/* Product Cards Grid */}
          {loading ? (
            <div className="text-center py-24 text-supreme-grey">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-supreme-copper border-r-transparent mb-4" />
              <p className="text-xs font-heading uppercase tracking-wider">Loading Battery Models...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-sm border border-[#D5CDC0] p-8 space-y-4 shadow-sm">
              <Zap className="w-10 h-10 text-supreme-copper mx-auto" />
              <h3 className="font-heading font-bold text-2xl uppercase text-supreme-charcoal">
                No Batteries Found
              </h3>
              <p className="text-xs sm:text-sm text-[#55544E] max-w-md mx-auto">
                We couldn't find any products matching your specific query. Try clearing the filters or contact our Kagal workshop directly.
              </p>
              <div>
                <button
                  onClick={clearAllFilters}
                  className="px-6 py-2.5 bg-supreme-charcoal hover:bg-supreme-copper text-supreme-ivory rounded-sm text-xs font-heading font-bold uppercase tracking-wider transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => {
                const productImg = getProductImageUrl(product.imageUrl, product.category?.slug);
                return (
                  <div
                    key={product.id}
                    className="bg-white rounded-sm border border-[#D5CDC0] overflow-hidden flex flex-col justify-between group hover:border-supreme-copper hover:shadow-workshop transition-all duration-300"
                  >
                    <div>
                      {/* Product Image Stage */}
                      <div className="h-52 overflow-hidden relative bg-supreme-charcoal">
                        <img
                          src={productImg}
                          alt={product.name}
                          className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

                        {/* Brand Badge */}
                        <div className="absolute top-3 left-3">
                          <span className="px-2.5 py-1 rounded-xs bg-supreme-dark/95 backdrop-blur-sm border border-supreme-charcoal-border text-[10px] font-heading font-bold uppercase tracking-wider text-supreme-copper">
                            {product.brand?.name}
                          </span>
                        </div>

                        {/* Stock Tag */}
                        <div className="absolute top-3 right-3">
                          <span
                            className={`px-2 py-0.5 rounded-xs text-[10px] font-heading uppercase tracking-wider ${product.isAvailable
                              ? 'bg-supreme-green/90 text-supreme-ivory border border-supreme-green'
                              : 'bg-supreme-charcoal text-supreme-silver border border-supreme-charcoal-border'
                              }`}
                          >
                            {product.isAvailable ? 'In Stock' : 'Call Workshop'}
                          </span>
                        </div>

                        {/* Category Name */}
                        <div className="absolute bottom-2.5 left-3 text-[10px] font-mono text-supreme-silver/90">
                          {product.category?.name}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-5 space-y-3">
                        <h3 className="font-heading font-bold text-xl uppercase tracking-tight text-supreme-charcoal group-hover:text-supreme-copper transition-colors line-clamp-1">
                          {product.name}
                        </h3>

                        <p className="text-xs font-sans text-[#55544E] line-clamp-2 leading-relaxed">
                          {product.shortDescription || product.description}
                        </p>

                        {/* Specs Grid Plate */}
                        <div className="bg-[#FAF7F0] p-3 rounded-xs border border-[#E5DEC9] text-[11px] font-mono space-y-1.5">
                          <div className="flex justify-between text-[#6B6A64]">
                            <span>CAPACITY:</span>
                            <span className="text-supreme-charcoal font-bold font-sans">
                              {product.capacityAh || 'Standard'}
                            </span>
                          </div>
                          <div className="flex justify-between text-[#6B6A64]">
                            <span>VOLTAGE:</span>
                            <span className="text-supreme-charcoal font-bold font-sans">
                              {product.voltage || '12V'}
                            </span>
                          </div>
                          <div className="flex justify-between text-[#6B6A64]">
                            <span>WARRANTY:</span>
                            <span className="text-supreme-charcoal font-bold font-sans">
                              {product.warrantyMonths ? `${product.warrantyMonths} Months` : 'Factory Standard'}
                            </span>
                          </div>
                        </div>

                        {/* Vehicle Compatibility Preview */}
                        {Array.isArray(product.vehicleCompatibility) &&
                          product.vehicleCompatibility.length > 0 && (
                            <div className="pt-1">
                              <span className="text-[10px] uppercase font-heading tracking-wider text-supreme-grey block mb-1">
                                Fits:
                              </span>
                              <div className="flex flex-wrap gap-1">
                                {product.vehicleCompatibility.slice(0, 2).map((v: string, i: number) => (
                                  <span
                                    key={i}
                                    className="text-[10px] px-2 py-0.5 rounded-xs bg-[#EAE4D7] text-supreme-charcoal border border-[#D5CDC0] truncate max-w-[130px]"
                                  >
                                    {v}
                                  </span>
                                ))}
                                {product.vehicleCompatibility.length > 2 && (
                                  <span className="text-[10px] px-1.5 py-0.5 rounded-xs bg-[#EAE4D7] text-supreme-grey">
                                    +{product.vehicleCompatibility.length - 2}
                                  </span>
                                )}
                              </div>
                            </div>
                          )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="p-5 pt-0 border-t border-[#F0ECE1] mt-3 flex items-center justify-between gap-2">
                      <Link
                        to={`/batteries/${product.slug}`}
                        className="text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal hover:text-supreme-copper transition-colors"
                      >
                        Specs &rarr;
                      </Link>

                      <Link
                        to={`/contact?product=${encodeURIComponent(product.name)}`}
                        className="px-3.5 py-1.5 rounded-xs text-xs font-heading font-bold uppercase tracking-wider bg-supreme-charcoal hover:bg-supreme-copper text-supreme-ivory transition-colors shadow-workshop-sm"
                      >
                        Enquire
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 3. Old Battery Exchange / Scrap Rebate Notice */}
      <section className="py-16 bg-supreme-charcoal border-y border-supreme-charcoal-border text-supreme-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-10 rounded-sm bg-supreme-dark border border-supreme-charcoal-border grid grid-cols-1 md:grid-cols-12 gap-8 items-center shadow-workshop">
            <div className="md:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-heading uppercase tracking-badge text-supreme-copper">
                <RefreshCw className="w-4 h-4" />
                <span>Old Battery Scrap & Exchange Benefit</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-heading font-extrabold uppercase text-supreme-ivory tracking-tight">
                Exchange Your Scrap Battery for an Immediate Cash Discount
              </h3>
              <p className="text-xs sm:text-sm text-supreme-silver leading-relaxed font-sans">
                Bring your old depleted car, bike, tractor, or inverter battery to our Kagal workshop. We weigh and evaluate your scrap unit according to prevailing lead recycling market rates and apply direct discounts toward your brand new Amaron, Powerzone, or Skytech battery.
              </p>
            </div>

            <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-supreme-copper hover:bg-supreme-copper-hover text-supreme-ivory rounded-sm font-heading font-bold uppercase tracking-wider text-xs transition-colors shadow-copper text-center"
              >
                <span>Inquire Scrap Exchange</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Batteries;
