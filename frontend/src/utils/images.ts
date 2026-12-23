/**
 * Centralized Automotive Workshop & Documentary Photography Assets
 *
 * Curated for Supreme Batteries (Kagal, Kolhapur)
 * Style: 45% Industrial Automotive Workshop, 30% Heritage Garage, 25% Premium Automotive Editorial.
 *
 * NOTE FOR PRODUCTION:
 * All URLs are high-quality, authentic documentary automotive photographs.
 * When actual photographs of Supreme Batteries' shop and staff are ready,
 * replace the URLs in this file or upload them via the Admin Panel (/admin/gallery).
 */

export const IMAGES = {
  // Hero: Atmospheric cinematic workshop with authentic mechanic and industrial lighting
  hero: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1920&q=85',
  
  // Workshop Ambience & Heritage Storytelling
  workshopInterior: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80',
  workshopTools: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
  mechanicHands: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=1000&q=80',
  fatherLegacy: 'https://images.unsplash.com/photo-1504222490345-c075b6008014?auto=format&fit=crop&w=1200&q=80',
  vintageGarageSign: 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=1200&q=80',
  benchTesting: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80',

  // Core 9 Services Photography
  services: {
    twoWheelerRepair: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=900&q=80',
    fourWheelerRepair: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=80',
    carBatterySales: 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=900&q=80',
    bikeBatterySales: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=900&q=80',
    armatureWork: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80',
    inverterWork: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80',
    batteryCharging: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=900&q=80',
    tractorWork: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=900&q=80',
    transportVehicleWork: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=900&q=80',
  },

  // Battery Products Photography
  products: {
    bikeBattery: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=80',
    carBattery: 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=800&q=80',
    tractorBattery: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=800&q=80',
    commercialBattery: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80',
    inverterBattery: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    default: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=800&q=80',
  },

  // Gallery Showcase
  gallery: [
    {
      url: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1200&q=80',
      title: 'Precision Electrical Diagnostic Bench',
      category: 'Workshop',
      aspect: 'landscape',
    },
    {
      url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      title: 'Precision Armature Rewinding & Commutator Turning',
      category: 'Repairs',
      aspect: 'portrait',
    },
    {
      url: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1000&q=80',
      title: 'Starter Motor & Alternator Current Inspection',
      category: 'Repairs',
      aspect: 'landscape',
    },
    {
      url: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=800&q=80',
      title: 'Agricultural Tractor Battery Installation',
      category: 'Vehicles',
      aspect: 'portrait',
    },
    {
      url: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1000&q=80',
      title: 'Multi-Channel Controlled Bench Charging Bay',
      category: 'Batteries',
      aspect: 'square',
    },
    {
      url: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1000&q=80',
      title: 'Two-Wheeler Battery Testing & Harness Check',
      category: 'Workshop',
      aspect: 'landscape',
    },
  ],
};

/**
 * Helper to resolve product image with robust fallback
 */
export function getProductImageUrl(rawUrl?: string | null, categorySlug?: string): string {
  if (rawUrl && (rawUrl.startsWith('http://') || rawUrl.startsWith('https://') || rawUrl.startsWith('/uploads/'))) {
    return rawUrl;
  }
  if (categorySlug?.includes('two-wheeler')) return IMAGES.products.bikeBattery;
  if (categorySlug?.includes('four-wheeler')) return IMAGES.products.carBattery;
  if (categorySlug?.includes('tractor')) return IMAGES.products.tractorBattery;
  if (categorySlug?.includes('commercial')) return IMAGES.products.commercialBattery;
  if (categorySlug?.includes('inverter')) return IMAGES.products.inverterBattery;
  return IMAGES.products.default;
}

/**
 * Helper to resolve service image with robust fallback
 */
export function getServiceImageUrl(rawUrl?: string | null, serviceSlug?: string): string {
  if (rawUrl && (rawUrl.startsWith('http://') || rawUrl.startsWith('https://') || rawUrl.startsWith('/uploads/'))) {
    return rawUrl;
  }
  const s = serviceSlug || '';
  if (s.includes('two-wheeler')) return IMAGES.services.twoWheelerRepair;
  if (s.includes('four-wheeler')) return IMAGES.services.fourWheelerRepair;
  if (s.includes('car-battery')) return IMAGES.services.carBatterySales;
  if (s.includes('bike-battery')) return IMAGES.services.bikeBatterySales;
  if (s.includes('armature')) return IMAGES.services.armatureWork;
  if (s.includes('inverter')) return IMAGES.services.inverterWork;
  if (s.includes('charging')) return IMAGES.services.batteryCharging;
  if (s.includes('tractor')) return IMAGES.services.tractorWork;
  if (s.includes('transport')) return IMAGES.services.transportVehicleWork;
  return IMAGES.services.twoWheelerRepair;
}
