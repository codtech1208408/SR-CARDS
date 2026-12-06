import { useState } from 'react';
import {
  BarChart3,
  IndianRupee,
  Calendar,
  FileSpreadsheet,
  FileText,
  ClipboardList,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { usePageSEO } from '../../utils/seo';
import { downloadCSV, openPrintableReport } from '../../utils/exportUtils';

const MONTHLY_TREND = [
  { label: 'Jul 2026', orders: 14, sales: 18500 },
  { label: 'Aug 2026', orders: 19, sales: 24200 },
  { label: 'Sep 2026', orders: 26, sales: 31400 },
  { label: 'Oct 2026', orders: 22, sales: 27900 },
  { label: 'Nov 2026', orders: 31, sales: 38600 },
  { label: 'Dec 2026', orders: 18, sales: 29800 },
];

export default function SalesReports() {
  usePageSEO({
    title: 'Sales Reports & Analytics | SR CARDS Admin',
    description: 'View daily, monthly, and custom date range sales analytics and export reports.',
    path: '/admin/reports',
  });

  const { orders } = useAdmin();
  const [viewMode, setViewMode] = useState('monthly'); // 'daily' | 'monthly' | 'custom'
  const [startDate, setStartDate] = useState('2026-11-01');
  const [endDate, setEndDate] = useState('2026-12-31');

  const filteredOrders = orders.filter((o) => {
    if (viewMode === 'daily') {
      return o.isoDate === '2026-12-02' || o.isoDate === '2026-12-01';
    }
    if (viewMode === 'custom') {
      if (startDate && o.isoDate < startDate) return false;
      if (endDate && o.isoDate > endDate) return false;
      return true;
    }
    return true;
  });

  const totalSales = orders
    .filter((o) => o.paymentStatus === 'Paid')
    .reduce((s, o) => s + (o.numericAmount || 0), 0);
  const dailySales = orders
    .filter((o) => o.isoDate === '2026-12-01' || o.isoDate === '2026-12-02')
    .reduce((s, o) => s + (o.numericAmount || 0), 0);
  const monthlySales = orders
    .filter((o) => o.isoDate?.startsWith('2026-12') || o.isoDate?.startsWith('2026-11'))
    .reduce((s, o) => s + (o.numericAmount || 0), 0);
  const selectedRangeSales = filteredOrders.reduce((s, o) => s + (o.numericAmount || 0), 0);

  const completedOrders = filteredOrders.filter((o) => o.orderStatus === 'Delivered').length;
  const pendingOrders = filteredOrders.filter((o) => o.orderStatus !== 'Delivered').length;

  const maxTrend = Math.max(...MONTHLY_TREND.map((t) => t.sales), 1);

  const handleExportExcel = () => {
    downloadCSV(
      `sr-cards-sales-report-${viewMode}.csv`,
      ['Order ID', 'Date', 'Customer', 'Institution', 'Cards', 'Amount (INR)', 'Payment Status', 'Order Status'],
      filteredOrders.map((o) => [
        o.orderId,
        o.orderDate,
        o.customerName,
        o.institutionName,
        o.cardCount,
        o.numericAmount,
        o.paymentStatus,
        o.orderStatus,
      ])
    );
  };

  const handleExportPDF = () => {
    const rows = filteredOrders
      .map(
        (o) => `<tr>
          <td>${o.orderId}</td>
          <td>${o.orderDate}</td>
          <td>${o.customerName} (${o.institutionName})</td>
          <td>${o.cardCount}</td>
          <td>${o.amount}</td>
          <td>${o.paymentStatus}</td>
          <td>${o.orderStatus}</td>
        </tr>`
      )
      .join('');

    openPrintableReport(
      'SR CARDS Sales Report',
      `<h1>SR CARDS — Sales Report (${viewMode.toUpperCase()})</h1>
       <p>Selected Range Total: ₹${selectedRangeSales.toLocaleString('en-IN')} | Orders: ${filteredOrders.length}</p>
       <table>
         <thead><tr><th>Order ID</th><th>Date</th><th>Customer</th><th>Cards</th><th>Amount</th><th>Payment</th><th>Status</th></tr></thead>
         <tbody>${rows}</tbody>
       </table>`
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B20]">
            Sales Reports &amp; Analytics
          </h1>
          <p className="text-sm text-[#64748B] mt-1">
            Filter daily, monthly, and custom date range sales and export reports to Excel or PDF.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleExportExcel}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#15803D] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#14532D] shadow-sm"
          >
            <FileSpreadsheet className="h-4 w-4" />
            Export Excel (CSV)
          </button>
          <button
            type="button"
            onClick={handleExportPDF}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-xs font-bold text-[#172B20] hover:border-[#15803D]"
          >
            <FileText className="h-4 w-4 text-[#15803D]" />
            Export PDF
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-5 card-shadow flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'daily', label: 'Daily Sales' },
            { id: 'monthly', label: 'Monthly Sales' },
            { id: 'custom', label: 'Custom Date Range' },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setViewMode(m.id)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                viewMode === m.id
                  ? 'bg-[#15803D] text-white'
                  : 'bg-[#F8FAFC] border border-[#E2E8F0] text-[#172B20] hover:border-[#15803D]'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {viewMode === 'custom' && (
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#15803D]" />
              <span className="font-semibold">From:</span>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="rounded-lg border border-[#E2E8F0] px-2.5 py-1.5"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold">To:</span>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="rounded-lg border border-[#E2E8F0] px-2.5 py-1.5"
              />
            </div>
          </div>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 card-shadow">
          <p className="text-xs font-semibold text-[#64748B] flex items-center gap-1.5">
            <IndianRupee className="h-4 w-4 text-[#15803D]" /> Total Paid Sales
          </p>
          <p className="mt-2 text-2xl font-extrabold text-[#14532D]">
            ₹{totalSales.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 card-shadow">
          <p className="text-xs font-semibold text-[#64748B] flex items-center gap-1.5">
            <BarChart3 className="h-4 w-4 text-[#15803D]" />
            {viewMode === 'daily'
              ? 'Daily Sales'
              : viewMode === 'monthly'
              ? 'Monthly Sales'
              : 'Selected Range Sales'}
          </p>
          <p className="mt-2 text-2xl font-extrabold text-[#172B20]">
            ₹{(viewMode === 'daily' ? dailySales : viewMode === 'monthly' ? monthlySales : selectedRangeSales).toLocaleString('en-IN')}
          </p>
        </div>
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 card-shadow">
          <p className="text-xs font-semibold text-[#64748B] flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-[#15803D]" /> Completed Orders
          </p>
          <p className="mt-2 text-2xl font-extrabold text-[#15803D]">{completedOrders}</p>
        </div>
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 card-shadow">
          <p className="text-xs font-semibold text-[#64748B] flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-amber-600" /> Pending / Active Orders
          </p>
          <p className="mt-2 text-2xl font-extrabold text-[#172B20]">{pendingOrders}</p>
        </div>
      </div>

      {/* Chart + Table */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-white p-6 card-shadow">
          <h2 className="text-base font-bold text-[#172B20] mb-4">6-Month Sales Trend</h2>
          <div className="h-56 flex items-end justify-between gap-3 pt-4">
            {MONTHLY_TREND.map((item) => {
              const pct = Math.round((item.sales / maxTrend) * 100);
              return (
                <div key={item.label} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-[10px] font-bold text-[#14532D]">
                    ₹{Math.round(item.sales / 1000)}k
                  </span>
                  <div
                    className="w-full max-w-[36px] rounded-t-lg bg-gradient-to-t from-[#14532D] to-[#16A34A]"
                    style={{ height: `${Math.max(pct, 15)}%` }}
                  />
                  <span className="text-[10px] font-medium text-[#64748B] text-center">
                    {item.label.split(' ')[0]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-6 card-shadow overflow-x-auto">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-[#172B20] flex items-center gap-2">
              <ClipboardList className="h-4 w-4 text-[#15803D]" />
              Orders in Selected View ({filteredOrders.length})
            </h2>
          </div>
          {/* Mobile Card List */}
          <div className="space-y-2.5 md:hidden">
            {filteredOrders.map((o) => (
              <div
                key={o.orderId}
                className="rounded-xl border border-[#E2E8F0] p-3 space-y-1.5 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-[#172B20]">{o.orderId}</span>
                  <span className="font-semibold text-[#15803D]">{o.orderStatus}</span>
                </div>
                <p className="text-[#475569]">{o.institutionName}</p>
                <div className="flex items-center justify-between text-[#64748B] pt-1 border-t border-[#F1F5F9]">
                  <span>{o.orderDate}</span>
                  <span className="font-bold text-[#14532D] text-sm">{o.amount}</span>
                </div>
              </div>
            ))}
          </div>

          <table className="hidden md:table w-full min-w-[520px] text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#F0FDF4] text-[#14532D]">
                <th className="px-4 py-2.5 font-bold">Order ID</th>
                <th className="px-4 py-2.5 font-bold">Date</th>
                <th className="px-4 py-2.5 font-bold">Institution</th>
                <th className="px-4 py-2.5 font-bold">Amount</th>
                <th className="px-4 py-2.5 font-bold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {filteredOrders.map((o) => (
                <tr key={o.orderId}>
                  <td className="px-4 py-3 font-bold text-[#172B20]">{o.orderId}</td>
                  <td className="px-4 py-3 text-[#64748B]">{o.orderDate}</td>
                  <td className="px-4 py-3">{o.institutionName}</td>
                  <td className="px-4 py-3 font-bold text-[#14532D]">{o.amount}</td>
                  <td className="px-4 py-3 text-xs font-semibold">{o.orderStatus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
