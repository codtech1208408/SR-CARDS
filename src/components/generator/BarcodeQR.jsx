import { useEffect, useRef, useState } from 'react';
import JsBarcode from 'jsbarcode';
import QRCode from 'qrcode';

/**
 * Generates an inline SVG string for a genuine CODE128 barcode (used in printouts).
 */
export function createBarcodeSvgMarkup(value = 'SR2026001') {
  const safeVal = String(value || 'SR2026001').trim() || 'SR2026001';
  if (typeof document === 'undefined') return '';
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  try {
    JsBarcode(svg, safeVal, {
      format: 'CODE128',
      lineColor: '#111827',
      background: '#FFFFFF',
      width: 1.4,
      height: 24,
      displayValue: true,
      fontSize: 9,
      margin: 3,
      textMargin: 1,
    });
    svg.style.height = '8mm';
    svg.style.width = 'auto';
    svg.style.maxWidth = '38mm';
    svg.style.display = 'block';
    return svg.outerHTML;
  } catch {
    return '';
  }
}

/**
 * Generates a PNG data URL for a genuine scannable QR code (used in printouts).
 */
export async function createQrDataUrl(value = 'SR2026001', width = 140) {
  const safeVal = String(value || 'SR2026001').trim() || 'SR2026001';
  try {
    return await QRCode.toDataURL(safeVal, {
      width,
      margin: 1,
      color: { dark: '#111827', light: '#FFFFFF' },
    });
  } catch {
    return '';
  }
}

/**
 * Real scannable CODE128 Barcode component using JsBarcode.
 */
export function BarcodeSVG({ value = 'SR2026001', height = 24, className = '' }) {
  const svgRef = useRef(null);
  const safeVal = String(value || 'SR2026001').trim() || 'SR2026001';

  useEffect(() => {
    if (!svgRef.current) return;
    try {
      JsBarcode(svgRef.current, safeVal, {
        format: 'CODE128',
        lineColor: '#111827',
        background: '#FFFFFF',
        width: 1.35,
        height,
        displayValue: true,
        fontSize: 9,
        fontOptions: 'bold',
        margin: 3,
        textMargin: 1,
      });
    } catch {
      // Fallback to basic alphanumeric safe string if unusual characters appear
      JsBarcode(svgRef.current, 'SR2026001', {
        format: 'CODE128',
        width: 1.35,
        height,
        displayValue: true,
        fontSize: 9,
        margin: 3,
      });
    }
  }, [safeVal, height]);

  return (
    <div className={`inline-flex items-center rounded bg-white border border-slate-200 px-1 py-0.5 ${className}`}>
      <svg ref={svgRef} style={{ display: 'block', width: '100%', height: 'auto' }} aria-label={`Barcode ${safeVal}`} />
    </div>
  );
}

/**
 * Real scannable QR Code component using qrcode.
 */
export function QRMatrixSVG({ value = 'SR2026001', size = 40, className = '' }) {
  const [dataUrl, setDataUrl] = useState('');
  const safeVal = String(value || 'SR2026001').trim() || 'SR2026001';

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(safeVal, {
      width: Math.max(size * 6, 240),
      margin: 1,
      errorCorrectionLevel: 'M',
      color: { dark: '#111827', light: '#FFFFFF' },
    })
      .then((url) => {
        if (active) setDataUrl(url);
      })
      .catch(() => {
        if (active) setDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [safeVal, size]);

  if (!dataUrl) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`rounded bg-white border border-slate-200 ${className}`}
      />
    );
  }

  return (
    <img
      src={dataUrl}
      alt={`QR Code ${safeVal}`}
      width={size}
      height={size}
      style={{ width: size, height: size, imageRendering: 'pixelated' }}
      className={`rounded bg-white border border-slate-200 shrink-0 ${className}`}
    />
  );
}
