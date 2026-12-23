import React from 'react';
import { Link } from 'react-router-dom';
import {
  Wrench,
  Zap,
  ShieldCheck,
  Check,
  ArrowRight,
  Gauge,
  Sparkles,
  MapPin,
  Clock,
  Compass,
} from 'lucide-react';
import { IMAGES } from '../../utils/images';

export const About: React.FC = () => {
  return (
    <div className="space-y-0">
      {/* 1. Header Banner - Dark Industrial Workshop */}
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
            <span>Kagal, Kolhapur • Automotive Electrical & Battery Specialists</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-heading font-extrabold uppercase tracking-tight text-supreme-ivory max-w-4xl mx-auto leading-tight">
            The Craft of Pure Mechanical Discipline & Electrical Mastery
          </h1>

          <p className="text-supreme-silver font-sans text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Built on hands-on electrical problem solving, honest diagnostic assessments, and authorized battery distribution for Kagal and Kolhapur.
          </p>
        </div>
      </section>

      {/* 2. Editorial Story Section - Warm Ivory Background (Magazine Style) */}
      <section className="section-ivory py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Story Column */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <span className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper">
                  Origin & Heritage
                </span>
                <h2 className="text-3xl sm:text-5xl font-heading font-extrabold uppercase text-supreme-charcoal tracking-tight leading-tight">
                  Rooted in an Era of Manual Precision and Honest Trade
                </h2>
              </div>

              <blockquote className="border-l-4 border-supreme-copper pl-6 py-2 my-6">
                <p className="font-editorial text-xl sm:text-2xl text-supreme-charcoal italic leading-snug">
                  "A genuine electrical repairman doesn’t sell parts to replace an unknown flaw; he locates the weak wire, turns the copper commutator, and respects the machine."
                </p>
              </blockquote>

              <div className="space-y-5 font-sans text-sm sm:text-base leading-relaxed text-[#4A4B45]">
                <p>
                  Supreme Batteries has been a trusted cornerstone for motorists, commercial operators, and agricultural communities across Kagal and the Kolhapur district for over a decade.
                </p>
                <p>
                  The foundational bedrock of our workshop was established by the founder's father, who began working with heavy automotive alternators, copper armature rewinding, and wet-cell storage batteries at the age of 17.
                </p>
                <p>
                  Over decades of practical wrench time, every nuance of 12V and 24V starter circuitry, charging coil insulation, and electrochemical degradation became second nature. Today, that invaluable mechanical heritage is paired with modern micro-ohmmeter testing and authorized direct-from-factory inventory from Amaron, Powerzone, and Skytech.
                </p>
              </div>

              {/* Heritage Metric Badges */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#DED7C8]">
                <div className="bg-[#EAE4D7] p-5 rounded-sm border border-[#D5CDC0]">
                  <span className="block text-3xl sm:text-4xl font-heading font-extrabold text-supreme-charcoal">
                    10+ <span className="text-supreme-copper text-lg">YRS</span>
                  </span>
                  <span className="text-xs uppercase font-heading tracking-wider text-supreme-grey mt-1 block">
                    Workshop Standing
                  </span>
                </div>

                <div className="bg-[#EAE4D7] p-5 rounded-sm border border-[#D5CDC0]">
                  <span className="block text-3xl sm:text-4xl font-heading font-extrabold text-supreme-charcoal">
                    17 <span className="text-supreme-copper text-lg">AGE</span>
                  </span>
                  <span className="text-xs uppercase font-heading tracking-wider text-supreme-grey mt-1 block">
                    Father’s Craft Began
                  </span>
                </div>

                <div className="bg-[#EAE4D7] p-5 rounded-sm border border-[#D5CDC0]">
                  <span className="block text-3xl sm:text-4xl font-heading font-extrabold text-supreme-charcoal">
                    100%
                  </span>
                  <span className="text-xs uppercase font-heading tracking-wider text-supreme-grey mt-1 block">
                    Authorized Stock
                  </span>
                </div>
              </div>
            </div>

            {/* Right Photographic Layout Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="relative group">
                <div className="absolute -inset-2 bg-supreme-green/10 transform rotate-1 rounded-sm" />
                <div className="relative overflow-hidden rounded-sm border-2 border-supreme-charcoal bg-supreme-charcoal shadow-workshop">
                  <img
                    src={IMAGES.fatherLegacy}
                    alt="Authentic heritage mechanical craft"
                    className="w-full h-[420px] object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="p-4 bg-supreme-charcoal text-supreme-silver border-t border-supreme-charcoal-border flex items-center justify-between text-xs font-mono">
                    <span>ARCHIVAL WORKSHOP CRAFT</span>
                    <span className="text-supreme-copper font-heading">KAGAL • KOLHAPUR</span>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-[#E8E2D4] rounded-sm border border-[#D5CDC0] space-y-3">
                <div className="flex items-center gap-2 text-xs font-heading uppercase tracking-badge text-supreme-green">
                  <Sparkles className="w-4 h-4 text-supreme-copper" />
                  <span>The Supreme Standard</span>
                </div>
                <h4 className="font-heading text-lg font-bold uppercase text-supreme-charcoal">
                  Our Uncompromising Rule: Test Before Replace
                </h4>
                <p className="text-xs text-[#55544E] leading-relaxed">
                  Too many vehicle owners are urged to buy new batteries when the genuine problem is a loose ground cable, oxidized terminals, or failing diode rectifiers. We diagnose accurately every time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Dark Industrial Workshop Capabilities */}
      <section className="py-24 sm:py-28 bg-supreme-charcoal border-y border-supreme-charcoal-border relative overflow-hidden">
        <div className="absolute inset-0 bg-industrial-grain opacity-25 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper">
              Workshop Infrastructure
            </span>
            <h2 className="text-3xl sm:text-5xl font-heading font-extrabold uppercase text-supreme-ivory tracking-tight">
              Diagnostic Machinery & Bench Facilities
            </h2>
            <p className="text-supreme-silver text-sm sm:text-base leading-relaxed">
              Equipped to handle everything from precision high-revving motorcycle stators to heavy 24V agricultural and industrial freight batteries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-supreme-dark border border-supreme-charcoal-border rounded-sm overflow-hidden group hover:border-supreme-copper/50 transition-all shadow-workshop">
              <div className="h-52 overflow-hidden relative">
                <img
                  src={IMAGES.benchTesting}
                  alt="High Precision Battery Diagnostics"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter contrast-110"
                />
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded-xs bg-supreme-dark/90 border border-supreme-charcoal-border text-[10px] font-mono text-supreme-silver">
                  BENCH 01 // DIAGNOSTIC
                </div>
              </div>
              <div className="p-6 space-y-3">
                <h3 className="font-heading font-bold text-xl uppercase text-supreme-ivory group-hover:text-supreme-copper transition-colors">
                  Digital Conductance & Cell Load Testing
                </h3>
                <p className="text-supreme-grey text-xs sm:text-sm leading-relaxed">
                  We deploy calibrated load meters and cell-specific gravity hydrometers to deliver true CCA (Cold Cranking Amps) health figures without guesswork.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-supreme-dark border border-supreme-charcoal-border rounded-sm overflow-hidden group hover:border-supreme-copper/50 transition-all shadow-workshop">
              <div className="h-52 overflow-hidden relative">
                <img
                  src={IMAGES.workshopTools}
                  alt="Armature Rewinding Bench"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter contrast-110"
                />
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded-xs bg-supreme-dark/90 border border-supreme-charcoal-border text-[10px] font-mono text-supreme-silver">
                  BENCH 02 // ARMATURE & LATHE
                </div>
              </div>
              <div className="p-6 space-y-3">
                <h3 className="font-heading font-bold text-xl uppercase text-supreme-ivory group-hover:text-supreme-copper transition-colors">
                  Armature Turning & Copper Rewinding
                </h3>
                <p className="text-supreme-grey text-xs sm:text-sm leading-relaxed">
                  Specialized turning lathe and heavy copper magnet wire stations allow us to overhaul worn starter armatures and alternators that other shops discard.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-supreme-dark border border-supreme-charcoal-border rounded-sm overflow-hidden group hover:border-supreme-copper/50 transition-all shadow-workshop">
              <div className="h-52 overflow-hidden relative">
                <img
                  src={IMAGES.services.batteryCharging}
                  alt="Controlled Multi-Channel Charging"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter contrast-110"
                />
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded-xs bg-supreme-dark/90 border border-supreme-charcoal-border text-[10px] font-mono text-supreme-silver">
                  BENCH 03 // SLOW CHARGING BAY
                </div>
              </div>
              <div className="p-6 space-y-3">
                <h3 className="font-heading font-bold text-xl uppercase text-supreme-ivory group-hover:text-supreme-copper transition-colors">
                  Multi-Stage Rejuvenation & Charging
                </h3>
                <p className="text-supreme-grey text-xs sm:text-sm leading-relaxed">
                  Deep desulfation bench bays engineered to safely recharge flat batteries at controlled amperage, restoring plate active mass and specific gravity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Heritage Core Pillars Section - Warm Ivory */}
      <section className="section-ivory py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper">
                Guiding Principles
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-extrabold uppercase text-supreme-charcoal tracking-tight leading-tight">
                Why Drivers, Farmers, and Fleets Rely on Supreme
              </h2>
              <p className="text-sm sm:text-base text-[#4A4B45] leading-relaxed">
                Whether you walk into our workshop with a commuter motorcycle that won't start in the morning dew, or a commercial tractor stuck during harvesting, you receive direct, transparent technical support.
              </p>
              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-supreme-charcoal hover:bg-supreme-dark text-supreme-ivory rounded-sm font-heading font-bold uppercase tracking-wider text-xs transition-colors shadow-workshop-sm"
                >
                  <span>Connect With Our Workshop</span>
                  <ArrowRight className="w-4 h-4 text-supreme-copper" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 bg-[#E8E2D4] rounded-sm border border-[#D5CDC0] space-y-3">
                <div className="w-10 h-10 rounded-sm bg-supreme-green flex items-center justify-center text-supreme-ivory font-bold">
                  01
                </div>
                <h3 className="font-heading font-bold text-lg uppercase text-supreme-charcoal">
                  Direct Factory Authenticity
                </h3>
                <p className="text-xs text-[#55544E] leading-relaxed">
                  We supply 100% genuine sealed batteries from Amaron, Powerzone, and Skytech with full official manufacturer warranties.
                </p>
              </div>

              <div className="p-6 bg-[#E8E2D4] rounded-sm border border-[#D5CDC0] space-y-3">
                <div className="w-10 h-10 rounded-sm bg-supreme-green flex items-center justify-center text-supreme-ivory font-bold">
                  02
                </div>
                <h3 className="font-heading font-bold text-lg uppercase text-supreme-charcoal">
                  Trained Diagnostic Logic
                </h3>
                <p className="text-xs text-[#55544E] leading-relaxed">
                  We systematically inspect starting draw, parasitic drain, and stator output before suggesting any battery unit replacement.
                </p>
              </div>

              <div className="p-6 bg-[#E8E2D4] rounded-sm border border-[#D5CDC0] space-y-3">
                <div className="w-10 h-10 rounded-sm bg-supreme-green flex items-center justify-center text-supreme-ivory font-bold">
                  03
                </div>
                <h3 className="font-heading font-bold text-lg uppercase text-supreme-charcoal">
                  Heavy Agricultural & Fleet Readiness
                </h3>
                <p className="text-xs text-[#55544E] leading-relaxed">
                  Specialized understanding of severe agricultural vibration, dusty tractor duty cycles, and long-haul commercial transport power needs.
                </p>
              </div>

              <div className="p-6 bg-[#E8E2D4] rounded-sm border border-[#D5CDC0] space-y-3">
                <div className="w-10 h-10 rounded-sm bg-supreme-green flex items-center justify-center text-supreme-ivory font-bold">
                  04
                </div>
                <h3 className="font-heading font-bold text-lg uppercase text-supreme-charcoal">
                  Community-First Integrity
                </h3>
                <p className="text-xs text-[#55544E] leading-relaxed">
                  More than a decade serving Kagal means our reputation rests on fair pricing, honest advice, and relationships that endure.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Workshop Location & Contact CTA Banner - Industrial Black */}
      <section className="py-20 bg-supreme-dark border-t border-supreme-charcoal-border">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-supreme-charcoal border border-supreme-charcoal-border text-xs font-mono text-supreme-copper">
            <MapPin className="w-3.5 h-3.5" />
            <span>Kagal, Kolhapur District, Maharashtra</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold uppercase text-supreme-ivory tracking-tight">
            Need Expert Diagnostic Advice or a Battery Upgrade?
          </h2>

          <p className="text-supreme-silver text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Visit our workshop directly in Kagal for on-the-spot load testing or submit an inquiry for custom quotes on genuine brand stock.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-supreme-copper hover:bg-supreme-copper-hover text-supreme-ivory rounded-sm font-heading font-bold uppercase tracking-wider text-xs transition-colors shadow-copper"
            >
              <span>Enquire With Our Team</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/batteries"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-supreme-charcoal hover:bg-supreme-charcoal-surface text-supreme-silver hover:text-supreme-ivory border border-supreme-charcoal-border rounded-sm font-heading font-bold uppercase tracking-wider text-xs transition-colors"
            >
              <span>Browse Battery Models</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
