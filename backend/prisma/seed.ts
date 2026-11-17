import { PrismaClient, Role, EnquiryStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('--- Starting Supreme Batteries Database Seed ---');

  // 1. Seed Admin User
  const adminEmail = 'admin@supremebatteries.com';
  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash('Admin@Supreme2026!', 10);
    await prisma.user.create({
      data: {
        email: adminEmail,
        passwordHash,
        name: 'Supreme Admin',
        role: Role.SUPERADMIN,
        isActive: true,
      },
    });
    console.log('✓ Created SuperAdmin: admin@supremebatteries.com');
  } else {
    console.log('• Admin user already exists');
  }

  // 2. Seed Battery Brands
  const brandsData = [
    {
      name: 'Amaron',
      slug: 'amaron',
      description: "India's premier long-life battery brand featuring patented SilvenX alloy technology, zero maintenance, and high cranking performance.",
      logoUrl: '/brands/amaron.png',
      websiteUrl: 'https://www.amaron.in',
      sortOrder: 1,
    },
    {
      name: 'Powerzone',
      slug: 'powerzone',
      description: 'Heavy-duty commercial, tractor and automotive batteries engineered for rugged Indian operating conditions and maximum cycling endurance.',
      logoUrl: '/brands/powerzone.png',
      websiteUrl: 'https://www.powerzone.in',
      sortOrder: 2,
    },
    {
      name: 'Skytech',
      slug: 'skytech',
      description: 'High-reliability automotive and two-wheeler power solutions designed for dependable starts, extended service life, and vibration resistance.',
      logoUrl: '/brands/skytech.png',
      websiteUrl: '',
      sortOrder: 3,
    },
  ];

  const brandMap = new Map<string, string>();
  for (const b of brandsData) {
    const brand = await prisma.brand.upsert({
      where: { slug: b.slug },
      update: {
        name: b.name,
        description: b.description,
        sortOrder: b.sortOrder,
      },
      create: b,
    });
    brandMap.set(b.slug, brand.id);
    console.log(`✓ Brand: ${b.name}`);
  }

  // 3. Seed Product Categories
  const categoriesData = [
    {
      name: 'Two-Wheeler Batteries',
      slug: 'two-wheeler-batteries',
      description: 'High-cranking maintenance-free batteries for scooters, commuter bikes, and high-displacement motorcycles.',
      icon: 'Bike',
      sortOrder: 1,
    },
    {
      name: 'Four-Wheeler Batteries',
      slug: 'four-wheeler-batteries',
      description: 'Factory-grade starting and charging batteries for hatchbacks, sedans, SUVs, and luxury passenger vehicles.',
      icon: 'Car',
      sortOrder: 2,
    },
    {
      name: 'Tractor Batteries',
      slug: 'tractor-batteries',
      description: 'Rugged vibration-resistant batteries specially built for agricultural equipment and harsh farming environments.',
      icon: 'Tractor',
      sortOrder: 3,
    },
    {
      name: 'Inverter Batteries',
      slug: 'inverter-batteries',
      description: 'Deep cycle tall tubular batteries providing long-duration power backup for homes, shops, and small businesses.',
      icon: 'Zap',
      sortOrder: 4,
    },
    {
      name: 'Commercial Vehicle Batteries',
      slug: 'commercial-vehicle-batteries',
      description: 'High-capacity heavy-duty power sources for trucks, buses, tempos, and commercial transport fleets.',
      icon: 'Truck',
      sortOrder: 5,
    },
  ];

  const categoryMap = new Map<string, string>();
  for (const c of categoriesData) {
    const category = await prisma.category.upsert({
      where: { slug: c.slug },
      update: {
        name: c.name,
        description: c.description,
        icon: c.icon,
        sortOrder: c.sortOrder,
      },
      create: c,
    });
    categoryMap.set(c.slug, category.id);
    console.log(`✓ Category: ${c.name}`);
  }

  // 4. Seed Business Services (9 official services)
  const servicesData = [
    {
      name: 'Two-Wheeler Repair Work',
      slug: 'two-wheeler-repair-work',
      category: 'Vehicle Repair',
      shortDescription: 'Complete mechanical and electrical diagnostics, wiring inspection, and tune-ups for motorcycles and scooters.',
      description: 'Our two-wheeler repair service covers end-to-end mechanical maintenance, electrical wiring troubleshooting, ignition switch repairs, spark plug testing, and brake servicing. With specialized tools and decades of vehicle repair experience in Kagal, we ensure your bike or scooter runs reliably and safely.',
      icon: 'Wrench',
      imageUrl: '/services/two-wheeler-repair.jpg',
      isFeatured: true,
      sortOrder: 1,
    },
    {
      name: 'Selected Four-Wheeler Repair Work',
      slug: 'selected-four-wheeler-repair-work',
      category: 'Vehicle Repair',
      shortDescription: 'Focused automotive electrical repairs, alternator inspection, starter motor overhauls, and essential maintenance.',
      description: 'We offer selected mechanical and specialized electrical repair solutions for four-wheelers, including alternator output testing, starter motor diagnostics, parasitic battery drain investigation, and horn/lighting circuit repairs to keep your car operating in top condition.',
      icon: 'Car',
      imageUrl: '/services/car-repair.jpg',
      isFeatured: true,
      sortOrder: 2,
    },
    {
      name: 'Car Battery Sales',
      slug: 'car-battery-sales',
      category: 'Battery Sales',
      shortDescription: 'Authorized sales of genuine Amaron, Powerzone, and Skytech car batteries with official manufacturer warranties.',
      description: 'Find the perfect fit battery for your hatchback, sedan, or SUV. We carry factory-fresh stock of Amaron, Powerzone, and Skytech batteries. Benefit from free expert fitment, alternator voltage check, and fair exchange valuation on your old car battery.',
      icon: 'BatteryCharging',
      imageUrl: '/services/car-battery-sales.jpg',
      isFeatured: true,
      sortOrder: 3,
    },
    {
      name: 'Bike Battery Sales',
      slug: 'bike-battery-sales',
      category: 'Battery Sales',
      shortDescription: 'Wide selection of high-performance bike and scooter batteries with instant on-site fitment and old battery exchange.',
      description: 'Reliable cold-cranking power for all leading two-wheeler brands (Hero, Honda, Bajaj, TVS, Yamaha, Royal Enfield). We test your bike charging circuit before fitting the battery and provide official warranty cards on every purchase.',
      icon: 'Zap',
      imageUrl: '/services/bike-battery-sales.jpg',
      isFeatured: true,
      sortOrder: 4,
    },
    {
      name: 'Armature Work',
      slug: 'armature-work',
      category: 'Electrical & Armature',
      shortDescription: 'Specialized precision armature rewinding, commutator resurfacing, and starter motor refurbishment by experienced technicians.',
      description: 'Backed by decades of specialized knowledge starting with our founder father who entered the field at age 17, our armature workshop executes precision copper rewinding, commutator turning, mica undercutting, and dynamic balance inspection for starter motors and alternators.',
      icon: 'Cpu',
      imageUrl: '/services/armature-work.jpg',
      isFeatured: true,
      sortOrder: 5,
    },
    {
      name: 'Inverter-Related Work',
      slug: 'inverter-related-work',
      category: 'Inverter Solutions',
      shortDescription: 'Inverter battery health testing, acid specific gravity adjustment, distilled water top-ups, and backup system maintenance.',
      description: 'Comprehensive service for home and commercial backup power setups. We test tubular battery cell voltages, hydrometer gravity readings, clean terminal sulfation, replenish high-grade demineralized water, and diagnose inverter charging circuits.',
      icon: 'Home',
      imageUrl: '/services/inverter-work.jpg',
      isFeatured: false,
      sortOrder: 6,
    },
    {
      name: 'Battery Charging',
      slug: 'battery-charging',
      category: 'Battery Maintenance',
      shortDescription: 'Controlled multi-stage bench charging and deep-recovery charging for drained automotive, commercial, and solar batteries.',
      description: 'When a battery sits discharged or suffers alternator failure, standard quick boosters can overheat plates. Our controlled multi-stage bench charging safely desulfates and restores state-of-charge with precise voltage and thermal monitoring.',
      icon: 'Gauge',
      imageUrl: '/services/battery-charging.jpg',
      isFeatured: false,
      sortOrder: 7,
    },
    {
      name: 'Tractor-Related Battery Work',
      slug: 'tractor-related-battery-work',
      category: 'Heavy Equipment',
      shortDescription: 'Heavy-duty agricultural battery installation, heavy clamp replacement, alternator current checks, and vibration dampening.',
      description: 'Farming in the Kolhapur sugarcane and agricultural belt demands relentless reliability. We provide rugged, high-cranking tractor battery installations, corrosion-proof brass cable terminals, heavy earth strap replacements, and charging system inspections directly tailored for tractors.',
      icon: 'Tractor',
      imageUrl: '/services/tractor-work.jpg',
      isFeatured: true,
      sortOrder: 8,
    },
    {
      name: 'Transport Vehicle-Related Battery Work',
      slug: 'transport-vehicle-related-battery-work',
      category: 'Commercial Transport',
      shortDescription: 'Fleet and commercial transport vehicle 24V/12V electrical setup, terminal cleaning, and high-cranking battery replacements.',
      description: 'Heavy transport trucks, pick-up tempos, and commercial carriers cannot afford highway breakdowns. We deliver heavy-duty dual battery (24V series) balancing, heavy cable lug crimping, dynamo checks, and rapid turnaround for commercial transport operators in Kagal and NH4.',
      icon: 'Truck',
      imageUrl: '/services/transport-work.jpg',
      isFeatured: false,
      sortOrder: 9,
    },
  ];

  for (const s of servicesData) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: {
        name: s.name,
        category: s.category,
        shortDescription: s.shortDescription,
        description: s.description,
        icon: s.icon,
        imageUrl: s.imageUrl,
        isFeatured: s.isFeatured,
        sortOrder: s.sortOrder,
      },
      create: s,
    });
    console.log(`✓ Service: ${s.name}`);
  }

  // 5. Seed Initial Products (Realistic battery models for the 3 authorized brands)
  const amaronId = brandMap.get('amaron')!;
  const powerzoneId = brandMap.get('powerzone')!;
  const skytechId = brandMap.get('skytech')!;

  const twoWheelerCatId = categoryMap.get('two-wheeler-batteries')!;
  const fourWheelerCatId = categoryMap.get('four-wheeler-batteries')!;
  const tractorCatId = categoryMap.get('tractor-batteries')!;
  const inverterCatId = categoryMap.get('inverter-batteries')!;
  const commercialCatId = categoryMap.get('commercial-vehicle-batteries')!;

  const productsData = [
    {
      name: 'Amaron Pro Bike Rider (APBTX50)',
      slug: 'amaron-pro-bike-rider-apbtx50',
      brandId: amaronId,
      categoryId: twoWheelerCatId,
      description: 'Amaron Pro Bike Rider battery engineered with world-renowned SilvenX alloy technology for unmatched cranking power, high vibration resistance, and long service life.',
      shortDescription: 'Zero maintenance 5Ah two-wheeler battery with 48 months warranty.',
      imageUrl: '/products/amaron-pro-bike.jpg',
      isAvailable: true,
      isFeatured: true,
      isPublished: true,
      warrantyMonths: 48,
      capacityAh: '5 Ah',
      voltage: '12V',
      specifications: {
        batteryType: 'Maintenance Free VRLA',
        technology: 'SilvenX Alloy',
        warranty: '48 Months (24 Pro-rata)',
        crankingAmps: '110 CCA',
        polarity: 'Left Positive',
        dimensions: '120 x 70 x 130 mm',
      },
      vehicleCompatibility: [
        'Hero Splendor Pro / iSmart',
        'Hero Glamour / Passion Pro',
        'Honda Activa 3G / 4G / 5G / 6G',
        'Honda Shine / CB Unicorn',
        'Bajaj Pulsar 125 / 150',
        'TVS Apache RTR 160',
      ],
    },
    {
      name: 'Amaron Hi-Life Flo (BH42B20L)',
      slug: 'amaron-hi-life-flo-bh42b20l',
      brandId: amaronId,
      categoryId: fourWheelerCatId,
      description: 'Amaron Hi-Life Flo automotive battery built for modern passenger cars. Featuring BIC vents for supreme safety, high heat tolerance, and factory-charged readiness.',
      shortDescription: 'Premium 35Ah maintenance-free car battery with 55 months warranty.',
      imageUrl: '/products/amaron-hilife-flo.jpg',
      isAvailable: true,
      isFeatured: true,
      isPublished: true,
      warrantyMonths: 55,
      capacityAh: '35 Ah',
      voltage: '12V',
      specifications: {
        batteryType: 'Zero-Maintenance Lead Acid',
        technology: 'SilvenX High Heat Resistant Alloy',
        warranty: '55 Months',
        crankingAmps: '340 CCA',
        polarity: 'Left Positive',
        dimensions: '197 x 129 x 227 mm',
      },
      vehicleCompatibility: [
        'Maruti Suzuki Swift (Petrol)',
        'Maruti Suzuki Alto 800 / K10',
        'Maruti WagonR / Celerio',
        'Hyundai i10 / Santro',
        'Tata Tiago (Petrol)',
      ],
    },
    {
      name: 'Powerzone Heavy-Duty Tractor Battery (PZ-IT1000)',
      slug: 'powerzone-heavy-duty-tractor-pz-it1000',
      brandId: powerzoneId,
      categoryId: tractorCatId,
      description: 'Powerzone heavy-duty agricultural battery engineered to withstand intense vibration, extreme temperatures, and seasonal high-demand starts on Indian farms.',
      shortDescription: 'Rugged 88Ah heavy-duty tractor battery with high cold-cranking torque.',
      imageUrl: '/products/powerzone-tractor.jpg',
      isAvailable: true,
      isFeatured: true,
      isPublished: true,
      warrantyMonths: 36,
      capacityAh: '88 Ah',
      voltage: '12V',
      specifications: {
        batteryType: 'Heavy Commercial / Agricultural',
        technology: 'Reinforced Grid Architecture',
        warranty: '36 Months',
        crankingAmps: '680 CCA',
        polarity: 'Right Positive',
        dimensions: '306 x 173 x 225 mm',
      },
      vehicleCompatibility: [
        'Mahindra 575 DI / 275 DI Tractor',
        'Swaraj 744 FE / 855 FE',
        'John Deere 5050 D',
        'Sonalika DI 745 III',
        'Farmtrac 60',
      ],
    },
    {
      name: 'Powerzone Commercial Heavy Truck (PZ-135D31R)',
      slug: 'powerzone-commercial-heavy-truck-pz-135d31r',
      brandId: powerzoneId,
      categoryId: commercialCatId,
      description: 'Engineered for transport trucks and commercial haulers requiring unrelenting power for long haul journeys on highways and rugged routes.',
      shortDescription: 'High-endurance 100Ah commercial battery designed for long-distance transport.',
      imageUrl: '/products/powerzone-commercial.jpg',
      isAvailable: true,
      isFeatured: false,
      isPublished: true,
      warrantyMonths: 24,
      capacityAh: '100 Ah',
      voltage: '12V',
      specifications: {
        batteryType: 'Commercial Fleet Battery',
        technology: 'Deep Cycle Lead Calcium Alloy',
        warranty: '24 Months',
        crankingAmps: '750 CCA',
        polarity: 'Right Positive',
        dimensions: '410 x 176 x 233 mm',
      },
      vehicleCompatibility: [
        'Tata 407 / 709 / 1109',
        'Eicher Pro 1049 / 1059',
        'Mahindra Bolero Maxi Truck',
        'Ashok Leyland Dost / Partner',
      ],
    },
    {
      name: 'Skytech MaxDrive Pro Two-Wheeler (ST-4L)',
      slug: 'skytech-maxdrive-pro-st-4l',
      brandId: skytechId,
      categoryId: twoWheelerCatId,
      description: 'Skytech MaxDrive maintenance-free AGM battery crafted with high-density active material for rapid recharge recovery and reliable daily self-starts.',
      shortDescription: 'Durable 4Ah maintenance-free battery for popular commuter two-wheelers.',
      imageUrl: '/products/skytech-maxdrive.jpg',
      isAvailable: true,
      isFeatured: false,
      isPublished: true,
      warrantyMonths: 36,
      capacityAh: '4 Ah',
      voltage: '12V',
      specifications: {
        batteryType: 'VRLA Maintenance Free',
        technology: 'Absorbed Glass Mat (AGM)',
        warranty: '36 Months',
        crankingAmps: '90 CCA',
        polarity: 'Left Positive',
        dimensions: '113 x 70 x 105 mm',
      },
      vehicleCompatibility: [
        'Hero HF Deluxe / Passion',
        'Bajaj Platina 100 / CT 100',
        'Honda CD 110 Dream',
        'TVS Star City Plus',
      ],
    },
    {
      name: 'Amaron Current Tall Tubular Inverter (CR-TT150)',
      slug: 'amaron-current-tall-tubular-cr-tt150',
      brandId: amaronId,
      categoryId: inverterCatId,
      description: 'Amaron Current Tall Tubular inverter battery engineered with high spine technology and ceramic water level indicators for low water loss and superior cycle life.',
      shortDescription: 'Heavy-duty 150Ah tall tubular inverter battery with 60 months warranty.',
      imageUrl: '/products/amaron-inverter.jpg',
      isAvailable: true,
      isFeatured: true,
      isPublished: true,
      warrantyMonths: 60,
      capacityAh: '150 Ah',
      voltage: '12V',
      specifications: {
        batteryType: 'Tall Tubular Inverter Battery',
        technology: 'High Pressure Spine Casting',
        warranty: '60 Months (36 Replacement + 24 Pro-rata)',
        cycleLife: 'Over 1200 cycles at 80% DOD',
        waterLevelIndicator: '6 Float Ceramic Level Indicators',
        dimensions: '505 x 190 x 415 mm',
      },
      vehicleCompatibility: [
        'Home Inverter & UPS Systems (600VA - 2000VA)',
        'Shop & Commercial Power Backups',
        'Solar Hybrid Inverter Installations',
      ],
    },
  ];

  for (const p of productsData) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {
        name: p.name,
        description: p.description,
        shortDescription: p.shortDescription,
        brandId: p.brandId,
        categoryId: p.categoryId,
        imageUrl: p.imageUrl,
        isAvailable: p.isAvailable,
        isFeatured: p.isFeatured,
        isPublished: p.isPublished,
        warrantyMonths: p.warrantyMonths,
        capacityAh: p.capacityAh,
        voltage: p.voltage,
        specifications: p.specifications,
        vehicleCompatibility: p.vehicleCompatibility,
      },
      create: p,
    });
    console.log(`✓ Product: ${p.name}`);
  }

  // 6. Seed Business Settings (all configurable, zero fake phone/email)
  const settingsData = [
    { key: 'business_name', value: 'Supreme Batteries', group: 'GENERAL' },
    { key: 'tagline', value: 'Powering Every Journey', group: 'GENERAL' },
    { key: 'description', value: 'Reliable automotive battery sales, expert two-wheeler and selected four-wheeler repair, specialized armature rewinding and complete automotive electrical services in Kagal, Kolhapur.', group: 'GENERAL' },
    { key: 'city', value: 'Kagal', group: 'CONTACT' },
    { key: 'district', value: 'Kolhapur', group: 'CONTACT' },
    { key: 'state', value: 'Maharashtra', group: 'CONTACT' },
    { key: 'country', value: 'India', group: 'CONTACT' },
    { key: 'address', value: 'Kagal, District Kolhapur, Maharashtra, India', group: 'CONTACT' },
    { key: 'phone', value: '', group: 'CONTACT' },
    { key: 'alt_phone', value: '', group: 'CONTACT' },
    { key: 'whatsapp_number', value: '', group: 'CONTACT' },
    { key: 'is_whatsapp_enabled', value: 'false', group: 'CONTACT' },
    { key: 'email', value: '', group: 'CONTACT' },
    { key: 'opening_hours_weekdays', value: 'Mon - Sat: 9:00 AM - 8:30 PM', group: 'CONTACT' },
    { key: 'opening_hours_sunday', value: 'Sunday: Emergency / On Request', group: 'CONTACT' },
    { key: 'google_maps_url', value: 'https://www.google.com/maps/search/?api=1&query=Kagal+Kolhapur+Maharashtra', group: 'CONTACT' },
    { key: 'hero_headline', value: 'Powering Every Journey.', group: 'HERO' },
    { key: 'hero_subheading', value: 'Reliable battery solutions, automotive repair and expert battery services for two-wheelers, cars, tractors and commercial vehicles.', group: 'HERO' },
    { key: 'about_history', value: 'Serving vehicle owners and agricultural operators across Kagal, Kolhapur for over a decade. We are committed to dependable battery sales, transparent diagnostics, and lasting repair quality.', group: 'ABOUT' },
    { key: 'about_father_experience', value: "Our technical foundation is anchored by the owner's father, who began his hands-on automotive electrical journey at the age of 17. His decades of mastery in armature rewinding, electrical troubleshooting, and battery maintenance continue to guide our standards today.", group: 'ABOUT' },
  ];

  for (const s of settingsData) {
    await prisma.businessSetting.upsert({
      where: { key: s.key },
      update: { value: s.value, group: s.group },
      create: s,
    });
  }
  console.log('✓ Business Settings Seeded');

  // 7. Seed Sample Gallery Items
  const galleryData = [
    {
      title: 'Automotive Electrical & Diagnostic Bench',
      description: 'Precision testing equipment for alternators, starter motors, and battery health analysis.',
      imageUrl: '/gallery/workshop-diagnostics.jpg',
      category: 'Workshop',
      sortOrder: 1,
    },
    {
      title: 'Precision Armature Rewinding',
      description: 'Copper winding and commutator overhaul for starter motors and alternators.',
      imageUrl: '/gallery/armature-bench.jpg',
      category: 'Repairs',
      sortOrder: 2,
    },
    {
      title: 'Battery Stock & Quality Verification',
      description: 'Genuine factory-fresh Amaron, Powerzone, and Skytech batteries tested prior to fitment.',
      imageUrl: '/gallery/battery-stock.jpg',
      category: 'Batteries',
      sortOrder: 3,
    },
    {
      title: 'Tractor Battery Installation & Heavy Cabling',
      description: 'Agricultural equipment battery replacement and heavy-duty terminal clamp fitting.',
      imageUrl: '/gallery/tractor-service.jpg',
      category: 'Vehicles',
      sortOrder: 4,
    },
  ];

  for (const g of galleryData) {
    const existing = await prisma.galleryImage.findFirst({
      where: { title: g.title },
    });
    if (!existing) {
      await prisma.galleryImage.create({ data: g });
    }
  }
  console.log('✓ Gallery Items Seeded');

  console.log('--- Supreme Batteries Database Seed Completed Successfully ---');
}

main()
  .catch((e) => {
    console.error('Error during database seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
