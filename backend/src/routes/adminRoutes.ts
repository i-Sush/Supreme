import { Router } from 'express';
import { authenticateToken, requireRole } from '../middleware/auth';
import { Role } from '@prisma/client';
import { getDashboardStats } from '../controllers/dashboardController';
import {
  getAdminProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/productController';
import {
  getAdminBrands,
  createBrand,
  updateBrand,
  deleteBrand,
} from '../controllers/brandController';
import {
  getAdminCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../controllers/categoryController';
import {
  getAdminServices,
  createService,
  updateService,
  deleteService,
} from '../controllers/serviceController';
import {
  getAdminEnquiries,
  getEnquiryById,
  updateEnquiryStatus,
  deleteEnquiry,
} from '../controllers/enquiryController';
import {
  getAdminGallery,
  createGalleryImage,
  deleteGalleryImage,
} from '../controllers/galleryController';
import {
  getAdminTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
} from '../controllers/testimonialController';
import {
  getAdminSettings,
  updateAdminSettings,
} from '../controllers/settingsController';
import {
  getAdminUsers,
  createAdminUser,
  updateAdminUser,
  deleteAdminUser,
} from '../controllers/userController';
import {
  handleSingleUpload,
  handleMultipleUpload,
  deletePhysicalUpload,
} from '../controllers/uploadController';

const router = Router();

// Protect ALL admin routes with JWT authentication
router.use(authenticateToken);

// Dashboard
router.get('/dashboard', getDashboardStats);

// Products
router.get('/products', getAdminProducts);
router.get('/products/:id', getProductById);
router.post('/products', createProduct);
router.put('/products/:id', updateProduct);
router.delete('/products/:id', deleteProduct);

// Brands
router.get('/brands', getAdminBrands);
router.post('/brands', createBrand);
router.put('/brands/:id', updateBrand);
router.delete('/brands/:id', deleteBrand);

// Categories
router.get('/categories', getAdminCategories);
router.post('/categories', createCategory);
router.put('/categories/:id', updateCategory);
router.delete('/categories/:id', deleteCategory);

// Services
router.get('/services', getAdminServices);
router.post('/services', createService);
router.put('/services/:id', updateService);
router.delete('/services/:id', deleteService);

// Enquiries
router.get('/enquiries', getAdminEnquiries);
router.get('/enquiries/:id', getEnquiryById);
router.patch('/enquiries/:id', updateEnquiryStatus);
router.delete('/enquiries/:id', deleteEnquiry);

// Gallery
router.get('/gallery', getAdminGallery);
router.post('/gallery', createGalleryImage);
router.delete('/gallery/:id', deleteGalleryImage);

// Testimonials
router.get('/testimonials', getAdminTestimonials);
router.post('/testimonials', createTestimonial);
router.put('/testimonials/:id', updateTestimonial);
router.delete('/testimonials/:id', deleteTestimonial);

// Settings
router.get('/settings', getAdminSettings);
router.put('/settings', updateAdminSettings);

// Image Uploads
router.post('/upload', handleSingleUpload);
router.post('/upload-multiple', handleMultipleUpload);
router.post('/upload/delete', deletePhysicalUpload);

// User Management (Restricted to SUPERADMIN)
router.get('/users', requireRole(Role.SUPERADMIN), getAdminUsers);
router.post('/users', requireRole(Role.SUPERADMIN), createAdminUser);
router.put('/users/:id', requireRole(Role.SUPERADMIN), updateAdminUser);
router.delete('/users/:id', requireRole(Role.SUPERADMIN), deleteAdminUser);

export default router;
