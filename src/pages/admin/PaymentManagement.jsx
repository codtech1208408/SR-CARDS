import { useState } from 'react';
import { Search, Eye, CheckCircle2, XCircle, X, FileCheck2 } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { usePageSEO } from '../../utils/seo';

export default function PaymentManagement() {
  usePageSEO({
    title: 'Payment Management | SR CARDS Admin',
    description: 'Monitor order payments, transaction IDs and manual payment verification.',
    path: '/admin/payments',
  });

  const { orders, updateOrder } = useAdmin();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [notice, setNotice] = useState('');

  const filtered = orders.filter((o) => {
    const matchStatus = statusFilter === 'All' || o.paymentStatus === statusFilter;
    const q = search.trim().toLowerCase();
    const matchQuery =
      !q ||
      o.orderId.toLowerCase().includes(q) ||
      o.customerName.toLowerCase().includes(q) ||
      (o.transactionId || '').toLowerCase().includes(q);
    return matchStatus && matchQuery;
  });

  const handleVerifyPayment = (order, newPaymentStatus) => {
    const updates = {
      paymentStatus: newPaymentStatus,
      ...(newPaymentStatus === 'Paid' && order.orderStatus === 'Placed'
        ? { orderStatus: 'Paid' }
        : {}),
    };
    updateOrder(order.orderId, updates);
    setSelected((prev) => (prev ? { ...prev, ...updates } : null));
    setNotice(`Payment for ${order.orderId} marked as ${newPaymentStatus}.`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B20]">Payment Management</h1>
        <p className="text-sm text-[#64748B] mt-1">
          Monitor customer payments, inspect transaction IDs, and manually verify payments when
          needed.
        </p>
      </div>

      {notice && (
        <div className="flex items-center justify-between rounded-xl border border-[#DCFCE7] bg-[#F0FDF4] px-4 py-3 text-sm text-[#14532D]">
          <span className="flex items-center gap-2 font-medium">
            <CheckCircle2 className="h-4 w-4 text-[#15803D]" />
            {notice}
          </span>
          <button type="button" onClick={() => setNotice('')} className="text-xs underline">
            Dismiss
          </button>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Order ID, Customer or Transaction ID..."
            className="w-full rounded-xl border border-[#E2E8F0] bg-white pl-10 pr-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {['All', 'Paid', 'Pending', 'Failed'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                statusFilter === tab
                  ? 'bg-[#15803D] text-white'
                  : 'bg-white border border-[#E2E8F0] text-[#172B20] hover:border-[#15803D]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Card List */}
      <div className="space-y-3 md:hidden">
        {filtered.map((o) => (
          <div
            key={o.orderId}
            className="rounded-2xl border border-[#E2E8F0] bg-white p-4 card-shadow space-y-2.5"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-sm font-bold text-[#172B20]">{o.orderId}</p>
                <p className="text-xs text-[#64748B]">{o.paymentDate || o.orderDate}</p>
              </div>
              <span
                className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  o.paymentStatus === 'Paid'
                    ? 'bg-[#DCFCE7] text-[#14532D]'
                    : o.paymentStatus === 'Pending'
                    ? 'bg-amber-50 text-amber-700'
                    : 'bg-red-50 text-red-700'
                }`}
              >
                {o.paymentStatus}
              </span>
            </div>
            <div className="text-xs space-y-1 text-[#475569]">
              <p>
                <span className="font-semibold text-[#172B20]">Customer:</span> {o.customerName}
              </p>
              <p>
                <span className="font-semibold text-[#172B20]">Method:</span> {o.paymentMethod}
              </p>
              {o.transactionId && (
                <p className="font-mono text-[11px] break-all">
                  <span className="font-sans font-semibold text-[#172B20]">Txn:</span> {o.transactionId}
                </p>
              )}
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F9]">
              <span className="text-sm font-bold text-[#14532D]">{o.amount}</span>
              <button
                type="button"
                onClick={() => setSelected(o)}
                className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] px-3 py-1.5 text-xs font-semibold text-[#15803D] hover:bg-[#F0FDF4]"
              >
                <Eye className="h-3.5 w-3.5" />
                Inspect
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white card-shadow">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left border-collapse">
            <thead>
              <tr className="bg-[#14532D] text-white text-xs uppercase tracking-wider">
                <th className="px-5 py-3.5 font-semibold">Order ID</th>
                <th className="px-5 py-3.5 font-semibold">Customer Name</th>
                <th className="px-5 py-3.5 font-semibold">Payment Amount</th>
                <th className="px-5 py-3.5 font-semibold">Payment Date</th>
                <th className="px-5 py-3.5 font-semibold">Payment Method</th>
                <th className="px-5 py-3.5 font-semibold">Transaction ID</th>
                <th className="px-5 py-3.5 font-semibold">Payment Status</th>
                <th className="px-5 py-3.5 font-semibold text-right">Verify</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-sm">
              {filtered.map((o) => (
                <tr key={o.orderId} className="hover:bg-[#F8FAFC] transition-colors">
                  <td className="px-5 py-4 font-bold text-[#172B20]">{o.orderId}</td>
                  <td className="px-5 py-4 text-[#172B20]">{o.customerName}</td>
                  <td className="px-5 py-4 font-bold text-[#14532D]">{o.amount}</td>
                  <td className="px-5 py-4 text-xs text-[#64748B]">{o.paymentDate || o.orderDate}</td>
                  <td className="px-5 py-4 text-xs text-[#64748B]">{o.paymentMethod}</td>
                  <td className="px-5 py-4 font-mono text-xs text-[#172B20]">{o.transactionId}</td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-block rounded-full px-3 py-0.5 text-xs font-semibold ${
                        o.paymentStatus === 'Paid'
                          ? 'bg-[#DCFCE7] text-[#14532D]'
                          : o.paymentStatus === 'Pending'
                          ? 'bg-amber-50 text-amber-700'
                          : 'bg-red-50 text-red-700'
                      }`}
                    >
                      {o.paymentStatus}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => setSelected(o)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] px-3 py-1.5 text-xs font-semibold text-[#15803D] hover:bg-[#F0FDF4]"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Inspect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Verification Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-md rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#E2E8F0]">
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full p-2 text-[#64748B] hover:bg-[#F0FDF4]"
            >
              <X className="h-5 w-5" />
            </button>

            <h2 className="text-xl font-extrabold text-[#172B20]">
              Payment Verification — {selected.orderId}
            </h2>
            <p className="text-xs text-[#64748B] mt-1">{selected.institutionName}</p>

            <div className="mt-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-2 text-xs">
              <p>
                <span className="font-semibold">Customer:</span> {selected.customerName}
              </p>
              <p>
                <span className="font-semibold">Amount:</span> {selected.amount}
              </p>
              <p>
                <span className="font-semibold">Method:</span> {selected.paymentMethod}
              </p>
              <p>
                <span className="font-semibold">Transaction ID:</span> {selected.transactionId}
              </p>
              <p>
                <span className="font-semibold">Current Status:</span> {selected.paymentStatus}
              </p>
            </div>

            <div className="mt-4 rounded-xl bg-[#F0FDF4] border border-[#DCFCE7] p-4 text-center">
              <FileCheck2 className="mx-auto h-8 w-8 text-[#15803D]" />
              <p className="mt-1.5 text-xs font-semibold text-[#14532D]">
                Payment Proof / Reference Placeholder
              </p>
              <p className="text-[11px] text-[#64748B] mt-0.5">
                Ref: {selected.transactionId}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => handleVerifyPayment(selected, 'Paid')}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#15803D] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#14532D]"
              >
                <CheckCircle2 className="h-4 w-4" />
                Verify &amp; Mark Paid
              </button>
              <button
                type="button"
                onClick={() => handleVerifyPayment(selected, 'Failed')}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-bold text-red-700 hover:bg-red-100"
              >
                <XCircle className="h-4 w-4" />
                Mark Failed
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
