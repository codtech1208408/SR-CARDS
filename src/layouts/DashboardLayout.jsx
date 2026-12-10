import { useState, useEffect } from 'react';
import { Link, NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  CreditCard,
  ClipboardList,
  MapPin,
  Settings,
  LogOut,
  Bell,
  Menu,
  X,
  ChevronDown,
  ExternalLink,
  Sparkles,
  LayoutTemplate,
  Truck,
  Home,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import WhatsAppButton from '../components/WhatsAppButton';
import BackNavigationBar from '../components/BackNavigationBar';

const sidebarItems = [
  { label: 'Dashboard Overview', path: '/dashboard', icon: LayoutDashboard, end: true },
  { label: 'My Profile', path: '/dashboard/profile', icon: User },
  { label: 'Saved ID Cards', path: '/dashboard/saved-cards', icon: CreditCard },
  { label: 'My Orders', path: '/dashboard/orders', icon: ClipboardList },
  { label: 'Delivery Addresses', path: '/dashboard/addresses', icon: MapPin },
  { label: 'Account Settings', path: '/dashboard/settings', icon: Settings },
];

const bottomNavItems = [
  { label: 'Home', path: '/dashboard', icon: Home, end: true },
  { label: 'Templates', path: '/dashboard/templates', icon: LayoutTemplate },
  { label: 'Create', path: '/dashboard/generate', icon: Sparkles, isCenter: true },
  { label: 'Orders', path: '/dashboard/orders', icon: Truck },
  { label: 'Profile', path: '/dashboard/profile', icon: User },
];

export default function DashboardLayout() {
  const { currentUser, institution, activities, logoutUser } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  useEffect(() => {
    setSidebarOpen(false);
    setNotifOpen(false);
    setUserMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  const initials = (currentUser?.fullName || 'SR')
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const activeDashboardNav = sidebarItems.find((item) =>
    item.end ? pathname === item.path : pathname.startsWith(item.path)
  );

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#F8FAFC] text-[#172B20]">
      {/* Fixed Top Dashboard Header */}
      <header className="fixed top-0 left-0 right-0 z-40 h-16 w-full bg-white border-b border-[#E2E8F0]">
        <div className="h-full flex items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle dashboard sidebar"
              className="lg:hidden rounded-xl p-2 text-[#172B20] hover:bg-[#F0FDF4] hover:text-[#15803D]"
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <Link to="/" className="flex items-center shrink-0">
              <img
                src="/logo.png"
                alt="SR CARDS Logo"
                className="h-9 sm:h-11 w-auto object-contain"
              />
            </Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <Link
              to="/"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] px-3 py-1.5 text-xs font-semibold text-[#64748B] hover:border-[#15803D] hover:text-[#15803D] transition-colors"
            >
              Public Website
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>

            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen(!notifOpen);
                  setUserMenuOpen(false);
                }}
                aria-label="Notifications"
                className="relative rounded-full p-2 text-[#172B20] hover:bg-[#F0FDF4] hover:text-[#15803D] transition-colors"
              >
                <Bell className="h-5 w-5" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#15803D]" />
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xl z-50">
                  <div className="flex items-center justify-between pb-2.5 border-b border-[#E2E8F0]">
                    <p className="text-sm font-bold text-[#172B20]">Recent Activity</p>
                    <span className="rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[10px] font-bold text-[#14532D]">
                      {activities.length} updates
                    </span>
                  </div>
                  <div className="mt-2.5 space-y-2.5 max-h-60 overflow-y-auto">
                    {activities.slice(0, 4).map((act) => (
                      <div key={act.id} className="text-xs border-b border-slate-100 pb-2 last:border-0">
                        <p className="font-medium text-[#172B20]">{act.title}</p>
                        <p className="text-[#64748B] mt-0.5">{act.time}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* User Profile Pill */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setUserMenuOpen(!userMenuOpen);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] py-1 pl-1.5 pr-3 hover:border-[#15803D] transition-colors"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#14532D] text-xs font-bold text-white">
                  {initials}
                </span>
                <span className="hidden md:block text-left max-w-[160px] truncate text-xs font-semibold text-[#172B20]">
                  {institution.name || currentUser?.fullName}
                </span>
                <ChevronDown className="h-4 w-4 text-[#64748B]" />
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-[#E2E8F0] bg-white p-2 shadow-xl z-50">
                  <div className="px-3 py-2 border-b border-[#E2E8F0]">
                    <p className="text-xs font-bold text-[#172B20] truncate">
                      {currentUser?.fullName}
                    </p>
                    <p className="text-[11px] text-[#64748B] truncate">{currentUser?.email}</p>
                  </div>
                  <Link
                    to="/dashboard/profile"
                    className="mt-1 flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-[#172B20] hover:bg-[#F0FDF4] hover:text-[#15803D]"
                  >
                    <User className="h-4 w-4" />
                    My Profile
                  </Link>
                  <Link
                    to="/dashboard/settings"
                    className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-[#172B20] hover:bg-[#F0FDF4] hover:text-[#15803D]"
                  >
                    <Settings className="h-4 w-4" />
                    Account Settings
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 mt-1"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1 relative pt-16">
        {/* Mobile Backdrop */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-black/40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Fixed Sidebar Navigation */}
        <aside
          className={`fixed top-16 bottom-0 left-0 z-30 w-64 shrink-0 bg-gradient-to-b from-[#F0FDF4] via-[#F0FDF4] to-[#DCFCE7]/80 border-r border-[#DCFCE7] flex flex-col justify-between transition-transform duration-200 py-5 px-3 overflow-y-auto ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
        >
          <nav className="space-y-1.5" aria-label="Dashboard Navigation">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  className={({ isActive }) =>
                    `group flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-[#15803D] text-white font-semibold shadow-sm'
                        : 'text-[#172B20] hover:bg-[#DCFCE7]/80 hover:text-[#14532D]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-[#DCFCE7] text-[#15803D] shadow-sm group-hover:bg-[#15803D] group-hover:text-white'
                        }`}
                      >
                        <Icon className="h-[18px] w-[18px]" strokeWidth={2.2} />
                      </span>
                      <span>{item.label}</span>
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          <div className="pt-4 mt-4 border-t border-[#DCFCE7]">
            <button
              type="button"
              onClick={handleLogout}
              className="group flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-50 transition-colors"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-100 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
                <LogOut className="h-[18px] w-[18px]" strokeWidth={2.2} />
              </span>
              <span>Logout</span>
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 min-w-0 lg:pl-64">
          <main className="p-4 sm:p-6 lg:p-8 pb-24 sm:pb-6 lg:pb-8">
            <div className="mx-auto max-w-6xl">
              {pathname !== '/dashboard' && (
                <BackNavigationBar
                  fallbackPath={
                    pathname === '/dashboard/generate' ? '/dashboard/saved-cards' : '/dashboard'
                  }
                  sectionLabel="Dashboard"
                  currentLabel={
                    pathname === '/dashboard/generate'
                      ? 'Generate ID Cards'
                      : activeDashboardNav?.label || ''
                  }
                  className="mb-4 sm:mb-5"
                />
              )}
              <Outlet />
            </div>
          </main>
        </div>
      </div>

      {/* Mobile Bottom Nav Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-white border-t border-[#E2E8F0] shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <div className="grid grid-cols-5 h-16">
          {bottomNavItems.map(({ label, path, icon: Icon, end, isCenter }) => {
            const isActive = end ? pathname === path : pathname === path || pathname.startsWith(path + '/');
            if (isCenter) {
              return (
                <Link
                  key={path}
                  to={path}
                  className="flex flex-col items-center justify-center gap-0.5 -mt-4"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#15803D] text-white shadow-lg ring-4 ring-white">
                    <span className="text-2xl font-bold leading-none">+</span>
                  </div>
                  <span
                    className={`text-[10px] font-bold leading-none ${
                      isActive ? 'text-[#14532D]' : 'text-[#64748B]'
                    }`}
                  >
                    {label}
                  </span>
                </Link>
              );
            }
            return (
              <Link
                key={path}
                to={path}
                className="flex flex-col items-center justify-center gap-1 transition-colors"
              >
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
                    isActive
                      ? 'bg-[#14532D] text-white'
                      : 'bg-transparent text-[#64748B]'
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
