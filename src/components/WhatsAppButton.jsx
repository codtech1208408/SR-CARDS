import { MessageCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { getWhatsAppUrl } from '../utils/whatsapp';

export default function WhatsAppButton() {
  const { pathname } = useLocation();
  const hasMobileBottomNav = pathname.startsWith('/dashboard');

  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SR CARDS on WhatsApp"
      title="Chat with us on WhatsApp"
      className={`fixed ${
        hasMobileBottomNav ? 'bottom-20 sm:bottom-5' : 'bottom-5'
      } right-4 sm:right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:scale-110 hover:bg-[#1ebe5d] transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-green-300`}
    >
      <MessageCircle className="h-7 w-7 fill-current" />
    </a>
  );
}
