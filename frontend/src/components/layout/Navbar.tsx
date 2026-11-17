import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Phone, MessageSquare, Menu, X, Shield, ArrowRight } from 'lucide-react';
import Logo from '../common/Logo';
import { useSettings } from '../../context/SettingsContext';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { settings } = useSettings();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Batteries', path: '/batteries' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  const isWhatsappActive =
    settings.is_whatsapp_enabled === 'true' &&
    !!settings.whatsapp_number &&
    settings.whatsapp_number.trim() !== '';

  const whatsappCleanNumber = (settings.whatsapp_number || '').replace(/[^0-9]/g, '');

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-supreme-dark/95 backdrop-blur-md border-b border-supreme-border/80 shadow-automotive py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <Logo size="md" />

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                    isActive
                      ? 'text-white bg-supreme-surface border border-supreme-border font-semibold shadow-sm'
                      : 'text-supreme-silver hover:text-white hover:bg-supreme-surface/50'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center gap-3">
            {isWhatsappActive && (
              <a
                href={`https://wa.me/${whatsappCleanNumber}?text=Hello%20Supreme%20Batteries,%20I%20have%20an%20enquiry.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md text-xs font-semibold bg-[#25D366]/15 text-[#25D366] border border-[#25D366]/30 hover:bg-[#25D366]/25 transition-colors"
                title="Chat with Supreme Batteries on WhatsApp"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            )}

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-bold uppercase tracking-wider bg-supreme-blue hover:bg-supreme-blue-hover text-white transition-all shadow-glow-blue-sm"
            >
              <span>Get Quote / Service</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              to="/contact"
              className="px-3 py-1.5 rounded text-xs font-bold uppercase bg-supreme-blue text-white"
            >
              Enquire
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-supreme-silver hover:text-white bg-supreme-surface border border-supreme-border focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 pt-3 pb-4 px-2 bg-supreme-charcoal/95 backdrop-blur-xl border border-supreme-border rounded-xl shadow-2xl space-y-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `block px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'text-white bg-supreme-blue/15 border-l-4 border-supreme-blue font-semibold'
                      : 'text-supreme-silver hover:text-white hover:bg-supreme-surface'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <div className="pt-3 mt-2 border-t border-supreme-border flex flex-col gap-2 px-2">
              {isWhatsappActive && (
                <a
                  href={`https://wa.me/${whatsappCleanNumber}?text=Hello%20Supreme%20Batteries,%20I%20have%20an%20enquiry.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium bg-[#25D366]/20 text-[#25D366] border border-[#25D366]/40"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              )}
              <Link
                to="/admin/login"
                className="flex items-center justify-center gap-2 py-2 rounded-lg text-xs text-supreme-grey hover:text-white"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Admin Portal</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
