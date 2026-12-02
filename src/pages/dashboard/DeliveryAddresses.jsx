import { useState } from 'react';
import { MapPin, Plus, Edit3, Trash2, CheckCircle2, Phone, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { usePageSEO } from '../../utils/seo';
import { validateAddressForm } from '../../utils/validation';

const EMPTY_ADDRESS = {
  label: '',
  recipientName: '',
  phone: '',
  address: '',
  pincode: '',
};

export default function DeliveryAddresses() {
  usePageSEO({
    title: 'Delivery Addresses | SR CARDS Dashboard',
    description: 'Manage your saved delivery addresses for ID card orders.',
    path: '/dashboard/addresses',
  });

  const { addresses, addAddress, updateAddress, deleteAddress, selectAddress } = useAuth();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_ADDRESS);
  const [errors, setErrors] = useState({});

  const openAddModal = () => {
    setEditingId(null);
    setForm(EMPTY_ADDRESS);
    setErrors({});
    setModalOpen(true);
  };

  const openEditModal = (addr) => {
    setEditingId(addr.id);
    setForm({
      label: addr.label || '',
      recipientName: addr.recipientName,
      phone: addr.phone,
      address: addr.address,
      pincode: addr.pincode,
    });
    setErrors({});
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateAddressForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      label: form.label.trim() || 'Delivery Address',
      recipientName: form.recipientName.trim(),
      phone: form.phone.replace(/[^0-9]/g, ''),
      address: form.address.trim(),
      pincode: form.pincode.trim(),
    };

    if (editingId) {
      updateAddress(editingId, payload);
    } else {
      addAddress(payload);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B20]">
            Delivery Addresses
          </h1>
          <p className="text-sm text-[#64748B] mt-1">
            Save multiple delivery addresses and select your preferred address for orders.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex items-center gap-2 self-start rounded-xl bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#14532D] transition-colors shadow-sm"
        >
          <Plus className="h-4 w-4" />
          Add New Address
        </button>
      </div>

      {addresses.length === 0 ? (
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-10 text-center card-shadow">
          <MapPin className="mx-auto h-10 w-10 text-[#15803D] mb-3" />
          <p className="text-lg font-bold text-[#172B20]">No Delivery Addresses Saved</p>
          <p className="mt-1 text-sm text-[#64748B]">
            Add a school, college, or office address for faster checkout.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {addresses.map((addr) => (
            <div
              key={addr.id}
              className={`flex flex-col justify-between rounded-2xl border p-6 card-shadow transition-all ${
                addr.isSelected
                  ? 'border-[#15803D] bg-[#F0FDF4]'
                  : 'border-[#E2E8F0] bg-white'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="inline-block rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] font-bold text-[#14532D]">
                      {addr.label || 'Address'}
                    </span>
                    <h2 className="mt-2 text-lg font-bold text-[#172B20]">
                      {addr.recipientName}
                    </h2>
                  </div>

                  {addr.isSelected && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#15803D] px-3 py-1 text-xs font-semibold text-white">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Selected
                    </span>
                  )}
                </div>

                <p className="mt-2.5 text-sm text-[#64748B] leading-relaxed">{addr.address}</p>
                <p className="mt-1 text-sm font-semibold text-[#172B20]">
                  Pincode: {addr.pincode}
                </p>
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
                  <Phone className="h-3.5 w-3.5 text-[#15803D]" />
                  {addr.phone}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
                {!addr.isSelected ? (
                  <button
                    type="button"
                    onClick={() => selectAddress(addr.id)}
                    className="rounded-xl bg-[#15803D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#14532D] transition-colors"
                  >
                    Select Delivery Address
                  </button>
                ) : (
                  <span className="text-xs font-semibold text-[#14532D]">
                    Default Delivery Address
                  </span>
                )}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEditModal(addr)}
                    className="inline-flex items-center gap-1 rounded-xl border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-semibold text-[#172B20] hover:border-[#15803D] hover:text-[#15803D]"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteAddress(addr.id)}
                    aria-label="Delete address"
                    className="inline-flex items-center gap-1 rounded-xl border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Address Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#E2E8F0]">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full p-2 text-[#64748B] hover:bg-[#F0FDF4] hover:text-[#14532D]"
            >
              <X className="h-5 w-5" />
            </button>

            <h2 className="text-xl font-extrabold text-[#172B20] mb-5">
              {editingId ? 'Edit Delivery Address' : 'Add New Delivery Address'}
            </h2>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-[#172B20] mb-1">
                  Address Label (Optional)
                </label>
                <input
                  type="text"
                  value={form.label}
                  onChange={(e) => setForm({ ...form, label: e.target.value })}
                  placeholder="e.g. Main School Campus / Head Office"
                  className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#172B20] mb-1">
                    Recipient Name *
                  </label>
                  <input
                    type="text"
                    value={form.recipientName}
                    onChange={(e) => {
                      setForm({ ...form, recipientName: e.target.value });
                      if (errors.recipientName) setErrors({ ...errors, recipientName: '' });
                    }}
                    placeholder="Full name"
                    className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                  />
                  {errors.recipientName && (
                    <p className="mt-1 text-xs text-red-600">{errors.recipientName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#172B20] mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => {
                      setForm({ ...form, phone: e.target.value });
                      if (errors.phone) setErrors({ ...errors, phone: '' });
                    }}
                    placeholder="10-digit phone"
                    className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172B20] mb-1">
                  Complete Address *
                </label>
                <textarea
                  rows={3}
                  value={form.address}
                  onChange={(e) => {
                    setForm({ ...form, address: e.target.value });
                    if (errors.address) setErrors({ ...errors, address: '' });
                  }}
                  placeholder="Building, street, locality, city, state"
                  className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                />
                {errors.address && <p className="mt-1 text-xs text-red-600">{errors.address}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172B20] mb-1">
                  Pincode *
                </label>
                <input
                  type="text"
                  maxLength={6}
                  value={form.pincode}
                  onChange={(e) => {
                    setForm({ ...form, pincode: e.target.value });
                    if (errors.pincode) setErrors({ ...errors, pincode: '' });
                  }}
                  placeholder="6-digit pincode"
                  className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                />
                {errors.pincode && <p className="mt-1 text-xs text-red-600">{errors.pincode}</p>}
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-[#15803D] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#14532D] transition-colors"
                >
                  {editingId ? 'Save Address' : 'Add Address'}
                </button>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-[#E2E8F0] px-5 py-2.5 text-sm font-semibold text-[#172B20] hover:bg-[#F8FAFC]"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
