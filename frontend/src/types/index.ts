export interface Brand {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  logoUrl?: string | null;
  websiteUrl?: string | null;
  isActive: boolean;
  sortOrder: number;
  _count?: {
    products: number;
  };
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  icon?: string | null;
  isActive: boolean;
  sortOrder: number;
  _count?: {
    products: number;
  };
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription?: string | null;
  brandId: string;
  brand?: Brand;
  categoryId: string;
  category?: Category;
  imageUrl: string;
  galleryImages?: string[];
  specifications?: Record<string, any>;
  vehicleCompatibility?: string[];
  isAvailable: boolean;
  isFeatured: boolean;
  isPublished: boolean;
  price?: number | null;
  warrantyMonths?: number | null;
  capacityAh?: string | null;
  voltage?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Service {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription?: string | null;
  icon?: string | null;
  imageUrl?: string | null;
  category: string;
  isFeatured: boolean;
  isPublished: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface Enquiry {
  id: string;
  customerName: string;
  phone: string;
  email?: string | null;
  serviceInterested?: string | null;
  vehicleType?: string | null;
  message: string;
  status: 'PENDING' | 'CONTACTED' | 'COMPLETED' | 'REJECTED';
  adminNotes?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface GalleryImage {
  id: string;
  title: string;
  description?: string | null;
  caption?: string | null;
  imageUrl: string;
  category?: string | null;
  isPublished: boolean;
  sortOrder: number;
  createdAt: string;
}

export interface Testimonial {
  id: string;
  customerName: string;
  customerDesignation?: string | null;
  rating: number;
  content: string;
  vehicleOrBatteryModel?: string | null;
  isPublished: boolean;
  createdAt: string;
}

export interface SocialLink {
  id?: string;
  platform: string;
  url: string;
  icon?: string | null;
  isActive: boolean;
  sortOrder: number;
}

export interface BusinessSettings {
  business_name?: string;
  tagline?: string;
  description?: string;
  city?: string;
  district?: string;
  state?: string;
  country?: string;
  address?: string;
  phone?: string;
  alt_phone?: string;
  whatsapp_number?: string;
  is_whatsapp_enabled?: string;
  email?: string;
  opening_hours_weekdays?: string;
  opening_hours_sunday?: string;
  google_maps_url?: string;
  hero_headline?: string;
  hero_subheading?: string;
  about_history?: string;
  about_father_experience?: string;
  logo_url?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'ADMIN' | 'SUPERADMIN';
  isActive: boolean;
  lastLoginAt?: string | null;
  createdAt: string;
}

export interface DashboardStats {
  counts: {
    totalProducts: number;
    totalServices: number;
    totalEnquiries: number;
    pendingEnquiries: number;
    totalBrands: number;
    totalCategories: number;
  };
  recentEnquiries: Enquiry[];
  recentProducts: (Product & { brand: { name: string }; category: { name: string } })[];
}
