import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Menu,
  Bell,
  IdCard,
  ChevronRight,
  LayoutTemplate,
  UploadCloud,
  CreditCard,
  Package,
  X,
  ShoppingCart,
  User,
  LogOut,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import BottomNav from '../components/BottomNav';

export default function Home() {
  const navigate = useNavigate();
  const { user, logout } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F8FAFC]">
      {/* Top App Header */}
      <header className="flex items-center justify-between px-4 py-3 bg-white border-b border-[#E2E8F0] shrink-0">
        <button type="button" onClick={() => setDrawerOpen(true)} className="p-1 text-[#172B20]">
          <Menu className="h-5 w-5" />
        </button>
        <img src="/logo.png" alt="SR CARDS" className="h-7 w-auto object-contain" />
        <div className="relative">
          <Bell className="h-5 w-5 text-[#172B20]" />
          <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-red-500" />
        </div>
      </header>

      {/* Scrollable Content */}
      <main className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-4">
        <div>
          <h1 className="text-xl font-extrabold text-[#172B20]">
            Hello, {user?.name || 'Sri Latha'} 👋
          </h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Create, manage and order ID cards easily
          </p>
        </div>

        {/* Create ID Cards Primary CTA */}
        <Link
          to="/templates"
          className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#14532D] to-[#15803D] p-4 text-white shadow-md active:scale-[0.99] transition-transform"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
              <IdCard className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-base font-extrabold leading-tight">Create ID Cards</p>
              <p className="text-[11px] text-emerald-100 mt-0.5">
                Design, generate &amp; order ID Cards
              </p>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-white/90" />
        </Link>

        {/* 2x2 Quick Action Grid */}
        <div className="grid grid-cols-2 gap-3">
          <Link
            to="/templates"
            className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-4 text-center shadow-sm active:scale-[0.98] transition-transform"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#15803D]">
              <LayoutTemplate className="h-5 w-5" />
            </div>
            <span className="text-xs font-bold text-[#172B20]">Templates</span>
          </Link>

          <Link
            to="/enter-details?mode=bulk"
            className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-4 text-center shadow-sm active:scale-[0.98] transition-transform"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#15803D]">
              <UploadCloud className="h-5 w-5" />
            </div>
            <span className="text-xs font-bold text-[#172B20]">Bulk Upload (Excel)</span>
          </Link>

          <Link
            to="/generated-cards"
            className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-4 text-center shadow-sm active:scale-[0.98] transition-transform"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#15803D]">
              <CreditCard className="h-5 w-5" />
            </div>
            <span className="text-xs font-bold text-[#172B20]">My Cards</span>
          </Link>

          <Link
            to="/orders"
            className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-4 text-center shadow-sm active:scale-[0.98] transition-transform"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#15803D]">
              <Package className="h-5 w-5" />
            </div>
            <span className="text-xs font-bold text-[#172B20]">Orders</span>
          </Link>
        </div>

        {/* Ready-to-Use ID Card Templates Banner */}
        <Link
          to="/templates"
          className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#14532D] to-[#16A34A] p-4 text-white shadow-md active:scale-[0.99] transition-transform"
        >
          <div>
            <p className="text-sm font-extrabold leading-snug">
              Ready-to-Use
              <br />
              ID Card Templates
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              <div className="h-11 w-8 rounded-md bg-white/90 border border-white shadow-sm -rotate-6" />
              <div className="h-11 w-8 rounded-md bg-emerald-100 border border-white shadow-sm rotate-6" />
            </div>
            <ChevronRight className="h-5 w-5 text-white shrink-0" />
          </div>
        </Link>
      </main>

      <BottomNav />

      {/* Slide-out Menu Drawer */}
      {drawerOpen && (
        <div className="absolute inset-0 z-50 flex">
          <div className="w-64 bg-white h-full shadow-2xl flex flex-col justify-between p-4">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
                <img src="/logo.png" alt="SR CARDS" className="h-6 w-auto" />
                <button type="button" onClick={() => setDrawerOpen(false)} className="p-1 text-[#475569]">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-4 space-y-1 text-sm font-semibold text-[#172B20]">
                {[
                  { label: 'Templates', path: '/templates', icon: LayoutTemplate },
                  { label: 'Create ID Card', path: '/customize', icon: IdCard },
                  { label: 'My Cards', path: '/generated-cards', icon: CreditCard },
                  { label: 'Your Cart', path: '/cart', icon: ShoppingCart },
                  { label: 'My Orders', path: '/orders', icon: Package },
                  { label: 'Profile', path: '/profile', icon: User },
                ].map(({ label, path, icon: Icon }) => (
                  <Link
                    key={path}
                    to={path}
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-[#F0FDF4] hover:text-[#15803D]"
                  >
                    <Icon className="h-4 w-4 text-[#15803D]" />
                    {label}
                  </Link>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                logout();
                setDrawerOpen(false);
                navigate('/login', { replace: true });
              }}
              className="flex items-center gap-2 rounded-xl border border-red-200 px-3 py-2.5 text-sm font-bold text-red-600"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
          <div className="flex-1 bg-black/40" onClick={() => setDrawerOpen(false)} />
        </div>
      )}
    </div>
  );
}
