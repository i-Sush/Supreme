import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ShieldCheck,
  Zap,
  CheckCircle2,
  ArrowLeft,
  ChevronRight,
  Phone,
  MessageSquare,
  Wrench,
  Clock,
  Car,
  Sparkles,
  RefreshCw,
  Check,
} from 'lucide-react';
import api from '../../services/api';
import { Product } from '../../types';
import { useSettings } from '../../context/SettingsContext';
import { IMAGES, getProductImageUrl } from '../../utils/images';

export const ProductDetails: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { settings } = useSettings();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get(`/products/${slug}`);
        if (res.data.success) {
          setProduct(res.data.data.product);
          setRelatedProducts(res.data.data.relatedProducts || []);
        } else {
          setError('Product not found.');
        }
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to load product details.');
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchProduct();
    }
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-supreme-grey bg-supreme-dark">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-supreme-copper border-r-transparent mb-4" />
        <p className="text-xs font-heading uppercase tracking-wider text-supreme-silver">Loading Battery Specification...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-xl mx-auto my-20 p-8 bg-white border border-[#D5CDC0] rounded-sm text-center space-y-4 shadow-sm">
        <h2 className="text-2xl font-heading font-extrabold uppercase text-supreme-charcoal">
          Battery Model Not Found
        </h2>
        <p className="text-xs sm:text-sm text-[#55544E]">
          {error || "The battery model you are looking for is either unpublished or doesn't exist."}
        </p>
        <Link
          to="/batteries"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm text-xs font-heading font-bold uppercase tracking-wider bg-supreme-charcoal hover:bg-supreme-copper text-supreme-ivory transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Battery Catalogue</span>
        </Link>
      </div>
    );
  }

  const isWhatsappActive =
    settings.is_whatsapp_enabled === 'true' &&
    !!settings.whatsapp_number &&
    settings.whatsapp_number.trim() !== '';

  const whatsappCleanNumber = (settings.whatsapp_number || '').replace(/[^0-9]/g, '');
  const specs = (product.specifications as Record<string, any>) || {};
  const productImg = getProductImageUrl(product.imageUrl, product.category?.slug);

  return (
    <div className="space-y-0">
      {/* 1. Breadcrumb Bar - Dark Industrial Strip */}
      <section className="bg-supreme-dark border-b border-supreme-charcoal-border py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs font-mono text-supreme-grey">
            <Link to="/" className="hover:text-supreme-copper transition-colors">
              HOME
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-supreme-charcoal-border" />
            <Link to="/batteries" className="hover:text-supreme-copper transition-colors">
              CATALOGUE
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-supreme-charcoal-border" />
            <span className="text-supreme-copper font-medium truncate max-w-xs">{product.name}</span>
          </nav>
        </div>
      </section>

      {/* 2. Main Product Showcase - Warm Ivory Section */}
      <section className="section-ivory py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left: Product Visual Card */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative rounded-sm overflow-hidden border border-[#D5CDC0] bg-supreme-charcoal shadow-workshop group">
                <div className="h-[400px] overflow-hidden relative">
                  <img
                    src={productImg}
                    alt={product.name}
                    className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

                  {/* Brand & Stock Stamps */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    <span className="px-3 py-1 rounded-xs bg-supreme-dark/95 backdrop-blur-sm border border-supreme-charcoal-border text-[11px] font-heading font-bold uppercase tracking-badge text-supreme-copper">
                      {product.brand?.name}
                    </span>
                  </div>

                  <div className="absolute top-4 right-4">
                    <span
                      className={`px-3 py-1 rounded-xs text-[10px] font-heading uppercase tracking-wider ${
                        product.isAvailable
                          ? 'bg-supreme-green/90 text-supreme-ivory border border-supreme-green'
                          : 'bg-supreme-charcoal text-supreme-silver border border-supreme-charcoal-border'
                      }`}
                    >
                      {product.isAvailable ? 'In Stock • Kagal' : 'Workshop Pre-Order'}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 p-3 bg-supreme-dark/90 backdrop-blur-sm border border-supreme-charcoal-border rounded-xs flex items-center justify-between text-xs font-mono text-supreme-silver">
                    <span>100% GENUINE FACTORY PACK</span>
                    <span className="text-supreme-copper">{product.warrantyMonths || 36}M WARRANTY</span>
                  </div>
                </div>
              </div>

              {/* Fitment Promise Notice */}
              <div className="p-4 bg-[#E8E2D4] rounded-sm border border-[#D5CDC0] flex items-center gap-3 text-xs text-[#55544E]">
                <Wrench className="w-5 h-5 text-supreme-copper flex-shrink-0" />
                <span>
                  <strong>Complimentary Fitting:</strong> Immediate professional fitment, terminal greasing, and alternator check at our Kagal shop.
                </span>
              </div>
            </div>

            {/* Right: Technical Details & Actions */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper">
                    {product.brand?.name} &bull; {product.category?.name}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-heading font-extrabold uppercase text-supreme-charcoal tracking-tight leading-tight">
                  {product.name}
                </h1>

                {product.price && (
                  <p className="text-2xl sm:text-3xl font-heading font-bold text-supreme-charcoal">
                    ₹{Number(product.price).toLocaleString('en-IN')}
                    <span className="text-xs text-supreme-grey font-normal ml-2 font-sans">
                      (Standard price, exchange discounts available)
                    </span>
                  </p>
                )}
              </div>

              <p className="text-sm sm:text-base font-sans text-[#4A4B45] leading-relaxed">
                {product.description}
              </p>

              {/* Metallic Technical Metric Plate */}
              <div className="grid grid-cols-3 gap-3 p-5 rounded-sm bg-white border border-[#D5CDC0] text-center shadow-sm">
                <div>
                  <span className="text-xs uppercase font-heading tracking-wider text-supreme-grey block">
                    Rated Capacity
                  </span>
                  <span className="font-heading font-extrabold text-2xl text-supreme-charcoal mt-1 block">
                    {product.capacityAh || 'Standard'}
                  </span>
                </div>
                <div className="border-x border-[#EAE4D7]">
                  <span className="text-xs uppercase font-heading tracking-wider text-supreme-grey block">
                    Operating Voltage
                  </span>
                  <span className="font-heading font-extrabold text-2xl text-supreme-charcoal mt-1 block">
                    {product.voltage || '12V'}
                  </span>
                </div>
                <div>
                  <span className="text-xs uppercase font-heading tracking-wider text-supreme-grey block">
                    Manufacturer Cover
                  </span>
                  <span className="font-heading font-extrabold text-2xl text-supreme-charcoal mt-1 block">
                    {product.warrantyMonths ? `${product.warrantyMonths} M` : 'Standard'}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  to={`/contact?product=${encodeURIComponent(product.name)}`}
                  className="px-8 py-3.5 rounded-sm text-xs font-heading font-bold uppercase tracking-wider bg-supreme-copper hover:bg-supreme-copper-hover text-supreme-ivory transition-colors shadow-copper"
                >
                  Enquire For This Model
                </Link>

                {isWhatsappActive && (
                  <a
                    href={`https://wa.me/${whatsappCleanNumber}?text=Hello%20Supreme%20Batteries,%20I%20am%20inquiring%20about%20availability%20for%20${encodeURIComponent(
                      product.name
                    )}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm text-xs font-heading font-bold uppercase tracking-wider bg-supreme-green hover:bg-supreme-green-dark text-supreme-ivory transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-supreme-copper" />
                    <span>WhatsApp Quote</span>
                  </a>
                )}
              </div>

              {/* Workshop Assurances */}
              <div className="pt-4 border-t border-[#DED7C8] space-y-2 text-xs text-[#55544E]">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-supreme-green" />
                  <span>100% genuine factory sealed battery with valid manufacturer warranty card</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-supreme-green" />
                  <span>Trade-in scrap rebate applied immediately at purchase</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-supreme-green" />
                  <span>Computerized battery load testing and charging circuit check before release</span>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Detailed Specifications & Vehicle Fitment Tables */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 border-t border-[#DED7C8]">
            {/* Technical Specifications */}
            <div className="lg:col-span-7 bg-white border border-[#D5CDC0] rounded-sm p-6 sm:p-8 space-y-4 shadow-sm">
              <h3 className="font-heading font-bold text-xl uppercase tracking-wider text-supreme-charcoal border-b border-[#EAE4D7] pb-3">
                Technical Specifications
              </h3>

              <div className="divide-y divide-[#EAE4D7] text-xs sm:text-sm">
                <div className="py-3 flex justify-between">
                  <span className="text-[#6B6A64]">Manufacturer Brand</span>
                  <span className="text-supreme-charcoal font-bold">{product.brand?.name}</span>
                </div>
                <div className="py-3 flex justify-between">
                  <span className="text-[#6B6A64]">Application Category</span>
                  <span className="text-supreme-charcoal font-bold">{product.category?.name}</span>
                </div>
                <div className="py-3 flex justify-between">
                  <span className="text-[#6B6A64]">Nominal Voltage</span>
                  <span className="text-supreme-charcoal font-bold">{product.voltage || '12V'}</span>
                </div>
                <div className="py-3 flex justify-between">
                  <span className="text-[#6B6A64]">Rated Capacity</span>
                  <span className="text-supreme-charcoal font-bold">{product.capacityAh || 'Standard'}</span>
                </div>
                <div className="py-3 flex justify-between">
                  <span className="text-[#6B6A64]">Manufacturer Warranty</span>
                  <span className="text-supreme-charcoal font-bold">
                    {product.warrantyMonths ? `${product.warrantyMonths} Months` : 'Official Factory Guarantee'}
                  </span>
                </div>
                {Object.entries(specs).map(([key, val]) => (
                  <div key={key} className="py-3 flex justify-between capitalize">
                    <span className="text-[#6B6A64]">{key.replace(/([A-Z])/g, ' $1')}</span>
                    <span className="text-supreme-charcoal font-bold">{String(val)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Vehicle Compatibility & Workshop Benefits */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-[#D5CDC0] rounded-sm p-6 sm:p-8 space-y-4 shadow-sm">
                <h3 className="font-heading font-bold text-xl uppercase tracking-wider text-supreme-charcoal border-b border-[#EAE4D7] pb-3">
                  Vehicle Compatibility
                </h3>

                {Array.isArray(product.vehicleCompatibility) &&
                product.vehicleCompatibility.length > 0 ? (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {product.vehicleCompatibility.map((veh: string, idx: number) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-xs font-heading font-medium text-supreme-charcoal"
                      >
                        {veh}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-supreme-grey leading-relaxed">
                    Designed for a wide range of standard commercial or passenger models. Consult our workshop team in Kagal with your vehicle model for exact fitment confirmation.
                  </p>
                )}
              </div>

              <div className="p-6 bg-supreme-charcoal text-supreme-ivory rounded-sm border border-supreme-charcoal-border space-y-3">
                <span className="text-xs font-heading uppercase tracking-badge text-supreme-copper">
                  Workshop Fitment
                </span>
                <h4 className="font-heading font-bold text-lg uppercase text-supreme-ivory">
                  Supreme Batteries Workshop Installation
                </h4>
                <p className="text-xs text-supreme-silver leading-relaxed">
                  Every battery purchase includes terminal corrosion wire-brushing, dielectric grease application, secure bracket fastening, and alternator charging voltage testing.
                </p>
              </div>
            </div>
          </div>

          {/* 4. Related Batteries */}
          {relatedProducts.length > 0 && (
            <div className="pt-12 border-t border-[#DED7C8] space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper block">
                    Similar Models
                  </span>
                  <h3 className="text-2xl font-heading font-extrabold uppercase text-supreme-charcoal tracking-tight">
                    More from {product.brand?.name} or {product.category?.name}
                  </h3>
                </div>
                <Link
                  to="/batteries"
                  className="text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal hover:text-supreme-copper transition-colors"
                >
                  View All &rarr;
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedProducts.slice(0, 3).map((rel) => {
                  const relImg = getProductImageUrl(rel.imageUrl, rel.category?.slug);
                  return (
                    <div
                      key={rel.id}
                      className="bg-white rounded-sm border border-[#D5CDC0] overflow-hidden flex flex-col justify-between group hover:border-supreme-copper transition-all shadow-sm"
                    >
                      <div className="h-44 overflow-hidden relative bg-supreme-charcoal">
                        <img
                          src={relImg}
                          alt={rel.name}
                          className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute top-2 left-2 px-2 py-0.5 rounded-xs bg-supreme-dark/90 text-[10px] font-heading font-bold text-supreme-copper uppercase">
                          {rel.brand?.name}
                        </div>
                      </div>
                      <div className="p-5 space-y-2">
                        <h4 className="font-heading font-bold text-lg uppercase text-supreme-charcoal line-clamp-1 group-hover:text-supreme-copper transition-colors">
                          {rel.name}
                        </h4>
                        <p className="text-xs text-[#55544E] line-clamp-2">{rel.shortDescription || rel.description}</p>
                        <div className="pt-2 flex items-center justify-between">
                          <span className="text-xs font-bold font-mono text-supreme-grey">
                            {rel.capacityAh || 'Standard'} • {rel.warrantyMonths || 36}M
                          </span>
                          <Link
                            to={`/batteries/${rel.slug}`}
                            className="text-xs font-heading font-bold uppercase text-supreme-copper hover:underline"
                          >
                            Details &rarr;
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ProductDetails;
