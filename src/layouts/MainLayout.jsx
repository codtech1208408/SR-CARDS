import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import AuthModal from '../components/AuthModal';

export default function MainLayout({ children }) {
  const [authModal, setAuthModal] = useState({ open: false, mode: 'login' });
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  const openAuth = (mode = 'login') => {
    setAuthModal({ open: true, mode });
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden flex flex-col bg-white text-[#172B20]">
      <Navbar onOpenAuth={openAuth} />
      <main className="flex-1">{children({ onOpenAuth: openAuth })}</main>
      <Footer />
      <WhatsAppButton />
      <AuthModal
        isOpen={authModal.open}
        initialMode={authModal.mode}
        onClose={() => setAuthModal({ ...authModal, open: false })}
      />
    </div>
  );
}
