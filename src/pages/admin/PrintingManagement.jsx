import { useState } from 'react';
import {
  CreditCard,
  Download,
  Printer,
  CheckCircle2,
  X,
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { usePageSEO } from '../../utils/seo';
import OrderStatusBadge from '../../components/OrderStatusBadge';
import {
  ID_CARD_PRINT_SPECS,
  buildExactPrintCardsHtml,
  openRawHtmlWindow,
  downloadRawHtmlFile,
} from '../../utils/exportUtils';

function resolveOrderOrientation(order) {
  if (order.orientation === 'Vertical' || order.orientation === 'Horizontal') {
    return order.orientation;
  }
  return order.templateName?.toLowerCase().includes('vertical') ? 'Vertical' : 'Horizontal';
}

export default function PrintingManagement() {
  usePageSEO({
    title: 'Printing Management | SR CARDS Admin',
    description:
      'Print bulk A4 sheets (10 cards per sheet) or individual ID cards at exact 8.56cm × 5.4cm / 5.4cm × 8.56cm dimensions.',
    path: '/admin/printing',
  });

  const { orders } = useAdmin();
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [notice, setNotice] = useState('');

  const handleDownloadBulkA4 = (order) => {
    const orientation = resolveOrderOrientation(order);
    const spec = ID_CARD_PRINT_SPECS[orientation];
    const htmlDoc = buildExactPrintCardsHtml({
      title: `Bulk A4 Print — ${order.orderId}`,
      order,
      cards: order.cardsData || [],
      orientation,
      mode: 'bulk',
    });

    downloadRawHtmlFile(`${order.orderId}-bulk-a4-10-per-sheet.html`, htmlDoc);
    setNotice(
      `Downloaded Bulk A4 print sheet for ${order.orderId} (10 cards/sheet • ${orientation} ${spec.widthCm}cm × ${spec.heightCm}cm).`
    );
  };

  const handleIndividualPrint = (order, card) => {
    const orientation = resolveOrderOrientation(order);
    const spec = ID_CARD_PRINT_SPECS[orientation];
    const htmlDoc = buildExactPrintCardsHtml({
      title: `ID Card — ${card.name} (${card.idNo})`,
      order,
      cards: [card],
      orientation,
      mode: 'individual',
    });
    const opened = openRawHtmlWindow(htmlDoc);
    if (!opened) {
      downloadRawHtmlFile(`${order.orderId}-${card.idNo}.html`, htmlDoc);
    }
    setNotice(
      `Opened individual print card for ${card.name} (${orientation}: ${spec.widthCm}cm × ${spec.heightCm}cm).`
    );
  };

  const handleDownloadIndividualFile = (order, card) => {
    const orientation = resolveOrderOrientation(order);
    const spec = ID_CARD_PRINT_SPECS[orientation];
    const htmlDoc = buildExactPrintCardsHtml({
      title: `ID Card — ${card.name} (${card.idNo})`,
      order,
      cards: [card],
      orientation,
      mode: 'individual',
    });
    downloadRawHtmlFile(`${order.orderId}-${card.idNo}.html`, htmlDoc);
    setNotice(
      `Downloaded individual card for ${card.name} (${card.idNo}) • ${spec.widthCm}cm × ${spec.heightCm}cm.`
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B20]">
          Printing File Management
        </h1>
        <p className="text-sm text-[#64748B] mt-1">
          Download bulk print-ready card sheets or open Individual Cards to print or download single
          ID card files.
        </p>
      </div>

      {notice && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#DCFCE7] bg-[#F0FDF4] px-4 py-3 text-sm text-[#14532D]">
          <span className="flex items-center gap-2 font-medium">
            <CheckCircle2 className="h-4 w-4 text-[#15803D] shrink-0" />
            {notice}
          </span>
          <button type="button" onClick={() => setNotice('')} className="text-xs underline shrink-0">
            Dismiss
          </button>
        </div>
      )}

      <div className="space-y-4">
        {orders.map((order) => {
          const orientation = resolveOrderOrientation(order);
          const spec = ID_CARD_PRINT_SPECS[orientation];
          return (
            <div
              key={order.orderId}
              className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 card-shadow"
            >
              <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="text-lg font-extrabold text-[#172B20]">{order.orderId}</h2>
                    <OrderStatusBadge status={order.orderStatus} />
                    <span className="rounded-full bg-[#F0FDF4] border border-[#DCFCE7] px-2.5 py-0.5 text-xs font-semibold text-[#14532D]">
                      {order.cardCount} Cards • {order.templateName}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-[#334155]">
                      {orientation} ({spec.widthCm}cm × {spec.heightCm}cm)
                    </span>
                  </div>
                  <p className="text-xs text-[#64748B] mt-1">
                    {order.institutionName} ({order.customerName}) • Ordered {order.orderDate}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleDownloadBulkA4(order)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#DCFCE7] px-3.5 py-2 text-xs sm:text-sm font-bold text-[#14532D] hover:bg-[#BBF7D0] transition-colors"
                  >
                    <Download className="h-4 w-4" />
                    Bulk Cards
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedOrder(order)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#15803D] px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-[#14532D] transition-colors"
                  >
                    <CreditCard className="h-4 w-4" />
                    Individual Cards
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Individual Cards Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#E2E8F0]">
            <button
              type="button"
              onClick={() => setSelectedOrder(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full p-2 text-[#64748B] hover:bg-[#F0FDF4]"
            >
              <X className="h-5 w-5" />
            </button>

            <h2 className="text-xl font-extrabold text-[#172B20]">
              Individual Cards — {selectedOrder.orderId}
            </h2>
            {(() => {
              const ordOrientation = resolveOrderOrientation(selectedOrder);
              const ordSpec = ID_CARD_PRINT_SPECS[ordOrientation];
              return (
                <p className="text-xs text-[#64748B] mt-1">
                  {selectedOrder.institutionName} • {selectedOrder.templateName} •{' '}
                  <strong className="text-[#14532D]">
                    {ordOrientation} Size: {ordSpec.widthCm}cm (W) × {ordSpec.heightCm}cm (H)
                  </strong>
                </p>
              );
            })()}

            <div className="mt-5 space-y-2.5">
              {(selectedOrder.cardsData || []).length === 0 ? (
                <div className="rounded-xl border border-dashed border-[#CBD5E1] p-6 text-center text-xs text-[#64748B]">
                  No individual card records available for this order.
                </div>
              ) : (
                (selectedOrder.cardsData || []).map((c) => (
                  <div
                    key={c.idNo}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E2E8F0] p-3.5 text-xs hover:border-[#BBF7D0] transition-colors"
                  >
                    <div>
                      <p className="font-bold text-[#172B20] text-sm">
                        {c.name} <span className="text-[#15803D] font-semibold">({c.idNo})</span>
                      </p>
                      <p className="text-[#64748B] mt-0.5">
                        {c.detail} • Blood Group: {c.bloodGroup}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleIndividualPrint(selectedOrder, c)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#15803D] px-3.5 py-2 font-semibold text-white hover:bg-[#14532D] transition-colors"
                      >
                        <Printer className="h-3.5 w-3.5" />
                        Print Card
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownloadIndividualFile(selectedOrder, c)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#DCFCE7] px-3.5 py-2 font-semibold text-[#14532D] hover:bg-[#BBF7D0] transition-colors"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Download
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
