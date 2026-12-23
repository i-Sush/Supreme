import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { MessageSquare } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';

export const PublicLayout: React.FC = () => {
  const { settings } = useSettings();

  const isWhatsappActive =
    settings.is_whatsapp_enabled === 'true' &&
    !!settings.whatsapp_number &&
    settings.whatsapp_number.trim() !== '';

  const whatsappCleanNumber = (settings.whatsapp_number || '').replace(/[^0-9]/g, '');

  return (
    <div className="min-h-screen flex flex-col bg-mist-canvas text-supreme-ink selection:bg-supreme-crimson selection:text-supreme-white">
      <Navbar />

      <main className="flex-grow">
        <Outlet />
      </main>

      <Footer />

      {/* Floating Action Pill for WhatsApp (only active when real number is configured) */}
      {isWhatsappActive && (
        <a
          href={`https://wa.me/${whatsappCleanNumber}?text=Hello%20Supreme%20Batteries,%20I%20have%20an%20enquiry.`}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-5 py-3 rounded-full bg-supreme-crimson hover:bg-supreme-crimson-hover border border-supreme-white/25 text-supreme-white font-sans font-semibold uppercase tracking-wider text-xs shadow-crimson-glow transition-all hover:scale-[1.03]"
          aria-label="Contact Supreme Batteries on WhatsApp"
        >
          <MessageSquare className="w-4 h-4 fill-current" />
          <span className="hidden sm:inline">WhatsApp Enquiry</span>
        </a>
      )}
    </div>
  );
};

export default PublicLayout;
