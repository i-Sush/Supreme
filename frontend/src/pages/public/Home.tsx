import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronRight,
  CheckCircle2,
  Clock,
  MessageSquare,
  ArrowRight,
  Maximize2,
  X,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import api from '../../services/api';
import { Service, Product, Brand, GalleryImage } from '../../types';
import { useSettings } from '../../context/SettingsContext';
import { IMAGES, getProductImageUrl, getServiceImageUrl } from '../../utils/images';

/**
 * Highlights one word in deep red (#7A0808) inside the Gilda Display hero headline.
 */
function renderHeroHeadline(rawHeadline?: string) {
  const text = (rawHeadline || 'Powering Every Journey.').trim();
  const words = text.split(/\s+/);
  if (words.length <= 1) {
    return <span className="text-supreme-deep-red">{text}</span>;
  }
  const leading = words.slice(0, -1).join(' ');
  const highlighted = words[words.length - 1];
  return (
    <>
      {leading}{' '}
      <span className="text-supreme-deep-red">{highlighted}</span>
    </>
  );
}

export const Home: React.FC = () => {
  const { settings } = useSettings();
  const [services, setServices] = useState<Service[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [activeLightbox, setActiveLightbox] = useState<GalleryImage | null>(null);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [servicesRes, productsRes, brandsRes, galleryRes] = await Promise.all([
          api.get('/services'),
          api.get('/products?featured=true&limit=4'),
          api.get('/brands'),
          api.get('/gallery'),
        ]);

        if (servicesRes.data.success) {
          setServices(servicesRes.data.data || []);
        }
        if (productsRes.data.success) {
          setProducts(productsRes.data.data.products || []);
        }
        if (brandsRes.data.success) {
          setBrands(brandsRes.data.data || []);
        }
        if (galleryRes.data.success) {
          setGalleryImages(galleryRes.data.data.slice(0, 6) || []);
        }
      } catch (err) {
        console.error('Error fetching homepage data:', err);
        setFetchError('Some live workshop details could not be loaded right now.');
      } finally {
        setLoading(false);
      }
    };

    loadHomeData();
  }, []);

  const isWhatsappActive =
    settings.is_whatsapp_enabled === 'true' &&
    !!settings.whatsapp_number &&
    settings.whatsapp_number.trim() !== '';

  const whatsappCleanNumber = (settings.whatsapp_number || '').replace(/[^0-9]/g, '');

  const galleryItems: GalleryImage[] =
    galleryImages.length > 0
      ? galleryImages
      : IMAGES.gallery.map((photo, idx) => ({
          id: `placeholder-${idx}`,
          title: photo.title,
          imageUrl: photo.url,
          category: photo.category,
          isPublished: true,
          sortOrder: idx,
          createdAt: '',
        }));

  return (
    <div className="space-y-0">
      {/* ========================================================
          SECTION 1: HERO — MISTY SILVER + ARCH BATTERY SCULPTURE
          + DARK WATER BASE WITH SOFT RED LIGHT RIPPLES
      ======================================================== */}
      <section className="relative pt-28 sm:pt-36 overflow-hidden bg-gradient-to-b from-supreme-mist via-supreme-mist-light to-supreme-mist text-supreme-ink">
        {/* Soft ambient silver & faint red atmospheric sheen */}
        <div
          className="pointer-events-none absolute top-12 right-[12%] w-[420px] h-[420px] rounded-full bg-supreme-crimson/10 blur-[110px]"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Editorial Column */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="lg:col-span-6 space-y-7"
            >
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-card text-[11px] font-sans font-medium uppercase tracking-badge text-supreme-deep-red">
                <span className="w-2 h-2 rounded-full bg-supreme-crimson" />
                <span>Kagal, Kolhapur &bull; Automotive Power &amp; Repair</span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-heading text-supreme-ink leading-[1.04]">
                {renderHeroHeadline(settings.hero_headline)}
              </h1>

              <p className="text-base sm:text-lg text-supreme-obsidian max-w-xl font-sans leading-relaxed">
                {settings.hero_subheading ||
                  'Reliable battery solutions, automotive repair and expert battery services for two-wheelers, cars, tractors and commercial vehicles.'}
              </p>

              {/* Pill-Shaped Action Buttons + Clearly Visible WhatsApp Action */}
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs font-sans font-semibold uppercase tracking-wider bg-supreme-crimson hover:bg-supreme-crimson-hover text-supreme-white shadow-crimson-glow transition-all"
                >
                  <span>Explore Services</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs font-sans font-semibold uppercase tracking-wider glass-card hover:bg-supreme-glass-strong text-supreme-ink transition-all"
                >
                  <span>Contact Us</span>
                </Link>

                {isWhatsappActive ? (
                  <a
                    href={`https://wa.me/${whatsappCleanNumber}?text=Hello%20Supreme%20Batteries,%20I%20have%20an%20enquiry.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-sans font-semibold uppercase tracking-wider bg-supreme-ink hover:bg-supreme-obsidian text-supreme-white shadow-dark-panel transition-all"
                  >
                    <MessageSquare className="w-4 h-4 text-supreme-coral-red" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    title="WhatsApp number will be active once configured in Business Settings"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-sans font-medium uppercase tracking-wider bg-supreme-ink/10 text-supreme-slate border border-supreme-ink/20 cursor-not-allowed"
                  >
                    <MessageSquare className="w-4 h-4 text-supreme-deep-red" />
                    <span>WhatsApp (Pending Setup)</span>
                  </button>
                )}
              </div>

              {/* Grounded Authentic Credentials Strip */}
              <div className="pt-6 border-t border-supreme-ink/15 grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-xl text-xs font-sans">
                <div>
                  <span className="block uppercase tracking-wider text-supreme-deep-red font-semibold text-[10px]">
                    Established
                  </span>
                  <span className="text-sm font-medium text-supreme-ink">
                    10+ Years in Kagal
                  </span>
                </div>
                <div>
                  <span className="block uppercase tracking-wider text-supreme-deep-red font-semibold text-[10px]">
                    Craft Lineage
                  </span>
                  <span className="text-sm font-medium text-supreme-ink">
                    Father Began at Age 17
                  </span>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <span className="block uppercase tracking-wider text-supreme-deep-red font-semibold text-[10px]">
                    Authorized Brands
                  </span>
                  <span className="text-sm font-medium text-supreme-ink">
                    Amaron &bull; Powerzone &bull; Skytech
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Arch-Shaped Panel + Sculptural Car Battery Placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: 'easeOut' }}
              className="lg:col-span-6 flex justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-[430px]">
                {/* Outer Translucent Silver Halo */}
                <div
                  className="relative rounded-t-full rounded-b-2xl p-3 bg-gradient-to-b from-supreme-white/75 via-supreme-white/40 to-supreme-ink/80 border border-supreme-white/80 shadow-dark-panel backdrop-blur-md"
                >
                  {/* Dark Arch Interior */}
                  <div className="relative rounded-t-full rounded-b-xl overflow-hidden bg-gradient-to-b from-supreme-obsidian via-supreme-ink to-[#121010] pt-14 pb-10 px-8 flex flex-col items-center justify-end min-h-[430px] sm:min-h-[480px]">
                    {/* Soft Red Radial Studio Glow Behind Battery */}
                    <div
                      className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-supreme-crimson/25 blur-3xl animate-pulse-gentle"
                      aria-hidden="true"
                    />

                    {/* Arch Hairline Rim */}
                    <div
                      className="pointer-events-none absolute inset-3 rounded-t-full rounded-b-lg border border-supreme-silver/15"
                      aria-hidden="true"
                    />

                    {/* Sculptural Car Battery Placeholder */}
                    <div className="relative z-10 w-full max-w-[270px] flex flex-col items-center">
                      <svg
                        viewBox="0 0 320 250"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        role="img"
                        aria-label="Sculptural automotive car battery placeholder"
                        className="w-full h-auto drop-shadow-[0_24px_26px_rgba(0,0,0,0.85)]"
                      >
                        <defs>
                          <linearGradient id="batteryBody" x1="40" y1="68" x2="280" y2="220" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#383535" />
                            <stop offset="50%" stopColor="#222020" />
                            <stop offset="100%" stopColor="#141313" />
                          </linearGradient>
                          <linearGradient id="batteryLid" x1="32" y1="54" x2="288" y2="86" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#4A4747" />
                            <stop offset="100%" stopColor="#262424" />
                          </linearGradient>
                          <linearGradient id="redStrip" x1="44" y1="108" x2="276" y2="108" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#7A0808" />
                            <stop offset="50%" stopColor="#E10600" />
                            <stop offset="100%" stopColor="#7A0808" />
                          </linearGradient>
                          <radialGradient id="terminalRed" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="#FF6B63" stopOpacity="0.85" />
                            <stop offset="100%" stopColor="#E10600" stopOpacity="0" />
                          </radialGradient>
                        </defs>

                        {/* Integrated Carry Handle */}
                        <path
                          d="M110 56V42C110 36.5 114.5 32 120 32H200C205.5 32 210 36.5 210 42V56"
                          stroke="#8E8A8A"
                          strokeWidth="7"
                          strokeLinecap="round"
                        />

                        {/* Negative Terminal (-) */}
                        <rect x="64" y="38" width="24" height="18" rx="3" fill="#B5B2B2" />
                        <rect x="60" y="51" width="32" height="6" rx="2" fill="#7D7A7A" />
                        <text x="76" y="32" textAnchor="middle" fill="#D0CECE" fontSize="13" fontFamily="Jost, sans-serif" fontWeight="600">
                          &minus;
                        </text>

                        {/* Positive Terminal (+) with Soft Red Halo */}
                        <circle cx="244" cy="46" r="24" fill="url(#terminalRed)" />
                        <rect x="232" y="38" width="24" height="18" rx="3" fill="#E10600" />
                        <rect x="228" y="51" width="32" height="6" rx="2" fill="#9E0500" />
                        <text x="244" y="32" textAnchor="middle" fill="#FF6B63" fontSize="14" fontFamily="Jost, sans-serif" fontWeight="700">
                          +
                        </text>

                        {/* Top Lid */}
                        <rect x="34" y="55" width="252" height="26" rx="5" fill="url(#batteryLid)" stroke="#625E5E" strokeWidth="1.5" />

                        {/* Vent Caps */}
                        <rect x="108" y="61" width="16" height="6" rx="2" fill="#1E1C1C" stroke="#5A5757" />
                        <rect x="134" y="61" width="16" height="6" rx="2" fill="#1E1C1C" stroke="#5A5757" />
                        <rect x="170" y="61" width="16" height="6" rx="2" fill="#1E1C1C" stroke="#5A5757" />
                        <rect x="196" y="61" width="16" height="6" rx="2" fill="#1E1C1C" stroke="#5A5757" />

                        {/* Main Sculpted Case */}
                        <rect x="42" y="81" width="236" height="136" rx="8" fill="url(#batteryBody)" stroke="#4E4A4A" strokeWidth="1.5" />

                        {/* Vertical Structural Ribs */}
                        <line x1="62" y1="88" x2="62" y2="210" stroke="#3C3939" strokeWidth="2" />
                        <line x1="258" y1="88" x2="258" y2="210" stroke="#3C3939" strokeWidth="2" />

                        {/* Crimson Signature Band */}
                        <rect x="43" y="108" width="234" height="6" fill="url(#redStrip)" />

                        {/* Sculpted Center Plate */}
                        <rect x="76" y="128" width="168" height="62" rx="6" fill="#181616" stroke="#423F3F" strokeWidth="1.2" />
                        <text x="160" y="156" textAnchor="middle" fill="#FFFFFF" fontSize="19" fontFamily="Gilda Display, Georgia, serif" letterSpacing="3">
                          SUPREME
                        </text>
                        <text x="160" y="176" textAnchor="middle" fill="#FF6B63" fontSize="10" fontFamily="Jost, sans-serif" letterSpacing="3.5" fontWeight="500">
                          12V AUTOMOTIVE
                        </text>

                        {/* Base Hold-Down Lip */}
                        <rect x="34" y="212" width="252" height="12" rx="3" fill="#151414" stroke="#3D3A3A" />
                      </svg>

                      {/* Placeholder Label */}
                      <span className="mt-3 px-3 py-1 rounded-full bg-supreme-obsidian/90 border border-supreme-silver/20 text-[10px] font-sans uppercase tracking-badge text-supreme-silver">
                        Battery Photo Placeholder
                      </span>
                    </div>

                    {/* Soft Red Reflection Directly Under Battery Base Inside Arch */}
                    <div
                      className="pointer-events-none w-56 h-5 mt-2 rounded-full bg-supreme-crimson/35 blur-md animate-ripple-slow"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ========================================================
            DARK WATER-LIKE BASE WITH SOFT RED LIGHT RIPPLES
        ======================================================== */}
        <div
          className="relative h-24 sm:h-32 bg-gradient-to-b from-supreme-obsidian via-supreme-ink to-supreme-ink border-t border-supreme-white/20 overflow-hidden"
          aria-hidden="true"
        >
          {/* Mirror sheen along top waterline */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-supreme-coral-red/60 to-transparent" />

          {/* Centered / right-weighted red light reflection pool */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full relative">
            <div className="absolute right-1/2 translate-x-1/2 lg:translate-x-0 lg:right-[14%] top-2 w-[360px] sm:w-[460px] h-24 flex flex-col items-center justify-start">
              {/* Soft vertical glow reflection */}
              <div className="w-40 h-14 bg-supreme-crimson/30 blur-2xl rounded-full animate-pulse-gentle" />

              {/* Concentric elliptical water ripples */}
              <div className="absolute top-3 w-72 h-7 rounded-full border border-supreme-coral-red/45 blur-[0.5px] animate-ripple-slow" />
              <div className="absolute top-6 w-96 h-9 rounded-full border border-supreme-crimson/35 blur-[0.8px] animate-ripple-drift" />
              <div className="absolute top-10 w-[26rem] h-11 rounded-full border border-supreme-coral-red/20 blur-[1px] animate-ripple-slow" />
            </div>
          </div>
        </div>
      </section>

      {/* Optional subtle inline warning if API fetch failed */}
      {fetchError && (
        <div className="bg-supreme-mist-light border-b border-supreme-ink/10 py-3 px-4">
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-xs font-sans text-supreme-deep-red">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{fetchError}</span>
          </div>
        </div>
      )}

      {/* ========================================================
          SECTION 2: BRAND INTRODUCTION (MISTY SILVER)
      ======================================================== */}
      <section className="py-24 sm:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Editorial Narrative */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-px w-8 bg-supreme-deep-red" />
                <span className="font-sans text-xs uppercase tracking-badge text-supreme-deep-red font-semibold">
                  Authentic Automotive Craft
                </span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-heading text-supreme-ink leading-[1.08]">
                More Than Batteries.{' '}
                <span className="text-supreme-deep-red block sm:inline">
                  A commitment to keeping you moving.
                </span>
              </h2>

              <p className="text-sm sm:text-base text-supreme-obsidian leading-relaxed font-sans">
                {settings.about_history ||
                  'Operating for approximately a decade or longer in Kagal, Supreme Batteries provides hands-on mechanical repairs, precision electrical diagnostics, and authorized battery solutions. We serve commuter bikes, family cars, agricultural tractors, and commercial haulers with equal dedication.'}
              </p>

              <div className="p-6 rounded-2xl glass-card space-y-2">
                <span className="font-sans text-[11px] uppercase tracking-badge text-supreme-deep-red font-semibold block">
                  Craftsmanship Anchor
                </span>
                <p className="font-sans italic text-supreme-ink text-sm sm:text-base leading-relaxed">
                  &ldquo;
                  {settings.about_father_experience ||
                    "Our workshop's technical foundation is anchored by the owner's father, who began working with vehicle electrical systems and battery engineering at the age of 17."}
                  &rdquo;
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-5">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-sans font-semibold uppercase tracking-wider bg-supreme-ink hover:bg-supreme-obsidian text-supreme-white transition-colors"
                >
                  <span>Read Our Full Story</span>
                  <ChevronRight className="w-3.5 h-3.5 text-supreme-coral-red" />
                </Link>
                <span className="text-xs font-sans text-supreme-slate uppercase tracking-wider">
                  Kagal, Kolhapur
                </span>
              </div>
            </div>

            {/* Right Workshop Photography */}
            <div className="lg:col-span-5">
              <div className="relative p-3 rounded-3xl glass-card">
                <div className="relative overflow-hidden rounded-2xl bg-supreme-ink shadow-dark-panel">
                  <img
                    src={IMAGES.workshopInterior}
                    alt="Mechanic craftsmanship at Supreme Batteries"
                    loading="lazy"
                    className="w-full aspect-[4/5] object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div className="absolute bottom-4 left-4 right-4 p-3.5 dark-glass-card rounded-xl text-xs flex items-center justify-between text-supreme-white">
                    <span className="uppercase text-[10px] tracking-wider text-supreme-silver">
                      Established Workshop
                    </span>
                    <span className="text-supreme-coral-red font-semibold uppercase text-xs">
                      Kagal &bull; Kolhapur
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 3: SERVICES — WHAT WE DO (DARK SECTION #1E1C1C)
      ======================================================== */}
      <section className="bg-supreme-ink text-supreme-white py-24 sm:py-32 relative border-y border-supreme-obsidian-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 pb-6 border-b border-supreme-obsidian-border">
            <div className="space-y-2 max-w-xl">
              <span className="font-sans text-xs uppercase tracking-badge text-supreme-coral-red font-semibold">
                Workshop Capabilities
              </span>
              <h2 className="text-4xl sm:text-5xl font-heading text-supreme-white">
                What We Do
              </h2>
              <p className="text-sm sm:text-base text-supreme-silver leading-relaxed">
                Practical automotive solutions backed by hands-on experience across two-wheelers, passenger cars, tractors and commercial transport.
              </p>
            </div>

            <Link
              to="/services"
              className="mt-6 md:mt-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-sans font-semibold uppercase tracking-wider bg-supreme-obsidian hover:bg-supreme-obsidian-soft border border-supreme-silver/20 text-supreme-white transition-colors"
            >
              <span>View All {services.length || 9} Services</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-supreme-coral-red" />
            </Link>
          </div>

          {loading ? (
            <div className="py-16 flex flex-col items-center justify-center gap-3 text-supreme-silver text-xs uppercase tracking-wider">
              <Loader2 className="w-6 h-6 animate-spin text-supreme-coral-red" />
              <span>Loading workshop services...</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-7">
              {(services.length > 0 ? services.slice(0, 5) : []).map((service, idx) => {
                const isHeroService = idx === 0;
                const colSpan =
                  idx === 0 ? 'md:col-span-8 min-h-[390px]' : 'md:col-span-4 min-h-[360px]';
                const imgUrl = getServiceImageUrl(
                  service.imageUrl,
                  service.slug || service.name.toLowerCase()
                );

                return (
                  <div
                    key={service.id}
                    className={`${colSpan} group relative overflow-hidden rounded-2xl bg-supreme-obsidian border border-supreme-obsidian-border shadow-dark-panel flex flex-col justify-between`}
                  >
                    <div className="absolute inset-0 z-0">
                      <img
                        src={imgUrl}
                        alt={service.name}
                        loading="lazy"
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 opacity-45"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-supreme-ink via-supreme-ink/75 to-supreme-ink/30" />
                    </div>

                    <div className="relative z-10 p-6 sm:p-8 flex items-start justify-between">
                      <span className="px-3.5 py-1 rounded-full dark-glass-card text-[11px] font-sans uppercase tracking-wider text-supreme-coral-red font-medium">
                        {service.category}
                      </span>
                      <span className="text-xs font-sans text-supreme-silver">
                        0{idx + 1} / 0{services.length}
                      </span>
                    </div>

                    <div className="relative z-10 p-6 sm:p-8 space-y-3">
                      <h3
                        className={`font-heading text-supreme-white ${
                          isHeroService ? 'text-3xl sm:text-4xl' : 'text-2xl'
                        }`}
                      >
                        {service.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-supreme-silver max-w-xl leading-relaxed line-clamp-2">
                        {service.shortDescription || service.description}
                      </p>
                      <div className="pt-2">
                        <Link
                          to={`/contact?service=${encodeURIComponent(service.name)}`}
                          className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-wider text-supreme-coral-red hover:text-supreme-white transition-colors"
                        >
                          <span>Enquire About Service</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}

              {services.length === 0 && (
                <div className="md:col-span-12 p-10 rounded-2xl dark-glass-card text-center space-y-3">
                  <AlertCircle className="w-6 h-6 text-supreme-coral-red mx-auto" />
                  <p className="text-sm text-supreme-silver">
                    Services are currently being updated. Please contact our Kagal workshop directly.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ========================================================
          SECTION 4: BATTERY BRANDS (MISTY SILVER)
      ======================================================== */}
      <section className="py-20 sm:py-24 border-b border-supreme-ink/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
            <span className="font-sans text-xs uppercase tracking-badge text-supreme-deep-red font-semibold">
              Official Stockist
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading text-supreme-ink">
              Power From Trusted Brands
            </h2>
            <p className="text-xs sm:text-sm text-supreme-obsidian">
              Factory-genuine batteries engineered for high vibration resistance, long lifespan, and reliable cold cranking.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {brands.map((brand) => (
              <div
                key={brand.id}
                className="p-8 rounded-2xl glass-card text-center space-y-3 group hover:bg-supreme-glass-strong transition-all"
              >
                <div className="w-14 h-14 mx-auto rounded-full bg-supreme-ink text-supreme-white flex items-center justify-center font-heading text-xl group-hover:bg-supreme-crimson transition-colors">
                  {brand.name.substring(0, 2).toUpperCase()}
                </div>
                <h3 className="font-heading text-2xl text-supreme-ink">
                  {brand.name}
                </h3>
                <p className="text-xs text-supreme-obsidian leading-relaxed">
                  {brand.description ||
                    'Authorized warranty support, genuine serial verification, and official fitment standards.'}
                </p>
                <div className="pt-2">
                  <Link
                    to={`/batteries?brand=${brand.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold uppercase tracking-wider text-supreme-deep-red hover:text-supreme-crimson transition-colors"
                  >
                    <span>View {brand.name} Batteries</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 5: BATTERY CATALOGUE PREVIEW (MISTY SILVER)
      ======================================================== */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 pb-6 border-b border-supreme-ink/15">
            <div className="space-y-2 max-w-xl">
              <span className="font-sans text-xs uppercase tracking-badge text-supreme-deep-red font-semibold">
                Product Selection
              </span>
              <h2 className="text-3xl sm:text-5xl font-heading text-supreme-ink">
                Find the Right Power for Your Vehicle
              </h2>
              <p className="text-sm text-supreme-obsidian leading-relaxed">
                Factory-tested automotive, motorcycle, tractor and inverter power units available through our Kagal workshop.
              </p>
            </div>

            <Link
              to="/batteries"
              className="mt-4 md:mt-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-card hover:bg-supreme-glass-strong text-xs font-sans font-semibold uppercase tracking-wider text-supreme-deep-red transition-all"
            >
              <span>Explore Complete Catalogue</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {products.length === 0 ? (
            <div className="text-center py-14 rounded-2xl glass-card p-8 text-supreme-obsidian text-sm space-y-2">
              <Clock className="w-6 h-6 text-supreme-deep-red mx-auto" />
              <p className="font-medium text-supreme-ink">No featured battery listings added yet.</p>
              <p className="text-xs text-supreme-slate">
                Visit our workshop in Kagal or get in touch for current Amaron, Powerzone, and Skytech availability.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => {
                const img = getProductImageUrl(product.imageUrl, product.category?.slug);
                return (
                  <div
                    key={product.id}
                    className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between hover:bg-supreme-glass-strong transition-all group"
                  >
                    <div>
                      <div className="relative aspect-[4/3] bg-supreme-ink/10 overflow-hidden border-b border-supreme-white/50">
                        <img
                          src={img}
                          alt={product.name}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-supreme-ink/90 text-supreme-white text-[10px] font-sans uppercase tracking-wider">
                          {product.brand?.name}
                        </span>
                        <span
                          className={`absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-sans font-semibold uppercase ${
                            product.isAvailable
                              ? 'bg-supreme-white/95 text-supreme-ink border border-supreme-ink/15'
                              : 'bg-supreme-ink/90 text-supreme-coral-red border border-supreme-coral-red/40'
                          }`}
                        >
                          {product.isAvailable ? (
                            <CheckCircle2 className="w-3 h-3 text-supreme-deep-red" />
                          ) : (
                            <Clock className="w-3 h-3 text-supreme-coral-red" />
                          )}
                          <span>{product.isAvailable ? 'In Stock' : 'On Order'}</span>
                        </span>
                      </div>

                      <div className="p-5 space-y-2">
                        <span className="text-[11px] font-sans text-supreme-deep-red uppercase tracking-wider block font-medium">
                          {product.category?.name}
                        </span>
                        <h3 className="font-heading text-xl text-supreme-ink line-clamp-1">
                          {product.name}
                        </h3>
                        <p className="text-xs text-supreme-obsidian line-clamp-2 leading-relaxed">
                          {product.shortDescription || product.description}
                        </p>

                        <div className="pt-2 grid grid-cols-2 gap-2 text-[11px] font-sans border-t border-supreme-ink/10 text-supreme-slate">
                          <div>
                            <span>Cap:</span>{' '}
                            <strong className="text-supreme-ink">{product.capacityAh || 'Std'}</strong>
                          </div>
                          <div>
                            <span>Volt:</span>{' '}
                            <strong className="text-supreme-ink">{product.voltage || '12V'}</strong>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-5 pt-0 flex items-center justify-between gap-2 mt-2">
                      <Link
                        to={`/batteries/${product.slug}`}
                        className="text-xs font-sans font-semibold uppercase tracking-wider text-supreme-ink hover:text-supreme-deep-red transition-colors"
                      >
                        Specs &rarr;
                      </Link>

                      <Link
                        to={`/contact?product=${encodeURIComponent(product.name)}`}
                        className="px-4 py-1.5 rounded-full text-xs font-sans font-semibold uppercase tracking-wider bg-supreme-crimson hover:bg-supreme-crimson-hover text-supreme-white shadow-crimson-soft transition-colors"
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

      {/* ========================================================
          SECTION 6: WHY SUPREME BATTERIES (DARK SECTION #2A2A2A)
      ======================================================== */}
      <section className="bg-supreme-obsidian text-supreme-white py-24 sm:py-32 relative border-y border-supreme-obsidian-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-px w-8 bg-supreme-coral-red" />
                <span className="font-sans text-xs uppercase tracking-badge text-supreme-coral-red font-semibold">
                  Proven Workshop Standards
                </span>
              </div>

              <h2 className="text-4xl sm:text-5xl font-heading text-supreme-white leading-[1.06]">
                Built on Experience.{' '}
                <span className="text-supreme-coral-red block sm:inline">
                  Driven by Craftsmanship.
                </span>
              </h2>

              <p className="text-sm sm:text-base text-supreme-silver leading-relaxed">
                In an era of disposable components and rushed replacements, Supreme Batteries upholds traditional automotive principles: accurate bench diagnosis before replacement, meticulous copper coil rewinding, and honest advice to every vehicle owner.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5">
                  <div className="w-7 h-7 rounded-full bg-supreme-ink text-supreme-coral-red flex items-center justify-center flex-shrink-0 mt-0.5 border border-supreme-coral-red/30">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-sans font-semibold text-base text-supreme-white">
                      Heritage Rooted at Age 17
                    </h4>
                    <p className="text-xs sm:text-sm text-supreme-silver leading-relaxed mt-0.5">
                      The owner&apos;s father began repairing electrical dynamos, starter motors, and vehicle batteries as a 17-year-old apprentice. That lifelong technical instinct guides our workshop diagnosis today.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-7 h-7 rounded-full bg-supreme-ink text-supreme-coral-red flex items-center justify-center flex-shrink-0 mt-0.5 border border-supreme-coral-red/30">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-sans font-semibold text-base text-supreme-white">
                      Accurate Electrical Load Testing
                    </h4>
                    <p className="text-xs sm:text-sm text-supreme-silver leading-relaxed mt-0.5">
                      We never sell a battery when a dirty terminal clamp, worn brush, or loose alternator belt is the actual cause. You receive an honest verdict.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-7 h-7 rounded-full bg-supreme-ink text-supreme-coral-red flex items-center justify-center flex-shrink-0 mt-0.5 border border-supreme-coral-red/30">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-sans font-semibold text-base text-supreme-white">
                      Agricultural &amp; Transport Specialists
                    </h4>
                    <p className="text-xs sm:text-sm text-supreme-silver leading-relaxed mt-0.5">
                      We understand Kolhapur farming schedules and highway logistics. High-cranking tractor batteries and heavy commercial transport turnarounds are handled with urgency.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-supreme-obsidian-border shadow-dark-panel">
                <img
                  src={IMAGES.mechanicHands}
                  alt="Precision mechanic hands at work"
                  loading="lazy"
                  className="w-full aspect-[4/5] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-supreme-ink via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 p-4 dark-glass-card rounded-xl">
                  <p className="italic text-xs sm:text-sm text-supreme-white">
                    &ldquo;Real mechanical work requires patience, clean connections, and knowing how electrical currents behave under genuine load.&rdquo;
                  </p>
                  <span className="text-[11px] text-supreme-coral-red uppercase tracking-wider block mt-2 font-medium">
                    &bull; Supreme Workshop Principle
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 7: ABOUT THE BUSINESS (MISTY SILVER EDITORIAL)
      ======================================================== */}
      <section className="py-24 sm:py-28 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="font-sans text-xs uppercase tracking-badge text-supreme-deep-red font-semibold">
            Kagal, Kolhapur &bull; Dedicated Service
          </span>

          <h2 className="text-4xl sm:text-6xl font-heading text-supreme-ink leading-[1.06]">
            Rooted in Experience.{' '}
            <span className="text-supreme-deep-red block sm:inline">
              Focused on every journey.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-supreme-obsidian max-w-2xl mx-auto leading-relaxed">
            Whether you ride a daily commuter motorcycle through Kagal streets or operate heavy commercial fleets across western Maharashtra, Supreme Batteries delivers dependable power, mechanical repairs, and honest technical integrity.
          </p>

          <div className="pt-4 flex justify-center">
            <Link
              to="/about"
              className="px-8 py-3.5 rounded-full text-xs font-sans font-semibold uppercase tracking-wider bg-supreme-ink hover:bg-supreme-obsidian text-supreme-white shadow-dark-panel transition-colors inline-flex items-center gap-2"
            >
              <span>Discover Our Story</span>
              <ArrowRight className="w-4 h-4 text-supreme-coral-red" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 8: GALLERY PREVIEW (DARK SECTION #1E1C1C)
      ======================================================== */}
      <section className="bg-supreme-ink text-supreme-white py-24 sm:py-28 border-t border-supreme-obsidian-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 pb-6 border-b border-supreme-obsidian-border">
            <div className="space-y-2 max-w-xl">
              <span className="font-sans text-xs uppercase tracking-badge text-supreme-coral-red font-semibold">
                Workshop Visuals
              </span>
              <h2 className="text-3xl sm:text-5xl font-heading text-supreme-white">
                Workshop &amp; Field Gallery
              </h2>
              <p className="text-sm text-supreme-silver">
                A photographic record of diagnostic stations, armature work, battery inventory, and vehicle servicing.
              </p>
            </div>

            <Link
              to="/gallery"
              className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-xs font-sans font-semibold uppercase tracking-wider text-supreme-coral-red hover:text-supreme-white transition-colors"
            >
              <span>Explore Full Gallery</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((photo, idx) => (
              <button
                type="button"
                key={photo.id}
                onClick={() => setActiveLightbox(photo)}
                className={`text-left group relative overflow-hidden rounded-2xl bg-supreme-obsidian border border-supreme-obsidian-border cursor-pointer shadow-dark-panel ${
                  idx === 0 || idx === 3 ? 'lg:col-span-2 aspect-[16/9]' : 'aspect-square'
                }`}
              >
                <img
                  src={photo.imageUrl}
                  alt={photo.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-supreme-ink via-supreme-ink/30 to-transparent opacity-85 group-hover:opacity-65 transition-opacity" />

                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-sans uppercase tracking-wider text-supreme-coral-red block font-semibold">
                      {photo.category || 'Workshop'}
                    </span>
                    <h4 className="font-heading text-base sm:text-lg text-supreme-white">
                      {photo.title}
                    </h4>
                  </div>
                  <div className="p-2 rounded-full bg-supreme-ink/85 text-supreme-silver opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 9: CONTACT CTA (DARK #2A2A2A + SOFT CRIMSON GLOW)
      ======================================================== */}
      <section className="bg-supreme-obsidian text-supreme-white py-24 border-t border-supreme-obsidian-border relative overflow-hidden">
        <div
          className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[520px] h-[220px] rounded-full bg-supreme-crimson/20 blur-[100px]"
          aria-hidden="true"
        />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <span className="font-sans text-xs uppercase tracking-badge text-supreme-coral-red font-semibold">
            Ready to Power Up?
          </span>

          <h2 className="text-4xl sm:text-6xl font-heading text-supreme-white leading-tight">
            Need the Right Battery or Repair Service?
          </h2>

          <p className="text-sm sm:text-base text-supreme-silver max-w-2xl mx-auto leading-relaxed">
            Get in touch with Supreme Batteries and tell us what your vehicle needs. We inspect battery health, test alternators, and provide honest technical advice.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="px-8 py-3.5 rounded-full text-xs font-sans font-semibold uppercase tracking-wider bg-supreme-crimson hover:bg-supreme-crimson-hover text-supreme-white transition-all shadow-crimson-glow"
            >
              Contact Us Directly
            </Link>

            {isWhatsappActive ? (
              <a
                href={`https://wa.me/${whatsappCleanNumber}?text=Hello%20Supreme%20Batteries,%20I%20have%20an%20enquiry.`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 rounded-full text-xs font-sans font-semibold uppercase tracking-wider bg-supreme-ink hover:bg-supreme-obsidian-soft text-supreme-white border border-supreme-coral-red/40 transition-all flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-supreme-coral-red" />
                <span>WhatsApp Enquiry</span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                title="WhatsApp number will be active once configured in Business Settings"
                className="px-7 py-3.5 rounded-full text-xs font-sans font-medium uppercase tracking-wider bg-supreme-ink/60 text-supreme-silver border border-supreme-silver/20 cursor-not-allowed flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-supreme-coral-red" />
                <span>WhatsApp (Pending Setup)</span>
              </button>
            )}
          </div>

          <div className="pt-8 text-xs font-sans text-supreme-silver/80 flex flex-wrap items-center justify-center gap-4">
            <span>{settings.address || 'Kagal, Kolhapur, Maharashtra'}</span>
            {settings.opening_hours_weekdays && (
              <>
                <span>&bull;</span>
                <span>{settings.opening_hours_weekdays}</span>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeLightbox && (
        <div
          className="fixed inset-0 z-50 bg-supreme-ink/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeLightbox.title}
        >
          <div
            className="bg-supreme-obsidian border border-supreme-obsidian-border rounded-2xl max-w-4xl w-full p-6 space-y-4 relative shadow-dark-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveLightbox(null)}
              aria-label="Close image preview"
              className="absolute top-4 right-4 p-2 rounded-full bg-supreme-ink text-supreme-silver hover:text-supreme-white"
            >
              <X className="w-5 h-5" />
            </button>

            <img
              src={activeLightbox.imageUrl}
              alt={activeLightbox.title}
              className="w-full max-h-[70vh] object-contain rounded-xl bg-supreme-ink"
            />

            <div className="space-y-1">
              <span className="font-sans text-xs uppercase tracking-wider text-supreme-coral-red font-medium">
                {activeLightbox.category || 'Workshop'}
              </span>
              <h3 className="text-xl font-heading text-supreme-white">
                {activeLightbox.title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
