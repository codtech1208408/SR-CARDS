import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import IDCardPreview from '../components/IDCardPreview';

export default function Cart() {
  const navigate = useNavigate();
  const { selectedTemplate, cartIds, setCartIds } = useApp();

  const qty = Math.max(1, cartIds.length);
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

      <main className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4">
        <div className="flex items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-sm">
          <div className="shrink-0 scale-75 -m-3">
            <IDCardPreview template={selectedTemplate} compact />
          </div>
          <div className="flex-1 min-w-0 ml-2">
            <p className="text-sm font-bold text-[#172B20] truncate">{selectedTemplate.name}</p>
            <p className="text-xs text-[#64748B] mt-0.5">Qty : {qty}</p>
          </div>
          <div className="text-right">
            <button
              type="button"
              onClick={() => setCartIds([])}
              className="text-[#94A3B8] hover:text-red-500 mb-2"
            >
              <Trash2 className="h-4 w-4 ml-auto" />
            </button>
            <p className="text-sm font-extrabold text-[#172B20]">₹ {subtotal}</p>
            <p className="text-[10px] text-[#64748B]">(₹{pricePerCard} × {qty})</p>
          </div>
        </div>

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

      <div className="p-4 bg-white border-t border-[#E2E8F0] shrink-0">
        <button
          type="button"
          onClick={() => navigate(`/payment?amount=${total}&count=${qty}`)}
          className="w-full rounded-xl bg-[#15803D] py-3 text-sm font-bold text-white shadow-md hover:bg-[#14532D] transition-colors"
        >
          Proceed to Pay →
        </button>
      </div>
    </div>
  );
}
