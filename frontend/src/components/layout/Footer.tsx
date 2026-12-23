import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ArrowUpRight, MessageSquare } from 'lucide-react';
import Logo from '../common/Logo';
import { useSettings } from '../../context/SettingsContext';

export const Footer: React.FC = () => {
  const { settings } = useSettings();

  const isWhatsappActive =
    settings.is_whatsapp_enabled === 'true' &&
    !!settings.whatsapp_number &&
    settings.whatsapp_number.trim() !== '';

  const whatsappCleanNumber = (settings.whatsapp_number || '').replace(/[^0-9]/g, '');

  return (
    <footer className="bg-supreme-ink text-supreme-silver border-t border-supreme-obsidian-border relative overflow-hidden pt-16 pb-10">
      {/* Subtle Crimson Top Pin-Stripe */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-supreme-crimson to-transparent opacity-80" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-supreme-obsidian-border">
          {/* Brand Story & Badge */}
          <div className="lg:col-span-4 space-y-4">
            <Logo size="md" variant="dark" />
            <p className="text-supreme-silver/85 text-xs sm:text-sm leading-relaxed max-w-sm font-sans">
              Established automotive battery sales, precision armature rewinding, two-wheeler maintenance and heavy equipment electrical services in Kagal, Kolhapur.
            </p>
            <div className="pt-1">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-supreme-obsidian border border-supreme-obsidian-border text-[11px] font-sans uppercase tracking-wider text-supreme-silver">
                <span className="w-2 h-2 rounded-full bg-supreme-coral-red" />
                <span>Authorized Amaron &bull; Powerzone &bull; Skytech</span>
              </div>
            </div>
          </div>

          {/* Core Services Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-sans font-semibold text-xs uppercase tracking-editorial text-supreme-white border-l-2 border-supreme-crimson pl-2.5">
              Workshop Offerings
            </h4>
            <ul className="space-y-2 text-xs font-sans">
              <li>
                <Link to="/services" className="hover:text-supreme-coral-red transition-colors flex items-center gap-1.5">
                  <span>&bull; Two-Wheeler Repair Work</span>
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-supreme-coral-red transition-colors flex items-center gap-1.5">
                  <span>&bull; Selected Four-Wheeler Repair</span>
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-supreme-coral-red transition-colors flex items-center gap-1.5">
                  <span>&bull; Car &amp; Bike Battery Sales</span>
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-supreme-coral-red transition-colors flex items-center gap-1.5">
                  <span>&bull; Precision Armature Rewinding</span>
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-supreme-coral-red transition-colors flex items-center gap-1.5">
                  <span>&bull; Tractor &amp; Transport Fleet Batteries</span>
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-supreme-coral-red transition-colors flex items-center gap-1.5">
                  <span>&bull; Inverter Setup &amp; Bench Charging</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Navigation & Catalogue */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-sans font-semibold text-xs uppercase tracking-editorial text-supreme-white border-l-2 border-supreme-crimson pl-2.5">
              Explore
            </h4>
            <ul className="space-y-2 text-xs font-sans">
              <li>
                <Link to="/batteries" className="hover:text-supreme-coral-red transition-colors">
                  Battery Catalogue
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-supreme-coral-red transition-colors">
                  Our Heritage &amp; Craft
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-supreme-coral-red transition-colors">
                  Workshop Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-supreme-coral-red transition-colors">
                  Contact &amp; Location
                </Link>
              </li>
              <li>
                <Link to="/admin/login" className="text-supreme-silver/75 hover:text-supreme-coral-red transition-colors inline-flex items-center gap-1">
                  <span>Staff Portal</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Workshop Contact Details */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-sans font-semibold text-xs uppercase tracking-editorial text-supreme-white border-l-2 border-supreme-crimson pl-2.5">
              Kagal Workshop
            </h4>
            <div className="space-y-2.5 text-xs font-sans">
              <div className="flex items-start gap-2.5 text-supreme-silver">
                <MapPin className="w-4 h-4 text-supreme-coral-red flex-shrink-0 mt-0.5" />
                <span>{settings.address || 'Kagal, District Kolhapur, Maharashtra, India'}</span>
              </div>

              {settings.phone && (
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-supreme-coral-red flex-shrink-0" />
                  <a href={`tel:${settings.phone}`} className="hover:text-supreme-coral-red">
                    {settings.phone}
                  </a>
                </div>
              )}

              {settings.email && (
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-supreme-coral-red flex-shrink-0" />
                  <a href={`mailto:${settings.email}`} className="hover:text-supreme-coral-red">
                    {settings.email}
                  </a>
                </div>
              )}

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-supreme-coral-red flex-shrink-0 mt-0.5" />
                <div className="text-xs text-supreme-silver/80">
                  <p>{settings.opening_hours_weekdays || 'Mon - Sat: Hours configurable in Admin'}</p>
                  <p>{settings.opening_hours_sunday || 'Sunday: Configurable in Admin'}</p>
                </div>
              </div>

              {isWhatsappActive && (
                <div className="pt-2">
                  <a
                    href={`https://wa.me/${whatsappCleanNumber}?text=Hello%20Supreme%20Batteries,%20I%20have%20an%20enquiry.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-sans font-semibold uppercase tracking-wider bg-supreme-crimson hover:bg-supreme-crimson-hover text-supreme-white transition-colors shadow-crimson-soft"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp Direct</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-supreme-silver/75">
          <p>
            &copy; {new Date().getFullYear()} Supreme Batteries. Kagal, District Kolhapur, Maharashtra.
          </p>
          <div className="flex items-center gap-4">
            <span>Amaron</span>
            <span>&bull;</span>
            <span>Powerzone</span>
            <span>&bull;</span>
            <span>Skytech</span>
            <span>&bull;</span>
            <a
              href={settings.google_maps_url || 'https://www.google.com/maps/search/?api=1&query=Kagal+Kolhapur+Maharashtra'}
              target="_blank"
              rel="noopener noreferrer"
              className="text-supreme-coral-red hover:underline"
            >
              Directions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
