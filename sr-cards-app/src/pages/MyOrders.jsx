import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, IdCard, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import BottomNav from '../components/BottomNav';

const TABS = ['All', 'Processing', 'Completed', 'Cancelled'];

export default function MyOrders() {
  const navigate = useNavigate();
  const { orders } = useApp();
  const [tab, setTab] = useState('All');

  const filtered = tab === 'All' ? orders : orders.filter((o) => o.status === tab);

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F8FAFC]">
      <header className="flex items-center justify-between px-4 py-3 bg-white border-b border-[#E2E8F0] shrink-0">
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => navigate('/home')} className="p-1 text-[#172B20]">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-base font-bold text-[#172B20]">My Orders</h1>
        </div>
        <Search className="h-5 w-5 text-[#475569]" />
      </header>

      <div className="flex gap-2 px-4 py-2.5 bg-white border-b border-[#F1F5F9] overflow-x-auto no-scrollbar shrink-0">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 ${
              tab === t ? 'bg-[#15803D] text-white' : 'bg-[#F1F5F9] text-[#475569]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <main className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3">
        {filtered.map((order) => (
          <Link
            key={order.id}
            to={`/orders/${order.id}`}
            className="flex items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-3.5 shadow-sm"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#15803D] shrink-0">
              <IdCard className="h-6 w-6" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-[#172B20]">Order ID: {order.id}</p>
              <p className="text-[11px] text-[#64748B]">{order.cardCount} ID Cards</p>
              <p className="text-sm font-extrabold text-[#172B20]">₹{order.amount}</p>
              <p className="text-[10px] text-[#94A3B8] mt-0.5">{order.date}</p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                  order.status === 'Completed'
                    ? 'bg-[#DCFCE7] text-[#14532D]'
                    : order.status === 'Cancelled'
                    ? 'bg-red-50 text-red-700'
                    : 'bg-amber-50 text-amber-700'
                }`}
              >
                {order.status}
              </span>
              <ChevronRight className="h-4 w-4 text-[#94A3B8]" />
            </div>
          </Link>
        ))}
      </main>

      <BottomNav />
    </div>
  );
}
