import { useState } from 'react';
import { Truck, CheckCircle2, ExternalLink, PackageCheck, Edit3, X } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { usePageSEO } from '../../utils/seo';
import OrderStatusBadge from '../../components/OrderStatusBadge';

export default function DispatchManagement() {
  usePageSEO({
    title: 'Dispatch & Delivery Management | SR CARDS Admin',
    description: 'Enter manual courier details, consignment tracking numbers and dispatch dates.',
    path: '/admin/dispatch',
  });

  const { orders, updateOrder } = useAdmin();
  const [editingOrder, setEditingOrder] = useState(null);
  const [form, setForm] = useState({
    courierName: '',
    trackingNumber: '',
    dispatchDate: '',
    trackingUrl: '',
  });
  const [notice, setNotice] = useState('');

  const openDispatchModal = (order) => {
    setEditingOrder(order);
    setForm({
      courierName: order.courierName || '',
      trackingNumber: order.trackingNumber || '',
      dispatchDate: order.dispatchDate || new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      trackingUrl: order.trackingUrl || '',
    });
  };

  const handleSaveTracking = (markDispatched = false) => {
    if (!form.courierName.trim() || !form.trackingNumber.trim() || !form.dispatchDate.trim()) {
      return;
    }
    const updates = {
      courierName: form.courierName.trim(),
      trackingNumber: form.trackingNumber.trim(),
      dispatchDate: form.dispatchDate.trim(),
      trackingUrl: form.trackingUrl.trim(),
      ...(markDispatched ? { orderStatus: 'Dispatched' } : {}),
    };
    updateOrder(editingOrder.orderId, updates);
    setNotice(
      markDispatched
        ? `Order ${editingOrder.orderId} marked as Dispatched with tracking ${updates.trackingNumber}.`
        : `Updated tracking info for ${editingOrder.orderId}.`
    );
    setEditingOrder(null);
  };

  const handleMarkDelivered = (order) => {
    updateOrder(order.orderId, { orderStatus: 'Delivered' });
    setNotice(`Order ${order.orderId} marked as Delivered.`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B20]">
          Dispatch &amp; Delivery Management
        </h1>
        <p className="text-sm text-[#64748B] mt-1">
          Manually enter courier details, tracking IDs and dispatch dates. Customers see tracking
          updates in their account.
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

      <div className="grid grid-cols-1 gap-4">
        {orders.map((order) => (
          <div
            key={order.orderId}
            className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 card-shadow"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-lg font-extrabold text-[#172B20]">{order.orderId}</h2>
                  <OrderStatusBadge status={order.orderStatus} />
                </div>
                <p className="text-xs text-[#64748B]">
                  {order.institutionName} • {order.cardCount} Cards • Delivery:{' '}
                  {order.deliveryAddress}
                </p>

                {order.courierName ? (
                  <div className="mt-2 inline-flex flex-wrap items-center gap-3 rounded-xl bg-[#F0FDF4] border border-[#DCFCE7] px-3 py-1.5 text-xs text-[#14532D]">
                    <span>
                      <strong>Courier:</strong> {order.courierName}
                    </span>
                    <span>
                      <strong>Tracking ID:</strong> {order.trackingNumber}
                    </span>
                    <span>
                      <strong>Dispatched:</strong> {order.dispatchDate}
                    </span>
                    {order.trackingUrl && (
                      <a
                        href={order.trackingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold underline"
                      >
                        Track <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                ) : (
                  <p className="text-xs italic text-[#64748B]">No dispatch details entered yet.</p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => openDispatchModal(order)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] px-4 py-2 text-xs font-semibold text-[#172B20] hover:border-[#15803D] hover:text-[#15803D]"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  {order.courierName ? 'Update Tracking' : 'Enter Dispatch Details'}
                </button>
                {order.orderStatus !== 'Delivered' && (
                  <button
                    type="button"
                    onClick={() => handleMarkDelivered(order)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#15803D] px-4 py-2 text-xs font-bold text-white hover:bg-[#14532D]"
                  >
                    <PackageCheck className="h-3.5 w-3.5" />
                    Mark Delivered
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Manual Dispatch Modal */}
      {editingOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-md rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#E2E8F0]">
            <button
              type="button"
              onClick={() => setEditingOrder(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full p-2 text-[#64748B] hover:bg-[#F0FDF4]"
            >
              <X className="h-5 w-5" />
            </button>

            <h2 className="text-xl font-extrabold text-[#172B20]">
              Dispatch Details — {editingOrder.orderId}
            </h2>
            <p className="text-xs text-[#64748B] mt-1">{editingOrder.institutionName}</p>

            <div className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#172B20] mb-1">
                  Courier / Postal Service Name *
                </label>
                <input
                  type="text"
                  value={form.courierName}
                  onChange={(e) => setForm({ ...form, courierName: e.target.value })}
                  placeholder="e.g. BlueDart, DTDC, India Post"
                  className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#172B20] mb-1">
                  Tracking Number / Consignment ID *
                </label>
                <input
                  type="text"
                  value={form.trackingNumber}
                  onChange={(e) => setForm({ ...form, trackingNumber: e.target.value })}
                  placeholder="e.g. BD784512093IN"
                  className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#172B20] mb-1">
                  Dispatch Date *
                </label>
                <input
                  type="text"
                  value={form.dispatchDate}
                  onChange={(e) => setForm({ ...form, dispatchDate: e.target.value })}
                  placeholder="e.g. 02 Dec 2026"
                  className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#172B20] mb-1">
                  Courier Tracking URL (Optional)
                </label>
                <input
                  type="url"
                  value={form.trackingUrl}
                  onChange={(e) => setForm({ ...form, trackingUrl: e.target.value })}
                  placeholder="https://www.bluedart.com/tracking"
                  className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => handleSaveTracking(true)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#15803D] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#14532D]"
                >
                  <Truck className="h-4 w-4" />
                  Mark Dispatched
                </button>
                <button
                  type="button"
                  onClick={() => handleSaveTracking(false)}
                  className="rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-xs font-semibold text-[#172B20] hover:bg-[#F8FAFC]"
                >
                  Save Info Only
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
