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
    <div className="min-h-screen bg-[#F5F2EB] flex flex-col md:flex-row text-supreme-charcoal selection:bg-supreme-copper selection:text-supreme-ivory">
      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between p-4 bg-supreme-charcoal border-b border-supreme-charcoal-border text-supreme-ivory">
        <Logo size="sm" to="/admin/dashboard" variant="light" />
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-sm bg-supreme-dark border border-supreme-charcoal-border text-supreme-silver"
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Sidebar Navigation */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-supreme-charcoal border-r border-supreme-charcoal-border flex flex-col justify-between transition-transform duration-300 md:static md:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 space-y-6">
          {/* Logo & Portal Label */}
          <div>
            <Logo size="md" to="/admin/dashboard" variant="light" />
            <div className="mt-3 px-2.5 py-1 rounded-xs bg-supreme-green/30 border border-supreme-green inline-flex items-center gap-1.5 text-[10px] uppercase font-heading font-bold tracking-badge text-supreme-silver">
              <Shield className="w-3 h-3 text-supreme-copper" />
              <span>Workshop Control Center</span>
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
                    `flex items-center gap-3 px-3.5 py-2.5 rounded-sm text-xs font-heading uppercase tracking-wider transition-all ${
                      isActive
                        ? 'bg-supreme-copper text-supreme-ivory shadow-copper font-bold'
                        : 'text-supreme-silver hover:bg-supreme-charcoal-surface hover:text-supreme-ivory'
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
        <div className="p-4 border-t border-supreme-charcoal-border space-y-3 bg-supreme-dark/80">
          <div className="flex items-center justify-between text-xs">
            <div className="truncate pr-2">
              <p className="font-heading font-bold text-supreme-ivory uppercase truncate">{user?.name || 'Administrator'}</p>
              <p className="text-[10px] font-mono text-supreme-grey truncate">{user?.email}</p>
            </div>
            <span className="px-2 py-0.5 rounded-xs text-[9px] uppercase font-mono font-bold bg-supreme-green text-supreme-ivory">
              {user?.role}
            </span>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <Link
              to="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-xs bg-supreme-charcoal hover:bg-supreme-charcoal-surface text-supreme-silver hover:text-supreme-ivory text-[11px] font-heading uppercase tracking-wider border border-supreme-charcoal-border transition-colors"
            >
              <span>View Public Site</span>
              <ExternalLink className="w-3 h-3" />
            </Link>

            <button
              onClick={handleLogout}
              className="p-1.5 rounded-xs bg-red-950/40 hover:bg-red-900/40 text-red-400 border border-red-800/40 transition-colors"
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
