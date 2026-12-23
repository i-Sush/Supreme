import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowUpRight,
  BatteryCharging,
  Car,
  ChevronDown,
  MessageSquare,
  Phone,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Tractor,
  Wrench,
  Zap,
} from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import type { BatteryAnimationState } from '../../components/concepts/BatteryModel3D';

const StudioScene3D = lazy(() => import('../../components/concepts/StudioScene3D'));

gsap.registerPlugin(ScrollTrigger);

interface ServiceStage {
  id: string;
  step: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaTo: string;
  align: 'left' | 'right';
  icon: React.ReactNode;
}

const SERVICE_STAGES: ServiceStage[] = [
  {
    id: 'stage-repair',
    step: '01 / 04',
    eyebrow: 'Casing Unlocks • Workshop Diagnostics',
    title: 'Two-Wheeler & Selected Four-Wheeler Repair',
    description:
      'Accurate electrical fault-finding, starter troubleshooting, wiring inspection, and mechanical care before any replacement is recommended.',
    ctaLabel: 'Explore Repair Services',
    ctaTo: '/services',
    align: 'left',
    icon: <Wrench className="w-4 h-4 text-[#FF6B63]" />,
  },
  {
    id: 'stage-armature',
    step: '02 / 04',
    eyebrow: 'Full Exploded Core • Heritage Mastery',
    title: 'Precision Armature & Starter Work',
    description:
      'Hands-on copper armature rewinding, commutator work, and starter overhaul built on craft the owner’s father began at age 17.',
    ctaLabel: 'Enquire Armature Work',
    ctaTo: '/contact?service=Armature%20Work',
    align: 'right',
    icon: <Zap className="w-4 h-4 text-[#FF6B63]" />,
  },
  {
    id: 'stage-sales',
    step: '03 / 04',
    eyebrow: 'Authorized Brands • Genuine Stock',
    title: 'Car & Bike Battery Sales',
    description:
      'Authorized batteries from Amaron, Powerzone, and Skytech suited for daily commuter motorcycles and passenger cars in Kagal and Kolhapur.',
    ctaLabel: 'Browse Battery Catalogue',
    ctaTo: '/batteries',
    align: 'left',
    icon: <Car className="w-4 h-4 text-[#FF6B63]" />,
  },
  {
    id: 'stage-heavy',
    step: '04 / 04',
    eyebrow: 'Charging & Heavy Duty • Field Ready',
    title: 'Tractor, Transport & Inverter Charging',
    description:
      'Heavy-duty tractor and commercial transport battery solutions, inverter setup support, and controlled workshop bench charging.',
    ctaLabel: 'Request Heavy Duty Support',
    ctaTo: '/contact?service=Tractor%20Battery%20Work',
    align: 'right',
    icon: <Tractor className="w-4 h-4 text-[#FF6B63]" />,
  },
];

function checkWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

/**
 * Large Call & WhatsApp Action Pair used at Hero Start and Reassembled Finale.
 */
const ActionPair: React.FC<{
  phone?: string;
  isWhatsappActive: boolean;
  whatsappCleanNumber: string;
  size?: 'md' | 'lg';
}> = ({ phone, isWhatsappActive, whatsappCleanNumber, size = 'md' }) => {
  const hasPhone = !!phone && phone.trim() !== '';
  const padClass = size === 'lg' ? 'px-7 py-4 text-sm' : 'px-5 py-3 text-xs';

  return (
    <div className="flex flex-wrap items-center gap-3.5">
      {hasPhone ? (
        <a
          href={`tel:${phone}`}
          className={`inline-flex items-center gap-2.5 rounded-full font-semibold uppercase tracking-wider bg-white hover:bg-[#E7E5E4] text-[#08080A] transition-colors shadow-[0_12px_30px_-8px_rgba(255,255,255,0.35)] ${padClass}`}
        >
          <Phone className="w-4 h-4 text-[#E10600]" />
          <span>Call {phone}</span>
        </a>
      ) : (
        <Link
          to="/contact"
          className={`inline-flex items-center gap-2.5 rounded-full font-semibold uppercase tracking-wider bg-white hover:bg-[#E7E5E4] text-[#08080A] transition-colors shadow-[0_12px_30px_-8px_rgba(255,255,255,0.35)] ${padClass}`}
        >
          <Phone className="w-4 h-4 text-[#E10600]" />
          <span>Call / Contact Desk</span>
        </Link>
      )}

      {isWhatsappActive ? (
        <a
          href={`https://wa.me/${whatsappCleanNumber}?text=Hello%20Supreme%20Batteries,%20I%20have%20an%20enquiry.`}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2.5 rounded-full font-semibold uppercase tracking-wider bg-[#E10600] hover:bg-[#c20500] text-white transition-colors shadow-[0_12px_34px_-6px_rgba(225,6,0,0.55)] ${padClass}`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>WhatsApp Enquiry</span>
        </a>
      ) : (
        <button
          type="button"
          disabled
          title="WhatsApp number will activate once configured in Admin Settings"
          className={`inline-flex items-center gap-2.5 rounded-full font-medium uppercase tracking-wider bg-white/10 text-[#D0CECE] border border-white/20 cursor-not-allowed ${padClass}`}
        >
          <MessageSquare className="w-4 h-4 text-[#FF6B63]" />
          <span>WhatsApp (Pending Setup)</span>
        </button>
      )}
    </div>
  );
};

/**
 * Static Fallback Visual when WebGL fails or `prefers-reduced-motion` is enabled.
 * Keeps every piece of copy, services, and Call/WhatsApp actions clear and readable.
 */
const StaticStudioVisual: React.FC<{ reason: 'reduced-motion' | 'webgl-unavailable' }> = ({
  reason,
}) => (
  <div className="rounded-3xl bg-gradient-to-b from-[#1a181a] to-[#0a0a0c] border border-white/15 p-8 flex flex-col items-center justify-center text-center shadow-2xl">
    <svg
      viewBox="0 0 320 230"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Supreme Batteries static studio illustration"
      className="w-full max-w-[280px] h-auto"
    >
      <rect x="34" y="54" width="252" height="24" rx="5" fill="#2A282C" stroke="#57535A" />
      <rect x="64" y="38" width="22" height="16" rx="3" fill="#B5B2B2" />
      <rect x="234" y="38" width="22" height="16" rx="3" fill="#E10600" />
      <rect x="42" y="78" width="236" height="128" rx="8" fill="#18171A" stroke="#3D3A40" />
      <rect x="43" y="102" width="234" height="6" fill="#E10600" />
      <text x="160" y="148" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontFamily="Gilda Display, Georgia, serif" letterSpacing="3">
        SUPREME
      </text>
      <text x="160" y="168" textAnchor="middle" fill="#FF6B63" fontSize="10" fontFamily="Jost, sans-serif" letterSpacing="3">
        12V POWER UNIT
      </text>
    </svg>
    <p className="mt-4 text-xs text-[#D0CECE]/80 inline-flex items-center gap-2">
      <ShieldCheck className="w-4 h-4 text-[#FF6B63]" />
      <span>
        {reason === 'reduced-motion'
          ? 'Static studio view active (Reduced Motion enabled).'
          : 'Static studio view active (3D hardware context unavailable).'}
      </span>
    </p>
  </div>
);

export const Concepts: React.FC = () => {
  const { settings } = useSettings();
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollSectionRef = useRef<HTMLDivElement>(null);
  const loadTimelineRef = useRef<gsap.core.Timeline | null>(null);

  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [webglSupported] = useState<boolean>(() => checkWebGLSupport());
  const [webglFailed, setWebglFailed] = useState(false);
  const [activeStageIndex, setActiveStageIndex] = useState(0);

  // Shared 60fps mutable state for R3F + GSAP
  const stateRef = useRef<BatteryAnimationState>({
    assemblyProgress: 0,
    explodeProgress: 0,
    powerProgress: 0,
    sparkIntensity: 1,
    pointerX: 0,
    pointerY: 0,
    cameraAngle: 0.42,
    cameraRadius: 5.0,
    cameraHeight: 1.35,
    targetOffsetX: -1.05,
  });

  const show3D = webglSupported && !webglFailed && !reducedMotion;

  // Responsive mobile & reduced-motion listeners
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);

    window.addEventListener('resize', handleResize);
    mq.addEventListener('change', handleMotionChange);
    return () => {
      window.removeEventListener('resize', handleResize);
      mq.removeEventListener('change', handleMotionChange);
    };
  }, []);

  // Load assembly + GSAP ScrollTrigger orchestration
  useEffect(() => {
    if (!show3D) {
      stateRef.current.assemblyProgress = 1;
      stateRef.current.powerProgress = 1;
      stateRef.current.explodeProgress = 0;
      stateRef.current.sparkIntensity = 0;
      return;
    }

    const ctx = gsap.context(() => {
      // 1. Initial Load Assembly & Sparks Power-On
      stateRef.current.assemblyProgress = 0;
      stateRef.current.powerProgress = 0;
      stateRef.current.sparkIntensity = 1.0;

      const loadTl = gsap.timeline();
      loadTl
        .to(stateRef.current, {
          assemblyProgress: 1,
          duration: 1.85,
          ease: 'power3.out',
        })
        .to(
          stateRef.current,
          {
            powerProgress: 1,
            duration: 0.9,
            ease: 'power2.out',
          },
          '-=0.85'
        );
      loadTimelineRef.current = loadTl;

      // 2. Scroll-driven Camera Fly-Around + Exploded Casing + Reassembly
      if (scrollSectionRef.current) {
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: scrollSectionRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.85,
            onUpdate: (self) => {
              const idx = Math.min(5, Math.floor(self.progress * 6));
              setActiveStageIndex((prev) => (prev !== idx ? idx : prev));
            },
          },
        });

        // Stage 0 -> Stage 1 (Card on left: battery orbits & opens on right)
        scrollTl
          .to(stateRef.current, {
            cameraAngle: 1.55,
            cameraRadius: 4.65,
            cameraHeight: 1.7,
            explodeProgress: 0.55,
            targetOffsetX: -0.95,
            duration: 1,
            ease: 'none',
          })
          // Stage 1 -> Stage 2 (Card on right: battery swings to left & explodes fully)
          .to(stateRef.current, {
            cameraAngle: 2.95,
            cameraRadius: 4.5,
            cameraHeight: 1.05,
            explodeProgress: 1.0,
            targetOffsetX: 0.95,
            duration: 1,
            ease: 'none',
          })
          // Stage 2 -> Stage 3 (Card on left: rear three-quarter orbit on right, exploded)
          .to(stateRef.current, {
            cameraAngle: 4.35,
            cameraRadius: 5.0,
            cameraHeight: 2.0,
            explodeProgress: 0.95,
            targetOffsetX: -0.95,
            duration: 1,
            ease: 'none',
          })
          // Stage 3 -> Stage 4 (Card on right: high sweep on left, plates begin drawing home)
          .to(stateRef.current, {
            cameraAngle: 5.6,
            cameraRadius: 4.85,
            cameraHeight: 2.35,
            explodeProgress: 0.45,
            targetOffsetX: 0.95,
            duration: 1,
            ease: 'none',
          })
          // Stage 4 -> Finale (Reassembled cleanly on right beside Call & WhatsApp buttons)
          .to(stateRef.current, {
            cameraAngle: 6.62,
            cameraRadius: 4.95,
            cameraHeight: 1.2,
            explodeProgress: 0,
            targetOffsetX: -1.08,
            duration: 1,
            ease: 'none',
          });
      }
    }, rootRef);

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 250);
    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [show3D]);

  const replayAssembly = () => {
    if (!show3D) return;
    if (loadTimelineRef.current) loadTimelineRef.current.kill();
    stateRef.current.assemblyProgress = 0;
    stateRef.current.powerProgress = 0;
    stateRef.current.sparkIntensity = 1.0;

    loadTimelineRef.current = gsap
      .timeline()
      .to(stateRef.current, {
        assemblyProgress: 1,
        duration: 1.75,
        ease: 'power3.out',
      })
      .to(
        stateRef.current,
        {
          powerProgress: 1,
          duration: 0.8,
          ease: 'power2.out',
        },
        '-=0.8'
      );
  };

  // Pointer & touch tilt tracking across the entire viewport
  const updatePointer = (clientX: number, clientY: number) => {
    const nx = (clientX / window.innerWidth) * 2 - 1;
    const ny = (clientY / window.innerHeight) * 2 - 1;
    stateRef.current.pointerX = Math.max(-1, Math.min(1, nx));
    stateRef.current.pointerY = Math.max(-1, Math.min(1, ny));
  };

  const isWhatsappActive =
    settings.is_whatsapp_enabled === 'true' &&
    !!settings.whatsapp_number &&
    settings.whatsapp_number.trim() !== '';

  const whatsappCleanNumber = (settings.whatsapp_number || '').replace(/[^0-9]/g, '');

  const jumpToStage = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <div
      ref={rootRef}
      onPointerMove={(e) => updatePointer(e.clientX, e.clientY)}
      onTouchMove={(e) => {
        if (e.touches[0]) {
          updatePointer(e.touches[0].clientX, e.touches[0].clientY);
        }
      }}
      className="relative min-h-screen bg-[#08080a] text-white selection:bg-[#E10600] selection:text-white"
    >
      {/* Top Minimal Concept Navigation Bar */}
      <header className="fixed top-0 inset-x-0 z-40 h-14 bg-[#08080a]/80 backdrop-blur-md border-b border-white/10 px-4 sm:px-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition-colors flex-shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
          <span className="text-xs font-medium uppercase tracking-wider text-[#D0CECE] truncate hidden sm:inline">
            Supreme Batteries &bull; 3D Studio Concept
          </span>
        </div>

        <div className="flex items-center gap-2">
          {show3D && (
            <button
              type="button"
              onClick={replayAssembly}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-medium text-white transition-colors"
              title="Replay battery assembly and terminal sparks"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#FF6B63]" />
              <span className="hidden sm:inline">Replay Assembly</span>
            </button>
          )}
          <span className="px-3 py-1 rounded-full bg-[#E10600]/20 border border-[#E10600]/45 text-[11px] font-semibold text-[#FF6B63]">
            Stage 0{activeStageIndex + 1} / 06
          </span>
        </div>
      </header>

      {/* Fixed Full-Viewport 3D Studio Canvas Layer (Text & Buttons never wait for this) */}
      {show3D && (
        <div
          className="fixed inset-0 z-0 pointer-events-none"
          aria-hidden="true"
        >
          <Suspense fallback={null}>
            <StudioScene3D
              stateRef={stateRef}
              isMobile={isMobile}
              onWebGLFail={() => setWebglFailed(true)}
            />
          </Suspense>
        </div>
      )}

      {/* Ambient Backdrop for Static Mode / While Canvas Boots */}
      <div
        className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_60%_35%,rgba(225,6,0,0.16),transparent_55%),linear-gradient(180deg,#08080a_0%,#141214_100%)] pointer-events-none"
        aria-hidden="true"
      />

      {/* Scroll Narrative Track */}
      <div ref={scrollSectionRef} className="relative z-10">
        {/* ============================================================
            STAGE 0: HERO LOAD — IMMEDIATE DOM TEXT + BUTTONS
        ============================================================ */}
        <section
          id="stage-hero"
          className="min-h-screen flex flex-col justify-between pt-20 pb-10 px-4 sm:px-8 max-w-7xl mx-auto"
        >
          <div className="my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-6 bg-[#08080a]/60 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none p-5 sm:p-6 lg:p-0 rounded-2xl border border-white/10 lg:border-none">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11px] uppercase tracking-[0.18em] text-[#FF6B63] font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Kagal, Kolhapur &bull; Automotive Power Studio</span>
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-heading text-white leading-[1.03]">
                Power Built For{' '}
                <span className="text-[#FF6B63]">Every</span> Journey.
              </h1>

              <p className="text-sm sm:text-lg text-[#D0CECE] max-w-xl leading-relaxed">
                {settings.hero_subheading ||
                  'Reliable battery solutions, automotive repair and expert battery services for two-wheelers, cars, tractors and commercial vehicles.'}
              </p>

              <ActionPair
                phone={settings.phone}
                isWhatsappActive={isWhatsappActive}
                whatsappCleanNumber={whatsappCleanNumber}
              />

              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-[#D0CECE]/80">
                <span>Amaron &bull; Powerzone &bull; Skytech</span>
                <span>&bull;</span>
                <span>Move pointer or touch to tilt light</span>
              </div>
            </div>

            {/* Static Studio Visual shown automatically if reduced motion or WebGL unavailable */}
            {!show3D && (
              <div className="lg:col-span-6">
                <StaticStudioVisual
                  reason={reducedMotion ? 'reduced-motion' : 'webgl-unavailable'}
                />
              </div>
            )}
          </div>

          {/* Bottom Scroll Prompt */}
          <div className="flex items-center justify-between border-t border-white/10 pt-5 text-xs text-[#D0CECE]">
            <button
              type="button"
              onClick={() => jumpToStage('stage-repair')}
              className="inline-flex items-center gap-2 text-[#FF6B63] hover:text-white font-semibold uppercase tracking-wider transition-colors"
            >
              <ChevronDown className="w-4 h-4" />
              <span>Scroll to Orbit &amp; Open Battery Core</span>
            </button>
            <span className="hidden sm:inline text-white/60">
              Interactive 3D Exploded Walkthrough
            </span>
          </div>
        </section>

        {/* ============================================================
            STAGES 1–4: EXPLODED VIEW SERVICE CHAPTERS
        ============================================================ */}
        {SERVICE_STAGES.map((stage) => (
          <section
            key={stage.id}
            id={stage.id}
            className="min-h-[85vh] flex items-center px-4 sm:px-8 max-w-7xl mx-auto py-16"
          >
            <div
              className={`w-full flex ${
                stage.align === 'right' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div className="max-w-md w-full rounded-3xl bg-[#101014]/78 backdrop-blur-md border border-white/15 p-6 sm:p-8 shadow-2xl space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-2 font-semibold uppercase tracking-[0.16em] text-[#FF6B63]">
                    {stage.icon}
                    <span>{stage.eyebrow}</span>
                  </span>
                  <span className="text-white/60 font-medium">{stage.step}</span>
                </div>

                <h2 className="text-2xl sm:text-4xl font-heading text-white leading-tight">
                  {stage.title}
                </h2>

                <p className="text-xs sm:text-sm text-[#D0CECE] leading-relaxed">
                  {stage.description}
                </p>

                <div className="pt-2">
                  <Link
                    to={stage.ctaTo}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#E10600] hover:bg-[#c20500] text-white transition-colors shadow-[0_6px_22px_-4px_rgba(225,6,0,0.5)]"
                  >
                    <span>{stage.ctaLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* ============================================================
            STAGE 5 (FINALE): REASSEMBLED BATTERY + LARGE CALL & WHATSAPP
        ============================================================ */}
        <section
          id="stage-finale"
          className="min-h-screen flex items-center px-4 sm:px-8 max-w-7xl mx-auto py-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center w-full">
            <div className="lg:col-span-6 rounded-3xl bg-[#101014]/82 backdrop-blur-lg border border-white/15 p-7 sm:p-10 shadow-2xl space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E10600]/20 border border-[#E10600]/40 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FF6B63]">
                <BatteryCharging className="w-3.5 h-3.5" />
                <span>Ready For Service &bull; Kagal, Kolhapur</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-heading text-white leading-[1.08]">
                Reassembled &amp; Ready For{' '}
                <span className="text-[#FF6B63]">Your Vehicle.</span>
              </h2>

              <p className="text-sm sm:text-base text-[#D0CECE] leading-relaxed">
                Visit Supreme Batteries in Kagal, District Kolhapur for authentic battery replacements, two-wheeler and selected four-wheeler repair, armature work, and charging diagnostics.
              </p>

              {/* Large Call & WhatsApp Buttons */}
              <ActionPair
                phone={settings.phone}
                isWhatsappActive={isWhatsappActive}
                whatsappCleanNumber={whatsappCleanNumber}
                size="lg"
              />

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-5 text-xs">
                <Link
                  to="/services"
                  className="text-white hover:text-[#FF6B63] font-semibold uppercase tracking-wider transition-colors"
                >
                  All 9 Services &rarr;
                </Link>
                <Link
                  to="/batteries"
                  className="text-white hover:text-[#FF6B63] font-semibold uppercase tracking-wider transition-colors"
                >
                  Battery Catalogue &rarr;
                </Link>
                <Link
                  to="/contact"
                  className="text-[#D0CECE] hover:text-white uppercase tracking-wider transition-colors"
                >
                  Location &amp; Form &rarr;
                </Link>
              </div>
            </div>

            {/* Right space reserved on desktop for the reassembled 3D battery */}
            {!show3D && (
              <div className="lg:col-span-6">
                <StaticStudioVisual
                  reason={reducedMotion ? 'reduced-motion' : 'webgl-unavailable'}
                />
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Concepts;
