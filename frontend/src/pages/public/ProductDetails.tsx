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
} from 'lucide-react';
import api from '../../services/api';
import { Product } from '../../types';
import { useSettings } from '../../context/SettingsContext';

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
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-supreme-silver">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-supreme-blue border-r-transparent mb-4" />
        <p className="text-xs uppercase tracking-wider">Loading Battery Specification...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-xl mx-auto my-20 p-8 bg-supreme-charcoal border border-supreme-border rounded-xl text-center space-y-4">
        <h2 className="text-2xl font-heading font-bold text-white">Battery Not Found</h2>
        <p className="text-supreme-grey text-sm">
          {error || "The battery model you are looking for is either unpublished or doesn't exist."}
        </p>
        <Link
          to="/batteries"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-supreme-blue text-white"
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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs text-supreme-grey">
        <Link to="/" className="hover:text-white transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-supreme-muted" />
        <Link to="/batteries" className="hover:text-white transition-colors">
          Batteries
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-supreme-muted" />
        <span className="text-supreme-silver font-medium truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Product Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Product Visual Card */}
        <div className="lg:col-span-5">
          <div className="bg-supreme-charcoal border border-supreme-border rounded-2xl p-8 shadow-automotive relative overflow-hidden flex flex-col items-center justify-center min-h-[360px]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-supreme-blue/10 rounded-full blur-2xl" />

            {/* Graphic Power Symbol */}
            <div className="w-32 h-32 rounded-2xl bg-supreme-dark border border-supreme-border flex items-center justify-center p-6 shadow-inner mb-6">
              <Zap className="w-16 h-16 text-supreme-blue filter drop-shadow-[0_0_12px_rgba(22,139,255,0.7)]" />
            </div>

            <div className="text-center space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-supreme-surface border border-supreme-border text-xs font-bold text-supreme-blue uppercase tracking-wider">
                {product.brand?.name} Genuine Unit
              </span>
              <p className="text-xs text-supreme-grey">
                Factory Sealed &bull; Verified Cold Cranking Performance
              </p>
            </div>
          </div>
        </div>

        {/* Right: Product Details & Purchase Actions */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-widest text-supreme-blue">
                {product.brand?.name} &bull; {product.category?.name}
              </span>
              <span
                className={`px-2.5 py-0.5 rounded text-xs font-semibold ${
                  product.isAvailable
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                }`}
              >
                {product.isAvailable ? 'In Stock at Kagal Workshop' : 'Available by Pre-Order'}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-heading font-extrabold uppercase text-white">
              {product.name}
            </h1>

            {product.price && (
              <p className="text-2xl font-heading font-bold text-white">
                ₹{Number(product.price).toLocaleString('en-IN')}
                <span className="text-xs text-supreme-grey font-normal ml-2">
                  (Inclusive of local fitment)
                </span>
              </p>
            )}
          </div>

          <p className="text-supreme-silver text-sm sm:text-base leading-relaxed">
            {product.description}
          </p>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-supreme-charcoal border border-supreme-border text-center">
            <div>
              <span className="text-xs text-supreme-grey block">Capacity</span>
              <span className="font-heading font-bold text-lg text-white">
                {product.capacityAh || 'N/A'}
              </span>
            </div>
            <div className="border-x border-supreme-border">
              <span className="text-xs text-supreme-grey block">Voltage</span>
              <span className="font-heading font-bold text-lg text-white">
                {product.voltage || '12V'}
              </span>
            </div>
            <div>
              <span className="text-xs text-supreme-grey block">Warranty</span>
              <span className="font-heading font-bold text-lg text-white">
                {product.warrantyMonths ? `${product.warrantyMonths} Mos` : 'Standard'}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="pt-2 flex flex-wrap gap-4">
            <Link
              to={`/contact?product=${encodeURIComponent(product.name)}`}
              className="px-6 py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-supreme-blue hover:bg-supreme-blue-hover text-white transition-all shadow-glow-blue-sm"
            >
              Enquire For This Battery
            </Link>

            {isWhatsappActive && (
              <a
                href={`https://wa.me/${whatsappCleanNumber}?text=Hello%20Supreme%20Batteries,%20I%20am%20inquiring%20about%20${encodeURIComponent(
                  product.name
                )}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-[#25D366]/20 text-[#25D366] border border-[#25D366]/40 hover:bg-[#25D366]/30 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Quote</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Specifications & Compatibility Tabs/Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 border-t border-supreme-border">
        {/* Specifications Table */}
        <div className="lg:col-span-7 bg-supreme-charcoal border border-supreme-border rounded-xl p-6 space-y-4">
          <h3 className="font-heading font-bold text-xl uppercase tracking-wider text-white border-b border-supreme-border pb-3">
            Technical Specifications
          </h3>

          <div className="divide-y divide-supreme-border/60 text-xs sm:text-sm">
            <div className="py-2.5 flex justify-between">
              <span className="text-supreme-grey">Manufacturer Brand</span>
              <span className="text-white font-medium">{product.brand?.name}</span>
            </div>
            <div className="py-2.5 flex justify-between">
              <span className="text-supreme-grey">Category</span>
              <span className="text-white font-medium">{product.category?.name}</span>
            </div>
            <div className="py-2.5 flex justify-between">
              <span className="text-supreme-grey">Nominal Voltage</span>
              <span className="text-white font-medium">{product.voltage || '12V'}</span>
            </div>
            <div className="py-2.5 flex justify-between">
              <span className="text-supreme-grey">Rated Capacity</span>
              <span className="text-white font-medium">{product.capacityAh || 'Standard'}</span>
            </div>
            <div className="py-2.5 flex justify-between">
              <span className="text-supreme-grey">Manufacturer Warranty</span>
              <span className="text-white font-medium">
                {product.warrantyMonths ? `${product.warrantyMonths} Months` : 'Official Guarantee'}
              </span>
            </div>

            {/* Dynamic specifications from JSON */}
            {Object.entries(specs).map(([key, val]) => (
              <div key={key} className="py-2.5 flex justify-between">
                <span className="text-supreme-grey capitalize">
                  {key.replace(/([A-Z])/g, ' $1')}
                </span>
                <span className="text-white font-medium">{String(val)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Vehicle Compatibility */}
        <div className="lg:col-span-5 bg-supreme-charcoal border border-supreme-border rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-supreme-border pb-3">
            <Car className="w-5 h-5 text-supreme-blue" />
            <h3 className="font-heading font-bold text-xl uppercase tracking-wider text-white">
              Vehicle Compatibility
            </h3>
          </div>

          {Array.isArray(product.vehicleCompatibility) && product.vehicleCompatibility.length > 0 ? (
            <div className="space-y-2">
              <p className="text-xs text-supreme-grey">
                Recommended fitment for the following vehicle models:
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {product.vehicleCompatibility.map((veh: string, idx: number) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-supreme-surface text-supreme-silver border border-supreme-border text-xs"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-supreme-blue" />
                    <span>{veh}</span>
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-xs text-supreme-grey leading-relaxed">
              Standard fitment across various automotive models. Please contact our workshop with your vehicle make and year for exact terminal orientation and dimensions.
            </p>
          )}

          <div className="pt-4 border-t border-supreme-border/60">
            <div className="p-3.5 rounded-lg bg-supreme-surface border border-supreme-border/80 text-xs text-supreme-silver flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-supreme-blue flex-shrink-0 mt-0.5" />
              <span>
                Free on-site battery testing, alternator charging rate verification, and scrap battery exchange discount available at our Kagal workshop.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="space-y-6 pt-12 border-t border-supreme-border">
          <h3 className="text-2xl font-heading font-bold uppercase text-white">
            Similar Battery Solutions
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((rel) => (
              <div
                key={rel.id}
                className="bg-supreme-charcoal border border-supreme-border rounded-xl p-5 flex flex-col justify-between hover:border-supreme-blue/50 transition-colors"
              >
                <div>
                  <span className="text-[10px] font-bold text-supreme-blue uppercase">
                    {rel.brand?.name}
                  </span>
                  <h4 className="font-heading font-bold text-lg text-white mb-2 line-clamp-1">
                    {rel.name}
                  </h4>
                  <p className="text-supreme-silver text-xs line-clamp-2 mb-4">
                    {rel.shortDescription || rel.description}
                  </p>
                </div>
                <Link
                  to={`/batteries/${rel.slug}`}
                  className="text-xs font-bold uppercase tracking-wider text-supreme-blue hover:text-white transition-colors"
                >
                  View Details &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
