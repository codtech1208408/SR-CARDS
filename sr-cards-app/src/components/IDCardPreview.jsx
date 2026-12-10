import { GraduationCap } from 'lucide-react';

export default function IDCardPreview({ template, cardData, compact = false, side = 'front' }) {
  const accent = template?.accent || template?.accentColor || '#15803D';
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
  const signature = cardData?.signature || null;
  const logo = template?.logo || null;

  const orgFontSize =
    org.length <= 16 ? '12px' : org.length <= 24 ? '10.5px' : org.length <= 34 ? '9px' : '8px';

  const detailRows = [
    ['Name', cardData?.fullName || '—'],
    ['Father', cardData?.father || '—'],
    ['Class / Desig.', cardData?.classOrDesig || '—'],
    ['Section', cardData?.section || '—'],
    ['ID / Roll No.', cardData?.idNumber || '—'],
    ['Contact No.', cardData?.phone || '—'],
    ['Academic Year', cardData?.academicYear || '2026-27'],
    ['Address', cardData?.address || '—'],
  ];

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
      className={`relative mx-auto overflow-hidden rounded-xl border border-[#E2E8F0] shadow-md select-none flex flex-col justify-between ${
        isHorizontal ? 'w-[300px] h-[190px] p-3 text-[10px]' : 'w-[216px] h-[342px] p-3 text-[10px]'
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
          <svg viewBox="0 0 220 80" className="pointer-events-none absolute top-0 left-0 w-full h-22" preserveAspectRatio="none">
            <path d="M0,0 L220,0 L220,54 C160,36 90,44 0,78 Z" fill={accent} opacity="0.9" />
            <path d="M0,78 C90,44 160,36 220,54" stroke="#94A3B8" strokeWidth="1.5" fill="none" />
          </svg>
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-7 opacity-90" style={{ backgroundColor: accent }} />
        </>
      )}

      {!bgImage && layout === 'Classic Banner' && (
        <>
          <div className="pointer-events-none absolute top-0 left-0 right-0 h-14" style={{ backgroundColor: accent }} />
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-5" style={{ backgroundColor: accent }} />
        </>
      )}

      {/* Header: Logo + Institution Name */}
      <div
        className={`relative z-10 flex items-center gap-2 pt-0.5 px-1 ${
          logoPos === 'right' ? 'flex-row-reverse' : ''
        }`}
      >
        <div
          className={`flex items-center justify-center bg-white border border-[#E2E8F0] shadow-sm shrink-0 overflow-hidden ${
            logoShape === 'round' ? 'rounded-full' : 'rounded-lg'
          }`}
          style={{ width: `${logoSize}px`, height: `${logoSize}px` }}
        >
          {logo ? (
            <img src={logo} alt="Logo" className="h-full w-full object-cover" />
          ) : (
            <GraduationCap className="h-4 w-4" style={{ color: accent }} />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p
            className={`font-extrabold leading-tight break-words ${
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
              className={`mt-0.5 text-[7.5px] font-bold leading-tight break-words ${
                subOrgAlign === 'center' ? 'text-center' : 'text-left'
              } ${layout === 'Classic Banner' || layout === 'Curved Wave' ? 'text-white/90' : 'text-[#64748B]'}`}
            >
              {subOrg}
            </p>
          )}
        </div>
      </div>

      {/* Body: Photo + Details */}
      <div className={`relative z-10 flex ${isHorizontal ? 'flex-row items-center gap-3 px-1' : 'flex-col items-center'}`}>
        <div
          className={`overflow-hidden rounded-md border-2 bg-[#F8FAFC] flex items-center justify-center shrink-0 ${
            isHorizontal ? 'h-16 w-14' : 'h-20 w-16'
          }`}
          style={{ borderColor: accent }}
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
            {(isHorizontal ? detailRows.slice(1, 5) : detailRows.slice(1, 7)).map(([label, val]) => (
              <div key={label} className="flex justify-between gap-2 px-1">
                <span className="text-[#64748B] shrink-0">{label}:</span>
                <span className="font-semibold truncate">{val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Signature above footer */}
      {signature && (
        <div className="relative z-10 flex flex-col items-end px-2 -mb-1">
          <img src={signature} alt="Signature" className="h-6 w-16 object-contain" />
          <span className="text-[6.5px] font-semibold text-[#64748B] leading-none">
            Authorized Signatory
          </span>
        </div>
      )}

      {/* Footer: Barcode / Address */}
      <div className="relative z-10 flex items-center justify-between px-1 pt-0.5">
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
