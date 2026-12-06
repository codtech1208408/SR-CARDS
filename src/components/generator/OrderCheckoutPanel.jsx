import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShoppingCart,
  CheckCircle2,
  MapPin,
  CreditCard,
  ShieldCheck,
  Save,
  Plus,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useAdmin } from '../../context/AdminContext';

const MATERIALS = ['Standard PVC Matte', 'Premium PVC Glossy', 'Laminated Smart Card'];

/**
 * Section 5: Combined order placement with per-person quantities, single/double-sided
 * print option, material finish, live pricing breakdown, address, and order submission.
 */
export default function OrderCheckoutPanel({
  batchPeople,
  currentCardFallback,
  selectedTemplate,
  orientation,
  institutionName,
}) {
  const navigate = useNavigate();
  const { currentUser, addresses, addAddress, savedCards, placeCombinedOrder } = useAuth();
  const { pricingConfig, addOrder } = useAdmin();

  const candidateCards = useMemo(() => {
    if (batchPeople.length > 0) {
      return batchPeople.map((p) => ({
        id: p.id,
        name: p.name || 'Unnamed Cardholder',
        idNo: p.rollNo || 'ID-PENDING',
        detail: [p.className, p.section].filter(Boolean).join(' - ') || 'General',
        bloodGroup: p.bloodGroup || 'O+',
        phone: p.phone || '',
      }));
    }
    if (currentCardFallback?.name) {
      return [currentCardFallback];
    }
    return savedCards.map((c) => ({
      id: c.id,
      name: c.sampleData?.personName || 'Cardholder',
      idNo: c.sampleData?.idNumber || 'ID-01',
      detail: c.sampleData?.field1Value || 'General',
      bloodGroup: c.sampleData?.field2Value || 'O+',
    }));
  }, [batchPeople, currentCardFallback, savedCards]);

  const [selectedIds, setSelectedIds] = useState(() => candidateCards.map((c) => c.id));
  const [quantities, setQuantities] = useState(() =>
    Object.fromEntries(candidateCards.map((c) => [c.id, 1]))
  );

  useEffect(() => {
    setSelectedIds(candidateCards.map((c) => c.id));
    setQuantities((prev) => {
      const next = { ...prev };
      candidateCards.forEach((c) => {
        if (!next[c.id]) next[c.id] = 1;
      });
      return next;
    });
  }, [candidateCards]);

  const [printSide, setPrintSide] = useState('Double-Sided');
  const [material, setMaterial] = useState(MATERIALS[0]);
  const [addressMode, setAddressMode] = useState(addresses.length > 0 ? 'saved' : 'manual');
  const [selectedAddressId, setSelectedAddressId] = useState(
    addresses.find((a) => a.isSelected)?.id || addresses[0]?.id || ''
  );
  const [manualAddr, setManualAddr] = useState({
    label: '',
    recipientName: currentUser?.fullName || '',
    phone: currentUser?.mobile || '',
    address: '',
    pincode: '',
  });
  const [saveForNextTime, setSaveForNextTime] = useState(true);
  const [addrNotice, setAddrNotice] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI / Razorpay');
  const [proofConfirmed, setProofConfirmed] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);

  const toggleCard = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const totalCards = selectedIds.reduce((sum, id) => sum + (Number(quantities[id]) || 1), 0);

  // Price calculation based on Admin pricingConfig
  const basePrice = Number(pricingConfig?.basePricePerCard || 120);
  const unitPrice =
    totalCards >= 500
      ? 30
      : totalCards >= 250
      ? 38
      : totalCards >= 100
      ? 45
      : totalCards >= 50
      ? 55
      : totalCards >= 25
      ? 70
      : totalCards >= 10
      ? 85
      : totalCards >= 2
      ? 110
      : basePrice;

  const sideMultiplier = printSide === 'Double-Sided' ? 1.15 : 1;
  const subtotal = Math.round(totalCards * unitPrice * sideMultiplier);
  const taxPercent = Number(pricingConfig?.taxPercent ?? 18);
  const taxAmount = Math.round((subtotal * taxPercent) / 100);
  const deliveryFee = totalCards === 0 ? 0 : totalCards >= 100 ? 0 : 60;
  const grandTotal = subtotal + taxAmount + deliveryFee;

  const selectedAddressObj = addresses.find((a) => a.id === selectedAddressId) || addresses[0];
  const manualAddressText = [
    manualAddr.label.trim(),
    manualAddr.recipientName.trim(),
    manualAddr.address.trim(),
    manualAddr.pincode.trim(),
    manualAddr.phone.trim() ? `Ph: ${manualAddr.phone.trim()}` : '',
  ]
    .filter(Boolean)
    .join(', ');

  const deliveryText =
    addressMode === 'manual'
      ? manualAddressText
      : selectedAddressObj
      ? `${selectedAddressObj.label} — ${selectedAddressObj.address}, ${selectedAddressObj.pincode}`
      : '';

  const isAddressReady =
    addressMode === 'manual'
      ? Boolean(manualAddr.address.trim() && manualAddr.pincode.trim())
      : Boolean(selectedAddressObj?.address);

  const handleSaveManualAddress = () => {
    if (!manualAddr.address.trim() || !manualAddr.pincode.trim()) {
      setAddrNotice('Please enter Delivery Address and Pincode before saving.');
      return;
    }
    const saved = addAddress({
      label: manualAddr.label.trim() || 'Saved Delivery Address',
      recipientName: manualAddr.recipientName.trim() || currentUser?.fullName || 'Customer',
      phone: manualAddr.phone.trim() || currentUser?.mobile || '',
      address: manualAddr.address.trim(),
      pincode: manualAddr.pincode.trim(),
    });
    if (saved?.id) {
      setSelectedAddressId(saved.id);
      setAddressMode('saved');
    }
    setAddrNotice('Address saved! It will appear in Saved Addresses for next time.');
  };

  const handlePlaceOrder = () => {
    if (totalCards === 0 || !proofConfirmed || !isAddressReady) return;

    if (addressMode === 'manual' && saveForNextTime) {
      addAddress({
        label: manualAddr.label.trim() || 'Saved Delivery Address',
        recipientName: manualAddr.recipientName.trim() || currentUser?.fullName || 'Customer',
        phone: manualAddr.phone.trim() || currentUser?.mobile || '',
        address: manualAddr.address.trim(),
        pincode: manualAddr.pincode.trim(),
      });
    }

    const chosenCards = candidateCards.filter((c) => selectedIds.includes(c.id));
    const orderId = `ORD-2026-${Math.floor(1100 + Math.random() * 8899)}`;
    const todayDisplay = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

    const newOrder = {
      orderId,
      customerName: currentUser?.fullName || 'Institution User',
      institutionName: institutionName?.trim() || 'SR Institution',
      email: currentUser?.email || 'user@srcards.com',
      mobile: currentUser?.mobile || '9876543210',
      orderDate: todayDisplay,
      isoDate: new Date().toISOString().slice(0, 10),
      cardCount: totalCards,
      amount: `₹${grandTotal.toLocaleString('en-IN')}`,
      numericAmount: grandTotal,
      paymentStatus: 'Pending',
      paymentMethod,
      transactionId: `TXN-${Date.now().toString().slice(-6)}`,
      paymentDate: todayDisplay,
      orderStatus: 'Placed',
      templateName: `${selectedTemplate?.name || 'Custom'} (${orientation})`,
      orientation,
      printSide,
      materialFinish: material,
      deliveryAddress: deliveryText,
      courierName: '',
      trackingNumber: '',
      dispatchDate: '',
      trackingUrl: '',
      cardsData: chosenCards,
    };

    placeCombinedOrder(newOrder);
    addOrder(newOrder);
    setPlacedOrder(newOrder);
  };

  if (placedOrder) {
    return (
      <div className="rounded-2xl border border-[#DCFCE7] bg-[#F0FDF4] p-8 text-center space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#15803D] text-white">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h2 className="text-2xl font-extrabold text-[#14532D]">
          Order {placedOrder.orderId} Placed!
        </h2>
        <p className="text-sm text-[#172B20] max-w-lg mx-auto">
          Your combined order for <strong>{placedOrder.cardCount} cards</strong> ({placedOrder.printSide} •{' '}
          {placedOrder.materialFinish}) totalling <strong>{placedOrder.amount}</strong> has been
          submitted to the Admin Printing queue.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate('/dashboard/orders')}
            className="rounded-xl bg-[#15803D] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#14532D]"
          >
            Track in My Orders
          </button>
          <button
            type="button"
            onClick={() => setPlacedOrder(null)}
            className="rounded-xl border border-[#15803D] bg-white px-5 py-2.5 text-sm font-semibold text-[#14532D]"
          >
            Place Another Order
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* Left: Card Selection & Print Specs */}
      <div className="lg:col-span-7 space-y-5">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 card-shadow space-y-4">
          <h3 className="text-base font-extrabold text-[#172B20]">
            1. Select Cards &amp; Quantities ({selectedIds.length} selected)
          </h3>

          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {candidateCards.map((c) => {
              const checked = selectedIds.includes(c.id);
              return (
                <div
                  key={c.id}
                  className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3 text-xs ${
                    checked ? 'border-[#15803D] bg-[#F0FDF4]/60' : 'border-[#E2E8F0]'
                  }`}
                >
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleCard(c.id)}
                      className="h-4 w-4 accent-[#15803D]"
                    />
                    <div>
                      <p className="font-bold text-[#172B20]">{c.name}</p>
                      <p className="text-[#64748B]">
                        {c.idNo} • {c.detail}
                      </p>
                    </div>
                  </label>

                  <div className="flex items-center gap-2">
                    <span className="text-[#64748B]">Qty:</span>
                    <input
                      type="number"
                      min={1}
                      max={500}
                      disabled={!checked}
                      value={quantities[c.id] || 1}
                      onChange={(e) =>
                        setQuantities((prev) => ({
                          ...prev,
                          [c.id]: Math.max(1, Number(e.target.value) || 1),
                        }))
                      }
                      className="w-16 rounded-lg border border-[#CBD5E1] px-2 py-1 text-center font-semibold disabled:opacity-50"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 card-shadow grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#172B20] mb-1.5">Print Side</label>
            <div className="grid grid-cols-2 gap-2">
              {['Single-Sided', 'Double-Sided'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setPrintSide(opt)}
                  className={`rounded-xl py-2 text-xs font-bold border transition-colors ${
                    printSide === opt
                      ? 'border-[#15803D] bg-[#15803D] text-white'
                      : 'border-[#E2E8F0] text-[#172B20] hover:border-[#15803D]'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#172B20] mb-1.5">
              Material &amp; Finish
            </label>
            <select
              value={material}
              onChange={(e) => setMaterial(e.target.value)}
              className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs font-semibold text-[#172B20] focus:border-[#15803D] focus:outline-none"
            >
              {MATERIALS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Right: Address, Payment & Summary */}
      <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-white p-5 card-shadow space-y-4">
        <h3 className="text-base font-extrabold text-[#172B20] flex items-center gap-2">
          <ShoppingCart className="h-4 w-4 text-[#15803D]" />
          Order Summary
        </h3>

        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <label className="text-xs font-bold text-[#172B20] flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#15803D]" />
              Delivery Address
            </label>
            <div className="inline-flex rounded-lg bg-[#F0FDF4] p-0.5 border border-[#DCFCE7]">
              {addresses.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setAddressMode('saved');
                    setAddrNotice('');
                  }}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-bold ${
                    addressMode === 'saved' ? 'bg-[#15803D] text-white' : 'text-[#14532D]'
                  }`}
                >
                  Saved ({addresses.length})
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setAddressMode('manual');
                  setAddrNotice('');
                }}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-bold ${
                  addressMode === 'manual' ? 'bg-[#15803D] text-white' : 'text-[#14532D]'
                }`}
              >
                <Plus className="h-3 w-3" />
                Type Address
              </button>
            </div>
          </div>

          {addressMode === 'saved' && addresses.length > 0 ? (
            <select
              value={selectedAddressId}
              onChange={(e) => setSelectedAddressId(e.target.value)}
              className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs text-[#172B20] focus:border-[#15803D] focus:outline-none"
            >
              {addresses.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.label} — {a.address} ({a.pincode})
                </option>
              ))}
            </select>
          ) : (
            <div className="rounded-xl border border-[#DCFCE7] bg-[#F0FDF4]/50 p-3 space-y-2.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  value={manualAddr.label}
                  onChange={(e) => setManualAddr((p) => ({ ...p, label: e.target.value }))}
                  placeholder="Label (e.g. School / Office)"
                  className="rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs focus:border-[#15803D] focus:outline-none"
                />
                <input
                  type="text"
                  value={manualAddr.recipientName}
                  onChange={(e) => setManualAddr((p) => ({ ...p, recipientName: e.target.value }))}
                  placeholder="Recipient Name"
                  className="rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs focus:border-[#15803D] focus:outline-none"
                />
              </div>
              <textarea
                rows={2}
                value={manualAddr.address}
                onChange={(e) => setManualAddr((p) => ({ ...p, address: e.target.value }))}
                placeholder="Type full delivery address (Door No, Street, City, State) *"
                className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs focus:border-[#15803D] focus:outline-none"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={manualAddr.pincode}
                  onChange={(e) => setManualAddr((p) => ({ ...p, pincode: e.target.value }))}
                  placeholder="Pincode *"
                  className="rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs focus:border-[#15803D] focus:outline-none"
                />
                <input
                  type="text"
                  value={manualAddr.phone}
                  onChange={(e) => setManualAddr((p) => ({ ...p, phone: e.target.value }))}
                  placeholder="Phone Number"
                  className="rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs focus:border-[#15803D] focus:outline-none"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                <label className="flex items-center gap-1.5 text-[11px] font-medium text-[#14532D] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={saveForNextTime}
                    onChange={(e) => setSaveForNextTime(e.target.checked)}
                    className="accent-[#15803D]"
                  />
                  Save address for next time
                </label>
                <button
                  type="button"
                  onClick={handleSaveManualAddress}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#DCFCE7] px-2.5 py-1 text-[11px] font-bold text-[#14532D] hover:bg-[#BBF7D0]"
                >
                  <Save className="h-3 w-3" />
                  Save Address
                </button>
              </div>
            </div>
          )}

          {addrNotice && (
            <p className="text-[11px] font-semibold text-[#15803D]">{addrNotice}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-bold text-[#172B20] mb-1 flex items-center gap-1">
            <CreditCard className="h-3.5 w-3.5 text-[#15803D]" />
            Payment Method
          </label>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs text-[#172B20]"
          >
            <option value="UPI / Razorpay">UPI / Razorpay</option>
            <option value="Bank Transfer / NEFT">Bank Transfer / NEFT</option>
            <option value="Pay on Verification">Pay on Verification</option>
          </select>
        </div>

        <div className="rounded-xl bg-[#F0FDF4] border border-[#DCFCE7] p-4 space-y-1.5 text-xs">
          <div className="flex justify-between">
            <span className="text-[#64748B]">Total Cards</span>
            <span className="font-bold text-[#172B20]">{totalCards}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#64748B]">Subtotal ({printSide})</span>
            <span className="font-semibold">₹{subtotal.toLocaleString('en-IN')}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#64748B]">GST ({taxPercent}%)</span>
            <span className="font-semibold">₹{taxAmount.toLocaleString('en-IN')}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#64748B]">Delivery Charge</span>
            <span className="font-semibold">
              {deliveryFee === 0 && totalCards > 0 ? 'Free' : `₹${deliveryFee}`}
            </span>
          </div>
          <div className="flex justify-between border-t border-[#DCFCE7] pt-2 text-sm font-extrabold text-[#14532D]">
            <span>Grand Total</span>
            <span>₹{grandTotal.toLocaleString('en-IN')}</span>
          </div>
        </div>

        <label className="flex items-start gap-2 text-xs text-[#475569] cursor-pointer">
          <input
            type="checkbox"
            checked={proofConfirmed}
            onChange={(e) => setProofConfirmed(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-[#15803D]"
          />
          <span>
            I have reviewed the Front/Back card proof and confirm all names, ID numbers, and photos
            are ready for printing.
          </span>
        </label>

        <button
          type="button"
          disabled={totalCards === 0 || !proofConfirmed || !isAddressReady}
          onClick={handlePlaceOrder}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#15803D] py-3 text-sm font-bold text-white shadow-sm hover:bg-[#14532D] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <ShieldCheck className="h-4 w-4" />
          Place Combined Order ({totalCards} Cards)
        </button>
      </div>
    </div>
  );
}
