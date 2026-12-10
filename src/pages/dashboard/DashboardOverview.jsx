import { Link } from 'react-router-dom';
import {
  CreditCard,
  ClipboardList,
  Truck,
  MapPin,
  ArrowRight,
  Building2,
  Activity,
  LayoutTemplate,
  UploadCloud,
  Package,
  ChevronRight,
  IdCard,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { usePageSEO } from '../../utils/seo';
import OrderStatusBadge from '../../components/OrderStatusBadge';

export default function DashboardOverview() {
  usePageSEO({
    title: 'Dashboard Overview | SR CARDS',
    description: 'View saved ID cards, recent orders, current order status, and account activity.',
    path: '/dashboard',
  });

  const { currentUser, institution, savedCards, orders, addresses, activities } = useAuth();

  const latestOrder = orders[0];
  const stats = [
    {
      label: 'Total Saved Cards',
      value: savedCards.length,
      icon: CreditCard,
      link: '/dashboard/saved-cards',
      accent: 'bg-[#DCFCE7] text-[#15803D]',
    },
    {
      label: 'Recent Orders',
      value: orders.length,
      icon: ClipboardList,
      link: '/dashboard/orders',
      accent: 'bg-blue-50 text-blue-700',
    },
    {
      label: 'Current Order Status',
      value: latestOrder ? latestOrder.orderStatus : 'No Orders',
      icon: Truck,
      link: '/dashboard/orders',
      accent: 'bg-amber-50 text-amber-700',
      isText: true,
    },
    {
      label: 'Delivery Addresses',
      value: addresses.length,
      icon: MapPin,
      link: '/dashboard/addresses',
      accent: 'bg-emerald-50 text-[#14532D]',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Mobile App Home View (matches reference design) */}
      <div className="sm:hidden space-y-4">
        <div>
          <h1 className="text-xl font-extrabold text-[#172B20]">
            Hello, {currentUser?.name || 'User'} 👋
          </h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Create, manage and order ID cards easily
          </p>
        </div>

        {/* Create ID Cards Primary CTA */}
        <Link
          to="/dashboard/generate"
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
          <ChevronRight className="h-5 w-5 text-white/90 shrink-0" />
        </Link>

        {/* 2x2 Quick Action Grid */}
        <div className="grid grid-cols-2 gap-3">
          <Link
            to="/dashboard/templates"
            className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-4 text-center card-shadow active:scale-[0.98] transition-transform"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#15803D]">
              <LayoutTemplate className="h-5 w-5" />
            </div>
            <span className="text-xs font-bold text-[#172B20]">Templates</span>
          </Link>

          <Link
            to="/dashboard/generate"
            className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-4 text-center card-shadow active:scale-[0.98] transition-transform"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#15803D]">
              <UploadCloud className="h-5 w-5" />
            </div>
            <span className="text-xs font-bold text-[#172B20]">Bulk Upload (Excel)</span>
          </Link>

          <Link
            to="/dashboard/saved-cards"
            className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-4 text-center card-shadow active:scale-[0.98] transition-transform"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#15803D]">
              <CreditCard className="h-5 w-5" />
            </div>
            <span className="text-xs font-bold text-[#172B20]">My Cards</span>
          </Link>

          <Link
            to="/dashboard/orders"
            className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-4 text-center card-shadow active:scale-[0.98] transition-transform"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#15803D]">
              <Package className="h-5 w-5" />
            </div>
            <span className="text-xs font-bold text-[#172B20]">Orders</span>
          </Link>
        </div>

        {/* Ready-to-Use ID Card Templates Banner */}
        <Link
          to="/dashboard/templates"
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
      </div>

      {/* Desktop Overview */}
      <div className="hidden sm:block space-y-6">
        {/* Welcome Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-[#14532D] to-[#15803D] p-6 sm:p-8 text-white shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-[#DCFCE7]">
            <Building2 className="h-3.5 w-3.5" />
            {institution.name}
          </span>
          <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold">
            Welcome, {currentUser?.fullName}
          </h1>
          <p className="mt-1 text-sm text-emerald-100">
            Manage your institution details, saved ID card drafts, delivery addresses and orders.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            to="/dashboard/generate"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-[#14532D] hover:bg-[#F0FDF4] transition-colors"
          >
            Generate ID Cards
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              to={stat.link}
              className="rounded-2xl border border-[#E2E8F0] bg-white p-5 card-shadow hover:border-[#15803D] transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  {stat.label}
                </span>
                <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${stat.accent}`}>
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <p
                className={`mt-3 font-extrabold text-[#172B20] ${
                  stat.isText ? 'text-base sm:text-lg' : 'text-2xl sm:text-3xl'
                }`}
              >
                {stat.value}
              </p>
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent Orders Table */}
        <div className="lg:col-span-2 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 card-shadow">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-[#172B20]">Recent Orders</h2>
            <Link
              to="/dashboard/orders"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] hover:text-[#14532D]"
            >
              View All
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {orders.slice(0, 4).map((order) => (
              <div
                key={order.orderId}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] p-4 hover:bg-[#F8FAFC] transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-sm font-bold text-[#172B20]">{order.orderId}</span>
                    <span className="text-xs text-[#64748B]">• {order.orderDate}</span>
                  </div>
                  <p className="text-xs text-[#64748B] mt-1">
                    {order.templateName} • {order.cardCount} Cards •{' '}
                    <span className="font-semibold text-[#172B20]">{order.amount}</span>
                  </p>
                </div>
                <OrderStatusBadge status={order.orderStatus} />
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 card-shadow">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="h-5 w-5 text-[#15803D]" />
            <h2 className="text-lg font-bold text-[#172B20]">Recent Activities</h2>
          </div>

          <div className="space-y-4">
            {activities.slice(0, 5).map((act) => (
              <div key={act.id} className="flex items-start gap-3">
                <span className="mt-1.5 h-2.5 w-2.5 rounded-full bg-[#15803D] shrink-0" />
                <div>
                  <p className="text-sm font-medium text-[#172B20] leading-snug">{act.title}</p>
                  <p className="text-xs text-[#64748B] mt-0.5">{act.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
