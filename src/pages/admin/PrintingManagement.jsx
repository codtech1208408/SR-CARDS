import { useState } from 'react';
import {
  Printer,
  Download,
  FileSpreadsheet,
  FileText,
  Eye,
  CheckCircle2,
  X,
  GraduationCap,
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { usePageSEO } from '../../utils/seo';
import OrderStatusBadge from '../../components/OrderStatusBadge';
import { downloadCSV, downloadHTMLDocument, openPrintableReport } from '../../utils/exportUtils';

export default function PrintingManagement() {
  usePageSEO({
    title: 'Printing Management | SR CARDS Admin',
    description: 'Access print-ready ID card files, logos, signatures, photos and CSV card data.',
    path: '/admin/printing',
  });

  const { orders, updateOrder } = useAdmin();
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [notice, setNotice] = useState('');

  const buildCardsHtml = (order) => {
    const cardsMarkup = (order.cardsData || [])
      .map(
        (c) => `
      <div class="card">
        <div class="card-hdr">${order.institutionName}</div>
        <div class="card-body">
          <strong>${c.name}</strong><br/>
          ID No: ${c.idNo}<br/>
          Details: ${c.detail}<br/>
          Blood Group: ${c.bloodGroup}
        </div>
        <div class="card-ftr">${order.templateName} • Auth. Sign</div>
      </div>`
      )
      .join('');

    return `<h1>Print-Ready ID Cards — ${order.orderId}</h1>
      <p class="meta">Institution: ${order.institutionName} | Customer: ${order.customerName} | Total Cards: ${order.cardCount}</p>
      <div class="grid">${cardsMarkup}</div>`;
  };

  const handleDownloadCardData = (order) => {
    downloadCSV(
      `${order.orderId}-card-data.csv`,
      ['Order ID', 'Institution', 'Template', 'Cardholder Name', 'ID Number', 'Class/Role', 'Blood Group'],
      (order.cardsData || []).map((c) => [
        order.orderId,
        order.institutionName,
        order.templateName,
        c.name,
        c.idNo,
        c.detail,
        c.bloodGroup,
      ])
    );
    setNotice(`Downloaded card data CSV for ${order.orderId}.`);
  };

  const handleDownloadIndividualFile = (order, card) => {
    const html = `<h1>Print-Ready Individual ID Card</h1>
      <p class="meta">Order: ${order.orderId} | Institution: ${order.institutionName}</p>
      <div class="grid">
        <div class="card">
          <div class="card-hdr">${order.institutionName}</div>
          <div class="card-body">
            <strong>${card.name}</strong><br/>
            ID No: ${card.idNo}<br/>
            Details: ${card.detail}<br/>
            Blood Group: ${card.bloodGroup}
          </div>
          <div class="card-ftr">${order.templateName}</div>
        </div>
      </div>`;
    downloadHTMLDocument(`${order.orderId}-${card.idNo}.html`, `ID Card ${card.idNo}`, html);
    setNotice(`Downloaded individual print-ready file for ${card.name} (${card.idNo}).`);
  };

  const handleDownloadBulk = (order) => {
    downloadHTMLDocument(
      `${order.orderId}-bulk-print-cards.html`,
      `Bulk Print ${order.orderId}`,
      buildCardsHtml(order)
    );
    setNotice(`Downloaded bulk print-ready package for ${order.orderId}.`);
  };

  const handleDownloadPDF = (order) => {
    openPrintableReport(`Print-Ready PDF - ${order.orderId}`, buildCardsHtml(order));
  };

  const handleMarkPrinting = (order) => {
    updateOrder(order.orderId, { orderStatus: 'In Process (Printing)' });
    setNotice(`Order ${order.orderId} status updated to In Process (Printing).`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B20]">
          Printing File Management
        </h1>
        <p className="text-sm text-[#64748B] mt-1">
          View uploaded logos, signatures and photos, download print-ready files, and move orders
          into printing.
        </p>
      </div>

      {notice && (
        <div className="flex items-center justify-between rounded-xl border border-[#DCFCE7] bg-[#F0FDF4] px-4 py-3 text-sm text-[#14532D]">
          <span className="flex items-center gap-2 font-medium">
            <CheckCircle2 className="h-4 w-4 text-[#15803D]" />
            {notice}
          </span>
          <button type="button" onClick={() => setNotice('')} className="text-xs underline">
            Dismiss
          </button>
        </div>
      )}

      <div className="space-y-4">
        {orders.map((order) => (
          <div
            key={order.orderId}
            className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 card-shadow"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-lg font-extrabold text-[#172B20]">{order.orderId}</h2>
                  <OrderStatusBadge status={order.orderStatus} />
                  <span className="rounded-full bg-[#F0FDF4] border border-[#DCFCE7] px-2.5 py-0.5 text-xs font-semibold text-[#14532D]">
                    {order.cardCount} Cards • {order.templateName}
                  </span>
                </div>
                <p className="text-xs text-[#64748B] mt-1">
                  {order.institutionName} ({order.customerName}) • Ordered {order.orderDate}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedOrder(order)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-xs font-semibold text-[#172B20] hover:border-[#15803D]"
                >
                  <Eye className="h-3.5 w-3.5 text-[#15803D]" />
                  Files &amp; Assets
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadCardData(order)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-xs font-semibold text-[#172B20] hover:border-[#15803D]"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5 text-[#15803D]" />
                  Card Data (CSV)
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadPDF(order)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-xs font-semibold text-[#172B20] hover:border-[#15803D]"
                >
                  <FileText className="h-3.5 w-3.5 text-[#15803D]" />
                  Print-Ready PDF
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadBulk(order)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#DCFCE7] px-3.5 py-2 text-xs font-bold text-[#14532D] hover:bg-[#BBF7D0]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Bulk Cards
                </button>
                {order.orderStatus !== 'In Process (Printing)' && (
                  <button
                    type="button"
                    onClick={() => handleMarkPrinting(order)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#15803D] px-4 py-2 text-xs font-bold text-white hover:bg-[#14532D]"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    In Process (Printing)
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Printing Files, Logos, Signatures & Individual Cards Modal */}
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
              Printing Assets — {selectedOrder.orderId}
            </h2>
            <p className="text-xs text-[#64748B] mt-1">{selectedOrder.institutionName}</p>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="rounded-xl bg-[#F0FDF4] p-4 text-center border border-[#DCFCE7]">
                <div className="mx-auto h-14 w-14 rounded-xl bg-white border border-[#E2E8F0] flex items-center justify-center">
                  <GraduationCap className="h-7 w-7 text-[#15803D]" />
                </div>
                <p className="mt-2 font-bold text-[#14532D]">Institution Logo</p>
              </div>
              <div className="rounded-xl bg-[#F0FDF4] p-4 text-center border border-[#DCFCE7]">
                <div className="mx-auto h-14 w-28 rounded-xl bg-white border border-[#E2E8F0] flex items-center justify-center italic font-bold text-[#14532D]">
                  Auth. Signature
                </div>
                <p className="mt-2 font-bold text-[#14532D]">Authorised Signature</p>
              </div>
              <div className="rounded-xl bg-[#F0FDF4] p-4 text-center border border-[#DCFCE7]">
                <div className="flex justify-center -space-x-2">
                  <img
                    src="/images/portraits/student-boy-1.jpg"
                    alt="Photo 1"
                    className="h-14 w-11 rounded-lg object-cover border-2 border-white"
                  />
                  <img
                    src="/images/portraits/student-girl-2.jpg"
                    alt="Photo 2"
                    className="h-14 w-11 rounded-lg object-cover border-2 border-white"
                  />
                </div>
                <p className="mt-2 font-bold text-[#14532D]">Uploaded Photographs</p>
              </div>
            </div>

            <div className="mt-6 space-y-2.5">
              <p className="text-xs font-bold uppercase text-[#172B20]">
                Individual Print-Ready Card Files
              </p>
              {(selectedOrder.cardsData || []).map((c) => (
                <div
                  key={c.idNo}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E2E8F0] p-3 text-xs"
                >
                  <div>
                    <p className="font-bold text-[#172B20]">
                      {c.name} ({c.idNo})
                    </p>
                    <p className="text-[#64748B]">
                      {c.detail} • Blood Group: {c.bloodGroup}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDownloadIndividualFile(selectedOrder, c)}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#DCFCE7] px-3 py-1.5 font-semibold text-[#14532D] hover:bg-[#BBF7D0]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download Card
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
