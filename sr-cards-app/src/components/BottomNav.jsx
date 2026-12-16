import { Link, useLocation } from 'react-router-dom';
import { Home, LayoutTemplate, ShoppingCart, Package, User } from 'lucide-react';

export default function BottomNav() {
  const { pathname } = useLocation();

  const items = [
    { label: 'Home', path: '/home', icon: Home },
    { label: 'Templates', path: '/templates', icon: LayoutTemplate },
    { label: 'Create', path: '/customize', isCenter: true },
    { label: 'My Carts', path: '/cart', icon: ShoppingCart },
    { label: 'Orders', path: '/orders', icon: Package },
    { label: 'Profile', path: '/profile', icon: User },
  ];

  return (
    <nav className="shrink-0 bg-white border-t border-[#E2E8F0] px-2 pt-1.5 pb-2 z-30">
      <div className="grid grid-cols-6 items-end">
        {items.map(({ label, path, icon: Icon, isCenter }) => {
          const active = pathname === path || (path === '/orders' && pathname.startsWith('/orders/'));
          if (isCenter) {
            return (
              <Link key={path} to={path} className="flex flex-col items-center -mt-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#15803D] text-white shadow-lg ring-4 ring-white active:scale-95 transition-transform">
                  <span className="text-2xl font-bold leading-none">+</span>
                </div>
                <span className={`mt-1 text-[10px] font-bold ${active ? 'text-[#15803D]' : 'text-[#64748B]'}`}>
                  {label}
                </span>
              </Link>
            );
          }
          return (
            <Link key={path} to={path} className="flex flex-col items-center justify-center gap-0.5 py-0.5">
              <Icon className={`h-5 w-5 ${active ? 'text-[#15803D]' : 'text-[#64748B]'}`} strokeWidth={active ? 2.4 : 2} />
              <span className={`text-[10px] font-semibold ${active ? 'text-[#15803D]' : 'text-[#64748B]'}`}>
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
