import { Router } from 'express';
import { getPublicProducts, getProductBySlug } from '../controllers/productController';
import { getPublicBrands } from '../controllers/brandController';
import { getPublicCategories } from '../controllers/categoryController';
import { getPublicServices, getServiceBySlug } from '../controllers/serviceController';
import { getPublicGallery } from '../controllers/galleryController';
import { getPublicTestimonials } from '../controllers/testimonialController';
import { getPublicSettings } from '../controllers/settingsController';
import { createEnquiry } from '../controllers/enquiryController';
import { enquiryLimiter } from '../middleware/rateLimiter';

const router = Router();

// Products
router.get('/products', getPublicProducts);
router.get('/products/:slug', getProductBySlug);

// Brands
router.get('/brands', getPublicBrands);

// Categories
router.get('/categories', getPublicCategories);

// Services
router.get('/services', getPublicServices);
router.get('/services/:slug', getServiceBySlug);

// Gallery
router.get('/gallery', getPublicGallery);

// Testimonials
router.get('/testimonials', getPublicTestimonials);

// Settings
router.get('/settings', getPublicSettings);

// Enquiries
router.post('/enquiries', enquiryLimiter, createEnquiry);

export default router;
