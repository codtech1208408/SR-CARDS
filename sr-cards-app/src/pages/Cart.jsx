import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2, Pencil, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Cart() {
  const navigate = useNavigate();
  const { selectedTemplate, generatedCards, cartIds, setCartIds } = useApp();
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [selectedOrderIds, setSelectedOrderIds] = useState(() => cartIds);
  const [showSummary, setShowSummary] = useState(false);

  const selectedCards = generatedCards.filter((c) => cartIds.includes(c.id));
  const orderCards = selectedCards.filter((c) => selectedOrderIds.includes(c.id));
  const allSelected = selectedCards.length > 0 && selectedCards.every((c) => selectedOrderIds.includes(c.id));

  const toggleAll = () => {
    setSelectedOrderIds(allSelected ? [] : selectedCards.map((c) => c.id));
  };

  const toggleOne = (id) => {
    setSelectedOrderIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  };

  const qty = orderCards.length;
  const pricePerCard = selectedTemplate?.price || 30;
  const subtotal = qty * pricePerCard;
  const shipping = 50;
  const total = subtotal + shipping;

  if (showSummary) {
    return (
      <div className="flex-1 flex flex-col overflow-hidden bg-[#F8FAFC]">
        <header className="flex items-center gap-3 px-4 py-3 bg-white border-b border-[#E2E8F0] shrink-0">
          <button type="button" onClick={() => setShowSummary(false)} className="p-1 text-[#172B20]">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-base font-bold text-[#172B20]">Order Summary</h1>
        </header>

        <main className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm space-y-2.5 text-xs">
            <h2 className="text-sm font-bold text-[#172B20] pb-2 border-b border-[#F1F5F9]">Order Summary</h2>
            <div className="flex justify-between text-[#475569]">
              <span>Total Cards</span>
              <span className="font-semibold text-[#172B20]">{qty}</span>
            </div>
            <div className="flex justify-between text-[#475569]">
              <span>Price per Card</span>
              <span className="font-semibold text-[#172B20]">₹{pricePerCard}</span>
            </div>
            <div className="flex justify-between text-[#475569]">
              <span>Subtotal</span>
              <span className="font-semibold text-[#172B20]">₹{subtotal}</span>
            </div>
            <div className="flex justify-between text-[#475569]">
              <span>Shipping</span>
              <span className="font-semibold text-[#172B20]">₹{shipping}</span>
            </div>
            <div className="flex justify-between pt-2.5 border-t border-[#E2E8F0] text-sm font-extrabold text-[#172B20]">
              <span>Total Amount</span>
              <span>₹{total}</span>
            </div>
          </div>
        </main>

        <div className="p-4 bg-white border-t border-[#E2E8F0] grid grid-cols-2 gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowSummary(false)}
            className="rounded-xl border border-[#E2E8F0] bg-white py-3 text-sm font-bold text-[#172B20]"
          >
            ← Back
          </button>
          <button
            type="button"
            onClick={() => navigate(`/payment?amount=${total}&count=${qty}`)}
            className="rounded-xl bg-[#15803D] py-3 text-sm font-bold text-white shadow-md hover:bg-[#14532D] transition-colors"
          >
            Proceed to Pay →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F8FAFC]">
      <header className="flex items-center gap-3 px-4 py-3 bg-white border-b border-[#E2E8F0] shrink-0">
        <button type="button" onClick={() => navigate(-1)} className="p-1 text-[#172B20]">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-base font-bold text-[#172B20]">Your Cart</h1>
      </header>

      {selectedCards.length > 0 && (
        <div className="flex items-center justify-between px-4 pt-3 pb-1 shrink-0">
          <span className="text-xs font-bold text-[#172B20]">Total Cards : {selectedCards.length}</span>
          <button type="button" onClick={toggleAll} className="flex items-center gap-1.5 text-xs font-semibold text-[#172B20]">
            <span
              className={`flex h-4 w-4 items-center justify-center rounded border ${
                allSelected ? 'bg-[#15803D] border-[#15803D] text-white' : 'border-[#94A3B8] bg-white'
              }`}
            >
              {allSelected && <Check className="h-3 w-3" strokeWidth={3} />}
            </span>
            Select All
          </button>
        </div>
      )}

      <main className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3">
        {selectedCards.length === 0 ? (
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 text-center text-xs text-[#64748B]">
            No cards selected in cart.
          </div>
        ) : (
          selectedCards.map((card) => {
            const checked = selectedOrderIds.includes(card.id);
            return (
              <div
                key={card.id}
                onClick={() => navigate(`/preview-card?id=${card.id}&view=1`)}
                className="flex items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-sm cursor-pointer active:scale-[0.99] transition-transform"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleOne(card.id);
                  }}
                  className={`flex h-5 w-5 items-center justify-center rounded border shrink-0 ${
                    checked ? 'bg-[#15803D] border-[#15803D] text-white' : 'border-[#94A3B8] bg-white'
                  }`}
                >
                  {checked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                </button>
                <div className="h-12 w-12 rounded-xl bg-[#F0FDF4] flex items-center justify-center overflow-hidden shrink-0">
                  {card.photo ? (
                    <img src={card.photo} alt={card.fullName} className="h-full w-full object-cover" />
                  ) : (
                    <span className="text-sm font-extrabold text-[#15803D]">{card.fullName?.[0] || 'S'}</span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xs font-bold text-[#172B20] truncate">{card.fullName}</h3>
                  <p className="text-[11px] text-[#64748B] truncate">
                    {card.classOrDesig} | {card.idNumber}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/enter-details?id=${card.id}&fromCart=1`);
                    }}
                    className="p-1.5 text-[#15803D] hover:bg-[#F0FDF4] rounded-lg"
                    title="Edit card"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setDeleteTarget(card);
                    }}
                    className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"
                    title="Remove card"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </main>

      <div className="p-4 bg-white border-t border-[#E2E8F0] grid grid-cols-2 gap-2.5 shrink-0">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="rounded-xl border border-[#E2E8F0] bg-white py-3 text-sm font-bold text-[#172B20]"
        >
          ← Back
        </button>
        <button
          type="button"
          onClick={() => {
            if (orderCards.length === 0) {
              alert('Please select at least one card to place order.');
              return;
            }
            setShowSummary(true);
          }}
          className="rounded-xl bg-[#15803D] py-3 text-sm font-bold text-white shadow-md hover:bg-[#14532D] transition-colors"
        >
          Place Order →
        </button>
      </div>

      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-[320px] rounded-2xl bg-white p-5 space-y-4 shadow-xl">
            <div className="space-y-1 text-center">
              <h3 className="text-sm font-bold text-[#172B20]">Are you sure you want to delete it?</h3>
              <p className="text-xs text-[#64748B] truncate">{deleteTarget.fullName}</p>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-xl border border-[#E2E8F0] bg-white py-2.5 text-xs font-bold text-[#475569] hover:bg-[#F8FAFC]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setCartIds((prev) => prev.filter((id) => id !== deleteTarget.id));
                  setSelectedOrderIds((prev) => prev.filter((id) => id !== deleteTarget.id));
                  setDeleteTarget(null);
                }}
                className="rounded-xl bg-red-600 py-2.5 text-xs font-bold text-white hover:bg-red-700"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
