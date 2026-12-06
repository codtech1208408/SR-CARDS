import { useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import {
  Home,
  LayoutTemplate,
  IndianRupee,
  LayoutDashboard,
  LogIn,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import BackNavigationBar from '../components/BackNavigationBar';
import { useAuth } from '../context/AuthContext';

const PUBLIC_PAGE_LABELS = {
  '/about': 'About Us',
  '/services': 'Services',
  '/templates': 'Templates',
  '/pricing': 'Pricing',
  '/contact': 'Contact Us',
  '/login': 'Login',
  '/register': 'Sign Up',
  '/signup': 'Sign Up',
  '/forgot-password': 'Forgot Password',
  '/privacy-policy': 'Privacy Policy',
  '/terms-and-conditions': 'Terms & Conditions',
  '/refund-policy': 'Refund Policy',
  '/shipping-policy': 'Shipping Policy',
};

export default function MainLayout() {
  const { pathname } = useLocation();
  const { currentUser } = useAuth();
  const isHome = pathname === '/';
  const currentLabel = PUBLIC_PAGE_LABELS[pathname] || '';

  const bottomNavItems = [
    { label: 'Home',      path: '/',          icon: Home,            end: true },
    { label: 'Templates', path: '/templates', icon: LayoutTemplate,  end: false },
    { label: 'Pricing',   path: '/pricing',   icon: IndianRupee,     end: false },
    currentUser
      ? { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, end: false }
      : { label: 'Login',     path: '/login',     icon: LogIn,           end: false },
  ];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-white text-[#172B20]">
      <Navbar />
      <main className="flex-1 pb-16 sm:pb-0">
        {!isHome && (
          <div className="bg-[#F0FDF4]/90 border-b border-[#DCFCE7]">
            <div className="mx-auto max-w-7xl px-4 py-2.5 sm:px-6 lg:px-8">
              <BackNavigationBar
                fallbackPath="/"
                sectionLabel="Home"
                currentLabel={currentLabel}
              />
            </div>
          </div>
        )}
        <Outlet />
      </main>
      <Footer />

      {/* Mobile Bottom Nav Bar — public site */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-white border-t border-[#E2E8F0] shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <div className="grid grid-cols-4 h-16">
          {bottomNavItems.map(({ label, path, icon: Icon, end }) => {
            const isActive = end ? pathname === path : pathname === path || pathname.startsWith(path + '/');
            return (
              <Link
                key={path}
                to={path}
                className="flex flex-col items-center justify-center gap-1 transition-colors"
              >
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
                    isActive ? 'bg-[#14532D] text-white' : 'bg-transparent text-[#64748B]'
                  }`}
                >
                  <Icon className="h-5 w-5" strokeWidth={2.2} />
                </div>
                <span
                  className={`text-[10px] font-bold leading-none ${
                    isActive ? 'text-[#14532D]' : 'text-[#94A3B8]'
                  }`}
                >
                  {label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>

      <WhatsAppButton />
    </div>
  );
}
