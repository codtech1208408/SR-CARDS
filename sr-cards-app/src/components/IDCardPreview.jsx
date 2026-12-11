import { GraduationCap } from 'lucide-react';

function isLightColor(hex) {
  if (!hex || typeof hex !== 'string') return false;
  const c = hex.replace('#', '');
  if (c.length !== 6) return false;
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.72;
}

export default function IDCardPreview({ template, cardData, compact = false, side = 'front' }) {
  const accent = template?.accent || template?.accentColor || '#15803D';
  const lightAccent = isLightColor(accent);
  const contrastOnAccent = lightAccent ? '#111827' : '#FFFFFF';
  const accentTextOnWhite = lightAccent ? '#111827' : accent;
  const textColor = template?.textColor || '#172B20';
  const bgColor = template?.bgColor || '#FFFFFF';
  const fontFamily = template?.fontFamily || 'Inter, sans-serif';
  const showBarcode = template?.showBarcode !== false;
  const isHorizontal = !compact && template?.orientation === 'Horizontal';

  const isAdminUpload = Boolean(template?.cardImage && !String(template?.id || '').startsWith('tpl-'));
  const bgImage = template?.bgImage || (isAdminUpload ? template.cardImage : '');

  const layout =
    template?.layout ||
    (template?.variant === 'corner-frame' || template?.id === 'tpl-03' || template?.id === 'tpl-04'
      ? 'Corner L-Frame'
      : template?.variant === 'swoosh'
      ? 'Curved Wave'
      : 'Classic Banner');

  const name = cardData?.fullName || 'Student / Member Name';
  const org = cardData?.organization || template?.orgName || 'Enter Institution Name';
  const subOrg = template?.subOrg || '';
  const orgAlign = template?.orgAlign || 'left';
  const subOrgAlign = template?.subOrgAlign || 'left';
  const logoShape = template?.logoShape || 'square';
  const logoSize = template?.logoSize || 36;
  const logoPos = template?.logoPos || 'left';
  const photo = cardData?.photo || null;
  const signature = cardData?.signature || template?.signature || null;
  const signatureLabel = template?.signatureLabel || 'Authorized Signatory';
  const logo = template?.logo || null;

  const orgFontSize = `${template?.orgFontSize || 8}px`;
  const subOrgFontSize = `${template?.subOrgFontSize || 8}px`;

  const enabled = template?.enabledFields;
  const customRows = (template?.customFields || []).map((cf) => [
    cf.key,
    cf.name || cf.label,
    cardData?.[cf.key] || '—',
  ]);
  const detailRows = [
    ['fullName', 'Name', cardData?.fullName || '—'],
    ['father', 'Father', cardData?.father || '—'],
    ['classOrDesig', 'Class / Desig.', cardData?.classOrDesig || '—'],
    ['section', 'Section', cardData?.section || '—'],
    ['idNumber', 'ID / Roll No.', cardData?.idNumber || '—'],
    ['phone', 'Contact No.', cardData?.phone || '—'],
    ['bloodGroup', 'Blood Group', cardData?.bloodGroup || '—'],
    ['address', 'Address', cardData?.address || '—'],
    ...customRows,
  ]
    .filter(([key]) => !enabled || enabled.includes(key))
    .map(([, label, val]) => [label, val]);

  // In compact mode without cardData (Select Template grid), show the template thumbnail image
  if (compact && !cardData && template?.cardImage) {
    return (
      <div className="relative mx-auto w-36 h-48 overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-sm">
        <img src={template.cardImage} alt={template.name} className="h-full w-full object-contain" />
      </div>
    );
  }

  if (side === 'back') {
    return (
      <div
        className={`relative mx-auto overflow-hidden rounded-xl border border-[#E2E8F0] shadow-md select-none flex flex-col justify-between bg-white ${
          isHorizontal ? 'w-[300px] h-[190px] p-3 text-[10px]' : 'w-[216px] h-[342px] p-3.5 text-[10px]'
        }`}
        style={{ backgroundColor: bgColor, fontFamily, color: textColor }}
      >
        <div className="rounded-lg px-2.5 py-1.5 text-center text-white font-bold text-[10px]" style={{ backgroundColor: accent }}>
          {org}
        </div>
        <div className="space-y-2 text-[9px] text-[#334155] my-auto px-1">
          <div>
            <p className="font-bold text-[#172B20]">Instructions:</p>
            <p className="text-[8px] leading-relaxed">
              1. This card is the property of the institution.
              <br />
              2. Please carry this card at all times.
              <br />
              3. If found, please return to the office.
            </p>
          </div>
          <div>
            <p className="font-bold text-[#172B20]">Emergency Contact:</p>
            <p className="text-[8.5px]">{cardData?.phone || '+91 98765 43210'}</p>
          </div>
          <div>
            <p className="font-bold text-[#172B20]">Address:</p>
            <p className="text-[8px]">{cardData?.address || 'Enter Institution Address'}</p>
          </div>
        </div>
        <div className="h-3 rounded-b-lg" style={{ backgroundColor: accent }} />
      </div>
    );
  }

  return (
    <div
      className={`relative mx-auto overflow-hidden rounded-xl border border-[#E2E8F0] shadow-md select-none ${
        isHorizontal ? 'w-[300px] h-[190px] text-[10px]' : 'w-[216px] h-[342px] text-[10px]'
      }`}
      style={{
        backgroundColor: bgColor,
        backgroundImage: bgImage ? `url(${bgImage})` : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        fontFamily,
        color: textColor,
      }}
    >
      {/* Native Vector/CSS Template Shapes (100% color-changeable, zero pasted patches) */}
      {!bgImage && layout === 'Corner L-Frame' && (
        <>
          <div className="pointer-events-none absolute top-0 left-0 h-3 w-1/2" style={{ backgroundColor: accent }} />
          <div className="pointer-events-none absolute top-0 left-0 w-3 h-3/4" style={{ backgroundColor: accent }} />
          <div className="pointer-events-none absolute bottom-0 right-0 h-3 w-1/2" style={{ backgroundColor: accent }} />
          <div className="pointer-events-none absolute bottom-0 right-0 w-3 h-3/4" style={{ backgroundColor: accent }} />
        </>
      )}

      {!bgImage && layout === 'Curved Wave' && (
        <>
          <svg
            viewBox="0 0 220 80"
            className={`pointer-events-none absolute top-0 left-0 w-full ${isHorizontal ? 'h-22' : 'h-30'}`}
            preserveAspectRatio="none"
          >
            <path d="M0,0 L220,0 L220,68 C160,58 90,62 0,80 Z" fill={accent} opacity="0.9" />
            <path d="M0,80 C90,62 160,58 220,68" stroke="#94A3B8" strokeWidth="1.5" fill="none" />
          </svg>
          <div
            className={`pointer-events-none absolute bottom-0 left-0 right-0 opacity-90 ${
              isHorizontal ? 'h-5' : 'h-7'
            }`}
            style={{ backgroundColor: accent }}
          />
        </>
      )}

      {!bgImage && layout === 'Classic Banner' && (
        <>
          <div
            className={`pointer-events-none absolute top-0 left-0 right-0 ${isHorizontal ? 'h-16' : 'h-20'}`}
            style={{ backgroundColor: accent }}
          />
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-5" style={{ backgroundColor: accent }} />
        </>
      )}

      {/* Header: Logo + Institution Name (fixed height so body/photo/badge never move) */}
      <div
        className={`absolute top-0 left-0 right-0 z-10 flex items-center gap-2 px-3 overflow-hidden ${
          isHorizontal ? 'h-[62px]' : 'h-[80px]'
        } ${logoPos === 'right' ? 'flex-row-reverse' : ''}`}
      >
        <div
          className={`flex items-center justify-center shrink-0 ${
            logo ? '' : 'bg-white border border-[#E2E8F0] shadow-sm rounded-lg'
          }`}
          style={{ width: `${logoSize}px`, height: `${logoSize}px` }}
        >
          {logo ? (
            <img src={logo} alt="Logo" className="h-full w-full object-contain" />
          ) : (
            <GraduationCap className="h-4 w-4" style={{ color: accent }} />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p
            className={`font-extrabold leading-tight break-words whitespace-pre-line line-clamp-2 ${
              orgAlign === 'center' ? 'text-center' : 'text-left'
            } ${layout === 'Classic Banner' || layout === 'Curved Wave' ? 'text-white' : ''}`}
            style={{
              fontSize: orgFontSize,
              ...(layout === 'Corner L-Frame' || layout === 'Minimal White' ? { color: accent } : {}),
            }}
          >
            {org}
          </p>
          {subOrg && (
            <p
              className={`mt-0.5 font-bold leading-tight break-words whitespace-pre-line line-clamp-2 ${
                subOrgAlign === 'center' ? 'text-center' : 'text-left'
              } ${layout === 'Classic Banner' || layout === 'Curved Wave' ? 'text-white/90' : 'text-[#64748B]'}`}
              style={{ fontSize: subOrgFontSize }}
            >
              {subOrg}
            </p>
          )}
        </div>
      </div>

      {/* Vertical Academic Year on Right Edge (both orientations) */}
      {(!enabled || enabled.includes('academicYear')) && (
        <div
          className="pointer-events-none absolute right-0.5 top-[58%] -translate-y-1/2 z-20 -rotate-90 origin-center text-[8px] font-extrabold tracking-wider whitespace-nowrap"
          style={{ color: accentTextOnWhite }}
        >
          {cardData?.academicYear || '2026-27'}
        </div>
      )}

      {/* Fixed IDENTITY CARD Badge (1mm gap below header/curve in every layout) */}
      <div
        className={`pointer-events-none absolute left-1/2 -translate-x-1/2 z-20 ${
          layout === 'Curved Wave'
            ? isHorizontal
              ? 'top-[81px]'
              : 'top-[105px]'
            : isHorizontal
            ? 'top-[67px]'
            : 'top-[83px]'
        }`}
      >
        <span
          className="px-2.5 py-0.5 rounded text-[8px] font-extrabold tracking-widest uppercase shadow-sm border border-black/10 whitespace-nowrap"
          style={{ backgroundColor: accent, color: contrastOnAccent }}
        >
          IDENTITY CARD
        </span>
      </div>

      {/* Body: Photo + Details (fixed position below IDENTITY CARD) */}
      <div
        className={`absolute left-3 right-3 z-10 flex ${
          layout === 'Curved Wave'
            ? isHorizontal
              ? 'top-[97px] flex-row items-start gap-3'
              : 'top-[123px] flex-col items-center'
            : isHorizontal
            ? 'top-[85px] flex-row items-start gap-3'
            : 'top-[102px] flex-col items-center'
        }`}
      >
        <div
          className="overflow-hidden rounded-md border-2 bg-[#F8FAFC] flex items-center justify-center shrink-0"
          style={{
            borderColor: accent,
            width: `${Math.round((template?.photoSize || (isHorizontal ? 84 : 92)) * 0.85)}px`,
            height: `${template?.photoSize || (isHorizontal ? 84 : 92)}px`,
          }}
        >
          {photo ? (
            <img src={photo} alt={name} className="h-full w-full object-cover" />
          ) : (
            <span className="text-[9px] font-bold text-[#94A3B8]">Photo</span>
          )}
        </div>

        <div className={`w-full ${isHorizontal ? 'text-left' : 'text-center mt-1.5'}`}>
          <p className="font-extrabold text-[11px] leading-tight truncate" style={{ color: accent }}>
            {name}
          </p>
          <div className="mt-1 space-y-0.5 text-[8px] leading-tight">
            {(isHorizontal ? detailRows.slice(1, 5) : detailRows.slice(1, 9)).map(([label, val]) => (
              <div key={label} className="grid grid-cols-[62px_8px_1fr] items-baseline px-1 text-left">
                <span className="text-[#64748B] truncate">{label}</span>
                <span className="text-[#64748B] font-semibold">:</span>
                <span className="font-semibold truncate">{val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Signature above footer (fixed position) */}
      {signature && (
        <div className="absolute right-3 bottom-[24px] z-10 flex flex-col items-end">
          <img src={signature} alt="Signature" className="h-6 w-16 object-contain" />
          <span className="text-[6.5px] font-semibold text-[#64748B] leading-none">
            {signatureLabel}
          </span>
        </div>
      )}

      {/* Footer: Barcode / Address (fixed position) */}
      <div className="absolute bottom-0 left-0 right-0 h-[22px] z-10 flex items-center justify-between px-3">
        {showBarcode && (
          <div className="flex gap-[1px] h-3.5 bg-white/90 px-1 py-0.5 rounded">
            {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 2].map((w, i) => (
              <div key={i} className="bg-[#111827] h-full" style={{ width: `${w}px` }} />
            ))}
          </div>
        )}
        {cardData?.address && (
          <span
            className={`text-[7.5px] font-semibold truncate max-w-[120px] ${
              layout === 'Classic Banner' || layout === 'Curved Wave' ? 'text-white' : ''
            }`}
          >
            {cardData.address}
          </span>
        )}
      </div>
    </div>
  );
}
