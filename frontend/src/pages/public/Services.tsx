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
} from 'lucide-react';
import api from '../../services/api';
import { Service } from '../../types';

export const Services: React.FC = () => {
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
      case 'Home':
        return <HomeIcon className="w-6 h-6 text-supreme-blue" />;
      case 'Gauge':
        return <Gauge className="w-6 h-6 text-supreme-blue" />;
      case 'Tractor':
        return <Tractor className="w-6 h-6 text-supreme-blue" />;
      case 'Truck':
        return <Truck className="w-6 h-6 text-supreme-blue" />;
      default:
        return <Wrench className="w-6 h-6 text-supreme-blue" />;
    }
  };

  const categories = ['All', ...Array.from(new Set(services.map((s) => s.category)))];

  const filteredServices =
    selectedCategory === 'All'
      ? services
      : services.filter((s) => s.category === selectedCategory);

  return (
    <div className="space-y-16 pb-20">
      {/* Page Header */}
      <section className="relative py-16 bg-supreme-charcoal border-b border-supreme-border overflow-hidden">
        <div className="absolute inset-0 bg-automotive-grid opacity-20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-supreme-blue">
            Precision Automotive Support
          </span>
          <h1 className="text-4xl sm:text-5xl font-heading font-extrabold uppercase text-white mt-2">
            Our Workshop Services
          </h1>
          <p className="text-supreme-silver text-sm sm:text-base max-w-2xl mx-auto mt-3">
            From two-wheeler mechanical overhauls to specialized armature rewinding and heavy-duty tractor battery systems in Kagal.
          </p>
        </div>
      </section>

      {/* Category Filter Chips */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                selectedCategory === cat
                  ? 'bg-supreme-blue text-white shadow-glow-blue-sm'
                  : 'bg-supreme-charcoal text-supreme-silver hover:bg-supreme-surface border border-supreme-border'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="text-center py-20 text-supreme-silver">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-supreme-blue border-r-transparent mb-4" />
            <p className="text-xs uppercase tracking-wider">Loading Services...</p>
          </div>
        ) : filteredServices.length === 0 ? (
          <div className="text-center py-20 bg-supreme-charcoal rounded-xl border border-supreme-border text-supreme-grey text-sm">
            No services found under this category.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="bg-supreme-charcoal border border-supreme-border rounded-xl p-6 flex flex-col justify-between hover:border-supreme-blue/50 transition-all hover:-translate-y-1 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-supreme-surface border border-supreme-border group-hover:border-supreme-blue/40 transition-colors">
                      {getServiceIcon(service.icon)}
                    </div>
                    <span className="text-[11px] font-semibold text-supreme-blue bg-supreme-blue/10 border border-supreme-blue/20 px-2.5 py-1 rounded">
                      {service.category}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-2xl text-white mb-3 group-hover:text-supreme-blue transition-colors">
                    {service.name}
                  </h3>

                  <p className="text-supreme-silver text-xs sm:text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-supreme-border/60 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[11px] text-supreme-grey">
                    <Check className="w-3.5 h-3.5 text-supreme-blue" />
                    <span>Expert Handled</span>
                  </div>

                  <Link
                    to={`/contact?service=${encodeURIComponent(service.name)}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider bg-supreme-blue hover:bg-supreme-blue-hover text-white transition-all shadow-glow-blue-sm"
                  >
                    <span>Enquire</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Quality Guarantee Box */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-supreme-surface border border-supreme-border rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-4 rounded-xl bg-supreme-dark border border-supreme-border">
              <ShieldCheck className="w-8 h-8 text-supreme-blue" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-xl text-white uppercase">
                Custom or Unlisted Vehicle Work?
              </h4>
              <p className="text-supreme-grey text-xs sm:text-sm">
                Have a specialized electrical issue, starter motor failure or unique battery requirement? We inspect all challenges.
              </p>
            </div>
          </div>
          <Link
            to="/contact"
            className="flex-shrink-0 px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-wider bg-supreme-blue hover:bg-supreme-blue-hover text-white transition-all"
          >
            Speak With Technician
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;
