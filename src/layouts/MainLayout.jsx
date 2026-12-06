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

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-white text-[#172B20]">
      <Navbar />
      <main className="flex-1">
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

      <WhatsAppButton />
    </div>
  );
}
