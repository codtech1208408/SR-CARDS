import { useNavigate } from 'react-router-dom';
import { Check, Copy, ArrowRight, Plus, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function OrderSuccess() {
  const navigate = useNavigate();
  const { lastOrder } = useApp();

  return (
    <div className="flex-1 flex flex-col justify-between bg-white">
      <header className="flex items-center gap-3 px-4 py-3 bg-white border-b border-[#E2E8F0] shrink-0">
        <button type="button" onClick={() => navigate('/home')} className="p-1 text-[#172B20]">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-base font-bold text-[#172B20]">Order Confirmation</h1>
      </header>
      <div className="flex-1 flex flex-col justify-between px-6 py-6 text-center">
      <div className="my-auto space-y-4">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#22C55E] text-white shadow-lg">
          <Check className="h-10 w-10" strokeWidth={3} />
        </div>

        <h1 className="text-2xl font-extrabold text-[#172B20] leading-tight">
          Order Placed
          <br />
          Successfully!
        </h1>
        <p className="text-xs text-[#64748B] max-w-[240px] mx-auto">
          Your ID card order has been placed and is being processed.
        </p>

        <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-left">
          <div>
            <p className="text-[11px] text-[#64748B]">Order ID</p>
            <p className="text-sm font-extrabold text-[#172B20]">{lastOrder?.id || 'SRC25080034'}</p>
          </div>
          <button
            type="button"
            onClick={() => navigator.clipboard?.writeText(lastOrder?.id || 'SRC25080034')}
            className="p-2 text-[#15803D] hover:bg-[#DCFCE7] rounded-lg"
            title="Copy Order ID"
          >
            <Copy className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="space-y-2.5">
        <button
          type="button"
          onClick={() => navigate(`/orders/${lastOrder?.id || 'SRC25080034'}`)}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#15803D] py-3 text-sm font-bold text-white shadow-md"
        >
          Track Order
          <ArrowRight className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => navigate('/templates')}
          className="w-full flex items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white py-3 text-sm font-bold text-[#172B20]"
        >
          Continue Creating
          <Plus className="h-4 w-4 text-[#15803D]" />
        </button>
      </div>
      </div>
    </div>
  );
}
