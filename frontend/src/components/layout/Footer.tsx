import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ShieldCheck, ChevronRight, MessageSquare } from 'lucide-react';
import Logo from '../common/Logo';
import { useSettings } from '../../context/SettingsContext';

export const Footer: React.FC = () => {
  const { settings, socialLinks } = useSettings();

  const isWhatsappActive =
    settings.is_whatsapp_enabled === 'true' &&
    !!settings.whatsapp_number &&
    settings.whatsapp_number.trim() !== '';

  const whatsappCleanNumber = (settings.whatsapp_number || '').replace(/[^0-9]/g, '');

  return (
    <footer className="bg-supreme-charcoal border-t border-supreme-border pt-16 pb-12 relative overflow-hidden">
      {/* Decorative top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-supreme-blue to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-supreme-border/60">
          {/* Column 1: Brand & Heritage */}
          <div className="space-y-4">
            <Logo size="md" />
            <p className="text-supreme-grey text-sm leading-relaxed">
              Serving Kagal and Kolhapur district for over a decade with trusted automotive battery sales, precision armature work, and expert vehicle electrical repairs.
            </p>
            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-supreme-surface border border-supreme-border text-xs text-supreme-silver">
                <ShieldCheck className="w-4 h-4 text-supreme-blue" />
                <span>Authorized Amaron &bull; Powerzone &bull; Skytech</span>
              </div>
            </div>
          </div>

          {/* Column 2: Key Services */}
          <div>
            <h4 className="font-heading font-bold text-lg text-white mb-4 uppercase tracking-wider border-l-2 border-supreme-blue pl-3">
              Core Services
            </h4>
            <ul className="space-y-2.5 text-sm text-supreme-grey">
              <li>
                <Link to="/services" className="hover:text-supreme-blue transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-supreme-blue" />
                  <span>Two-Wheeler Repair Work</span>
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-supreme-blue transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-supreme-blue" />
                  <span>Selected Four-Wheeler Repair</span>
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-supreme-blue transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-supreme-blue" />
                  <span>Car & Bike Battery Sales</span>
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-supreme-blue transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-supreme-blue" />
                  <span>Specialized Armature Work</span>
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-supreme-blue transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-supreme-blue" />
                  <span>Tractor & Transport Battery Work</span>
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-supreme-blue transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-supreme-blue" />
                  <span>Inverter Setup & Battery Charging</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Navigation & Brands */}
          <div>
            <h4 className="font-heading font-bold text-lg text-white mb-4 uppercase tracking-wider border-l-2 border-supreme-blue pl-3">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-supreme-grey mb-6">
              <li>
                <Link to="/batteries" className="hover:text-supreme-blue transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-supreme-blue" />
                  <span>Battery Catalogue</span>
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-supreme-blue transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-supreme-blue" />
                  <span>Our Story & Father's Legacy</span>
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-supreme-blue transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-supreme-blue" />
                  <span>Workshop Gallery</span>
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-supreme-blue transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-supreme-blue" />
                  <span>Get in Touch</span>
                </Link>
              </li>
            </ul>

            <h5 className="text-xs uppercase font-bold text-supreme-silver tracking-widest mb-2">
              Brands We Stock
            </h5>
            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-1 text-xs rounded bg-supreme-surface border border-supreme-border text-white">
                Amaron
              </span>
              <span className="px-2.5 py-1 text-xs rounded bg-supreme-surface border border-supreme-border text-white">
                Powerzone
              </span>
              <span className="px-2.5 py-1 text-xs rounded bg-supreme-surface border border-supreme-border text-white">
                Skytech
              </span>
            </div>
          </div>

          {/* Column 4: Contact & Workshop Location */}
          <div>
            <h4 className="font-heading font-bold text-lg text-white mb-4 uppercase tracking-wider border-l-2 border-supreme-blue pl-3">
              Workshop Info
            </h4>
            <div className="space-y-3.5 text-sm text-supreme-grey">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-supreme-blue flex-shrink-0 mt-1" />
                <span>
                  {settings.address || 'Kagal, District Kolhapur, Maharashtra, India'}
                </span>
              </div>

              {settings.phone && (
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-supreme-blue flex-shrink-0" />
                  <a href={`tel:${settings.phone}`} className="hover:text-white transition-colors">
                    {settings.phone}
                  </a>
                </div>
              )}

              {settings.email && (
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-supreme-blue flex-shrink-0" />
                  <a href={`mailto:${settings.email}`} className="hover:text-white transition-colors">
                    {settings.email}
                  </a>
                </div>
              )}

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-supreme-blue flex-shrink-0 mt-1" />
                <div className="text-xs">
                  <p>{settings.opening_hours_weekdays || 'Mon - Sat: 9:00 AM - 8:30 PM'}</p>
                  <p className="text-supreme-muted mt-0.5">
                    {settings.opening_hours_sunday || 'Sunday: Emergency / On Request'}
                  </p>
                </div>
              </div>

              {isWhatsappActive && (
                <div className="pt-2">
                  <a
                    href={`https://wa.me/${whatsappCleanNumber}?text=Hello%20Supreme%20Batteries,%20I%20have%20an%20enquiry.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-semibold bg-[#25D366]/20 text-[#25D366] border border-[#25D366]/40 hover:bg-[#25D366]/30 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp Business</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-supreme-muted">
          <p>
            &copy; {new Date().getFullYear()} Supreme Batteries, Kagal, Kolhapur. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/contact" className="hover:text-supreme-silver transition-colors">
              Customer Enquiries
            </Link>
            <span>&bull;</span>
            <a
              href={settings.google_maps_url || 'https://www.google.com/maps/search/?api=1&query=Kagal+Kolhapur+Maharashtra'}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-supreme-silver transition-colors"
            >
              Google Maps
            </a>
            <span>&bull;</span>
            <Link
              to="/admin/login"
              className="text-supreme-grey hover:text-supreme-blue transition-colors flex items-center gap-1"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin Login</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
