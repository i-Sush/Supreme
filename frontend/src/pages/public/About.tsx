import React from 'react';
import { Link } from 'react-router-dom';
import {
  Shield,
  Award,
  Users,
  CheckCircle,
  Wrench,
  Zap,
  Clock,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';

export const About: React.FC = () => {
  const { settings } = useSettings();

  return (
    <div className="space-y-20 pb-20">
      {/* Header Banner */}
      <section className="relative py-20 bg-supreme-charcoal border-b border-supreme-border overflow-hidden">
        <div className="absolute inset-0 bg-automotive-grid opacity-20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-supreme-blue">
            Heritage & Technical Craft
          </span>
          <h1 className="text-4xl sm:text-5xl font-heading font-extrabold uppercase text-white mt-2">
            About Supreme Batteries
          </h1>
          <p className="text-supreme-silver text-sm sm:text-base max-w-2xl mx-auto mt-3">
            Built on hands-on electrical mastery, trusted battery engineering, and honest community service in Kagal, Kolhapur.
          </p>
        </div>
      </section>

      {/* Main Story & Father's Legacy */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-supreme-blue">
              Our Journey
            </span>
            <h2 className="text-3xl font-heading font-bold uppercase text-white leading-tight">
              A Legacy of Real Automotive Craftsmanship
            </h2>
            <div className="space-y-4 text-supreme-silver text-sm sm:text-base leading-relaxed">
              <p>
                Supreme Batteries has been serving vehicle owners, agricultural operators, and transport drivers across Kagal and Kolhapur district for approximately a decade or longer.
              </p>
              <p>
                What distinguishes our workshop is not marketing slogans, but deep-seated technical craftsmanship. Our foundation is anchored by the owner's father, who began working with automotive electrical systems and battery engineering at the age of 17.
              </p>
              <p>
                Decades of hands-on experience in alternator overhauls, copper armature rewinding, starter motor diagnostics, and bench charging have been passed down through generations. Today, Supreme Batteries blends traditional electrical craftsmanship with modern diagnostic instruments and authorized dealership standards.
              </p>
            </div>

            <div className="pt-2">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-supreme-charcoal border border-supreme-border">
                  <span className="text-2xl font-heading font-bold text-supreme-blue block">10+ Yrs</span>
                  <span className="text-xs text-supreme-grey">Local Workshop Trust</span>
                </div>
                <div className="p-4 rounded-xl bg-supreme-charcoal border border-supreme-border">
                  <span className="text-2xl font-heading font-bold text-supreme-blue block">Age 17</span>
                  <span className="text-xs text-supreme-grey">Father Began Craft</span>
                </div>
                <div className="p-4 rounded-xl bg-supreme-charcoal border border-supreme-border col-span-2 sm:col-span-1">
                  <span className="text-2xl font-heading font-bold text-supreme-blue block">100%</span>
                  <span className="text-xs text-supreme-grey">Genuine Batteries</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-supreme-charcoal border border-supreme-border rounded-2xl p-8 space-y-6 shadow-automotive relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-supreme-blue/10 rounded-full blur-2xl" />

              <h3 className="font-heading font-bold text-xl uppercase tracking-wider text-white border-b border-supreme-border pb-3">
                Our Core Principles
              </h3>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-supreme-blue flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-medium">Accurate Diagnostics First</strong>
                    <span className="text-supreme-grey">
                      We never recommend replacing a battery when the issue is merely a loose alternator belt or dirty terminal.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-supreme-blue flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-medium">Only Genuine Brand Factory Stock</strong>
                    <span className="text-supreme-grey">
                      Authorized supply of Amaron, Powerzone, and Skytech batteries with full official manufacturer warranties.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-supreme-blue flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-medium">Precision Mechanical & Armature Care</strong>
                    <span className="text-supreme-grey">
                      Specialized rewinding and turning equipment to repair heavy-duty starter motors and alternators.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-supreme-blue flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-medium">Fairness & Long-Term Relationships</strong>
                    <span className="text-supreme-grey">
                      We treat every bike rider, car driver, tractor owner, and transport operator with respect and transparent advice.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities & Capability */}
      <section className="bg-supreme-charcoal border-y border-supreme-border py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-supreme-blue">
              Infrastructure
            </span>
            <h2 className="text-3xl font-heading font-bold uppercase text-white mt-1">
              Workshop Capabilities in Kagal
            </h2>
            <p className="text-supreme-grey text-xs sm:text-sm mt-2">
              From compact two-wheeler batteries to heavy 24V commercial transport setups, our equipment handles the full spectrum.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-supreme-surface p-6 rounded-xl border border-supreme-border space-y-3">
              <Zap className="w-8 h-8 text-supreme-blue" />
              <h3 className="font-heading font-bold text-xl text-white">Battery Health Testing</h3>
              <p className="text-supreme-silver text-xs leading-relaxed">
                High-precision load testers, digital conductivity meters, and hydrometer cell density equipment ensure an objective verdict on battery life.
              </p>
            </div>

            <div className="bg-supreme-surface p-6 rounded-xl border border-supreme-border space-y-3">
              <Wrench className="w-8 h-8 text-supreme-blue" />
              <h3 className="font-heading font-bold text-xl text-white">Precision Armature Bench</h3>
              <p className="text-supreme-silver text-xs leading-relaxed">
                Dedicated lathe and rewinding bench for motor commutators, coil insulation, armature turning, and dynamic balancing.
              </p>
            </div>

            <div className="bg-supreme-surface p-6 rounded-xl border border-supreme-border space-y-3">
              <ShieldCheck className="w-8 h-8 text-supreme-blue" />
              <h3 className="font-heading font-bold text-xl text-white">Controlled Bench Charging</h3>
              <p className="text-supreme-silver text-xs leading-relaxed">
                Multi-channel charging stations for deep-recovery desulfation and controlled constant-current battery rejuvenation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-6">
        <h2 className="text-3xl font-heading font-bold uppercase text-white">
          Experience the Supreme Difference
        </h2>
        <p className="text-supreme-silver text-sm max-w-xl mx-auto">
          Visit our workshop in Kagal, Kolhapur or submit an online inquiry for vehicle repairs and genuine battery recommendations.
        </p>
        <div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-supreme-blue hover:bg-supreme-blue-hover text-white transition-all shadow-glow-blue-sm"
          >
            <span>Speak With Our Team</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
