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
} from 'lucide-react';
import api from '../../services/api';
import { useSettings } from '../../context/SettingsContext';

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
    <div className="space-y-16 pb-20">
      {/* Header */}
      <section className="relative py-16 bg-supreme-charcoal border-b border-supreme-border overflow-hidden">
        <div className="absolute inset-0 bg-automotive-grid opacity-20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-supreme-blue">
            Direct Assistance
          </span>
          <h1 className="text-4xl sm:text-5xl font-heading font-extrabold uppercase text-white mt-2">
            Contact Supreme Batteries
          </h1>
          <p className="text-supreme-silver text-sm sm:text-base max-w-2xl mx-auto mt-3">
            Reach out for authorized battery sales, two-wheeler maintenance, alternator testing, armature rewinding or emergency assistance in Kagal.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Workshop Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-supreme-blue">
                Workshop Location
              </span>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold uppercase text-white mt-1">
                Kagal, District Kolhapur
              </h2>
              <p className="text-supreme-silver text-xs sm:text-sm mt-2 leading-relaxed">
                Visit our workshop for on-the-spot battery condition testing, terminal cleaning, and professional automotive servicing.
              </p>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-supreme-charcoal border border-supreme-border flex items-start gap-3">
                <MapPin className="w-5 h-5 text-supreme-blue flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-white">Workshop Address</h4>
                  <p className="text-xs text-supreme-silver mt-1">
                    {settings.address || 'Kagal, District Kolhapur, Maharashtra, India'}
                  </p>
                  <a
                    href={
                      settings.google_maps_url ||
                      'https://www.google.com/maps/search/?api=1&query=Kagal+Kolhapur+Maharashtra'
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-2 text-xs font-semibold text-supreme-blue hover:underline"
                  >
                    Open in Google Maps &rarr;
                  </a>
                </div>
              </div>

              {settings.phone && (
                <div className="p-4 rounded-xl bg-supreme-charcoal border border-supreme-border flex items-start gap-3">
                  <Phone className="w-5 h-5 text-supreme-blue flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-white">Direct Phone</h4>
                    <a
                      href={`tel:${settings.phone}`}
                      className="text-xs text-supreme-silver hover:text-white mt-1 block"
                    >
                      {settings.phone}
                    </a>
                  </div>
                </div>
              )}

              {settings.email && (
                <div className="p-4 rounded-xl bg-supreme-charcoal border border-supreme-border flex items-start gap-3">
                  <Mail className="w-5 h-5 text-supreme-blue flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-white">Email</h4>
                    <a
                      href={`mailto:${settings.email}`}
                      className="text-xs text-supreme-silver hover:text-white mt-1 block"
                    >
                      {settings.email}
                    </a>
                  </div>
                </div>
              )}

              <div className="p-4 rounded-xl bg-supreme-charcoal border border-supreme-border flex items-start gap-3">
                <Clock className="w-5 h-5 text-supreme-blue flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-white">Operating Hours</h4>
                  <p className="text-xs text-supreme-silver mt-1">
                    {settings.opening_hours_weekdays || 'Monday - Saturday: 9:00 AM - 8:30 PM'}
                  </p>
                  <p className="text-xs text-supreme-grey mt-0.5">
                    {settings.opening_hours_sunday || 'Sunday: Emergency / On Request'}
                  </p>
                </div>
              </div>

              {/* WhatsApp Business Action */}
              {isWhatsappActive && (
                <div className="p-5 rounded-xl bg-[#25D366]/10 border border-[#25D366]/30 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <MessageSquare className="w-6 h-6 text-[#25D366]" />
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                        WhatsApp Business
                      </h4>
                      <p className="text-[11px] text-supreme-silver">
                        Fast replies during workshop hours
                      </p>
                    </div>
                  </div>
                  <a
                    href={`https://wa.me/${whatsappCleanNumber}?text=Hello%20Supreme%20Batteries,%20I%20have%20an%20enquiry.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider bg-[#25D366] text-black hover:bg-[#20ba5a] transition-colors"
                  >
                    Chat Now
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Contact & Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-supreme-charcoal border border-supreme-border rounded-2xl p-6 sm:p-10 shadow-automotive relative">
              <h3 className="font-heading font-bold text-2xl uppercase tracking-wider text-white mb-2">
                Send Customer Enquiry
              </h3>
              <p className="text-supreme-silver text-xs mb-6">
                Fill in your details below. Your enquiry will be logged directly into our system and attended to promptly.
              </p>

              {submitted ? (
                <div className="p-8 rounded-xl bg-supreme-surface border border-emerald-500/30 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-400">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-heading font-bold text-2xl text-white uppercase">
                    Enquiry Received
                  </h4>
                  <p className="text-supreme-silver text-xs max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out to Supreme Batteries! Our technicians have received your request and will contact you via phone or message shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-supreme-blue text-white"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  {serverError && (
                    <div className="p-4 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>{serverError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
                        Your Full Name <span className="text-supreme-blue">*</span>
                      </label>
                      <input
                        type="text"
                        {...register('customerName')}
                        placeholder="e.g. Ramesh Patil"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs sm:text-sm placeholder-supreme-muted focus:outline-none focus:border-supreme-blue"
                      />
                      {errors.customerName && (
                        <p className="text-rose-400 text-[11px] mt-1">
                          {errors.customerName.message}
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
                        Phone Number <span className="text-supreme-blue">*</span>
                      </label>
                      <input
                        type="tel"
                        {...register('phone')}
                        placeholder="e.g. 9876543210"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs sm:text-sm placeholder-supreme-muted focus:outline-none focus:border-supreme-blue"
                      />
                      {errors.phone && (
                        <p className="text-rose-400 text-[11px] mt-1">{errors.phone.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email (Optional) */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
                        Email Address <span className="text-supreme-muted font-normal">(Optional)</span>
                      </label>
                      <input
                        type="email"
                        {...register('email')}
                        placeholder="e.g. name@example.com"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs sm:text-sm placeholder-supreme-muted focus:outline-none focus:border-supreme-blue"
                      />
                      {errors.email && (
                        <p className="text-rose-400 text-[11px] mt-1">{errors.email.message}</p>
                      )}
                    </div>

                    {/* Vehicle Type / Model */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
                        Vehicle / Equipment Model <span className="text-supreme-muted font-normal">(Optional)</span>
                      </label>
                      <input
                        type="text"
                        {...register('vehicleType')}
                        placeholder="e.g. Hero Splendor, Swift, Mahindra Tractor"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs sm:text-sm placeholder-supreme-muted focus:outline-none focus:border-supreme-blue"
                      />
                    </div>
                  </div>

                  {/* Service / Product Interested In */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
                      Service / Product of Interest
                    </label>
                    <input
                      type="text"
                      {...register('serviceInterested')}
                      placeholder="e.g. Two-Wheeler Battery, Armature Repair, Car Battery..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs sm:text-sm placeholder-supreme-muted focus:outline-none focus:border-supreme-blue"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
                      Requirement Details <span className="text-supreme-blue">*</span>
                    </label>
                    <textarea
                      rows={4}
                      {...register('message')}
                      placeholder="Please describe your vehicle problem or what battery assistance you need..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs sm:text-sm placeholder-supreme-muted focus:outline-none focus:border-supreme-blue"
                    />
                    {errors.message && (
                      <p className="text-rose-400 text-[11px] mt-1">{errors.message.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-supreme-blue hover:bg-supreme-blue-hover text-white transition-all shadow-glow-blue-sm flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Sending Your Enquiry...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Enquiry</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Google Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl overflow-hidden border border-supreme-border shadow-automotive bg-supreme-charcoal">
          <div className="p-4 border-b border-supreme-border flex items-center justify-between text-xs">
            <span className="font-bold uppercase tracking-wider text-supreme-silver">
              Location Map &bull; Kagal, Kolhapur
            </span>
            <a
              href={
                settings.google_maps_url ||
                'https://www.google.com/maps/search/?api=1&query=Kagal+Kolhapur+Maharashtra'
              }
              target="_blank"
              rel="noopener noreferrer"
              className="text-supreme-blue hover:underline"
            >
              Get Directions &rarr;
            </a>
          </div>
          <div className="h-80 sm:h-96 w-full">
            <iframe
              title="Supreme Batteries Google Maps Location"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(95%)' }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q=Kagal,%20Kolhapur,%20Maharashtra&t=&z=14&ie=UTF8&iwloc=&output=embed"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
