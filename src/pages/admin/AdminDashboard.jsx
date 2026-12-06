import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ClipboardList,
  IndianRupee,
  Clock,
  Printer,
  Truck,
  CheckCircle2,
  Search,
  ArrowRight,
  Users,
  LayoutTemplate,
  MessageSquareText,
  Download,
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { ORDER_STAGES } from '../../data/accountSampleData';
import { usePageSEO } from '../../utils/seo';
import OrderStatusBadge from '../../components/OrderStatusBadge';
import { downloadCSV } from '../../utils/exportUtils';

const MONTHLY_SALES = [
  { label: 'Jul', amount: 18500 },
  { label: 'Aug', amount: 24200 },
  { label: 'Sep', amount: 31400 },
  { label: 'Oct', amount: 27900 },
  { label: 'Nov', amount: 38600 },
  { label: 'Dec', amount: 29800 },
];

export default function AdminDashboard() {
  usePageSEO({
    title: 'Admin Dashboard | SR CARDS',
    description: 'SR CARDS Admin Dashboard overview for orders, sales, printing and dispatch.',
    path: '/admin',
  });

  const { orders, users, enquiries } = useAdmin();
  const [search, setSearch] = useState('');

  const totalOrders = orders.length;
  const totalSales = orders
    .filter((o) => o.paymentStatus === 'Paid')
    .reduce((sum, o) => sum + (o.numericAmount || 0), 0);
  const pendingPayments = orders.filter((o) => o.paymentStatus === 'Pending').length;
  const ordersToPrint = orders.filter(
    (o) => o.orderStatus === 'Paid' || o.orderStatus === 'In Process (Printing)'
  ).length;
  const dispatchedOrders = orders.filter((o) => o.orderStatus === 'Dispatched').length;
  const completedOrders = orders.filter((o) => o.orderStatus === 'Delivered').length;

  const summaryCards = [
    {
      label: 'Total Orders',
      value: totalOrders,
      icon: ClipboardList,
      bg: 'bg-[#F0FDF4] text-[#15803D]',
    },
    {
      label: 'Total Sales',
      value: `₹${totalSales.toLocaleString('en-IN')}`,
      icon: IndianRupee,
      bg: 'bg-[#DCFCE7] text-[#14532D]',
    },
    {
      label: 'Pending Payments',
      value: pendingPayments,
      icon: Clock,
      bg: 'bg-amber-50 text-amber-700',
    },
    {
      label: 'Orders to Print',
      value: ordersToPrint,
      icon: Printer,
      bg: 'bg-blue-50 text-blue-700',
    },
    {
      label: 'Dispatched Orders',
      value: dispatchedOrders,
      icon: Truck,
      bg: 'bg-indigo-50 text-indigo-700',
    },
    {
      label: 'Completed Orders',
      value: completedOrders,
      icon: CheckCircle2,
      bg: 'bg-emerald-50 text-[#15803D]',
    },
  ];

  const filteredOrders = orders.filter((o) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      o.orderId.toLowerCase().includes(q) ||
      o.customerName.toLowerCase().includes(q) ||
      o.institutionName.toLowerCase().includes(q) ||
      (o.mobile || '').includes(q)
    );
  });

  const maxSale = Math.max(...MONTHLY_SALES.map((m) => m.amount), 1);

  const handleQuickCsv = (order) => {
    downloadCSV(
      `${order.orderId}-cards.csv`,
      ['Order ID', 'Customer', 'Institution', 'Template', 'Name', 'ID No', 'Details', 'Blood Group'],
      (order.cardsData || []).map((c) => [
        order.orderId,
        order.customerName,
        order.institutionName,
        order.templateName,
        c.name,
        c.idNo,
        c.detail,
        c.bloodGroup,
      ])
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B20]">Admin Dashboard</h1>
          <p className="text-sm text-[#64748B] mt-0.5">
            Monitor orders, payments, printing queue, dispatch status, and customer registrations.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            to="/admin/orders"
            className="rounded-xl bg-[#15803D] px-4 py-2 text-xs font-bold text-white hover:bg-[#14532D] transition-colors"
          >
            Manage Orders
          </Link>
          <Link
            to="/admin/printing"
            className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-bold text-[#172B20] hover:border-[#15803D] hover:text-[#15803D] transition-colors"
          >
            Printing Queue
          </Link>
        </div>
      </div>

      {/* 6 Summary Cards matching Reference */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
        {summaryCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-2xl border border-[#DCFCE7] bg-white p-4 card-shadow flex items-center gap-3.5"
            >
              <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${card.bg}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-[#64748B] truncate">{card.label}</p>
                <p className="text-lg sm:text-xl font-extrabold text-[#172B20] mt-0.5">
                  {card.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Orders Table matching Reference */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 card-shadow">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
          <h2 className="text-lg font-extrabold text-[#172B20]">Recent Orders</h2>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by Order ID, Customer or Mobile"
                className="w-full sm:w-72 rounded-xl border border-[#E2E8F0] pl-9 pr-4 py-2 text-xs focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
              />
            </div>
            <Link
              to="/admin/orders"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#F0FDF4] border border-[#DCFCE7] px-3.5 py-2 text-xs font-bold text-[#14532D] hover:bg-[#DCFCE7]"
            >
              All Orders
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Mobile Card List */}
        <div className="space-y-3 md:hidden">
          {filteredOrders.slice(0, 5).map((order) => (
            <div
              key={order.orderId}
              className="rounded-xl border border-[#E2E8F0] p-3.5 space-y-2 text-xs"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-[#172B20]">{order.orderId}</p>
                  <p className="font-semibold text-[#172B20] mt-0.5">{order.customerName}</p>
                  <p className="text-[#64748B]">{order.institutionName}</p>
                </div>
                <OrderStatusBadge status={order.orderStatus} />
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F9]">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-[#172B20]">{order.cardCount} cards</span>
                  <span className="font-bold text-[#14532D] text-sm">{order.amount}</span>
                  <span
                    className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                      order.paymentStatus === 'Paid'
                        ? 'bg-[#DCFCE7] text-[#14532D]'
                        : order.paymentStatus === 'Pending'
                        ? 'bg-amber-50 text-amber-700'
                        : 'bg-red-50 text-red-700'
                    }`}
                  >
                    {order.paymentStatus}
                  </span>
                </div>
                <Link
                  to="/admin/orders"
                  className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] px-2.5 py-1 text-xs font-semibold text-[#15803D] hover:bg-[#F0FDF4]"
                >
                  View
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="hidden md:block overflow-x-auto">
          <table className="w-full min-w-[760px] text-left border-collapse">
            <thead>
              <tr className="bg-[#DCFCE7]/70 text-[#14532D] text-xs font-bold uppercase tracking-wider">
                <th className="px-4 py-3 rounded-l-xl">Order ID</th>
                <th className="px-4 py-3">Customer / Institution</th>
                <th className="px-4 py-3">Cards</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Payment</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Print File</th>
                <th className="px-4 py-3 rounded-r-xl text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-sm">
              {filteredOrders.slice(0, 5).map((order) => (
                <tr key={order.orderId} className="hover:bg-[#F8FAFC] transition-colors">
                  <td className="px-4 py-3.5 font-bold text-[#172B20]">{order.orderId}</td>
                  <td className="px-4 py-3.5">
                    <p className="font-semibold text-[#172B20] text-xs sm:text-sm">
                      {order.customerName}
                    </p>
                    <p className="text-[11px] text-[#64748B]">{order.institutionName}</p>
                  </td>
                  <td className="px-4 py-3.5 text-xs sm:text-sm font-medium">{order.cardCount}</td>
                  <td className="px-4 py-3.5 font-bold text-[#14532D]">{order.amount}</td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        order.paymentStatus === 'Paid'
                          ? 'bg-[#DCFCE7] text-[#14532D]'
                          : order.paymentStatus === 'Pending'
                          ? 'bg-amber-50 text-amber-700'
                          : 'bg-red-50 text-red-700'
                      }`}
                    >
                      {order.paymentStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <OrderStatusBadge status={order.orderStatus} />
                  </td>
                  <td className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => handleQuickCsv(order)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] hover:text-[#14532D]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download
                    </button>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <Link
                      to="/admin/orders"
                      className="rounded-lg border border-[#E2E8F0] px-3 py-1 text-xs font-semibold text-[#172B20] hover:border-[#15803D] hover:text-[#15803D]"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Analytics + Registrations + Quick Actions */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Sales Overview Chart */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 card-shadow">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-[#172B20]">Sales Overview</h2>
            <Link to="/admin/reports" className="text-xs font-semibold text-[#15803D]">
              Full Report
            </Link>
          </div>
          <div className="h-48 flex items-end justify-between gap-2 pt-4">
            {MONTHLY_SALES.map((item) => {
              const heightPct = Math.round((item.amount / maxSale) * 100);
              return (
                <div key={item.label} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-[10px] font-bold text-[#14532D]">
                    ₹{Math.round(item.amount / 1000)}k
                  </span>
                  <div
                    className="w-full max-w-[34px] rounded-t-lg bg-gradient-to-t from-[#14532D] to-[#22C55E] transition-all"
                    style={{ height: `${Math.max(heightPct, 12)}%` }}
                  />
                  <span className="text-[11px] font-medium text-[#64748B]">{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Order Status Overview */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 card-shadow">
          <h2 className="text-base font-bold text-[#172B20] mb-4">Order Status Overview</h2>
          <div className="space-y-3">
            {ORDER_STAGES.map((stage) => {
              const count = orders.filter((o) => o.orderStatus === stage).length;
              const pct = totalOrders ? Math.round((count / totalOrders) * 100) : 0;
              return (
                <div key={stage} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#172B20]">{stage}</span>
                    <span className="font-bold text-[#15803D]">
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#F0FDF4] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#15803D]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Customer Registrations & Quick Actions */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 card-shadow">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-[#172B20]">Recent Registrations</h2>
              <Link to="/admin/users" className="text-xs font-semibold text-[#15803D]">
                All Users
              </Link>
            </div>
            <div className="space-y-2.5">
              {users.slice(0, 3).map((u) => (
                <div
                  key={u.id}
                  className="flex items-center justify-between gap-2 rounded-xl bg-[#F8FAFC] p-2.5 border border-[#E2E8F0]"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#172B20] truncate">{u.fullName}</p>
                    <p className="text-[11px] text-[#64748B] truncate">{u.institutionName}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      u.status === 'Active'
                        ? 'bg-[#DCFCE7] text-[#14532D]'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {u.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#DCFCE7] bg-[#F0FDF4] p-5 card-shadow">
            <h2 className="text-sm font-bold text-[#14532D] mb-3">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <Link
                to="/admin/users"
                className="flex items-center gap-2 rounded-xl bg-white border border-[#E2E8F0] p-2.5 font-semibold text-[#172B20] hover:border-[#15803D]"
              >
                <Users className="h-4 w-4 text-[#15803D]" />
                Users
              </Link>
              <Link
                to="/admin/dispatch"
                className="flex items-center gap-2 rounded-xl bg-white border border-[#E2E8F0] p-2.5 font-semibold text-[#172B20] hover:border-[#15803D]"
              >
                <Truck className="h-4 w-4 text-[#15803D]" />
                Dispatch
              </Link>
              <Link
                to="/admin/templates"
                className="flex items-center gap-2 rounded-xl bg-white border border-[#E2E8F0] p-2.5 font-semibold text-[#172B20] hover:border-[#15803D]"
              >
                <LayoutTemplate className="h-4 w-4 text-[#15803D]" />
                Templates
              </Link>
              <Link
                to="/admin/enquiries"
                className="flex items-center gap-2 rounded-xl bg-white border border-[#E2E8F0] p-2.5 font-semibold text-[#172B20] hover:border-[#15803D]"
              >
                <MessageSquareText className="h-4 w-4 text-[#15803D]" />
                Enquiries ({enquiries.length})
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
