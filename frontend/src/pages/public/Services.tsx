import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Wrench,
  Car,
  BatteryCharging,
  Zap,
  Cpu,
  Home as HomeIcon,
  Gauge,
  Tractor,
  Truck,
  ArrowRight,
  ShieldCheck,
  Check,
  Phone,
  Clock,
  Sparkles,
} from 'lucide-react';
import api from '../../services/api';
import { Service } from '../../types';
import { IMAGES, getServiceImageUrl } from '../../utils/images';
import { useSettings } from '../../context/SettingsContext';

export const Services: React.FC = () => {
  const { settings } = useSettings();
  const [services, setServices] = useState<Service[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await api.get('/services');
        if (res.data.success) {
          setServices(res.data.data || []);
        }
      } catch (err) {
        console.error('Failed to load services:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  const getServiceIcon = (iconName?: string | null) => {
    const iconClass = "w-5 h-5 text-supreme-copper";
    switch (iconName) {
      case 'Wrench':
        return <Wrench className={iconClass} />;
      case 'Car':
        return <Car className={iconClass} />;
      case 'BatteryCharging':
        return <BatteryCharging className={iconClass} />;
      case 'Zap':
        return <Zap className={iconClass} />;
      case 'Cpu':
        return <Cpu className={iconClass} />;
      case 'Home':
        return <HomeIcon className={iconClass} />;
      case 'Gauge':
        return <Gauge className={iconClass} />;
      case 'Tractor':
        return <Tractor className={iconClass} />;
      case 'Truck':
        return <Truck className={iconClass} />;
      default:
        return <Wrench className={iconClass} />;
    }
  };

  const categories = ['All', ...Array.from(new Set(services.map((s) => s.category)))];

  const filteredServices =
    selectedCategory === 'All'
      ? services
      : services.filter((s) => s.category === selectedCategory);

  const isWhatsappActive =
    settings.is_whatsapp_enabled === 'true' &&
    !!settings.whatsapp_number &&
    settings.whatsapp_number.trim() !== '';

  const whatsappCleanNumber = (settings.whatsapp_number || '').replace(/[^0-9]/g, '');

  return (
    <div className="space-y-0">
      {/* 1. Header Banner - Industrial Automotive Workshop */}
      <section className="relative py-24 sm:py-28 bg-supreme-dark border-b border-supreme-charcoal-border overflow-hidden">
        <div
          className="absolute inset-0 opacity-15 bg-cover bg-center mix-blend-luminosity filter contrast-125"
          style={{ backgroundImage: `url(${IMAGES.workshopTools})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-supreme-dark via-supreme-dark/90 to-supreme-dark/70" />
        <div className="absolute inset-0 bg-industrial-grain opacity-40 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm bg-supreme-green/40 border border-supreme-green text-[11px] font-heading uppercase tracking-badge text-supreme-silver">
            <span className="w-1.5 h-1.5 rounded-full bg-supreme-copper animate-pulse" />
            <span>9 Specialized Workshop Disciplines • Kagal Workshop</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-heading font-extrabold uppercase tracking-tight text-supreme-ivory max-w-4xl mx-auto leading-tight">
            Comprehensive Automotive Electrical & Mechanical Services
          </h1>

          <p className="text-supreme-silver font-sans text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            From precision two-wheeler diagnostics to heavy 24V agricultural tractor power systems and custom copper armature rewinding.
          </p>
        </div>
      </section>

      {/* 2. Editorial Filter & Service Grid - Warm Ivory */}
      <section className="section-ivory py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Category Filter Chips */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-8 border-b border-[#DED7C8]">
            <div>
              <span className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper block">
                Work Directory
              </span>
              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold uppercase text-supreme-charcoal tracking-tight">
                Filter by Discipline
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-sm text-xs font-heading uppercase tracking-wider transition-all ${
                    selectedCategory === cat
                      ? 'bg-supreme-charcoal text-supreme-ivory font-bold shadow-workshop-sm'
                      : 'bg-[#E5DEC9] text-supreme-charcoal hover:bg-[#D8D0BA]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Service Cards Grid */}
          {loading ? (
            <div className="text-center py-24 text-supreme-grey">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-supreme-copper border-r-transparent mb-4" />
              <p className="text-xs font-heading uppercase tracking-wider">Loading Workshop Services...</p>
            </div>
          ) : filteredServices.length === 0 ? (
            <div className="text-center py-20 bg-[#E8E2D4] rounded-sm border border-[#D5CDC0] text-supreme-grey text-sm">
              No services found under this category.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredServices.map((service, index) => {
                const serviceImg = getServiceImageUrl(service.imageUrl, service.slug || service.name.toLowerCase());
                return (
                  <div
                    key={service.id}
                    className="bg-white rounded-sm border border-[#D5CDC0] overflow-hidden flex flex-col justify-between group hover:border-supreme-copper hover:shadow-workshop transition-all duration-300"
                  >
                    <div>
                      {/* Image Header */}
                      <div className="h-56 overflow-hidden relative bg-supreme-charcoal">
                        <img
                          src={serviceImg}
                          alt={service.name}
                          className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
                        
                        <div className="absolute top-3 left-3 flex items-center gap-2">
                          <span className="px-2.5 py-1 rounded-xs bg-supreme-dark/90 backdrop-blur-sm border border-supreme-charcoal-border text-[10px] font-heading uppercase tracking-wider text-supreme-ivory">
                            {service.category}
                          </span>
                        </div>

                        <div className="absolute top-3 right-3 p-2 rounded-xs bg-supreme-dark/90 backdrop-blur-sm border border-supreme-charcoal-border">
                          {getServiceIcon(service.icon)}
                        </div>

                        <div className="absolute bottom-3 left-3 text-[11px] font-mono text-supreme-silver/90">
                          DISCIPLINE 0{index + 1}
                        </div>
                      </div>

                      {/* Content Body */}
                      <div className="p-6 sm:p-7 space-y-4">
                        <h3 className="font-heading font-bold text-2xl uppercase tracking-tight text-supreme-charcoal group-hover:text-supreme-copper transition-colors">
                          {service.name}
                        </h3>

                        <p className="text-xs sm:text-sm font-sans text-[#55544E] leading-relaxed">
                          {service.description}
                        </p>

                        <div className="pt-2 space-y-2 border-t border-[#EAE4D7] text-xs text-supreme-grey">
                          <div className="flex items-center gap-2">
                            <Check className="w-3.5 h-3.5 text-supreme-green flex-shrink-0" />
                            <span>Precision diagnostic evaluation</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Check className="w-3.5 h-3.5 text-supreme-green flex-shrink-0" />
                            <span>Experienced mechanical technicians</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Check className="w-3.5 h-3.5 text-supreme-green flex-shrink-0" />
                            <span>Genuine replacement components</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="p-6 sm:p-7 pt-0 border-t border-[#F0ECE1] mt-4 flex items-center justify-between gap-3">
                      <span className="text-[11px] font-heading uppercase tracking-wider text-supreme-grey">
                        Kagal Workshop
                      </span>

                      <Link
                        to={`/contact?service=${encodeURIComponent(service.name)}`}
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-supreme-charcoal hover:bg-supreme-copper text-supreme-ivory rounded-sm font-heading font-bold uppercase tracking-wider text-xs transition-colors shadow-workshop-sm"
                      >
                        <span>Book Enquiry</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 3. Specialized Armature & Heavy Electrical Callout - Charcoal Section */}
      <section className="py-20 bg-supreme-charcoal border-y border-supreme-charcoal-border text-supreme-ivory relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper">
                Technical Workshop Highlight
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-extrabold uppercase text-supreme-ivory tracking-tight leading-tight">
                Specialized Armature Rewinding & High-Amperage Commutator Turning
              </h2>
              <p className="text-sm sm:text-base text-supreme-silver leading-relaxed font-sans">
                Many modern garages simply replace complete starter motors and alternators at heavy expense. At Supreme Batteries, our master electrical bench rewinds scorched armatures with high-temperature enamel copper wire, turns commutators on a lathe, and restores genuine factory cranking performance.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-supreme-dark rounded-sm border border-supreme-charcoal-border">
                  <span className="font-heading font-bold text-lg text-supreme-copper block">STARTER MOTORS</span>
                  <span className="text-xs text-supreme-grey">Bikes, cars, tractors & heavy transport</span>
                </div>
                <div className="p-4 bg-supreme-dark rounded-sm border border-supreme-charcoal-border">
                  <span className="font-heading font-bold text-lg text-supreme-copper block">ALTERNATORS</span>
                  <span className="text-xs text-supreme-grey">Rotor/stator coils, diodes & brush regulators</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-sm overflow-hidden border border-supreme-charcoal-border shadow-workshop">
                <img
                  src={IMAGES.services.armatureWork}
                  alt="Armature Rewinding Craft"
                  className="w-full h-96 object-cover filter contrast-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-supreme-dark via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-4 bg-supreme-dark/95 border border-supreme-charcoal-border rounded-xs">
                  <span className="text-xs font-mono text-supreme-copper uppercase">HERITAGE WORKSHOP CAPABILITY</span>
                  <p className="text-xs text-supreme-silver mt-1">
                    Decades of specialized winding technique passed down from our founder's father.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Contact & Consultation Banner */}
      <section className="py-20 bg-supreme-dark border-t border-supreme-charcoal-border">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <span className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper">
            Direct Diagnostics
          </span>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold uppercase text-supreme-ivory tracking-tight">
            Have a Specific Vehicle Electrical Issue?
          </h2>
          <p className="text-supreme-silver text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Stop by our workshop in Kagal for rapid terminal testing, starter amp draw check, or send us your vehicle requirements online.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-supreme-copper hover:bg-supreme-copper-hover text-supreme-ivory rounded-sm font-heading font-bold uppercase tracking-wider text-xs transition-colors shadow-copper"
            >
              <span>Schedule Service Inquiry</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            {isWhatsappActive && (
              <a
                href={`https://wa.me/${whatsappCleanNumber}?text=${encodeURIComponent(
                  'Hello Supreme Batteries, I would like to inquire about your automotive workshop services.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-supreme-green hover:bg-supreme-green-dark text-supreme-ivory rounded-sm font-heading font-bold uppercase tracking-wider text-xs transition-colors"
              >
                <Phone className="w-4 h-4 text-supreme-copper" />
                <span>Message on WhatsApp</span>
              </a>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
