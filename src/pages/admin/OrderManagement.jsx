import { useState } from 'react';
import {
  Search,
  Eye,
  X,
  Building2,
  MapPin,
  CreditCard,
  GraduationCap,
  Users,
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { ORDER_STAGES } from '../../data/accountSampleData';
import { usePageSEO } from '../../utils/seo';
import OrderStatusBadge from '../../components/OrderStatusBadge';

export default function OrderManagement() {
  usePageSEO({
    title: 'Order Management | SR CARDS Admin',
    description: 'View and manage all customer ID card orders and order details.',
    path: '/admin/orders',
  });

  const { orders, updateOrder } = useAdmin();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const filtered = orders.filter((o) => {
    const matchStatus = statusFilter === 'All' || o.orderStatus === statusFilter;
    const q = search.trim().toLowerCase();
    const matchQuery =
      !q ||
      o.orderId.toLowerCase().includes(q) ||
      o.customerName.toLowerCase().includes(q) ||
      o.institutionName.toLowerCase().includes(q);
    return matchStatus && matchQuery;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B20]">Order Management</h1>
        <p className="text-sm text-[#64748B] mt-1">
          Search, filter, and inspect complete customer, institution, card, and payment details for
          every order.
        </p>
      </div>

      {/* Search & Status Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="relative w-full lg:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Order ID, Customer or Institution..."
            className="w-full rounded-xl border border-[#E2E8F0] bg-white pl-10 pr-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {['All', ...ORDER_STAGES].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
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

      {/* Orders Mobile Card List */}
      <div className="space-y-3 md:hidden">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 text-center text-sm text-[#64748B] card-shadow">
            No orders match your filter.
          </div>
        ) : (
          filtered.map((order) => (
            <div
              key={order.orderId}
              className="rounded-2xl border border-[#E2E8F0] bg-white p-4 card-shadow space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-[#172B20]">{order.orderId}</p>
                  <p className="text-xs text-[#64748B]">{order.orderDate}</p>
                </div>
                <OrderStatusBadge status={order.orderStatus} />
              </div>

              <div className="text-xs space-y-1 text-[#475569]">
                <p>
                  <span className="font-semibold text-[#172B20]">Customer:</span> {order.customerName}
                </p>
                <p>
                  <span className="font-semibold text-[#172B20]">Institution:</span> {order.institutionName}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F9]">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-[#172B20]">{order.cardCount} cards</span>
                  <span className="text-sm font-bold text-[#14532D]">{order.amount}</span>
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
                <button
                  type="button"
                  onClick={() => setSelectedOrder(order)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] px-2.5 py-1.5 text-xs font-semibold text-[#15803D] hover:bg-[#F0FDF4]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  View
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Orders Desktop Table */}
      <div className="hidden md:block overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white card-shadow">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] text-left border-collapse">
            <thead>
              <tr className="bg-[#14532D] text-white text-xs uppercase tracking-wider">
                <th className="px-4 py-3.5 font-semibold">Order ID</th>
                <th className="px-4 py-3.5 font-semibold">Customer Name</th>
                <th className="px-4 py-3.5 font-semibold">Institution Name</th>
                <th className="px-4 py-3.5 font-semibold">Order Date</th>
                <th className="px-4 py-3.5 font-semibold">Total Cards</th>
                <th className="px-4 py-3.5 font-semibold">Total Amount</th>
                <th className="px-4 py-3.5 font-semibold">Payment Status</th>
                <th className="px-4 py-3.5 font-semibold">Order Status</th>
                <th className="px-4 py-3.5 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-sm">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-5 py-8 text-center text-[#64748B]">
                    No orders match your filter.
                  </td>
                </tr>
              ) : (
                filtered.map((order) => (
                  <tr key={order.orderId} className="hover:bg-[#F8FAFC] transition-colors">
                    <td className="px-4 py-4 font-bold text-[#172B20]">{order.orderId}</td>
                    <td className="px-4 py-4 font-medium text-[#172B20]">{order.customerName}</td>
                    <td className="px-4 py-4 text-[#64748B]">{order.institutionName}</td>
                    <td className="px-4 py-4 text-xs text-[#64748B]">{order.orderDate}</td>
                    <td className="px-4 py-4 font-semibold">{order.cardCount}</td>
                    <td className="px-4 py-4 font-bold text-[#14532D]">{order.amount}</td>
                    <td className="px-4 py-4">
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
                    <td className="px-4 py-4">
                      <OrderStatusBadge status={order.orderStatus} />
                    </td>
                    <td className="px-4 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(order)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] px-3 py-1.5 text-xs font-semibold text-[#15803D] hover:bg-[#F0FDF4]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        View Details
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Individual Order Complete Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#E2E8F0]">
            <button
              type="button"
              onClick={() => setSelectedOrder(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full p-2 text-[#64748B] hover:bg-[#F0FDF4]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex flex-wrap items-center gap-3 pr-8">
              <h2 className="text-2xl font-extrabold text-[#172B20]">
                Order {selectedOrder.orderId}
              </h2>
              <OrderStatusBadge status={selectedOrder.orderStatus} />
            </div>
            <p className="text-xs text-[#64748B] mt-1">
              Placed on {selectedOrder.orderDate} • {selectedOrder.cardCount} Cards •{' '}
              {selectedOrder.templateName}
            </p>

            {/* Customer, Institution, Address & Payment Info */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-1">
                <p className="flex items-center gap-1.5 font-bold uppercase text-[#14532D] mb-1">
                  <Users className="h-3.5 w-3.5" /> Customer Information
                </p>
                <p>
                  <span className="font-semibold">Name:</span> {selectedOrder.customerName}
                </p>
                <p>
                  <span className="font-semibold">Email:</span> {selectedOrder.email}
                </p>
                <p>
                  <span className="font-semibold">Mobile:</span> {selectedOrder.mobile}
                </p>
              </div>

              <div className="rounded-xl bg-[#F0FDF4] border border-[#DCFCE7] p-4 space-y-1">
                <p className="flex items-center gap-1.5 font-bold uppercase text-[#14532D] mb-1">
                  <Building2 className="h-3.5 w-3.5" /> Institution &amp; Template
                </p>
                <p>
                  <span className="font-semibold">Institution:</span>{' '}
                  {selectedOrder.institutionName}
                </p>
                <p>
                  <span className="font-semibold">Template:</span> {selectedOrder.templateName}
                </p>
                <p>
                  <span className="font-semibold">Quantity:</span> {selectedOrder.cardCount} Cards
                </p>
              </div>

              <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-1">
                <p className="flex items-center gap-1.5 font-bold uppercase text-[#14532D] mb-1">
                  <MapPin className="h-3.5 w-3.5" /> Delivery Address
                </p>
                <p className="leading-relaxed">{selectedOrder.deliveryAddress}</p>
              </div>

              <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-1">
                <p className="flex items-center gap-1.5 font-bold uppercase text-[#14532D] mb-1">
                  <CreditCard className="h-3.5 w-3.5" /> Payment Information
                </p>
                <p>
                  <span className="font-semibold">Amount:</span> {selectedOrder.amount} (
                  {selectedOrder.paymentStatus})
                </p>
                <p>
                  <span className="font-semibold">Method:</span> {selectedOrder.paymentMethod}
                </p>
                <p>
                  <span className="font-semibold">Txn ID:</span> {selectedOrder.transactionId}
                </p>
              </div>
            </div>

            {/* Uploaded Assets Preview (Logo, Signature, Sample Photos) */}
            <div className="mt-5 rounded-xl border border-[#E2E8F0] p-4">
              <p className="text-xs font-bold uppercase text-[#172B20] mb-3">
                Uploaded Institution Logo, Authorised Signature &amp; Cardholder Photos
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="rounded-lg bg-[#F0FDF4] p-3 text-center border border-[#DCFCE7]">
                  <div className="mx-auto h-12 w-12 rounded-lg bg-white border border-[#E2E8F0] flex items-center justify-center">
                    <GraduationCap className="h-6 w-6 text-[#15803D]" />
                  </div>
                  <p className="mt-2 font-semibold text-[#14532D]">Institution Logo</p>
                </div>

                <div className="rounded-lg bg-[#F0FDF4] p-3 text-center border border-[#DCFCE7]">
                  <div className="mx-auto h-12 w-24 rounded-lg bg-white border border-[#E2E8F0] flex items-center justify-center italic font-semibold text-[#14532D]">
                    Principal Sign
                  </div>
                  <p className="mt-2 font-semibold text-[#14532D]">Authorised Signature</p>
                </div>

                <div className="rounded-lg bg-[#F0FDF4] p-3 text-center border border-[#DCFCE7]">
                  <div className="flex justify-center -space-x-2">
                    <img
                      src="/images/portraits/student-boy-1.jpg"
                      alt="Cardholder 1"
                      className="h-12 w-10 rounded-md object-cover border-2 border-white shadow"
                    />
                    <img
                      src="/images/portraits/student-girl-2.jpg"
                      alt="Cardholder 2"
                      className="h-12 w-10 rounded-md object-cover border-2 border-white shadow"
                    />
                  </div>
                  <p className="mt-2 font-semibold text-[#14532D]">
                    {selectedOrder.cardCount} Cardholder Photos
                  </p>
                </div>
              </div>
            </div>

            {/* ID Card Data Preview */}
            <div className="mt-5">
              <p className="text-xs font-bold uppercase text-[#172B20] mb-2">
                Sample ID Card Records
              </p>
              <div className="overflow-x-auto rounded-xl border border-[#E2E8F0]">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-[#F0FDF4] text-[#14532D]">
                      <th className="px-3 py-2 font-bold">Cardholder Name</th>
                      <th className="px-3 py-2 font-bold">ID Number</th>
                      <th className="px-3 py-2 font-bold">Class / Dept</th>
                      <th className="px-3 py-2 font-bold">Blood Group</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {(selectedOrder.cardsData || []).map((c, idx) => (
                      <tr key={idx}>
                        <td className="px-3 py-2 font-semibold">{c.name}</td>
                        <td className="px-3 py-2">{c.idNo}</td>
                        <td className="px-3 py-2">{c.detail}</td>
                        <td className="px-3 py-2">{c.bloodGroup}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick Status Change */}
            <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
              <label className="text-xs font-bold text-[#172B20]">Update Order Stage:</label>
              <select
                value={selectedOrder.orderStatus}
                onChange={(e) => {
                  const newStatus = e.target.value;
                  updateOrder(selectedOrder.orderId, { orderStatus: newStatus });
                  setSelectedOrder({ ...selectedOrder, orderStatus: newStatus });
                }}
                className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 text-xs font-bold text-[#14532D] focus:border-[#15803D] focus:outline-none"
              >
                {ORDER_STAGES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
