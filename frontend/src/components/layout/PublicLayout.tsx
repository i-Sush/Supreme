import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { MessageSquare, Phone } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';

export const PublicLayout: React.FC = () => {
  const { settings } = useSettings();

  const isWhatsappActive =
    settings.is_whatsapp_enabled === 'true' &&
    !!settings.whatsapp_number &&
    settings.whatsapp_number.trim() !== '';

  const whatsappCleanNumber = (settings.whatsapp_number || '').replace(/[^0-9]/g, '');

  return (
    <div className="min-h-screen flex flex-col bg-supreme-dark text-white selection:bg-supreme-blue selection:text-white">
      <Navbar />

      <main className="flex-grow pt-20">
        <Outlet />
      </main>

      <Footer />

      {/* Floating Action Button for WhatsApp (only when active and configured) */}
      {isWhatsappActive && (
        <a
          href={`https://wa.me/${whatsappCleanNumber}?text=Hello%20Supreme%20Batteries,%20I%20have%20an%20enquiry.`}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#25D366] text-black font-bold shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:scale-105 transition-transform"
          aria-label="Contact Supreme Batteries on WhatsApp"
        >
          <MessageSquare className="w-5 h-5 fill-current" />
          <span className="text-xs uppercase tracking-wider hidden sm:inline">WhatsApp Us</span>
        </a>
      )}
    </div>
  );
};

export default PublicLayout;
