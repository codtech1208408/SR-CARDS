import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import IDCardPreview from '../components/IDCardPreview';

export default function OrderDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { orders, selectedTemplate, generatedCards, cancelOrder } = useApp();
  const order = orders.find((o) => o.id === id) || orders[0];

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F8FAFC]">
      <header className="flex items-center gap-3 px-4 py-3 bg-white border-b border-[#E2E8F0] shrink-0">
        <button type="button" onClick={() => navigate(-1)} className="p-1 text-[#172B20]">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-base font-bold text-[#172B20]">Order Details</h1>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-[#64748B]">Order ID</p>
            <p className="text-base font-extrabold text-[#172B20]">{order.id}</p>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              order.status === 'Completed'
                ? 'bg-[#DCFCE7] text-[#14532D]'
                : order.status === 'Cancelled'
                ? 'bg-red-50 text-red-700'
                : 'bg-amber-50 text-amber-700'
            }`}
          >
            {order.status}
          </span>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm space-y-2.5 text-xs">
          <h2 className="text-sm font-bold text-[#172B20] pb-2 border-b border-[#F1F5F9]">Order Info</h2>
          <div className="flex justify-between">
            <span className="text-[#64748B]">Template</span>
            <span className="font-semibold text-[#172B20]">{order.templateName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#64748B]">Total Cards</span>
            <span className="font-semibold text-[#172B20]">{order.cardCount}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#64748B]">Amount</span>
            <span className="font-bold text-[#14532D]">₹{order.amount}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#64748B]">Order Date</span>
            <span className="font-semibold text-[#172B20]">{order.date}</span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-bold text-[#172B20]">Cards Preview</h2>
            <span className="text-[11px] font-semibold text-[#64748B]">
              Swipe ({(order.cards || generatedCards.slice(0, order.cardCount || 1)).length} Cards)
            </span>
          </div>
          <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 no-scrollbar">
            {(order.cards || generatedCards.slice(0, order.cardCount || 1)).map((card, idx) => (
              <div key={card.id || idx} className="snap-center shrink-0 flex flex-col items-center gap-1">
                <IDCardPreview template={card.template || order.template || selectedTemplate} cardData={card} />
                <span className="text-[10px] font-semibold text-[#64748B]">
                  {idx + 1} / {(order.cards || generatedCards.slice(0, order.cardCount || 1)).length}
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>

      {order.status === 'Processing' && (
        <div className="p-4 bg-white border-t border-[#E2E8F0] shrink-0">
          <button
            type="button"
            onClick={() => {
              cancelOrder(order.id);
              navigate('/orders');
            }}
            className="w-full rounded-xl border border-[#E2E8F0] bg-white py-3 text-sm font-bold text-[#172B20] hover:bg-red-50 hover:text-red-700 hover:border-red-200 transition-colors"
          >
            Cancel Order
          </button>
        </div>
      )}
    </div>
  );
}
