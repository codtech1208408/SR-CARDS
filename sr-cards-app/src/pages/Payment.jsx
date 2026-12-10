import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, CreditCard, Landmark, Wallet, Smartphone, Lock } from 'lucide-react';
import { useApp } from '../context/AppContext';

const METHODS = [
  { id: 'upi', label: 'UPI', sub: 'GPay • PhonePe • Paytm', icon: Smartphone },
  { id: 'card', label: 'Credit / Debit Card', sub: 'Visa, Mastercard, RuPay', icon: CreditCard },
  { id: 'netbanking', label: 'Net Banking', sub: 'All major Indian banks', icon: Landmark },
  { id: 'wallet', label: 'Wallet (Paytm, Amazon Pay, etc.)', sub: 'Instant wallet checkout', icon: Wallet },
];

export default function Payment() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { placeOrder } = useApp();
  const [method, setMethod] = useState('upi');

  const amount = Number(searchParams.get('amount') || 140);
  const count = Number(searchParams.get('count') || 3);

  const handlePay = () => {
    placeOrder(amount, count);
    navigate('/order-success', { replace: true });
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F8FAFC]">
      <header className="flex items-center gap-3 px-4 py-3 bg-white border-b border-[#E2E8F0] shrink-0">
        <button type="button" onClick={() => navigate(-1)} className="p-1 text-[#172B20]">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-base font-bold text-[#172B20]">Payment</h1>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3">
        {METHODS.map(({ id, label, sub, icon: Icon }) => {
          const active = method === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setMethod(id)}
              className={`w-full flex items-center gap-3 rounded-2xl border p-4 text-left transition-all ${
                active ? 'border-[#15803D] bg-[#F0FDF4]' : 'border-[#E2E8F0] bg-white'
              }`}
            >
              <span
                className={`h-4 w-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  active ? 'border-[#15803D]' : 'border-[#CBD5E1]'
                }`}
              >
                {active && <span className="h-2 w-2 rounded-full bg-[#15803D]" />}
              </span>
              <Icon className="h-5 w-5 text-[#15803D] shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-[#172B20]">{label}</p>
                <p className="text-[11px] text-[#64748B]">{sub}</p>
              </div>
            </button>
          );
        })}
      </main>

      <div className="p-4 bg-white border-t border-[#E2E8F0] space-y-3 shrink-0">
        <div className="flex items-center justify-between text-sm font-bold text-[#172B20]">
          <span>Payable Amount</span>
          <span className="text-base font-extrabold text-[#14532D]">₹{amount}</span>
        </div>
        <button
          type="button"
          onClick={handlePay}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#15803D] py-3 text-sm font-bold text-white shadow-md hover:bg-[#14532D] transition-colors"
        >
          <Lock className="h-4 w-4" />
          Pay ₹{amount}
        </button>
      </div>
    </div>
  );
}
