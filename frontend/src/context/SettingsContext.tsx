import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import { BusinessSettings, SocialLink } from '../types';

interface SettingsContextType {
  settings: BusinessSettings;
  socialLinks: SocialLink[];
  isLoading: boolean;
  refetchSettings: () => Promise<void>;
}

const defaultSettings: BusinessSettings = {
  business_name: 'Supreme Batteries',
  tagline: 'Powering Every Journey',
  description: 'Reliable automotive battery sales, expert two-wheeler and four-wheeler repair, armature work and battery maintenance in Kagal, Kolhapur.',
  city: 'Kagal',
  district: 'Kolhapur',
  state: 'Maharashtra',
  country: 'India',
  address: 'Kagal, District Kolhapur, Maharashtra, India',
  phone: '',
  alt_phone: '',
  whatsapp_number: '',
  is_whatsapp_enabled: 'false',
  email: '',
  opening_hours_weekdays: 'Mon - Sat: 9:00 AM - 8:30 PM',
  opening_hours_sunday: 'Sunday: Emergency / On Request',
  google_maps_url: 'https://www.google.com/maps/search/?api=1&query=Kagal+Kolhapur+Maharashtra',
  hero_headline: 'Powering Every Journey.',
  hero_subheading: 'Reliable battery solutions, automotive repair and expert battery services for two-wheelers, cars, tractors and commercial vehicles.',
  about_history: 'Serving vehicle owners and agricultural operators across Kagal, Kolhapur for over a decade with genuine batteries and dependable repairs.',
  about_father_experience: "Our technical foundation is anchored by the owner's father, who began his automotive electrical journey at the age of 17. Decades of mastery in armature rewinding and electrical troubleshooting guide our craft today.",
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<BusinessSettings>(defaultSettings);
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchSettings = async () => {
    try {
      const res = await api.get('/settings');
      if (res.data.success && res.data.data) {
        setSettings((prev) => ({
          ...prev,
          ...res.data.data.settings,
        }));
        setSocialLinks(res.data.data.socialLinks || []);
      }
    } catch (err) {
      console.error('Failed to load settings:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  return (
    <SettingsContext.Provider
      value={{
        settings,
        socialLinks,
        isLoading,
        refetchSettings: fetchSettings,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};
