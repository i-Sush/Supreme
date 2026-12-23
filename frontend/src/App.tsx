import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import { SettingsProvider } from './context/SettingsContext';

// Public Layout & Pages
import PublicLayout from './components/layout/PublicLayout';
import Home from './pages/public/Home';
import About from './pages/public/About';
import Services from './pages/public/Services';
import Batteries from './pages/public/Batteries';
import ProductDetails from './pages/public/ProductDetails';
import Gallery from './pages/public/Gallery';
import Contact from './pages/public/Contact';
import Concepts from './pages/public/Concepts';

// Admin Layout & Pages
import AdminLogin from './pages/admin/AdminLogin';
import ProtectedRoute from './components/admin/ProtectedRoute';
import AdminLayout from './components/layout/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProducts from './pages/admin/AdminProducts';
import AdminProductForm from './pages/admin/AdminProductForm';
import AdminBrands from './pages/admin/AdminBrands';
import AdminCategories from './pages/admin/AdminCategories';
import AdminServices from './pages/admin/AdminServices';
import AdminEnquiries from './pages/admin/AdminEnquiries';
import AdminGallery from './pages/admin/AdminGallery';
import AdminTestimonials from './pages/admin/AdminTestimonials';
import AdminSettings from './pages/admin/AdminSettings';
import AdminUsers from './pages/admin/AdminUsers';

// 404 NotFound
const NotFound: React.FC = () => (
  <div className="min-h-[75vh] flex flex-col items-center justify-center text-center px-4 pt-24 space-y-4">
    <h1 className="text-7xl font-heading text-supreme-deep-red">404</h1>
    <h2 className="text-2xl font-heading text-supreme-ink">Page Not Found</h2>
    <p className="text-supreme-slate text-sm max-w-sm">
      The page you are looking for does not exist or has been relocated.
    </p>
    <Link
      to="/"
      className="px-6 py-3 rounded-full text-xs font-sans font-semibold uppercase tracking-wider bg-supreme-crimson hover:bg-supreme-crimson-hover text-supreme-white shadow-crimson-soft transition-colors"
    >
      Return to Home
    </Link>
  </div>
);

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AuthProvider>
          <SettingsProvider>
            <Routes>
              {/* Temporary Hero Concepts Preview Route */}
            <Route path="/concepts" element={<Concepts />} />

            {/* Public Website Routes */}
              <Route element={<PublicLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/batteries" element={<Batteries />} />
                <Route path="/batteries/:slug" element={<ProductDetails />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Route>

              {/* Admin Authentication */}
              <Route path="/admin/login" element={<AdminLogin />} />

              {/* Protected Admin Routes */}
              <Route path="/admin" element={<ProtectedRoute />}>
                <Route element={<AdminLayout />}>
                  <Route index element={<Navigate to="/admin/dashboard" replace />} />
                  <Route path="dashboard" element={<AdminDashboard />} />
                  <Route path="products" element={<AdminProducts />} />
                  <Route path="products/create" element={<AdminProductForm />} />
                  <Route path="products/edit/:id" element={<AdminProductForm />} />
                  <Route path="brands" element={<AdminBrands />} />
                  <Route path="categories" element={<AdminCategories />} />
                  <Route path="services" element={<AdminServices />} />
                  <Route path="enquiries" element={<AdminEnquiries />} />
                  <Route path="gallery" element={<AdminGallery />} />
                  <Route path="testimonials" element={<AdminTestimonials />} />
                  <Route path="settings" element={<AdminSettings />} />
                  <Route path="users" element={<AdminUsers />} />
                </Route>
              </Route>
            </Routes>
          </SettingsProvider>
        </AuthProvider>
      </BrowserRouter>
    </MotionConfig>
  );
};

export default App;
