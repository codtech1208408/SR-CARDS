import { useState } from 'react';
import { Eye, X, CheckCircle2, Truck, ExternalLink } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { ORDER_STAGES } from '../../data/accountSampleData';
import { usePageSEO } from '../../utils/seo';
import OrderStatusBadge from '../../components/OrderStatusBadge';

export default function MyOrders() {
  usePageSEO({
    title: 'My Orders | SR CARDS Dashboard',
    description: 'Track your recent and previous ID card orders and printing status.',
    path: '/dashboard/orders',
  });

  const { orders } = useAuth();
  const [filter, setFilter] = useState('All');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const filterTabs = ['All', ...ORDER_STAGES];
  const filteredOrders =
    filter === 'All' ? orders : orders.filter((o) => o.orderStatus === filter);

  const stageIndex = (status) => ORDER_STAGES.indexOf(status);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B20]">My Orders</h1>
        <p className="text-sm text-[#64748B] mt-1">
          View your recent and previous ID card orders along with printing and delivery progress.
        </p>
      </div>

      {/* Status Filters */}
      <div className="flex flex-wrap gap-2">
        {filterTabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
              filter === tab
                ? 'bg-[#15803D] text-white shadow-sm'
                : 'bg-white border border-[#E2E8F0] text-[#172B20] hover:border-[#15803D] hover:text-[#15803D]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {filteredOrders.length === 0 ? (
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-10 text-center card-shadow">
          <p className="text-base font-bold text-[#172B20]">No orders found for &ldquo;{filter}&rdquo;</p>
          <p className="text-xs text-[#64748B] mt-1">Select another status filter to view orders.</p>
        </div>
      ) : (
        <>
          {/* Mobile Cards */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {filteredOrders.map((order) => (
              <div
                key={order.orderId}
                className="rounded-2xl border border-[#E2E8F0] bg-white p-5 card-shadow space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-extrabold text-[#172B20]">{order.orderId}</span>
                  <OrderStatusBadge status={order.orderStatus} />
                </div>
                <div className="grid grid-cols-2 gap-y-1.5 text-xs">
                  <span className="text-[#64748B]">Order Date:</span>
                  <span className="text-right font-medium text-[#172B20]">{order.orderDate}</span>
                  <span className="text-[#64748B]">Number of Cards:</span>
                  <span className="text-right font-medium text-[#172B20]">{order.cardCount}</span>
                  <span className="text-[#64748B]">Order Amount:</span>
                  <span className="text-right font-bold text-[#14532D]">{order.amount}</span>
                  <span className="text-[#64748B]">Payment Status:</span>
                  <span className="text-right font-semibold text-[#15803D]">
                    {order.paymentStatus}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedOrder(order)}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] py-2 text-xs font-semibold text-[#15803D] hover:bg-[#F0FDF4]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Track Order Stages
                </button>
              </div>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white card-shadow">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#14532D] text-white text-xs uppercase tracking-wider">
                    <th className="px-5 py-3.5 font-semibold">Order ID</th>
                    <th className="px-5 py-3.5 font-semibold">Order Date</th>
                    <th className="px-5 py-3.5 font-semibold">ID Cards</th>
                    <th className="px-5 py-3.5 font-semibold">Order Amount</th>
                    <th className="px-5 py-3.5 font-semibold">Payment Status</th>
                    <th className="px-5 py-3.5 font-semibold">Order Status</th>
                    <th className="px-5 py-3.5 font-semibold text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] text-sm">
                  {filteredOrders.map((order) => (
                    <tr key={order.orderId} className="hover:bg-[#F8FAFC] transition-colors">
                      <td className="px-5 py-4 font-bold text-[#172B20]">{order.orderId}</td>
                      <td className="px-5 py-4 text-[#64748B]">{order.orderDate}</td>
                      <td className="px-5 py-4 font-medium text-[#172B20]">
                        {order.cardCount} Cards
                      </td>
                      <td className="px-5 py-4 font-bold text-[#14532D]">{order.amount}</td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            order.paymentStatus === 'Paid'
                              ? 'bg-[#DCFCE7] text-[#14532D]'
                              : 'bg-amber-50 text-amber-700'
                          }`}
                        >
                          {order.paymentStatus}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <OrderStatusBadge status={order.orderStatus} />
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedOrder(order)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] px-3 py-1.5 text-xs font-semibold text-[#15803D] hover:border-[#15803D] hover:bg-[#F0FDF4]"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Track
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* Order Status Stepper Modal */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-xl rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#E2E8F0]">
            <button
              type="button"
              onClick={() => setSelectedOrder(null)}
              aria-label="Close order details"
              className="absolute right-4 top-4 rounded-full p-2 text-[#64748B] hover:bg-[#F0FDF4] hover:text-[#14532D]"
            >
              <X className="h-5 w-5" />
            </button>

            <h2 className="text-xl font-extrabold text-[#172B20]">
              Order {selectedOrder.orderId}
            </h2>
            <p className="text-xs text-[#64748B] mt-1">
              {selectedOrder.templateName} • {selectedOrder.cardCount} ID Cards •{' '}
              {selectedOrder.amount}
            </p>

            {/* 5-Stage Progress */}
            <div className="mt-6 space-y-3">
              {ORDER_STAGES.map((stage, idx) => {
                const activeIdx = stageIndex(selectedOrder.orderStatus);
                const completed = idx <= activeIdx;
                return (
                  <div key={stage} className="flex items-center gap-3">
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        completed
                          ? 'bg-[#15803D] text-white'
                          : 'bg-slate-100 text-[#64748B] border border-[#E2E8F0]'
                      }`}
                    >
                      {completed ? <CheckCircle2 className="h-4 w-4" /> : idx + 1}
                    </div>
                    <span
                      className={`text-sm font-semibold ${
                        completed ? 'text-[#14532D]' : 'text-[#64748B]'
                      }`}
                    >
                      {stage}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 text-xs text-[#64748B] space-y-1">
              <p className="font-bold text-[#172B20]">Delivery Address</p>
              <p>{selectedOrder.deliveryAddress}</p>
            </div>

            {selectedOrder.courierName && (
              <div className="mt-4 rounded-xl bg-[#F0FDF4] border border-[#DCFCE7] p-4 text-xs text-[#14532D] space-y-1.5">
                <p className="font-bold flex items-center gap-1.5">
                  <Truck className="h-4 w-4 text-[#15803D]" />
                  Dispatch &amp; Courier Tracking
                </p>
                <p>
                  <span className="font-semibold">Courier Service:</span> {selectedOrder.courierName}
                </p>
                <p>
                  <span className="font-semibold">Tracking Number:</span>{' '}
                  {selectedOrder.trackingNumber}
                </p>
                <p>
                  <span className="font-semibold">Dispatch Date:</span> {selectedOrder.dispatchDate}
                </p>
                {selectedOrder.trackingUrl && (
                  <a
                    href={selectedOrder.trackingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-[#15803D] underline pt-1"
                  >
                    Track Shipment <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
