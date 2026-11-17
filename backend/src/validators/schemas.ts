import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Please provide a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const productCreateSchema = z.object({
  name: z.string().min(2, 'Product name is required'),
  slug: z.string().optional(),
  description: z.string().min(10, 'Detailed description is required'),
  shortDescription: z.string().optional(),
  brandId: z.string().min(1, 'Brand is required'),
  categoryId: z.string().min(1, 'Category is required'),
  imageUrl: z.string().min(1, 'Image URL or path is required'),
  galleryImages: z.array(z.string()).optional().default([]),
  specifications: z.record(z.any()).optional().default({}),
  vehicleCompatibility: z.array(z.string()).optional().default([]),
  isAvailable: z.boolean().optional().default(true),
  isFeatured: z.boolean().optional().default(false),
  isPublished: z.boolean().optional().default(true),
  price: z.number().nullable().optional(),
  warrantyMonths: z.number().int().positive().optional().default(24),
  capacityAh: z.string().optional(),
  voltage: z.string().optional().default('12V'),
});

export const productUpdateSchema = productCreateSchema.partial();

export const brandSchema = z.object({
  name: z.string().min(2, 'Brand name is required'),
  slug: z.string().optional(),
  description: z.string().optional(),
  logoUrl: z.string().optional(),
  websiteUrl: z.string().optional(),
  isActive: z.boolean().optional().default(true),
  sortOrder: z.number().int().optional().default(0),
});

export const categorySchema = z.object({
  name: z.string().min(2, 'Category name is required'),
  slug: z.string().optional(),
  description: z.string().optional(),
  icon: z.string().optional(),
  isActive: z.boolean().optional().default(true),
  sortOrder: z.number().int().optional().default(0),
});

export const serviceSchema = z.object({
  name: z.string().min(3, 'Service name is required'),
  slug: z.string().optional(),
  category: z.string().min(2, 'Category is required'),
  description: z.string().min(10, 'Full description is required'),
  shortDescription: z.string().optional(),
  icon: z.string().optional(),
  imageUrl: z.string().optional(),
  isFeatured: z.boolean().optional().default(false),
  isPublished: z.boolean().optional().default(true),
  sortOrder: z.number().int().optional().default(0),
});

export const enquiryCreateSchema = z.object({
  customerName: z.string().min(2, 'Your name is required'),
  phone: z.string().min(10, 'Please enter a valid phone number (at least 10 digits)'),
  email: z.string().email('Please enter a valid email').optional().or(z.literal('')),
  serviceInterested: z.string().optional(),
  vehicleType: z.string().optional(),
  message: z.string().min(5, 'Please provide enquiry details or vehicle requirement'),
});

export const enquiryUpdateStatusSchema = z.object({
  status: z.enum(['PENDING', 'CONTACTED', 'COMPLETED', 'REJECTED']),
  adminNotes: z.string().optional(),
});

export const galleryImageSchema = z.object({
  title: z.string().min(2, 'Title is required'),
  description: z.string().optional(),
  imageUrl: z.string().min(1, 'Image URL or path is required'),
  category: z.string().optional().default('Workshop'),
  isPublished: z.boolean().optional().default(true),
  sortOrder: z.number().int().optional().default(0),
});

export const testimonialSchema = z.object({
  customerName: z.string().min(2, 'Customer name is required'),
  customerDesignation: z.string().optional(),
  rating: z.number().int().min(1).max(5).default(5),
  content: z.string().min(10, 'Testimonial content is required'),
  vehicleOrBatteryModel: z.string().optional(),
  isPublished: z.boolean().optional().default(true),
});

export const userCreateSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  name: z.string().min(2, 'Full name is required'),
  role: z.enum(['ADMIN', 'SUPERADMIN']).default('ADMIN'),
  isActive: z.boolean().optional().default(true),
});

export const userUpdateSchema = z.object({
  email: z.string().email('Invalid email address').optional(),
  password: z.string().min(8, 'Password must be at least 8 characters').optional(),
  name: z.string().min(2, 'Full name is required').optional(),
  role: z.enum(['ADMIN', 'SUPERADMIN']).optional(),
  isActive: z.boolean().optional(),
});
