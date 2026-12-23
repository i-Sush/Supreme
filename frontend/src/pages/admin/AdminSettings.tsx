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
        setSuccessMessage('Business configuration successfully saved and applied across the public website.');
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
      <div className="text-center py-20 text-supreme-grey text-xs font-heading uppercase tracking-wider">
        Loading business configuration...
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-16">
      <div className="border-b border-[#D5CDC0] pb-6">
        <span className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper block">
          Workshop Master Parameters
        </span>
        <h1 className="text-3xl font-heading font-extrabold uppercase text-supreme-charcoal tracking-tight">
          Business Settings & Configuration
        </h1>
        <p className="text-xs text-supreme-grey mt-0.5 font-sans">
          Configure workshop address, WhatsApp activation, operating hours, phone numbers, and website copy.
        </p>
      </div>

      {successMessage && (
        <div className="p-3.5 rounded-xs bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="p-3.5 rounded-xs bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Compliance Notice */}
      <div className="p-4 rounded-sm bg-supreme-green/10 border border-supreme-green text-xs text-supreme-charcoal flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-supreme-green flex-shrink-0 mt-0.5" />
        <div>
          <strong className="text-supreme-charcoal block font-heading uppercase tracking-wider font-bold mb-0.5">
            Strict Business Accuracy Protocol
          </strong>
          <span className="text-[#55544E] font-sans">
            WhatsApp buttons and phone call actions remain safely inactive on the public website until real phone numbers are entered below. No fabricated phone numbers or dummy emails are exposed to users.
          </span>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* 1. General Identity */}
        <div className="bg-white border border-[#D5CDC0] rounded-sm p-6 sm:p-7 space-y-4 shadow-sm">
          <h2 className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper border-b border-[#EAE4D7] pb-2">
            1. Business Identity
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1.5">
                Business Name
              </label>
              <input
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                required
                className="w-full px-3 py-2.5 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs sm:text-sm focus:outline-none focus:border-supreme-copper"
              />
            </div>

            <div>
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1.5">
                Brand Tagline
              </label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs sm:text-sm focus:outline-none focus:border-supreme-copper"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1.5">
              General Workshop Synopsis
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs sm:text-sm focus:outline-none focus:border-supreme-copper font-sans"
            />
          </div>
        </div>

        {/* 2. Contact & WhatsApp Configuration */}
        <div className="bg-white border border-[#D5CDC0] rounded-sm p-6 sm:p-7 space-y-4 shadow-sm">
          <h2 className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper border-b border-[#EAE4D7] pb-2">
            2. Contact & WhatsApp Dispatch
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1.5">
                WhatsApp Business Number (with country code)
              </label>
              <input
                type="tel"
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                placeholder="e.g. +91 98XXXXXXXX"
                className="w-full px-3 py-2.5 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs sm:text-sm focus:outline-none focus:border-supreme-copper font-mono"
              />
            </div>

            <div className="flex items-center pt-6">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isWhatsappEnabled}
                  onChange={(e) => setIsWhatsappEnabled(e.target.checked)}
                  className="w-4 h-4 rounded text-supreme-copper focus:ring-0"
                />
                <span className="text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal">
                  Enable WhatsApp Floating Buttons & Quick Actions
                </span>
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1.5">
                Primary Telephone
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. +91 98XXXXXXXX"
                className="w-full px-3 py-2.5 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs sm:text-sm focus:outline-none focus:border-supreme-copper font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1.5">
                Official Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. contact@supremebatteries.com"
                className="w-full px-3 py-2.5 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs sm:text-sm focus:outline-none focus:border-supreme-copper"
              />
            </div>
          </div>
        </div>

        {/* 3. Physical Address & Location */}
        <div className="bg-white border border-[#D5CDC0] rounded-sm p-6 sm:p-7 space-y-4 shadow-sm">
          <h2 className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper border-b border-[#EAE4D7] pb-2">
            3. Workshop Location & Google Maps
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1.5">
                City / Town
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper"
              />
            </div>

            <div>
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1.5">
                District
              </label>
              <input
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper"
              />
            </div>

            <div>
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1.5">
                State
              </label>
              <input
                type="text"
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1.5">
              Full Physical Address
            </label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper"
            />
          </div>

          <div>
            <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1.5">
              Google Maps Location Link
            </label>
            <input
              type="url"
              value={googleMapsUrl}
              onChange={(e) => setGoogleMapsUrl(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper font-mono"
            />
          </div>
        </div>

        {/* 4. Operating Hours */}
        <div className="bg-white border border-[#D5CDC0] rounded-sm p-6 sm:p-7 space-y-4 shadow-sm">
          <h2 className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper border-b border-[#EAE4D7] pb-2">
            4. Workshop Operating Hours
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1.5">
                Weekdays (Monday – Saturday)
              </label>
              <input
                type="text"
                value={openingHoursWeekdays}
                onChange={(e) => setOpeningHoursWeekdays(e.target.value)}
                placeholder="e.g. Mon - Sat: 9:00 AM - 8:30 PM"
                className="w-full px-3 py-2.5 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper"
              />
            </div>

            <div>
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1.5">
                Sunday / Emergency Service
              </label>
              <input
                type="text"
                value={openingHoursSunday}
                onChange={(e) => setOpeningHoursSunday(e.target.value)}
                placeholder="e.g. Sunday: Emergency / On Request"
                className="w-full px-3 py-2.5 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper"
              />
            </div>
          </div>
        </div>

        {/* 5. Editorial & Heritage Story Copy */}
        <div className="bg-white border border-[#D5CDC0] rounded-sm p-6 sm:p-7 space-y-4 shadow-sm">
          <h2 className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper border-b border-[#EAE4D7] pb-2">
            5. Editorial & Heritage Copy
          </h2>

          <div>
            <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1.5">
              Hero Section Display Headline
            </label>
            <input
              type="text"
              value={heroHeadline}
              onChange={(e) => setHeroHeadline(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper font-heading uppercase"
            />
          </div>

          <div>
            <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1.5">
              Hero Section Subheading
            </label>
            <textarea
              rows={2}
              value={heroSubheading}
              onChange={(e) => setHeroSubheading(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper font-sans"
            />
          </div>

          <div>
            <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1.5">
              Father's Legacy & Workshop History Details
            </label>
            <textarea
              rows={3}
              value={aboutFatherExperience}
              onChange={(e) => setAboutFatherExperience(e.target.value)}
              placeholder="Background notes on founder's father working in electrical craft from age 17..."
              className="w-full px-3 py-2.5 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper font-sans"
            />
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end pt-4">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xs text-xs font-heading font-bold uppercase tracking-wider bg-supreme-copper hover:bg-supreme-copper-hover text-supreme-ivory transition-colors shadow-copper disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Applying Settings...' : 'Save Configuration'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminSettings;
