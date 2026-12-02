import { useState, useEffect } from 'react';
import { Link, NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Building2,
  ClipboardList,
  Printer,
  Truck,
  CreditCard,
  BarChart3,
  LayoutTemplate,
  BriefcaseBusiness,
  IndianRupee,
  Globe,
  MessageSquareText,
  LogOut,
  Bell,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ExternalLink,
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import BackNavigationBar from '../components/BackNavigationBar';

const ADMIN_NAV_ITEMS = [
  { label: 'Dashboard', path: '/admin', icon: LayoutDashboard, end: true },
  { label: 'User Management', path: '/admin/users', icon: Users },
  { label: 'Institution Management', path: '/admin/institutions', icon: Building2 },
  { label: 'Order Management', path: '/admin/orders', icon: ClipboardList },
  { label: 'Printing Management', path: '/admin/printing', icon: Printer },
  { label: 'Dispatch Management', path: '/admin/dispatch', icon: Truck },
  { label: 'Payment Management', path: '/admin/payments', icon: CreditCard },
  { label: 'Sales Reports', path: '/admin/reports', icon: BarChart3 },
  { label: 'Service Management', path: '/admin/services', icon: BriefcaseBusiness },
  { label: 'Template Management', path: '/admin/templates', icon: LayoutTemplate },
  { label: 'Pricing Management', path: '/admin/pricing', icon: IndianRupee },
  { label: 'Website Content Management', path: '/admin/content', icon: Globe },
  { label: 'Enquiry Management', path: '/admin/enquiries', icon: MessageSquareText },
];

export default function AdminLayout() {
  const { adminSession, logoutAdmin, orders, enquiries } = useAdmin();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [adminMenuOpen, setAdminMenuOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    setNotifOpen(false);
    setAdminMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  const handleLogout = () => {
    logoutAdmin();
    navigate('/admin/login');
  };

  const pendingPrintCount = orders.filter(
    (o) => o.orderStatus === 'Paid' || o.orderStatus === 'In Process (Printing)'
  ).length;
  const newEnquiryCount = enquiries.filter((e) => e.status === 'New').length;
  const activeAdminNav = ADMIN_NAV_ITEMS.find((item) =>
    item.end ? pathname === item.path : pathname.startsWith(item.path)
  );

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#F8FAFC] text-[#172B20]">
      {/* Fixed Top Admin Header */}
      <header className="fixed top-0 left-0 right-0 z-40 h-16 w-full bg-white border-b border-[#E2E8F0]">
        <div className="h-full flex items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Mobile Drawer Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle admin menu"
              className="lg:hidden rounded-xl p-2 text-[#172B20] hover:bg-[#F0FDF4] hover:text-[#15803D]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <Link to="/admin" className="flex items-center shrink-0">
              <img
                src="/logo.png"
                alt="SR CARDS Logo"
                className="h-9 sm:h-11 w-auto object-contain"
              />
            </Link>

            <span className="hidden md:inline-block rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] font-bold text-[#14532D]">
              Admin Panel
            </span>

            {/* Desktop Collapse Toggle */}
            <button
              type="button"
              onClick={() => setCollapsed(!collapsed)}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="hidden lg:inline-flex items-center justify-center rounded-xl border border-[#E2E8F0] p-1.5 text-[#64748B] hover:border-[#15803D] hover:text-[#15803D] transition-colors ml-1"
            >
              {collapsed ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <ChevronLeft className="h-4 w-4" />
              )}
            </button>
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
                  setAdminMenuOpen(false);
                }}
                aria-label="Admin Notifications"
                className="relative rounded-full p-2 text-[#172B20] hover:bg-[#F0FDF4] hover:text-[#15803D] transition-colors"
              >
                <Bell className="h-5 w-5" />
                {(pendingPrintCount > 0 || newEnquiryCount > 0) && (
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500" />
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xl z-50">
                  <p className="text-sm font-bold text-[#172B20] pb-2 border-b border-[#E2E8F0]">
                    Admin Alerts
                  </p>
                  <div className="mt-2.5 space-y-2 text-xs">
                    <Link
                      to="/admin/printing"
                      className="block rounded-xl bg-[#F0FDF4] p-2.5 hover:bg-[#DCFCE7]/70"
                    >
                      <p className="font-semibold text-[#14532D]">
                        {pendingPrintCount} Orders Ready / In Printing
                      </p>
                      <p className="text-[#64748B] mt-0.5">Open Printing Management</p>
                    </Link>
                    <Link
                      to="/admin/enquiries"
                      className="block rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-2.5 hover:bg-[#F0FDF4]"
                    >
                      <p className="font-semibold text-[#172B20]">
                        {newEnquiryCount} New Customer Enquiries
                      </p>
                      <p className="text-[#64748B] mt-0.5">Open Enquiry Management</p>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Admin Profile Pill */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setAdminMenuOpen(!adminMenuOpen);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] py-1 pl-1.5 pr-3 hover:border-[#15803D] transition-colors"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#15803D] text-xs font-bold text-white">
                  A
                </span>
                <span className="hidden md:block text-xs font-semibold text-[#172B20]">
                  {adminSession?.role || 'Admin'}
                </span>
                <ChevronDown className="h-4 w-4 text-[#64748B]" />
              </button>

              {adminMenuOpen && (
                <div className="absolute right-0 mt-2 w-52 rounded-2xl border border-[#E2E8F0] bg-white p-2 shadow-xl z-50">
                  <div className="px-3 py-2 border-b border-[#E2E8F0]">
                    <p className="text-xs font-bold text-[#172B20]">{adminSession?.name}</p>
                    <p className="text-[11px] text-[#64748B] truncate">{adminSession?.email}</p>
                  </div>
                  <Link
                    to="/admin/content"
                    className="mt-1 flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-[#172B20] hover:bg-[#F0FDF4] hover:text-[#15803D]"
                  >
                    <Globe className="h-4 w-4" />
                    Website Content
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
        {mobileOpen && (
          <div
            className="fixed inset-0 z-30 bg-black/40 lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
        )}

        {/* Fixed & Collapsible Admin Sidebar */}
        <aside
          className={`fixed top-16 bottom-0 left-0 z-30 shrink-0 bg-gradient-to-b from-[#F0FDF4] via-[#F0FDF4] to-[#DCFCE7]/80 border-r border-[#DCFCE7] flex flex-col justify-between transition-all duration-200 py-2.5 px-2.5 overflow-hidden ${
            collapsed ? 'lg:w-20' : 'lg:w-64'
          } w-64 ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
        >
          <nav className="flex-1 min-h-0 overflow-y-auto space-y-0.5 pr-0.5" aria-label="Admin Navigation">
            {ADMIN_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  title={item.label}
                  className={({ isActive }) =>
                    `group flex items-center ${
                      collapsed ? 'lg:justify-center lg:px-2' : ''
                    } gap-2.5 rounded-xl px-2.5 py-1.5 text-xs sm:text-[13px] font-medium transition-all ${
                      isActive
                        ? 'bg-[#15803D] text-white font-semibold shadow-sm'
                        : 'text-[#172B20] hover:bg-[#DCFCE7]/80 hover:text-[#14532D]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-[#DCFCE7] text-[#15803D] shadow-sm group-hover:bg-[#15803D] group-hover:text-white'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" strokeWidth={2.2} />
                      </span>
                      <span className={collapsed ? 'lg:hidden truncate' : 'truncate'}>
                        {item.label}
                      </span>
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          <div className="shrink-0 pt-2 mt-2 border-t border-[#DCFCE7]">
            <button
              type="button"
              onClick={handleLogout}
              title="Logout"
              className={`group flex w-full items-center ${
                collapsed ? 'lg:justify-center lg:px-2' : ''
              } gap-2.5 rounded-xl px-2.5 py-1.5 text-xs sm:text-[13px] font-semibold text-red-700 hover:bg-red-50 transition-colors`}
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-red-100 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
                <LogOut className="h-3.5 w-3.5" strokeWidth={2.2} />
              </span>
              <span className={collapsed ? 'lg:hidden' : ''}>Logout</span>
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <div
          className={`flex-1 min-w-0 transition-all duration-200 ${
            collapsed ? 'lg:pl-20' : 'lg:pl-64'
          }`}
        >
          <main className="p-4 sm:p-6 lg:p-8">
            <div className="mx-auto max-w-7xl">
              {pathname !== '/admin' && (
                <BackNavigationBar
                  fallbackPath="/admin"
                  sectionLabel="Admin Panel"
                  currentLabel={activeAdminNav?.label || ''}
                  className="mb-4 sm:mb-5"
                />
              )}
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
