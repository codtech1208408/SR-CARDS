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
