import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Wrench,
  BatteryCharging,
  Zap,
  Cpu,
  Tractor,
  Truck,
  Car,
  Bike,
  CheckCircle2,
  ArrowRight,
  Clock,
  MapPin,
  Sparkles,
  PhoneCall,
  ChevronRight,
} from 'lucide-react';
import api from '../../services/api';
import { Service, Product, Brand } from '../../types';
import { useSettings } from '../../context/SettingsContext';

export const Home: React.FC = () => {
  const { settings } = useSettings();
  const [featuredServices, setFeaturedServices] = useState<Service[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [servicesRes, productsRes, brandsRes] = await Promise.all([
          api.get('/services'),
          api.get('/products?featured=true&limit=4'),
          api.get('/brands'),
        ]);

        if (servicesRes.data.success) {
          setFeaturedServices(servicesRes.data.data.slice(0, 6));
        }
        if (productsRes.data.success) {
          setFeaturedProducts(productsRes.data.data.products || []);
        }
        if (brandsRes.data.success) {
          setBrands(brandsRes.data.data || []);
        }
      } catch (err) {
        console.error('Error fetching home data:', err);
      } finally {
        setLoading(false);
      }
    };

    loadHomeData();
  }, []);

  // Icon mapping helper for services
  const getServiceIcon = (iconName?: string | null) => {
    switch (iconName) {
      case 'Wrench':
        return <Wrench className="w-6 h-6 text-supreme-blue" />;
      case 'Car':
        return <Car className="w-6 h-6 text-supreme-blue" />;
      case 'BatteryCharging':
        return <BatteryCharging className="w-6 h-6 text-supreme-blue" />;
      case 'Zap':
        return <Zap className="w-6 h-6 text-supreme-blue" />;
      case 'Cpu':
        return <Cpu className="w-6 h-6 text-supreme-blue" />;
      case 'Tractor':
        return <Tractor className="w-6 h-6 text-supreme-blue" />;
      case 'Truck':
        return <Truck className="w-6 h-6 text-supreme-blue" />;
      default:
        return <Zap className="w-6 h-6 text-supreme-blue" />;
    }
  };

  return (
    <div className="space-y-24 pb-16">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-supreme-dark">
        {/* Automotive background grid & subtle radial energy glow */}
        <div className="absolute inset-0 bg-automotive-grid opacity-20 pointer-events-none" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[450px] bg-supreme-blue/15 rounded-full blur-[140px] pointer-events-none" />

        {/* Ambient Top Glow Line */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-supreme-blue/40 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Automotive Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-supreme-surface/90 border border-supreme-border text-xs font-semibold tracking-wider uppercase text-supreme-silver">
                <span className="w-2 h-2 rounded-full bg-supreme-blue animate-pulse" />
                <span>Kagal, Kolhapur &bull; Automotive Power Specialists</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-heading font-extrabold tracking-tight uppercase leading-[1.05]">
                {settings.hero_headline || 'Powering Every Journey.'}
              </h1>

              {/* Supporting Copy */}
              <p className="text-base sm:text-lg text-supreme-silver max-w-2xl leading-relaxed mx-auto lg:mx-0">
                {settings.hero_subheading ||
                  'Reliable battery solutions, automotive repair and expert battery services for two-wheelers, cars, tractors and commercial vehicles.'}
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <Link
                  to="/services"
                  className="px-6 py-3.5 rounded-lg text-sm font-bold uppercase tracking-wider bg-supreme-blue hover:bg-supreme-blue-hover text-white transition-all shadow-glow-blue flex items-center gap-2 group"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  to="/contact"
                  className="px-6 py-3.5 rounded-lg text-sm font-bold uppercase tracking-wider bg-supreme-surface hover:bg-supreme-border text-white border border-supreme-border transition-all flex items-center gap-2"
                >
                  <span>Contact Us</span>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-supreme-border/70 text-left">
                <div>
                  <p className="text-xl sm:text-2xl font-heading font-bold text-white">10+ Years</p>
                  <p className="text-xs text-supreme-grey mt-0.5">Operating in Kagal</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-heading font-bold text-white">100% Genuine</p>
                  <p className="text-xs text-supreme-grey mt-0.5">Authorized Brands</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-heading font-bold text-white">Precision</p>
                  <p className="text-xs text-supreme-grey mt-0.5">Armature & Repair</p>
                </div>
              </div>
            </div>

            {/* Right Graphic: Premium Battery Cell Visual */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md aspect-square rounded-2xl bg-gradient-to-br from-supreme-charcoal to-supreme-surface border border-supreme-border p-8 shadow-automotive flex flex-col justify-between overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-supreme-blue/10 rounded-full blur-2xl" />

                <div className="flex items-center justify-between border-b border-supreme-border pb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-supreme-blue" />
                    <span className="text-xs font-mono tracking-widest text-supreme-grey uppercase">
                      HEAVY DUTY POWER
                    </span>
                  </div>
                  <span className="text-xs font-bold text-supreme-blue bg-supreme-blue/10 px-2 py-0.5 rounded border border-supreme-blue/20">
                    12V &bull; 24V READY
                  </span>
                </div>

                <div className="py-6 flex flex-col items-center text-center space-y-3">
                  <div className="w-24 h-24 rounded-2xl bg-supreme-dark border border-supreme-border flex items-center justify-center p-4 shadow-inner">
                    <Zap className="w-12 h-12 text-supreme-blue filter drop-shadow-[0_0_10px_rgba(22,139,255,0.7)]" />
                  </div>
                  <h3 className="font-heading font-bold text-2xl text-white tracking-wide">
                    SUPREME AUTOMOTIVE CELLS
                  </h3>
                  <p className="text-xs text-supreme-silver max-w-xs">
                    Factory-sealed, vibration-proof engineering built for two-wheelers, cars, tractors & commercial haulers.
                  </p>
                </div>

                <div className="bg-supreme-dark/80 rounded-lg p-3 border border-supreme-border/60 flex items-center justify-around text-center text-xs">
                  <div>
                    <span className="text-supreme-grey block">Two-Wheelers</span>
                    <span className="font-bold text-white">4Ah - 9Ah</span>
                  </div>
                  <div className="h-6 w-px bg-supreme-border" />
                  <div>
                    <span className="text-supreme-grey block">Passenger Cars</span>
                    <span className="font-bold text-white">35Ah - 65Ah</span>
                  </div>
                  <div className="h-6 w-px bg-supreme-border" />
                  <div>
                    <span className="text-supreme-grey block">Tractors & Trucks</span>
                    <span className="font-bold text-white">88Ah - 180Ah</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BUSINESS INTRODUCTION & HERITAGE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-supreme-charcoal border border-supreme-border rounded-2xl p-8 sm:p-12 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-supreme-blue">
                About Supreme Batteries
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold uppercase tracking-wide text-white">
                Decades of Technical Mastery in Kagal
              </h2>
              <p className="text-supreme-silver text-sm sm:text-base leading-relaxed">
                {settings.about_history ||
                  'Operating for approximately a decade or longer in Kagal, Kolhapur, Supreme Batteries has built an enduring reputation for dependable battery sales, honest diagnostics, and long-lasting mechanical repairs.'}
              </p>
              <div className="bg-supreme-surface/80 border-l-4 border-supreme-blue p-4 rounded-r-lg">
                <p className="text-sm text-supreme-silver italic">
                  "{settings.about_father_experience ||
                    "Our technical backbone is anchored by the owner's father, who has been working with automotive electrical systems and battery engineering since he was 17 years old."}"
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col justify-center gap-3">
              <div className="p-4 rounded-xl bg-supreme-surface border border-supreme-border">
                <div className="flex items-center gap-3">
                  <Wrench className="w-5 h-5 text-supreme-blue" />
                  <div>
                    <p className="text-sm font-bold text-white">Full-Service Workshop</p>
                    <p className="text-xs text-supreme-grey">Bikes, Cars, Inverters, Tractors</p>
                  </div>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-supreme-surface border border-supreme-border">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-supreme-blue" />
                  <div>
                    <p className="text-sm font-bold text-white">Local Convenience</p>
                    <p className="text-xs text-supreme-grey">Kagal, Kolhapur District</p>
                  </div>
                </div>
              </div>
              <Link
                to="/about"
                className="mt-2 text-center py-2.5 px-4 rounded-lg text-xs font-bold uppercase tracking-wider text-supreme-blue bg-supreme-blue/10 border border-supreme-blue/20 hover:bg-supreme-blue/20 transition-colors"
              >
                Learn More About Our Journey &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED SERVICES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-supreme-blue">
              What We Do
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-white mt-1">
              Expert Automotive & Battery Services
            </h2>
            <p className="text-supreme-grey text-sm mt-1">
              Precision workmanship, state-of-the-art testing, and trusted component overhauls.
            </p>
          </div>
          <Link
            to="/services"
            className="mt-4 md:mt-0 text-xs font-bold uppercase tracking-wider text-supreme-blue hover:text-white transition-colors flex items-center gap-1"
          >
            <span>View All 9 Services</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredServices.map((service) => (
            <div
              key={service.id}
              className="bg-supreme-charcoal border border-supreme-border rounded-xl p-6 hover:border-supreme-blue/50 transition-all hover:-translate-y-1 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-lg bg-supreme-surface border border-supreme-border group-hover:border-supreme-blue/30 transition-colors">
                    {getServiceIcon(service.icon)}
                  </div>
                  <span className="text-[11px] font-semibold text-supreme-grey uppercase tracking-wider bg-supreme-dark px-2.5 py-1 rounded">
                    {service.category}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-xl text-white mb-2 group-hover:text-supreme-blue transition-colors">
                  {service.name}
                </h3>
                <p className="text-supreme-silver text-xs leading-relaxed">
                  {service.shortDescription || service.description.substring(0, 110) + '...'}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-supreme-border/60 flex items-center justify-between">
                <Link
                  to={`/contact?service=${encodeURIComponent(service.name)}`}
                  className="text-xs font-bold uppercase tracking-wider text-supreme-blue hover:text-white transition-colors flex items-center gap-1"
                >
                  <span>Enquire Service</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
                <span className="text-[10px] text-supreme-muted uppercase font-mono">
                  Supreme Guaranteed
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FEATURED BATTERY BRANDS */}
      <section className="bg-supreme-charcoal border-y border-supreme-border py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-supreme-blue">
              Authorized Stockist
            </span>
            <h2 className="text-3xl font-heading font-bold uppercase text-white mt-1">
              Industry-Leading Battery Brands
            </h2>
            <p className="text-supreme-grey text-xs sm:text-sm mt-2">
              We stock factory-genuine batteries engineered for high vibration resistance, long lifespan, and cold-crank reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {brands.map((brand) => (
              <div
                key={brand.id}
                className="bg-supreme-surface border border-supreme-border rounded-xl p-6 text-center space-y-3 hover:border-supreme-blue/40 transition-colors"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-supreme-dark border border-supreme-border text-supreme-blue font-heading font-black text-2xl">
                  {brand.name.substring(0, 2).toUpperCase()}
                </div>
                <h3 className="font-heading font-bold text-2xl text-white">{brand.name}</h3>
                <p className="text-supreme-silver text-xs leading-relaxed">
                  {brand.description || 'Authorized sales, testing and genuine warranty backing.'}
                </p>
                <div className="pt-2">
                  <Link
                    to={`/batteries?brand=${brand.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-supreme-blue hover:text-white"
                  >
                    <span>View {brand.name} Range</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE SUPREME BATTERIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-supreme-blue">
              The Supreme Advantage
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-white leading-tight">
              Why Discerning Drivers & Farmers Trust Supreme Batteries
            </h2>
            <p className="text-supreme-silver text-sm leading-relaxed">
              Automotive breakdowns cost time and money. At Supreme Batteries, we do not guess; we test with precision diagnostics and back every service with deep technical skill.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-supreme-blue flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white">Heritage & Father's Experience</h4>
                  <p className="text-xs text-supreme-grey mt-0.5">
                    Our technical foundation dates back to the owner's father beginning at age 17, giving us unmatched troubleshooting insight.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-supreme-blue flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white">Authorized Genuine Stock</h4>
                  <p className="text-xs text-supreme-grey mt-0.5">
                    No grey-market or refurbished units sold as new. Every Amaron, Powerzone, and Skytech battery comes with official paperwork.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-supreme-blue flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white">Specialized Armature Facility</h4>
                  <p className="text-xs text-supreme-grey mt-0.5">
                    One of the very few dedicated workshops equipped for precision starter and alternator armature rewinding and turning.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-supreme-blue flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white">Tractor & Commercial Fleet Support</h4>
                  <p className="text-xs text-supreme-grey mt-0.5">
                    Agricultural machinery and commercial transport vehicles receive heavy-duty battery fitments and terminal overhauls.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-supreme-charcoal border border-supreme-border p-6 rounded-xl space-y-2">
                <Bike className="w-8 h-8 text-supreme-blue" />
                <h4 className="font-heading font-bold text-lg text-white">Two-Wheelers</h4>
                <p className="text-xs text-supreme-silver">
                  Rapid testing, starter motor service, and battery fitment for all bike & scooter models.
                </p>
              </div>

              <div className="bg-supreme-charcoal border border-supreme-border p-6 rounded-xl space-y-2">
                <Car className="w-8 h-8 text-supreme-blue" />
                <h4 className="font-heading font-bold text-lg text-white">Four-Wheelers</h4>
                <p className="text-xs text-supreme-silver">
                  Selected electrical diagnostics, alternator checks, and high-cranking car batteries.
                </p>
              </div>

              <div className="bg-supreme-charcoal border border-supreme-border p-6 rounded-xl space-y-2">
                <Tractor className="w-8 h-8 text-supreme-blue" />
                <h4 className="font-heading font-bold text-lg text-white">Agricultural</h4>
                <p className="text-xs text-supreme-silver">
                  Vibration-resistant tractor batteries built for demanding sugarcane field operations.
                </p>
              </div>

              <div className="bg-supreme-charcoal border border-supreme-border p-6 rounded-xl space-y-2">
                <Truck className="w-8 h-8 text-supreme-blue" />
                <h4 className="font-heading font-bold text-lg text-white">Transport Fleets</h4>
                <p className="text-xs text-supreme-silver">
                  Dual-battery 24V setups, heavy cable crimping, and rapid commercial turnarounds.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PRODUCT HIGHLIGHTS */}
      {featuredProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-supreme-blue">
                Battery Showcase
              </span>
              <h2 className="text-3xl font-heading font-bold uppercase text-white mt-1">
                Featured Battery Models
              </h2>
              <p className="text-supreme-grey text-sm mt-1">
                Explore popular battery models available at our Kagal workshop.
              </p>
            </div>
            <Link
              to="/batteries"
              className="mt-4 md:mt-0 text-xs font-bold uppercase tracking-wider text-supreme-blue hover:text-white transition-colors flex items-center gap-1"
            >
              <span>Explore Entire Catalogue</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-supreme-charcoal border border-supreme-border rounded-xl p-5 flex flex-col justify-between hover:border-supreme-blue/50 transition-all hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="font-bold text-supreme-blue">{product.brand?.name}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                        product.isAvailable
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      }`}
                    >
                      {product.isAvailable ? 'In Stock' : 'Call for Availability'}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-lg text-white mb-2 line-clamp-1">
                    {product.name}
                  </h3>

                  <p className="text-supreme-silver text-xs line-clamp-2 mb-4">
                    {product.shortDescription || product.description}
                  </p>

                  <div className="bg-supreme-surface p-2.5 rounded-lg border border-supreme-border text-[11px] space-y-1 mb-4">
                    <div className="flex justify-between text-supreme-grey">
                      <span>Capacity:</span>
                      <span className="text-white font-medium">{product.capacityAh || 'Standard'}</span>
                    </div>
                    <div className="flex justify-between text-supreme-grey">
                      <span>Warranty:</span>
                      <span className="text-white font-medium">{product.warrantyMonths ? `${product.warrantyMonths} Months` : 'Manufacturer'}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <Link
                    to={`/batteries/${product.slug}`}
                    className="text-xs font-bold uppercase tracking-wider text-white hover:text-supreme-blue transition-colors"
                  >
                    Details &rarr;
                  </Link>

                  <Link
                    to={`/contact?product=${encodeURIComponent(product.name)}`}
                    className="px-3 py-1.5 rounded text-xs font-bold uppercase tracking-wider bg-supreme-blue hover:bg-supreme-blue-hover text-white transition-colors"
                  >
                    Enquire
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7. CUSTOMER ENQUIRY BANNER CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-supreme-charcoal via-supreme-surface to-supreme-charcoal border border-supreme-blue/40 rounded-2xl p-8 sm:p-12 relative overflow-hidden shadow-glow-blue">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-supreme-blue">
              Ready for Peak Performance?
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-white">
              Need Battery Replacement, Charging or Repair Advice?
            </h2>
            <p className="text-supreme-silver text-sm sm:text-base leading-relaxed">
              Submit your vehicle or battery query online. Our technicians will inspect your requirements and provide honest guidance.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="px-6 py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-supreme-blue hover:bg-supreme-blue-hover text-white transition-all shadow-glow-blue-sm"
              >
                Send Online Enquiry
              </Link>
              <Link
                to="/services"
                className="px-6 py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-supreme-surface hover:bg-supreme-border text-white border border-supreme-border transition-colors"
              >
                Browse All Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. LOCATION SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-supreme-charcoal border border-supreme-border rounded-2xl p-8">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-supreme-blue">
              Visit Our Workshop
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold uppercase text-white">
              Serving Kagal & Kolhapur
            </h2>
            <p className="text-supreme-silver text-xs sm:text-sm leading-relaxed">
              Conveniently located in Kagal, Maharashtra to serve local motorcycle riders, car owners, transport carriers and farming families.
            </p>

            <div className="space-y-2 text-xs text-supreme-silver pt-2">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-supreme-blue flex-shrink-0 mt-0.5" />
                <span>{settings.address || 'Kagal, District Kolhapur, Maharashtra, India'}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-supreme-blue flex-shrink-0 mt-0.5" />
                <span>{settings.opening_hours_weekdays || 'Mon - Sat: 9:00 AM - 8:30 PM'}</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={settings.google_maps_url || 'https://www.google.com/maps/search/?api=1&query=Kagal+Kolhapur+Maharashtra'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-white bg-supreme-surface border border-supreme-border hover:border-supreme-blue transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-supreme-blue" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 h-64 sm:h-80 rounded-xl overflow-hidden border border-supreme-border relative bg-supreme-surface">
            {/* Embedded Responsive Google Map for Kagal, Kolhapur */}
            <iframe
              title="Supreme Batteries Location - Kagal, Kolhapur"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(95%)' }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q=Kagal,%20Kolhapur,%20Maharashtra&t=&z=14&ie=UTF8&iwloc=&output=embed"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
