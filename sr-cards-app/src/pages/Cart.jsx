import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import IDCardPreview from '../components/IDCardPreview';

export default function Cart() {
  const navigate = useNavigate();
  const { selectedTemplate, generatedCards, cartIds, setCartIds } = useApp();
  const [deleteTarget, setDeleteTarget] = useState(null);

  const selectedCards = generatedCards.filter((c) => cartIds.includes(c.id));
  const qty = selectedCards.length;
  const pricePerCard = selectedTemplate.price || 30;
  const subtotal = qty * pricePerCard;
  const shipping = 50;
  const total = subtotal + shipping;

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F8FAFC]">
      <header className="flex items-center gap-3 px-4 py-3 bg-white border-b border-[#E2E8F0] shrink-0">
        <button type="button" onClick={() => navigate(-1)} className="p-1 text-[#172B20]">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-base font-bold text-[#172B20]">Your Cart</h1>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3">
        {selectedCards.length === 0 ? (
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 text-center text-xs text-[#64748B]">
            No cards selected in cart.
          </div>
        ) : (
          selectedCards.map((card) => (
            <div key={card.id} className="flex items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-sm">
              <div className="h-12 w-12 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] overflow-hidden flex items-center justify-center shrink-0">
                {card.photo ? (
                  <img src={card.photo} alt={card.fullName} className="h-full w-full object-cover" />
                ) : (
                  <span className="font-bold text-[#15803D]">{card.fullName?.charAt(0) || 'S'}</span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-[#172B20] truncate">{card.fullName}</p>
                <p className="text-xs text-[#64748B] truncate">
                  {card.classOrDesig} | {card.idNumber}
                </p>
              </div>
              <div className="text-right">
                <button
                  type="button"
                  onClick={() => setDeleteTarget(card)}
                  className="text-[#94A3B8] hover:text-red-500 mb-1"
                >
                  <Trash2 className="h-4 w-4 ml-auto" />
                </button>
                <p className="text-xs font-extrabold text-[#172B20]">₹ {pricePerCard}</p>
              </div>
            </div>
          ))
        )}

        {selectedCards.length > 0 && (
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
        )}
      </main>

      {selectedCards.length > 0 && (
        <div className="p-4 bg-white border-t border-[#E2E8F0] shrink-0">
          <button
            type="button"
            onClick={() => navigate(`/payment?amount=${total}&count=${qty}`)}
            className="w-full rounded-xl bg-[#15803D] py-3 text-sm font-bold text-white shadow-md hover:bg-[#14532D] transition-colors"
          >
            Proceed to Pay →
          </button>
        </div>
      )}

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
