import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { MessageSquare, Menu, X, ArrowUpRight, Shield } from 'lucide-react';
import Logo from '../common/Logo';
import { useSettings } from '../../context/SettingsContext';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { settings } = useSettings();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
          ? 'bg-supreme-glass-strong backdrop-blur-lg border-b border-supreme-ink/10 py-3 shadow-glass'
          : 'bg-supreme-glass backdrop-blur-md border-b border-supreme-glass-border py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Logo for light misty-silver header */}
          <Logo size="md" variant="light" />

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `px-3.5 py-1.5 text-xs font-sans font-medium uppercase tracking-editorial rounded-full transition-colors relative ${
                    isActive
                      ? 'text-supreme-deep-red font-semibold after:absolute after:bottom-0 after:left-4 after:right-4 after:h-[2px] after:bg-supreme-crimson'
                      : 'text-supreme-ink hover:text-supreme-deep-red'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Right Action: WhatsApp + Primary Crimson Pill CTA */}
          <div className="hidden lg:flex items-center gap-3">
            {isWhatsappActive ? (
              <a
                href={`https://wa.me/${whatsappCleanNumber}?text=Hello%20Supreme%20Batteries,%20I%20have%20an%20enquiry.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-sans font-medium uppercase tracking-wider bg-supreme-ink text-supreme-white hover:bg-supreme-obsidian transition-colors"
                title="WhatsApp Business"
              >
                <MessageSquare className="w-3.5 h-3.5 text-supreme-coral-red" />
                <span>WhatsApp</span>
              </a>
            ) : (
              <span
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-sans font-medium uppercase tracking-wider bg-supreme-ink/10 text-supreme-slate border border-supreme-ink/15 cursor-not-allowed"
                title="WhatsApp number not yet configured"
                aria-disabled="true"
              >
                <MessageSquare className="w-3.5 h-3.5 text-supreme-deep-red" />
                <span>WhatsApp</span>
              </span>
            )}

            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-sans font-semibold uppercase tracking-wider bg-supreme-crimson hover:bg-supreme-crimson-hover text-supreme-white transition-all shadow-crimson-soft"
            >
              <span>Workshop Enquiry</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              to="/contact"
              className="px-3.5 py-1.5 rounded-full text-[11px] font-sans font-semibold uppercase tracking-wider bg-supreme-crimson text-supreme-white shadow-crimson-soft"
            >
              Enquire
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full bg-supreme-glass-strong border border-supreme-ink/15 text-supreme-ink hover:text-supreme-deep-red transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 p-4 glass-card rounded-2xl space-y-2">
            <div className="flex flex-col space-y-1 pb-3 border-b border-supreme-ink/10">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `px-4 py-2.5 rounded-full text-sm font-sans uppercase tracking-wider transition-colors ${
                      isActive
                        ? 'bg-supreme-ink text-supreme-white font-semibold'
                        : 'text-supreme-ink hover:bg-supreme-white/60 hover:text-supreme-deep-red'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            <div className="pt-2 flex flex-col gap-2">
              {isWhatsappActive ? (
                <a
                  href={`https://wa.me/${whatsappCleanNumber}?text=Hello%20Supreme%20Batteries,%20I%20have%20an%20enquiry.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2.5 rounded-full text-xs font-sans font-semibold uppercase tracking-wider bg-supreme-ink text-supreme-white"
                >
                  <MessageSquare className="w-4 h-4 text-supreme-coral-red" />
                  <span>WhatsApp Enquiry</span>
                </a>
              ) : (
                <div
                  className="flex items-center justify-center gap-2 py-2.5 rounded-full text-xs font-sans font-medium uppercase tracking-wider bg-supreme-ink/10 text-supreme-slate border border-supreme-ink/15"
                  aria-disabled="true"
                >
                  <MessageSquare className="w-4 h-4 text-supreme-deep-red" />
                  <span>WhatsApp Unavailable</span>
                </div>
              )}
              <Link
                to="/admin/login"
                className="flex items-center justify-center gap-2 py-2 rounded-full text-xs font-sans text-supreme-slate hover:text-supreme-ink"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Workshop Admin Portal</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
