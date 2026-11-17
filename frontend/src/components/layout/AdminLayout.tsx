import React, { useState } from 'react';
import { NavLink, Link, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  Layers,
  Tag,
  Wrench,
  Mail,
  Camera,
  MessageSquareQuote,
  Settings,
  Users,
  LogOut,
  Menu,
  X,
  ExternalLink,
  Shield,
} from 'lucide-react';
import Logo from '../common/Logo';
import { useAuth } from '../../context/AuthContext';

export const AdminLayout: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Products', path: '/admin/products', icon: Package },
    { name: 'Brands', path: '/admin/brands', icon: Tag },
    { name: 'Categories', path: '/admin/categories', icon: Layers },
    { name: 'Services', path: '/admin/services', icon: Wrench },
    { name: 'Enquiries', path: '/admin/enquiries', icon: Mail },
    { name: 'Gallery', path: '/admin/gallery', icon: Camera },
    { name: 'Testimonials', path: '/admin/testimonials', icon: MessageSquareQuote },
    { name: 'Business Settings', path: '/admin/settings', icon: Settings },
    ...(user?.role === 'SUPERADMIN'
      ? [{ name: 'Admin Users', path: '/admin/users', icon: Users }]
      : []),
  ];

  return (
    <div className="min-h-screen bg-supreme-dark flex flex-col md:flex-row text-white selection:bg-supreme-blue selection:text-white">
      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between p-4 bg-supreme-charcoal border-b border-supreme-border">
        <Logo size="sm" to="/admin/dashboard" />
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded bg-supreme-surface border border-supreme-border text-supreme-silver"
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Sidebar Navigation */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-supreme-charcoal border-r border-supreme-border flex flex-col justify-between transition-transform duration-300 md:static md:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 space-y-6">
          {/* Logo & Portal Label */}
          <div>
            <Logo size="md" to="/admin/dashboard" />
            <div className="mt-2.5 px-2 py-0.5 rounded bg-supreme-surface border border-supreme-border inline-flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-wider text-supreme-blue">
              <Shield className="w-3 h-3" />
              <span>Admin Control Center</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/admin/dashboard'}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
                      isActive
                        ? 'bg-supreme-blue text-white shadow-glow-blue-sm font-bold'
                        : 'text-supreme-silver hover:bg-supreme-surface hover:text-white'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer: User profile & Logout */}
        <div className="p-4 border-t border-supreme-border space-y-3 bg-supreme-dark/60">
          <div className="flex items-center justify-between text-xs">
            <div className="truncate">
              <p className="font-bold text-white truncate">{user?.name || 'Administrator'}</p>
              <p className="text-[10px] text-supreme-grey truncate">{user?.email}</p>
            </div>
            <span className="px-1.5 py-0.5 rounded text-[9px] uppercase font-bold bg-supreme-surface border border-supreme-border text-supreme-blue">
              {user?.role}
            </span>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <Link
              to="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded bg-supreme-surface hover:bg-supreme-border text-supreme-silver hover:text-white text-[11px] font-semibold border border-supreme-border transition-colors"
            >
              <span>View Site</span>
              <ExternalLink className="w-3 h-3" />
            </Link>

            <button
              onClick={handleLogout}
              className="p-1.5 rounded bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 transition-colors"
              title="Logout from Admin Panel"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen overflow-y-auto">
        <main className="flex-1 p-4 sm:p-8 lg:p-10 max-w-7xl mx-auto w-full">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
