export function downloadCSV(filename, headers, rows) {
  const escapeCell = (value) => {
    const str = String(value ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const csvContent = [
    headers.map(escapeCell).join(','),
    ...rows.map((row) => row.map(escapeCell).join(',')),
  ].join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadHTMLDocument(filename, title, bodyHtml) {
  const doc = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<title>${title}</title>
<style>
  body { font-family: Arial, sans-serif; color: #172B20; padding: 24px; }
  h1 { color: #14532D; margin-bottom: 6px; }
  .meta { color: #64748B; font-size: 13px; margin-bottom: 20px; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; }
  .card { border: 2px solid #15803D; border-radius: 12px; overflow: hidden; page-break-inside: avoid; }
  .card-hdr { background: #14532D; color: #fff; padding: 10px 14px; font-weight: bold; font-size: 13px; }
  .card-body { padding: 14px; font-size: 12px; line-height: 1.6; }
  .card-ftr { background: #F0FDF4; color: #14532D; padding: 6px 14px; font-size: 10px; font-weight: bold; }
  table { width: 100%; border-collapse: collapse; margin-top: 16px; font-size: 13px; }
  th { background: #14532D; color: #fff; padding: 10px; text-align: left; }
  td { border-bottom: 1px solid #E2E8F0; padding: 9px 10px; }
</style>
</head>
<body>
${bodyHtml}
</body>
</html>`;

  const blob = new Blob([doc], { type: 'text/html;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function openPrintableReport(title, bodyHtml) {
  const win = window.open('', '_blank', 'width=960,height=720');
  if (!win) return;
  win.document.write(`<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<title>${title}</title>
<style>
  body { font-family: Arial, sans-serif; color: #172B20; padding: 28px; }
  h1 { color: #14532D; margin: 0 0 6px; }
  p { color: #64748B; font-size: 13px; }
  table { width: 100%; border-collapse: collapse; margin-top: 18px; font-size: 13px; }
  th { background: #14532D; color: #fff; padding: 10px; text-align: left; }
  td { border-bottom: 1px solid #E2E8F0; padding: 9px 10px; }
  .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; margin-top: 16px; }
  .card { border: 2px solid #15803D; border-radius: 10px; overflow: hidden; page-break-inside: avoid; }
  .card-hdr { background: #14532D; color: #fff; padding: 10px 14px; font-weight: bold; }
  .card-body { padding: 14px; font-size: 13px; line-height: 1.6; }
  @media print { button { display: none; } }
</style>
</head>
<body>
  <button onclick="window.print()" style="background:#15803D;color:#fff;border:none;padding:8px 16px;border-radius:8px;cursor:pointer;margin-bottom:16px;font-weight:bold;">Print / Save as PDF</button>
  ${bodyHtml}
</body>
</html>`);
  win.document.close();
}

export const ID_CARD_PRINT_SPECS = {
  Horizontal: {
    widthCm: 8.56,
    heightCm: 5.4,
    cols: 2,
    rows: 5,
    perSheet: 10,
    pageSize: 'A4 portrait',
    sheetWidth: '21cm',
    sheetHeight: '29.7cm',
  },
  Vertical: {
    widthCm: 5.4,
    heightCm: 8.56,
    cols: 5,
    rows: 2,
    perSheet: 10,
    pageSize: 'A4 landscape',
    sheetWidth: '29.7cm',
    sheetHeight: '21cm',
  },
};

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderSingleCardHtml(order, card, orientation) {
  const isVertical = orientation === 'Vertical';
  const initials = (card.name || 'ID')
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const photoMarkup = card.photoUrl
    ? `<img src="${card.photoUrl}" alt="Photo" style="width:100%;height:100%;object-fit:cover;" />`
    : initials;

  const signatureMarkup = card.signatureUrl
    ? `<img src="${card.signatureUrl}" alt="Signature" style="max-height:5.5mm;max-width:18mm;object-fit:contain;" />`
    : 'Auth. Sign';

  const metaRows = Array.isArray(card.extraFields) && card.extraFields.length > 0
    ? card.extraFields
        .map(
          (f) =>
            `<div><span>${escapeHtml(f.label)}:</span> <strong>${escapeHtml(f.value || '—')}</strong></div>`
        )
        .join('')
    : `
      <div><span>ID No:</span> <strong>${escapeHtml(card.idNo)}</strong></div>
      <div><span>Details:</span> <strong>${escapeHtml(card.detail)}</strong></div>
      <div><span>Blood Group:</span> <strong>${escapeHtml(card.bloodGroup)}</strong></div>`;

  if (isVertical) {
    return `
      <div class="id-card id-card--vertical">
        <div class="id-hdr"${card.hdrStyle ? ` style="${card.hdrStyle}"` : ''}>
          <div class="id-org">${escapeHtml(order.institutionName)}</div>
          <div class="id-tpl">${escapeHtml(card.tagline || order.templateName)}</div>
        </div>
        <div class="id-v-body">
          <div class="id-avatar">${photoMarkup}</div>
          <div class="id-name">${escapeHtml(card.name)}</div>
          ${card.idNo ? `<div class="id-idno">${escapeHtml(card.idNo)}</div>` : ''}
          <div class="id-meta-list">${metaRows}</div>
        </div>
        <div class="id-ftr">
          <span>${card.codeMarkup || escapeHtml(order.orderId || 'IDENTITY CARD')}</span>
          <span>${signatureMarkup}</span>
        </div>
      </div>`;
  }

  return `
    <div class="id-card id-card--horizontal">
      <div class="id-hdr"${card.hdrStyle ? ` style="${card.hdrStyle}"` : ''}>
        <div class="id-org">${escapeHtml(order.institutionName)}</div>
        <div class="id-tpl">${escapeHtml(card.tagline || order.templateName)}</div>
      </div>
      <div class="id-h-body">
        <div class="id-h-left">
          <div class="id-avatar">${photoMarkup}</div>
          <div class="id-sign">${signatureMarkup}</div>
        </div>
        <div class="id-h-info">
          <div class="id-name">${escapeHtml(card.name)}</div>
          <div class="id-meta-list">${metaRows}</div>
        </div>
      </div>
      <div class="id-ftr">
        <span>${card.codeMarkup || escapeHtml(order.orderId || 'IDENTITY CARD')}</span>
        <span>${escapeHtml(order.templateName || 'IDENTITY CARD')}</span>
      </div>
    </div>`;
}

export function buildExactPrintCardsHtml({
  title,
  order,
  cards,
  orientation = 'Horizontal',
  mode = 'bulk',
}) {
  const isVertical = orientation === 'Vertical';
  const spec = isVertical ? ID_CARD_PRINT_SPECS.Vertical : ID_CARD_PRINT_SPECS.Horizontal;
  const safeCards = cards || [];

  const chunks = [];
  if (mode === 'individual') {
    safeCards.slice(0, 1).forEach((c) => chunks.push([c]));
  } else {
    for (let i = 0; i < safeCards.length; i += spec.perSheet) {
      chunks.push(safeCards.slice(i, i + spec.perSheet));
    }
    if (chunks.length === 0) chunks.push([]);
  }

  const sheetsMarkup = chunks
    .map(
      (sheetCards) => `
      <section class="print-sheet ${mode === 'bulk' ? 'print-sheet--a4' : 'print-sheet--single'}">
        <div class="${mode === 'bulk' ? 'a4-grid' : 'single-wrap'}">
          ${sheetCards.map((card) => renderSingleCardHtml(order, card, orientation)).join('')}
        </div>
      </section>`
    )
    .join('');

  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<title>${escapeHtml(title)}</title>
<style>
  @page {
    size: ${mode === 'bulk' ? spec.pageSize : 'A4 portrait'};
    margin: ${isVertical ? '8mm 6mm' : '6mm 8mm'};
  }
  * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body {
    margin: 0;
    padding: 16px;
    font-family: Arial, Helvetica, sans-serif;
    color: #172B20;
    background: #F8FAFC;
  }
  .print-sheet {
    margin: 0 auto 18px;
    background: #FFFFFF;
    padding: 6mm;
    border: 1px solid #CBD5E1;
    box-shadow: 0 4px 16px rgba(15, 23, 42, 0.06);
  }
  .print-sheet--a4 {
    width: ${spec.sheetWidth};
    min-height: ${spec.sheetHeight};
    page-break-after: always;
  }
  .print-sheet--a4:last-child { page-break-after: auto; }
  .print-sheet--single {
    width: fit-content;
    padding: 10mm;
  }
  .a4-grid {
    display: grid;
    grid-template-columns: repeat(${spec.cols}, ${spec.widthCm}cm);
    grid-auto-rows: ${spec.heightCm}cm;
    gap: 2.5mm;
    justify-content: center;
  }
  .single-wrap {
    display: flex;
    justify-content: center;
  }
  .id-card {
    border: 0.35mm solid #15803D;
    border-radius: 2.5mm;
    overflow: hidden;
    background: #FFFFFF;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    page-break-inside: avoid;
  }
  .id-card--horizontal {
    width: 8.56cm;
    height: 5.4cm;
  }
  .id-card--vertical {
    width: 5.4cm;
    height: 8.56cm;
  }
  .id-hdr {
    background: linear-gradient(90deg, #14532D, #15803D);
    color: #FFFFFF;
    padding: 1.5mm 2.5mm;
    flex-shrink: 0;
  }
  .id-org {
    font-size: 8.2pt;
    font-weight: 800;
    line-height: 1.15;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .id-tpl {
    font-size: 6pt;
    line-height: 1.2;
    opacity: 0.9;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .id-h-body {
    flex: 1;
    min-height: 0;
    overflow: hidden;
    display: flex;
    gap: 2.2mm;
    padding: 1.6mm 2.5mm;
    align-items: flex-start;
  }
  .id-h-left {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.2mm;
    flex-shrink: 0;
  }
  .id-h-info {
    flex: 1;
    min-width: 0;
  }
  .id-v-body {
    flex: 1;
    min-height: 0;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 2.2mm 2.2mm 1.2mm;
    text-align: center;
  }
  .id-avatar {
    width: 1.45cm;
    height: 1.75cm;
    border-radius: 1.8mm;
    border: 0.35mm solid #BBF7D0;
    background: #F0FDF4;
    color: #14532D;
    font-size: 10pt;
    font-weight: 800;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  .id-card--vertical .id-avatar {
    width: 1.6cm;
    height: 1.85cm;
  }
  .id-name {
    font-size: 8.2pt;
    font-weight: 800;
    color: #172B20;
    margin: 0.6mm 0 0.8mm;
    line-height: 1.15;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
  }
  .id-card--vertical .id-name {
    margin: 1.2mm 0 0.6mm;
  }
  .id-idno {
    font-size: 7pt;
    font-weight: 700;
    color: #15803D;
    margin-bottom: 1.2mm;
  }
  .id-meta-list {
    width: 100%;
    font-size: 6.1pt;
    line-height: 1.28;
    color: #334155;
    text-align: left;
  }
  .id-card--vertical .id-meta-list {
    font-size: 6.5pt;
    line-height: 1.35;
  }
  .id-meta-list > div {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 1.8mm;
  }
  .id-meta-list > div > span {
    flex-shrink: 0;
    color: #64748B;
  }
  .id-meta-list > div > strong {
    text-align: right;
    word-break: break-word;
    min-width: 0;
  }
  .id-sign {
    font-size: 5.8pt;
    font-style: italic;
    color: #64748B;
    line-height: 1.1;
  }
  .id-ftr {
    background: #F0FDF4;
    border-top: 0.25mm solid #DCFCE7;
    padding: 1.1mm 2.5mm;
    font-size: 6pt;
    line-height: 1.2;
    font-weight: 700;
    color: #14532D;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2mm;
    flex-shrink: 0;
  }
  @media print {
    body { background: #FFFFFF; padding: 0; }
    .no-print { display: none !important; }
    .print-sheet {
      margin: 0;
      padding: 0;
      border: none;
      box-shadow: none;
      width: auto;
      min-height: auto;
    }
  }
</style>
</head>
<body>
  ${sheetsMarkup}
</body>
</html>`;
}

export function openRawHtmlWindow(htmlDoc) {
  const win = window.open('', '_blank', 'width=1080,height=780');
  if (!win) return false;
  win.document.write(htmlDoc);
  win.document.close();
  return true;
}

export function downloadRawHtmlFile(filename, htmlDoc) {
  const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
