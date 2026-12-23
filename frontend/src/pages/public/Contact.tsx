import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  Send,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Wrench,
  Sparkles,
} from 'lucide-react';
import api from '../../services/api';
import { useSettings } from '../../context/SettingsContext';
import { IMAGES } from '../../utils/images';

const contactFormSchema = z.object({
  customerName: z.string().min(2, 'Please enter your full name'),
  phone: z.string().min(10, 'Please enter a valid phone number (at least 10 digits)'),
  email: z.string().email('Please enter a valid email address').optional().or(z.literal('')),
  serviceInterested: z.string().optional(),
  vehicleType: z.string().optional(),
  message: z.string().min(5, 'Please provide details about your vehicle or required service'),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export const Contact: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { settings } = useSettings();
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const prefilledService = searchParams.get('service') || '';
  const prefilledProduct = searchParams.get('product') || '';

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      customerName: '',
      phone: '',
      email: '',
      serviceInterested: prefilledProduct
        ? `Battery: ${prefilledProduct}`
        : prefilledService
          ? `Service: ${prefilledService}`
          : '',
      vehicleType: '',
      message: '',
    },
  });

  useEffect(() => {
    if (prefilledProduct) {
      setValue('serviceInterested', `Battery: ${prefilledProduct}`);
      setValue('message', `Inquiring about availability and pricing for ${prefilledProduct}.`);
    } else if (prefilledService) {
      setValue('serviceInterested', `Service: ${prefilledService}`);
      setValue('message', `Requesting assistance / quote for ${prefilledService}.`);
    }
  }, [prefilledProduct, prefilledService, setValue]);

  const onSubmit = async (data: ContactFormData) => {
    setServerError(null);
    try {
      const res = await api.post('/enquiries', data);
      if (res.data.success) {
        setSubmitted(true);
        reset();
      } else {
        setServerError(res.data.message || 'Failed to submit enquiry.');
      }
    } catch (err: any) {
      setServerError(
        err.response?.data?.message || 'Failed to submit your enquiry. Please check the form and try again.'
      );
    }
  };

  const isWhatsappActive =
    settings.is_whatsapp_enabled === 'true' &&
    !!settings.whatsapp_number &&
    settings.whatsapp_number.trim() !== '';

  const whatsappCleanNumber = (settings.whatsapp_number || '').replace(/[^0-9]/g, '');

  return (
    <div className="space-y-0">
      {/* 1. Header Banner - Industrial Dark */}
      <section className="relative py-24 sm:py-28 bg-supreme-dark border-b border-supreme-charcoal-border overflow-hidden">
        <div
          className="absolute inset-0 opacity-15 bg-cover bg-center mix-blend-luminosity filter contrast-125"
          style={{ backgroundImage: `url(${IMAGES.workshopInterior})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-supreme-dark via-supreme-dark/90 to-supreme-dark/70" />
        <div className="absolute inset-0 bg-industrial-grain opacity-40 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm bg-supreme-green/40 border border-supreme-green text-[11px] font-heading uppercase tracking-badge text-supreme-silver">
            <span className="w-1.5 h-1.5 rounded-full bg-supreme-copper animate-pulse" />
            <span>Direct Workshop Consultation • Kagal, Kolhapur</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-heading font-extrabold uppercase tracking-tight text-supreme-ivory max-w-4xl mx-auto leading-tight">
            Consult With Our Electrical & Battery Specialists
          </h1>

          <p className="text-supreme-silver font-sans text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Reach out for authorized Amaron, Powerzone, or Skytech battery quotes, two-wheeler mechanical work, starter motor diagnostics, or emergency bench assistance.
          </p>
        </div>
      </section>

      {/* 2. Main Consultation & Form Section - Warm Ivory */}
      <section className="section-ivory py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Column: Workshop Contact Details Card in Charcoal */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-2">
                <span className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper">
                  Workshop Headquarters
                </span>
                <h2 className="text-3xl font-heading font-extrabold uppercase text-supreme-charcoal tracking-tight">
                  Kagal, District Kolhapur
                </h2>
                <p className="text-xs sm:text-sm text-[#4A4B45] leading-relaxed font-sans">
                  Visit our workshop for on-the-spot battery condition testing, terminal desulfation, armature checks, and professional automotive servicing.
                </p>
              </div>

              {/* Information Cards Stack */}
              <div className="space-y-4">
                {/* Location */}
                <div className="p-5 rounded-sm bg-supreme-charcoal border border-supreme-charcoal-border text-supreme-ivory space-y-2 shadow-workshop-sm">
                  <div className="flex items-center gap-2.5 text-xs font-heading uppercase tracking-badge text-supreme-copper">
                    <MapPin className="w-4 h-4" />
                    <span>Workshop Address</span>
                  </div>
                  <p className="text-xs sm:text-sm text-supreme-silver leading-relaxed font-sans">
                    {settings.address || 'Kagal, District Kolhapur, Maharashtra, India'}
                  </p>
                  <a
                    href={
                      settings.google_maps_url ||
                      'https://www.google.com/maps/search/?api=1&query=Kagal+Kolhapur+Maharashtra'
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block pt-1 text-xs font-heading font-bold uppercase tracking-wider text-supreme-copper hover:underline"
                  >
                    Open in Google Maps &rarr;
                  </a>
                </div>

                {/* Phone */}
                {settings.phone && (
                  <div className="p-5 rounded-sm bg-supreme-charcoal border border-supreme-charcoal-border text-supreme-ivory space-y-1 shadow-workshop-sm">
                    <div className="flex items-center gap-2.5 text-xs font-heading uppercase tracking-badge text-supreme-copper">
                      <Phone className="w-4 h-4" />
                      <span>Direct Telephone</span>
                    </div>
                    <a
                      href={`tel:${settings.phone}`}
                      className="text-base font-mono font-bold text-supreme-ivory hover:text-supreme-copper transition-colors block"
                    >
                      {settings.phone}
                    </a>
                  </div>
                )}

                {/* Email */}
                {settings.email && (
                  <div className="p-5 rounded-sm bg-supreme-charcoal border border-supreme-charcoal-border text-supreme-ivory space-y-1 shadow-workshop-sm">
                    <div className="flex items-center gap-2.5 text-xs font-heading uppercase tracking-badge text-supreme-copper">
                      <Mail className="w-4 h-4" />
                      <span>Electronic Correspondence</span>
                    </div>
                    <a
                      href={`mailto:${settings.email}`}
                      className="text-xs sm:text-sm font-sans text-supreme-silver hover:text-supreme-copper transition-colors block"
                    >
                      {settings.email}
                    </a>
                  </div>
                )}

                {/* Operating Hours */}
                <div className="p-5 rounded-sm bg-supreme-charcoal border border-supreme-charcoal-border text-supreme-ivory space-y-2 shadow-workshop-sm">
                  <div className="flex items-center gap-2.5 text-xs font-heading uppercase tracking-badge text-supreme-copper">
                    <Clock className="w-4 h-4" />
                    <span>Workshop Hours</span>
                  </div>
                  <div className="text-xs sm:text-sm font-sans space-y-1">
                    <p className="text-supreme-silver">
                      {settings.opening_hours_weekdays || 'Monday – Saturday: 9:00 AM – 8:30 PM'}
                    </p>
                    <p className="text-supreme-grey text-xs">
                      {settings.opening_hours_sunday || 'Sunday: Emergency Electrical Service On-Call'}
                    </p>
                  </div>
                </div>

                {/* WhatsApp Action Card */}
                {isWhatsappActive && (
                  <div className="p-6 rounded-sm bg-supreme-green border border-supreme-green-dark text-supreme-ivory space-y-3 shadow-workshop-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-supreme-dark/40 flex items-center justify-center flex-shrink-0">
                        <MessageSquare className="w-5 h-5 text-supreme-copper" />
                      </div>
                      <div>
                        <h4 className="font-heading font-bold text-lg uppercase tracking-tight text-supreme-ivory">
                          WhatsApp Business
                        </h4>
                        <p className="text-xs text-supreme-silver">
                          Direct chat with our technicians for instant battery quotes
                        </p>
                      </div>
                    </div>

                    <a
                      href={`https://wa.me/${whatsappCleanNumber}?text=${encodeURIComponent(
                        'Hello Supreme Batteries, I would like to inquire about automotive batteries and workshop service in Kagal.'
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xs bg-supreme-dark hover:bg-supreme-charcoal text-supreme-ivory font-heading font-bold uppercase tracking-wider text-xs transition-colors shadow-sm"
                    >
                      <span>Open WhatsApp Chat</span>
                      <Send className="w-3.5 h-3.5 text-supreme-copper" />
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Enquiry Form in White / Metallic Card */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-sm border border-[#D5CDC0] p-8 sm:p-10 shadow-workshop">
                <div className="space-y-2 border-b border-[#EAE4D7] pb-6 mb-6">
                  <span className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper">
                    Direct Logging
                  </span>
                  <h3 className="font-heading font-extrabold text-2xl sm:text-3xl uppercase text-supreme-charcoal tracking-tight">
                    Submit Customer Service Request
                  </h3>
                  <p className="text-xs sm:text-sm text-[#55544E] font-sans">
                    Fill in your details below. Your enquiry will be logged into our workshop dispatch system and responded to directly.
                  </p>
                </div>

                {submitted ? (
                  <div className="p-8 rounded-sm bg-[#FAF7F0] border border-[#D5CDC0] text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-supreme-green/20 border border-supreme-green flex items-center justify-center mx-auto text-supreme-green">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h4 className="font-heading font-extrabold text-2xl text-supreme-charcoal uppercase tracking-tight">
                      Enquiry Logged Successfully
                    </h4>
                    <p className="text-xs sm:text-sm text-[#55544E] max-w-md mx-auto leading-relaxed">
                      Thank you for contacting Supreme Batteries! Our master electrical workshop team has received your vehicle details and will get in touch with you shortly.
                    </p>
                    <div className="pt-2">
                      <button
                        onClick={() => setSubmitted(false)}
                        className="px-6 py-2.5 rounded-sm bg-supreme-charcoal hover:bg-supreme-copper text-supreme-ivory text-xs font-heading font-bold uppercase tracking-wider transition-colors"
                      >
                        Submit Another Request
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    {serverError && (
                      <div className="p-4 rounded-sm bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                        <span>{serverError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Name */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal">
                          Your Full Name <span className="text-supreme-copper">*</span>
                        </label>
                        <input
                          type="text"
                          {...register('customerName')}
                          placeholder="e.g. Ramesh Patil"
                          className="w-full px-4 py-2.5 rounded-sm bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs sm:text-sm focus:outline-none focus:border-supreme-copper"
                        />
                        {errors.customerName && (
                          <p className="text-xs text-red-600 font-sans">{errors.customerName.message}</p>
                        )}
                      </div>

                      {/* Phone */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal">
                          Phone Number <span className="text-supreme-copper">*</span>
                        </label>
                        <input
                          type="tel"
                          {...register('phone')}
                          placeholder="e.g. 9876543210"
                          className="w-full px-4 py-2.5 rounded-sm bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs sm:text-sm focus:outline-none focus:border-supreme-copper"
                        />
                        {errors.phone && (
                          <p className="text-xs text-red-600 font-sans">{errors.phone.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Email */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal">
                          Email Address <span className="text-supreme-grey text-[10px] font-normal font-sans">(Optional)</span>
                        </label>
                        <input
                          type="email"
                          {...register('email')}
                          placeholder="e.g. name@example.com"
                          className="w-full px-4 py-2.5 rounded-sm bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs sm:text-sm focus:outline-none focus:border-supreme-copper"
                        />
                        {errors.email && (
                          <p className="text-xs text-red-600 font-sans">{errors.email.message}</p>
                        )}
                      </div>

                      {/* Vehicle Type / Model */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal">
                          Vehicle Make & Model
                        </label>
                        <input
                          type="text"
                          {...register('vehicleType')}
                          placeholder="e.g. Hero Splendor, Swift Dzire, Mahindra Tractor"
                          className="w-full px-4 py-2.5 rounded-sm bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs sm:text-sm focus:outline-none focus:border-supreme-copper"
                        />
                      </div>
                    </div>

                    {/* Service Interested In */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal">
                        Service or Battery Model Interested In
                      </label>
                      <input
                        type="text"
                        {...register('serviceInterested')}
                        placeholder="e.g. Car Battery Replacement, Armature Rewinding, Battery Charging"
                        className="w-full px-4 py-2.5 rounded-sm bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs sm:text-sm focus:outline-none focus:border-supreme-copper"
                      />
                    </div>

                    {/* Message Details */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal">
                        Problem Details or Query <span className="text-supreme-copper">*</span>
                      </label>
                      <textarea
                        rows={4}
                        {...register('message')}
                        placeholder="Describe the issue with your vehicle starting, battery age, or specific requirement..."
                        className="w-full px-4 py-2.5 rounded-sm bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs sm:text-sm focus:outline-none focus:border-supreme-copper"
                      />
                      {errors.message && (
                        <p className="text-xs text-red-600 font-sans">{errors.message.message}</p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-4 rounded-sm bg-supreme-copper hover:bg-supreme-copper-hover disabled:bg-supreme-grey text-supreme-ivory font-heading font-bold uppercase tracking-wider text-xs transition-colors shadow-copper flex items-center justify-center gap-2"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-4 h-4 border-2 border-supreme-ivory border-r-transparent rounded-full animate-spin" />
                            <span>Transmitting Request...</span>
                          </>
                        ) : (
                          <>
                            <span>Transmit Workshop Enquiry</span>
                            <Send className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-center text-[11px] text-supreme-grey font-sans pt-1">
                      Our workshop team in Kagal reviews and responds to all enquiries directly.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
