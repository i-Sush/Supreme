import React, { useState, useEffect } from 'react';
import {
  Save,
  Settings,
  Phone,
  MessageSquare,
  Mail,
  MapPin,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ShieldAlert,
} from 'lucide-react';
import api from '../../services/api';
import { useSettings } from '../../context/SettingsContext';

export const AdminSettings: React.FC = () => {
  const { refetchSettings } = useSettings();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Form Fields
  const [businessName, setBusinessName] = useState('Supreme Batteries');
  const [tagline, setTagline] = useState('Powering Every Journey');
  const [description, setDescription] = useState('');
  const [phone, setPhone] = useState('');
  const [altPhone, setAltPhone] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [isWhatsappEnabled, setIsWhatsappEnabled] = useState(false);
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('Kagal, District Kolhapur, Maharashtra, India');
  const [city, setCity] = useState('Kagal');
  const [district, setDistrict] = useState('Kolhapur');
  const [state, setState] = useState('Maharashtra');
  const [openingHoursWeekdays, setOpeningHoursWeekdays] = useState('Mon - Sat: 9:00 AM - 8:30 PM');
  const [openingHoursSunday, setOpeningHoursSunday] = useState('Sunday: Emergency / On Request');
  const [googleMapsUrl, setGoogleMapsUrl] = useState(
    'https://www.google.com/maps/search/?api=1&query=Kagal+Kolhapur+Maharashtra'
  );
  const [heroHeadline, setHeroHeadline] = useState('Powering Every Journey.');
  const [heroSubheading, setHeroSubheading] = useState(
    'Reliable battery solutions, automotive repair and expert battery services for two-wheelers, cars, tractors and commercial vehicles.'
  );
  const [aboutHistory, setAboutHistory] = useState('');
  const [aboutFatherExperience, setAboutFatherExperience] = useState('');

  const fetchCurrentSettings = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/settings');
      if (res.data.success && res.data.data) {
        const s = res.data.data.settings || {};
        if (s.business_name) setBusinessName(s.business_name);
        if (s.tagline) setTagline(s.tagline);
        if (s.description) setDescription(s.description);
        if (s.phone) setPhone(s.phone);
        if (s.alt_phone) setAltPhone(s.alt_phone);
        if (s.whatsapp_number) setWhatsappNumber(s.whatsapp_number);
        setIsWhatsappEnabled(s.is_whatsapp_enabled === 'true');
        if (s.email) setEmail(s.email);
        if (s.address) setAddress(s.address);
        if (s.city) setCity(s.city);
        if (s.district) setDistrict(s.district);
        if (s.state) setState(s.state);
        if (s.opening_hours_weekdays) setOpeningHoursWeekdays(s.opening_hours_weekdays);
        if (s.opening_hours_sunday) setOpeningHoursSunday(s.opening_hours_sunday);
        if (s.google_maps_url) setGoogleMapsUrl(s.google_maps_url);
        if (s.hero_headline) setHeroHeadline(s.hero_headline);
        if (s.hero_subheading) setHeroSubheading(s.hero_subheading);
        if (s.about_history) setAboutHistory(s.about_history);
        if (s.about_father_experience) setAboutFatherExperience(s.about_father_experience);
      }
    } catch (err) {
      console.error('Failed to load settings:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCurrentSettings();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMessage(null);
    setErrorMessage(null);

    const payload = {
      settings: {
        business_name: businessName.trim(),
        tagline: tagline.trim(),
        description: description.trim(),
        phone: phone.trim(),
        alt_phone: altPhone.trim(),
        whatsapp_number: whatsappNumber.trim(),
        is_whatsapp_enabled: isWhatsappEnabled ? 'true' : 'false',
        email: email.trim(),
        address: address.trim(),
        city: city.trim(),
        district: district.trim(),
        state: state.trim(),
        opening_hours_weekdays: openingHoursWeekdays.trim(),
        opening_hours_sunday: openingHoursSunday.trim(),
        google_maps_url: googleMapsUrl.trim(),
        hero_headline: heroHeadline.trim(),
        hero_subheading: heroSubheading.trim(),
        about_history: aboutHistory.trim(),
        about_father_experience: aboutFatherExperience.trim(),
      },
    };

    try {
      const res = await api.put('/admin/settings', payload);
      if (res.data.success) {
        setSuccessMessage('Business settings updated successfully and applied across website.');
        refetchSettings();
      }
    } catch (err: any) {
      setErrorMessage(err.response?.data?.message || 'Failed to update settings.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-20 text-supreme-silver text-xs uppercase tracking-wider">
        Loading business configuration...
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-16">
      <div>
        <h1 className="text-3xl font-heading font-extrabold uppercase text-white">
          Business Settings
        </h1>
        <p className="text-xs text-supreme-grey mt-0.5">
          Configure workshop address, WhatsApp connectivity, phone numbers, and website hero copy
        </p>
      </div>

      {successMessage && (
        <div className="p-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="p-3.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Compliance / Zero Fake Data Notice */}
      <div className="p-4 rounded-xl bg-supreme-surface border border-supreme-blue/30 flex items-start gap-3 text-xs text-supreme-silver">
        <ShieldAlert className="w-5 h-5 text-supreme-blue flex-shrink-0 mt-0.5" />
        <div>
          <strong className="text-white block font-semibold mb-0.5">
            Strict Business Accuracy Policy
          </strong>
          <span>
            WhatsApp buttons and phone call actions remain safely inactive on the public website until real phone numbers are entered below. No fabricated phone numbers or fake email addresses are used.
          </span>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* 1. General Identity */}
        <div className="bg-supreme-charcoal border border-supreme-border rounded-xl p-6 space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-supreme-blue border-b border-supreme-border pb-2">
            1. Business Identity
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
                Business Name
              </label>
              <input
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                required
                className="w-full px-3 py-2.5 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs sm:text-sm focus:outline-none focus:border-supreme-blue"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
                Tagline
              </label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs sm:text-sm focus:outline-none focus:border-supreme-blue"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
              General Overview
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs sm:text-sm focus:outline-none focus:border-supreme-blue"
            />
          </div>
        </div>

        {/* 2. Contact & WhatsApp Configuration */}
        <div className="bg-supreme-charcoal border border-supreme-border rounded-xl p-6 space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-supreme-blue border-b border-supreme-border pb-2">
            2. Contact & WhatsApp Setup
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
                WhatsApp Business Number
              </label>
              <input
                type="tel"
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                placeholder="e.g. +91 98XXXXXXXX"
                className="w-full px-3 py-2.5 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs sm:text-sm focus:outline-none focus:border-supreme-blue font-mono"
              />
              <p className="text-[11px] text-supreme-grey mt-1">
                Enter valid country code and mobile number (e.g. 919876543210).
              </p>
            </div>

            <div className="flex flex-col justify-end">
              <label className="flex items-center gap-3 p-3 rounded-lg bg-supreme-surface border border-supreme-border cursor-pointer">
                <input
                  type="checkbox"
                  checked={isWhatsappEnabled}
                  onChange={(e) => setIsWhatsappEnabled(e.target.checked)}
                  className="w-4 h-4 rounded text-supreme-blue bg-supreme-dark border-supreme-border"
                />
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-white block">
                    Enable WhatsApp Buttons
                  </span>
                  <span className="text-[10px] text-supreme-grey">
                    Activates WhatsApp CTA buttons across navigation and products
                  </span>
                </div>
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
                Primary Phone Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Leave blank if not yet configured"
                className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
                Official Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. contact@supremebatteries.in"
                className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
              />
            </div>
          </div>
        </div>

        {/* 3. Location & Timings */}
        <div className="bg-supreme-charcoal border border-supreme-border rounded-xl p-6 space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-supreme-blue border-b border-supreme-border pb-2">
            3. Workshop Location & Timings
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
                City
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
                District
              </label>
              <input
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
                State
              </label>
              <input
                type="text"
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
              Display Address
            </label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
                Weekday Hours
              </label>
              <input
                type="text"
                value={openingHoursWeekdays}
                onChange={(e) => setOpeningHoursWeekdays(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
                Sunday / Weekend Hours
              </label>
              <input
                type="text"
                value={openingHoursSunday}
                onChange={(e) => setOpeningHoursSunday(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
              Google Maps Search / Direct Link
            </label>
            <input
              type="url"
              value={googleMapsUrl}
              onChange={(e) => setGoogleMapsUrl(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue font-mono"
            />
          </div>
        </div>

        {/* 4. Hero Section & About Heritage Content */}
        <div className="bg-supreme-charcoal border border-supreme-border rounded-xl p-6 space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-supreme-blue border-b border-supreme-border pb-2">
            4. Homepage Hero & Heritage Copy
          </h2>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
              Hero Headline
            </label>
            <input
              type="text"
              value={heroHeadline}
              onChange={(e) => setHeroHeadline(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs sm:text-sm focus:outline-none focus:border-supreme-blue font-heading font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
              Hero Supporting Text
            </label>
            <textarea
              rows={2}
              value={heroSubheading}
              onChange={(e) => setHeroSubheading(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
              Business Background (10+ Years in Kagal)
            </label>
            <textarea
              rows={3}
              value={aboutHistory}
              onChange={(e) => setAboutHistory(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
              Father's Experience Description (Working Since Age 17)
            </label>
            <textarea
              rows={3}
              value={aboutFatherExperience}
              onChange={(e) => setAboutFatherExperience(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
            />
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end pt-4">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-8 py-3 rounded-lg text-xs font-bold uppercase tracking-wider bg-supreme-blue hover:bg-supreme-blue-hover text-white transition-all shadow-glow-blue-sm disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Updating Settings...' : 'Save All Settings'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminSettings;
