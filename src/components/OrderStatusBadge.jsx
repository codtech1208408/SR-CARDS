import { Clock, CheckCircle2, Printer, Truck, PackageCheck } from 'lucide-react';

const STATUS_STYLES = {
  Placed: {
    bg: 'bg-slate-100 text-slate-700 border-slate-200',
    icon: Clock,
  },
  Paid: {
    bg: 'bg-blue-50 text-blue-700 border-blue-200',
    icon: CheckCircle2,
  },
  'In Process (Printing)': {
    bg: 'bg-amber-50 text-amber-800 border-amber-200',
    icon: Printer,
  },
  Dispatched: {
    bg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    icon: Truck,
  },
  Delivered: {
    bg: 'bg-[#DCFCE7] text-[#14532D] border-[#BBF7D0]',
    icon: PackageCheck,
  },
};

export default function OrderStatusBadge({ status }) {
  const config = STATUS_STYLES[status] || STATUS_STYLES.Placed;
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold whitespace-nowrap ${config.bg}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" />
      <span>{status}</span>
    </span>
  );
}
