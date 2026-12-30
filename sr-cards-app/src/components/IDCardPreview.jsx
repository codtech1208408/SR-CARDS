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
  const logoPos = template?.logoPos || 'left';
  const logoSize = template?.logoSize || 30;
  const orgAlign = template?.orgAlign || 'left';
  const subOrgAlign = template?.subOrgAlign || 'left';
  const orgFontSize = `${template?.orgFontSize || 8}px`;
  const subOrgFontSize = `${template?.subOrgFontSize || 7}px`;

  const tplNum = template?.id?.startsWith('tpl-') ? Number(template.id.slice(4)) : 0;
  if (tplNum >= 22 && tplNum <= 35 && !compact && side !== 'back' && template?.cardImage) {
    const isHoriz = (template?.orientation || 'Horizontal') === 'Horizontal';
    const tplPrimary = template?.accent || template?.accentColor || '#15803D';
    const photo = cardData?.photo || null;
    const name = cardData?.fullName || 'Student / Member Name';
    const logo = template?.logo || null;
    const org = cardData?.organization || (template?.orgName && template.orgName !== 'Enter Institution Name' ? template.orgName : '');
    const signature = cardData?.signature || template?.signature || null;
    const signatureLabel = template?.signatureLabel || 'Authorized Signatory';
    const subOrg = template?.subOrg || '';
    const showBarcode = template?.showBarcode !== false;
    const bodyFont = template?.bodyFontFamily || template?.fontFamily || 'Inter, sans-serif';
    const headerFont = template?.headerFontFamily || template?.fontFamily || 'Inter, sans-serif';
    const tplEnabled = template?.enabledFields || ['father', 'classOrDesig', 'section', 'phone', 'academicYear', 'idNumber'];
    const tplCustom = (template?.customFields || []).map((cf) => [cf.key, cf.name || cf.label, cardData?.[cf.key] || '—']);
    const tplRows = [
      ['father', 'Father', cardData?.father || '—'],
      ['classOrDesig', 'Class / Desig.', cardData?.classOrDesig || '—'],
      ['section', 'Section', cardData?.section || '—'],
      ['idNumber', 'ID / Roll No.', cardData?.idNumber || '—'],
      ['phone', 'Contact No.', cardData?.phone || '—'],
      ['bloodGroup', 'Blood Group', cardData?.bloodGroup || '—'],
      ...tplCustom,
    ]
      .filter(([key]) => tplEnabled.includes(key))
      .map(([, label, val]) => [label, val]);

    return (
      <div
        className={`relative mx-auto overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-md select-none flex flex-col ${
          isHoriz ? 'w-[300px] h-[190px]' : 'w-[216px] h-[342px]'
        }`}
        style={{ fontFamily: bodyFont, ...(tplNum === 31 ? { borderColor: tplPrimary, borderWidth: '2px' } : {}) }}
      >
        {/* Per-template Exact SVG Header & Footer Shape (zero baked-in text) */}
        {[28, 29, 30, 31, 32, 33, 34, 35].includes(tplNum) && (
          <>
            <svg viewBox={isHoriz ? '0 0 300 68' : '0 0 216 90'} className={`absolute top-0 left-0 w-full pointer-events-none ${isHoriz ? 'h-[68px]' : 'h-[90px]'}`}>
              <defs>
                <linearGradient id={`waveTop-${tplNum}`} x1="0" y1="0" x2="1" y2="0.6">
                  {tplNum === 29 || tplNum === 30 ? (
                    <>
                      <stop offset="0%" stopColor={tplPrimary} />
                      <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.65" />
                      <stop offset="72%" stopColor={tplPrimary} stopOpacity="0.78" />
                      <stop offset="100%" stopColor={tplPrimary} />
                    </>
                  ) : (
                    <>
                      <stop offset="0%" stopColor={tplPrimary} />
                      <stop offset="65%" stopColor={tplPrimary} stopOpacity="0.88" />
                      <stop offset="100%" stopColor={tplPrimary} stopOpacity="0.72" />
                    </>
                  )}
                </linearGradient>
              </defs>
              {isHoriz ? (
                <>
                  <path d="M0,0 H300 V46 Q210,64 120,46 T0,54 Z" fill={`url(#waveTop-${tplNum})`} />
                  {tplNum === 28 && (
                    <path d="M0,46 Q90,32 190,46 T300,34 V44 Q190,56 90,42 T0,54 Z" fill={tplPrimary} style={{ filter: 'brightness(0.75) saturate(1.25)' }} opacity="0.9" />
                  )}
                  {(tplNum === 29 || tplNum === 30) && (
                    <path d="M0,48 Q90,34 190,48 T300,32 V44 Q190,56 90,42 T0,54 Z" fill={tplPrimary} style={{ filter: 'brightness(0.55)' }} opacity="0.92" />
                  )}
                  <path d="M0,54 Q90,38 190,54 T300,46 V52 Q190,62 90,46 T0,60 Z" fill={tplPrimary} opacity="0.35" />
                </>
              ) : (
                <>
                  <path d="M0,0 H216 V62 Q140,82 70,62 T0,72 Z" fill={`url(#waveTop-${tplNum})`} />
                  {tplNum === 28 && (
                    <path d="M0,64 Q70,48 140,64 T216,50 V60 Q140,74 70,58 T0,72 Z" fill={tplPrimary} style={{ filter: 'brightness(0.75) saturate(1.25)' }} opacity="0.9" />
                  )}
                  {(tplNum === 29 || tplNum === 30) && (
                    <path d="M0,66 Q70,50 140,66 T216,48 V60 Q140,74 70,58 T0,72 Z" fill={tplPrimary} style={{ filter: 'brightness(0.55)' }} opacity="0.92" />
                  )}
                  <path d="M0,72 Q70,54 140,72 T216,62 V68 Q140,80 70,62 T0,78 Z" fill={tplPrimary} opacity="0.35" />
                </>
              )}
            </svg>
            <svg viewBox={isHoriz ? '0 0 300 32' : '0 0 216 42'} className={`absolute bottom-0 left-0 w-full pointer-events-none ${isHoriz ? 'h-[32px]' : 'h-[42px]'}`}>
              {isHoriz ? (
                <>
                  <path d="M0,18 Q90,30 190,14 T300,4 V32 H0 Z" fill={tplPrimary} style={tplNum === 28 ? { filter: 'brightness(0.75) saturate(1.25)' } : undefined} opacity={tplNum === 28 ? '0.9' : '0.45'} />
                  <path d="M0,22 Q85,32 185,18 T300,10 V32 H0 Z" fill={tplPrimary} style={tplNum === 29 || tplNum === 30 ? { filter: 'brightness(0.55)' } : undefined} />
                </>
              ) : (
                <>
                  <path d="M0,28 Q80,34 150,16 T216,8 V42 H0 Z" fill={tplPrimary} style={tplNum === 28 ? { filter: 'brightness(0.75) saturate(1.25)' } : undefined} opacity={tplNum === 28 ? '0.9' : '0.45'} />
                  <path d="M0,22 Q75,34 145,18 T216,14 V42 H0 Z" fill={tplPrimary} style={tplNum === 29 || tplNum === 30 ? { filter: 'brightness(0.55)' } : undefined} />
                </>
              )}
            </svg>
          </>
        )}
        {[24, 25].includes(tplNum) && (
          <>
            <div className="absolute top-0 left-0 h-2.5 w-3/4 z-10 pointer-events-none" style={{ backgroundColor: tplPrimary }} />
            <div className="absolute top-0 left-0 w-2.5 h-1/2 z-10 pointer-events-none" style={{ backgroundColor: tplPrimary }} />
            <div className="absolute bottom-0 right-0 h-2.5 w-3/4 z-10 pointer-events-none" style={{ backgroundColor: tplPrimary }} />
            <div className="absolute bottom-0 right-0 w-2.5 h-1/2 z-10 pointer-events-none" style={{ backgroundColor: tplPrimary }} />
          </>
        )}
        {tplNum === 27 && (
          <>
            <div className="absolute top-0 left-0 right-0 z-10 pointer-events-none">
              <div className={isHoriz ? 'h-[38px]' : 'h-[48px]'} style={{ backgroundColor: tplPrimary }} />
              <div className="h-[4px]" style={{ backgroundColor: tplPrimary, opacity: 0.65 }} />
              <div className="h-[4px]" style={{ backgroundColor: tplPrimary, opacity: 0.3 }} />
            </div>
            <div className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none">
              <div className="h-[4px]" style={{ backgroundColor: tplPrimary, opacity: 0.3 }} />
              <div className="h-[4px]" style={{ backgroundColor: tplPrimary, opacity: 0.65 }} />
              <div className={isHoriz ? 'h-[14px]' : 'h-[20px]'} style={{ backgroundColor: tplPrimary }} />
            </div>
          </>
        )}
        {[23, 26].includes(tplNum) && (
          <>
            <div className={`absolute top-0 left-0 right-0 z-10 pointer-events-none ${isHoriz ? 'h-[40px]' : 'h-[50px]'}`} style={{ backgroundColor: tplPrimary }} />
            <div className={`absolute bottom-0 left-0 right-0 z-10 pointer-events-none ${isHoriz ? 'h-[18px]' : 'h-[24px]'}`} style={{ backgroundColor: tplPrimary }} />
          </>
        )}
        {tplNum === 22 && (
          <>
            <div
              className={`absolute top-0 left-0 right-0 z-10 pointer-events-none bg-white border-b-[2px] ${isHoriz ? 'h-[40px]' : 'h-[50px]'}`}
              style={{ borderColor: tplPrimary }}
            />
            <div
              className={`absolute bottom-0 left-0 right-0 z-10 pointer-events-none border-t-[2px] ${isHoriz ? 'h-[28px]' : 'h-[32px]'}`}
              style={{ backgroundColor: tplPrimary, borderColor: tplPrimary }}
            >
              {showBarcode && (
                <div className="absolute right-0 bottom-0 top-[2px] bg-white rounded-tl-full pl-4 pr-2.5 flex items-center justify-center">
                  <div className="flex gap-[1.5px] h-4">
                    {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 2].map((w, i) => (
                      <div key={i} className="bg-[#111827] h-full" style={{ width: `${w}px` }} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </>
        )}

        {tplNum === 23 && (
          <svg
            viewBox="0 0 120 120"
            className={`absolute left-1/2 -translate-x-1/2 w-24 h-24 pointer-events-none opacity-[0.35] ${
              isHoriz ? 'top-1/2 -translate-y-1/2' : 'top-[58%]'
            }`}
          >
            {/* Outer left */}
            <circle cx="24" cy="40" r="5" fill="#93C5FD" />
            <path d="M18,48 Q24,46 30,48 L29,82 Q24,86 19,82 Z" fill="#93C5FD" />
            {/* Inner left */}
            <circle cx="42" cy="30" r="6" fill="#93C5FD" />
            <path d="M35,39 Q42,37 49,39 L48,88 Q42,93 36,88 Z" fill="#93C5FD" />
            {/* Center */}
            <circle cx="60" cy="20" r="7" fill="#93C5FD" />
            <path d="M52,30 Q60,28 68,30 L66,95 Q60,101 54,95 Z" fill="#93C5FD" />
            {/* Inner right */}
            <circle cx="78" cy="30" r="6" fill="#93C5FD" />
            <path d="M71,39 Q78,37 85,39 L84,88 Q78,93 72,88 Z" fill="#93C5FD" />
            {/* Outer right */}
            <circle cx="96" cy="40" r="5" fill="#93C5FD" />
            <path d="M90,48 Q96,46 102,48 L101,82 Q96,86 91,82 Z" fill="#93C5FD" />
          </svg>
        )}
        {[29, 30, 35].includes(tplNum) && (
          <svg
            viewBox="0 0 120 120"
            className={`absolute pointer-events-none opacity-[0.16] ${
              isHoriz ? 'right-4 top-1/2 -translate-y-1/2 w-20 h-20' : 'right-3 bottom-12 w-24 h-24'
            }`}
          >
            <polygon points="60,8 64,19 76,19 66,26 70,37 60,30 50,37 54,26 44,19 56,19" fill={tplPrimary} />
            <circle cx="60" cy="45" r="8" fill={tplPrimary} />
            <path d="M60,55 C45,45 25,45 15,55 L15,102 C30,94 45,94 60,104 C75,94 90,94 105,102 L105,55 C95,45 75,45 60,55 Z" fill={tplPrimary} />
          </svg>
        )}
        {[33, 34].includes(tplNum) && (
          <svg
            viewBox="0 0 120 120"
            className={`absolute pointer-events-none opacity-[0.16] ${
              isHoriz ? 'right-4 top-1/2 -translate-y-1/2 w-20 h-20' : 'right-3 bottom-12 w-24 h-24'
            }`}
          >
            <path d="M35,55 A25,25 0 0,1 85,55 Z" fill={tplPrimary} />
            {[0, 30, 60, 90, 120, 150, 180].map((deg) => (
              <line
                key={deg}
                x1="60"
                y1="55"
                x2={60 + 42 * Math.cos((-deg * Math.PI) / 180)}
                y2={55 + 42 * Math.sin((-deg * Math.PI) / 180)}
                stroke={tplPrimary}
                strokeWidth="3"
                strokeLinecap="round"
              />
            ))}
            <path d="M60,62 C45,54 25,54 15,62 L15,100 C30,93 45,93 60,102 C75,93 90,93 105,100 L105,62 C95,54 75,54 60,62 Z" fill={tplPrimary} />
          </svg>
        )}

        {/* Header Content */}
        <div
          className={`relative z-10 shrink-0 flex items-center gap-1.5 px-3 ${isHoriz ? 'h-[40px]' : 'h-[50px]'} ${
            logoPos === 'right' ? 'flex-row-reverse' : ''
          }`}
          style={{ fontFamily: headerFont }}
        >
          {logo ? (
            <img src={logo} alt="Logo" className="object-contain shrink-0" style={{ width: `${logoSize}px`, height: `${logoSize}px` }} />
          ) : (
            <div className="shrink-0" style={{ width: `${logoSize}px`, height: `${logoSize}px` }} />
          )}
          <div className="min-w-0 flex-1">
            {org && <p className={`font-extrabold ${[22, 24, 25, 28, 29, 30].includes(tplNum) ? '' : 'text-white drop-shadow'} leading-tight truncate ${orgAlign === 'center' ? 'text-center' : 'text-left'}`} style={{ fontSize: orgFontSize, ...([22, 24, 25].includes(tplNum) ? { color: tplPrimary } : [28, 29, 30].includes(tplNum) ? { color: tplPrimary, filter: 'brightness(0.42)' } : {}) }}>{org}</p>}
            {subOrg && <p className={`font-semibold ${[22, 24, 25, 28, 29, 30].includes(tplNum) ? '' : 'text-white/90 drop-shadow'} leading-tight truncate ${subOrgAlign === 'center' ? 'text-center' : 'text-left'}`} style={{ fontSize: subOrgFontSize, ...([22, 24, 25].includes(tplNum) ? { color: '#475569' } : [28, 29, 30].includes(tplNum) ? { color: tplPrimary, filter: 'brightness(0.5)' } : {}) }}>{subOrg}</p>}
          </div>
        </div>
        {isHoriz ? (
          <div className="relative z-10 flex-1 flex gap-3 px-3.5 pt-5 pb-1 items-start overflow-hidden">
            <div className="w-[58px] h-[70px] rounded border-[1.5px] bg-[#F8FAFC] overflow-hidden flex items-center justify-center shrink-0" style={{ borderColor: tplPrimary }}>
              {photo ? <img src={photo} alt={name} className="h-full w-full object-cover" /> : <span className="text-[8px] font-bold text-[#64748B]">Photo</span>}
            </div>
            <div className="flex-1 min-w-0 pr-3">
              {(tplNum === 29 || tplNum === 30) && (
                <div className="mb-1 flex justify-start">
                  <span
                    className="inline-block rounded-full px-2.5 py-[1.5px] text-[6.5px] font-extrabold tracking-wider text-white uppercase shadow-sm"
                    style={{ backgroundColor: tplPrimary }}
                  >
                    {tplNum === 30 ? 'STUDENT ID CARD' : 'IDENTITY CARD'}
                  </span>
                </div>
              )}
              {tplNum === 31 && (
                <div className="mb-1 flex items-center gap-1.5">
                  <div className="h-[1px] flex-1" style={{ backgroundColor: tplPrimary }} />
                  <span
                    className="inline-block rounded-full px-2.5 py-[1px] text-[6px] font-extrabold tracking-wider text-white uppercase"
                    style={{ backgroundColor: tplPrimary }}
                  >
                    IDENTITY CARD
                  </span>
                  <div className="h-[1px] flex-1" style={{ backgroundColor: tplPrimary }} />
                </div>
              )}
              <p
                className={`text-[9.5px] font-extrabold truncate ${tplNum === 31 ? 'inline-block rounded-full px-2.5 py-[1px] text-white mb-0.5' : ''}`}
                style={{
                  color: tplNum === 31 ? '#FFFFFF' : (template?.nameColor || tplPrimary),
                  ...(tplNum === 31 ? { backgroundColor: tplPrimary } : {}),
                }}
              >
                {name}
              </p>
              <div className="mt-0.5 space-y-[1.5px] text-[6.8px] leading-[1.1]" style={{ color: template?.textColor || '#0F172A' }}>
                {tplRows.slice(0, 6).map(([label, val]) => (
                  <div
                    key={label}
                    className={`grid grid-cols-[54px_6px_1fr] items-center ${tplNum === 28 ? 'border-b pb-[1px]' : ''}`}
                    style={tplNum === 28 ? { borderColor: tplPrimary } : undefined}
                  >
                    <span
                      className={`truncate font-semibold ${tplNum === 28 ? 'rounded-full px-1.5 py-[0.5px] text-[#111827] font-bold' : ''}`}
                      style={tplNum === 28 ? { backgroundColor: tplPrimary } : undefined}
                    >
                      {label}
                    </span>
                    <span className="pl-0.5">:</span>
                    <span className="truncate font-bold">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="relative z-10 flex-1 flex flex-col items-center px-4 pt-6">
            {tplNum === 31 && (
              <div className="mb-1.5 w-full flex items-center gap-1.5">
                <div className="h-[1px] flex-1" style={{ backgroundColor: tplPrimary }} />
                <span
                  className="inline-block rounded-full px-2.5 py-[1px] text-[6.5px] font-extrabold tracking-wider text-white uppercase"
                  style={{ backgroundColor: tplPrimary }}
                >
                  IDENTITY CARD
                </span>
                <div className="h-[1px] flex-1" style={{ backgroundColor: tplPrimary }} />
              </div>
            )}
            <div className="w-[74px] h-[88px] rounded border-[1.5px] bg-[#F8FAFC] overflow-hidden flex items-center justify-center shrink-0" style={{ borderColor: tplPrimary }}>
              {photo ? <img src={photo} alt={name} className="h-full w-full object-cover" /> : <span className="text-[9px] font-bold text-[#64748B]">Photo</span>}
            </div>
            <div className="mt-2 w-full">
              {(tplNum === 29 || tplNum === 30) && (
                <div className="mb-1 flex justify-center">
                  <span
                    className="inline-block rounded-full px-3 py-[1.5px] text-[7px] font-extrabold tracking-wider text-white uppercase shadow-sm"
                    style={{ backgroundColor: tplPrimary }}
                  >
                    {tplNum === 30 ? 'STUDENT ID CARD' : 'IDENTITY CARD'}
                  </span>
                </div>
              )}
              <p
                className={`text-[10px] font-extrabold text-center truncate ${tplNum === 31 ? 'mx-auto w-fit rounded-full px-4 py-[1.5px] text-white' : ''}`}
                style={{
                  color: tplNum === 31 ? '#FFFFFF' : (template?.nameColor || tplPrimary),
                  ...(tplNum === 31 ? { backgroundColor: tplPrimary } : {}),
                }}
              >
                {name}
              </p>
              <div className="mt-1 space-y-[2px] text-[7.2px] leading-[1.15]" style={{ color: template?.textColor || '#0F172A' }}>
                {tplRows.slice(0, 7).map(([label, val]) => (
                  <div
                    key={label}
                    className={`grid grid-cols-[58px_6px_1fr] items-center ${tplNum === 28 ? 'border-b pb-[1px]' : ''}`}
                    style={tplNum === 28 ? { borderColor: tplPrimary } : undefined}
                  >
                    <span
                      className={`truncate font-semibold ${tplNum === 28 ? 'rounded-full px-1.5 py-[0.5px] text-[#111827] font-bold' : ''}`}
                      style={tplNum === 28 ? { backgroundColor: tplPrimary } : undefined}
                    >
                      {label}
                    </span>
                    <span className="pl-0.5">:</span>
                    <span className="truncate font-bold">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        {tplEnabled.includes('academicYear') && (
          <div
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 text-[8px] font-extrabold tracking-widest select-none"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', color: tplPrimary }}
          >
            {cardData?.academicYear || '2026-27'}
          </div>
        )}
        {(showBarcode && tplNum !== 22 || signature) && (
          <div className={`relative z-10 shrink-0 flex items-end justify-between px-3 ${isHoriz ? 'pb-2.5' : 'pb-4'}`}>
            {showBarcode && tplNum !== 22 ? (
              <div className="flex gap-[1.5px] h-3 bg-white/95 px-1.5 py-[1px] rounded">
                {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 2].map((w, i) => (
                  <div key={i} className="bg-[#111827] h-full" style={{ width: `${w}px` }} />
                ))}
              </div>
            ) : <div />}
            {signature && (
              <div className="flex flex-col items-center gap-0.5">
                <img src={signature} alt="Signature" className={`${isHoriz ? 'h-3.5' : 'h-4'} w-11 object-contain`} />
                <span className="text-[5.5px] font-bold text-[#334155] leading-none">{signatureLabel}</span>
              </div>
            )}
          </div>
        )}
        {/* Clean Glossy Footer */}
        <div
          className={`relative z-10 shrink-0 flex items-center justify-center px-2 ${isHoriz ? 'h-[16px]' : 'h-[22px]'}`}
          style={{ backgroundColor: tplNum === 22 ? 'transparent' : tplPrimary }}
        >
          {(tplEnabled.includes('address') || cardData?.address) && (
            <p className={`text-center text-[6px] font-semibold text-white leading-[1.15] ${isHoriz ? 'truncate' : 'line-clamp-2 break-words'}`}>
              {cardData?.address || 'Residential Address'}
            </p>
          )}
        </div>
      </div>
    );
  }

  if (template?.id === 'tpl-21' && !compact) {
    const isHoriz = (template?.orientation || 'Vertical') === 'Horizontal';
    const photo = cardData?.photo || null;
    const name = cardData?.fullName || 'Student / Member Name';
    const logo = template?.logo || null;
    const org = cardData?.organization || (template?.orgName && template.orgName !== 'Enter Institution Name' ? template.orgName : '');
    const subOrg = template?.subOrg || '';
    const signature = cardData?.signature || template?.signature || null;
    const signatureLabel = template?.signatureLabel || 'Authorized Signatory';
    const showBarcode = template?.showBarcode !== false;
    const bodyFont = template?.bodyFontFamily || template?.fontFamily || 'Inter, sans-serif';
    const headerFont = template?.headerFontFamily || template?.fontFamily || 'Inter, sans-serif';
    const tplPrimary = template?.accent || template?.accentColor || '#004080';
    const tplText = template?.textColor || '#C8102E';
    const tplEnabled = template?.enabledFields || ['father', 'classOrDesig', 'section', 'phone', 'academicYear', 'idNumber'];
    const tplCustom = (template?.customFields || []).map((cf) => [cf.key, cf.name || cf.label, cardData?.[cf.key] || '—']);
    const tplRows = [
      ['father', 'Father', cardData?.father || '—'],
      ['classOrDesig', 'Class / Desig.', cardData?.classOrDesig || '—'],
      ['section', 'Section', cardData?.section || '—'],
      ['idNumber', 'ID / Roll No.', cardData?.idNumber || '—'],
      ['phone', 'Cell No.', cardData?.phone || '—'],
      ['bloodGroup', 'Blood Group', cardData?.bloodGroup || '—'],
      ...tplCustom,
    ]
      .filter(([key]) => tplEnabled.includes(key))
      .map(([, label, val]) => [label, val]);

    return (
      <div
        className={`relative mx-auto overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-md select-none flex flex-col ${
          isHoriz ? 'w-[300px] h-[190px]' : 'w-[216px] h-[342px]'
        }`}
        style={{ fontFamily: bodyFont, ...(tplNum === 31 ? { borderColor: tplPrimary, borderWidth: '2px' } : {}) }}
      >
        <div className="shrink-0">
          <div className={`${isHoriz ? 'h-[36px]' : 'h-[48px]'} px-3 flex items-center gap-2 ${logoPos === 'right' ? 'flex-row-reverse' : ''}`} style={{ backgroundColor: tplPrimary, fontFamily: headerFont }}>
            {logo ? (
              <img src={logo} alt="Logo" className="object-contain shrink-0" style={{ width: `${logoSize}px`, height: `${logoSize}px` }} />
            ) : (
              <div className="shrink-0" style={{ width: `${logoSize}px`, height: `${logoSize}px` }} />
            )}
            <div className="min-w-0 flex-1">
              {org && <p className={`font-extrabold text-white leading-tight truncate ${orgAlign === 'center' ? 'text-center' : 'text-left'}`} style={{ fontSize: orgFontSize }}>{org}</p>}
              {subOrg && <p className={`font-semibold text-white/90 leading-tight truncate ${subOrgAlign === 'center' ? 'text-center' : 'text-left'}`} style={{ fontSize: subOrgFontSize }}>{subOrg}</p>}
            </div>
          </div>
          <div className="h-[4px]" style={{ backgroundColor: tplPrimary, opacity: 0.65 }} />
          <div className="h-[4px]" style={{ backgroundColor: tplPrimary, opacity: 0.3 }} />
        </div>
        {isHoriz ? (
          <div className="flex-1 flex items-center gap-3 px-3.5 py-1.5">
            <div className="w-[62px] h-[76px] rounded border-[2px] border-[#002266] bg-[#BDE0FE] overflow-hidden flex items-center justify-center shrink-0">
              {photo ? <img src={photo} alt={name} className="h-full w-full object-cover" /> : <span className="text-[9px] font-bold text-[#1E3A8A]">Photo</span>}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[9px] font-extrabold tracking-wide text-[#7D0066]">IDENTITY CARD</p>
              <p className="text-[9.5px] font-extrabold truncate" style={{ color: template?.nameColor || '#C8102E' }}>{name}</p>
              <div className="mt-0.5 space-y-[1px] text-[6.8px] leading-[1.1] font-bold" style={{ color: tplText }}>
                {tplRows.slice(0, 6).map(([label, val]) => (
                  <div key={label} className="grid grid-cols-[54px_6px_1fr] items-baseline">
                    <span className="truncate">{label}</span>
                    <span>:</span>
                    <span className="truncate">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center px-4 pt-2 pb-1">
            <p className="text-[11px] font-extrabold tracking-wide text-[#7D0066]">IDENTITY CARD</p>
            <div className="mt-1.5 w-[76px] h-[92px] rounded border-[2px] border-[#002266] bg-[#BDE0FE] overflow-hidden flex items-center justify-center shrink-0">
              {photo ? <img src={photo} alt={name} className="h-full w-full object-cover" /> : <span className="text-[10px] font-bold text-[#1E3A8A]">Photo</span>}
            </div>
            <p className="mt-2 text-[10px] font-extrabold text-center truncate w-full" style={{ color: template?.nameColor || '#C8102E' }}>
              {name}
            </p>
            <div className="mt-1 w-full space-y-0.5 text-[7.5px] leading-[1.15] font-bold" style={{ color: tplText }}>
              {tplRows.slice(0, 7).map(([label, val]) => (
                <div key={label} className="grid grid-cols-[62px_8px_1fr] items-baseline">
                  <span className="truncate">{label}</span>
                  <span>:</span>
                  <span className="truncate">{val}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        {tplEnabled.includes('academicYear') && (
          <div
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 text-[8px] font-extrabold tracking-widest select-none"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', color: tplPrimary }}
          >
            {cardData?.academicYear || '2026-27'}
          </div>
        )}
        {(showBarcode && tplNum !== 22 || signature) && (
          <div className={`relative z-10 shrink-0 flex items-end justify-between px-3 ${isHoriz ? 'pb-2.5' : 'pb-4'}`}>
            {showBarcode && tplNum !== 22 ? (
              <div className="flex gap-[1.5px] h-3 bg-white/95 px-1.5 py-[1px] rounded">
                {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 2].map((w, i) => (
                  <div key={i} className="bg-[#111827] h-full" style={{ width: `${w}px` }} />
                ))}
              </div>
            ) : <div />}
            {signature && (
              <div className="flex flex-col items-center gap-0.5">
                <img src={signature} alt="Signature" className={`${isHoriz ? 'h-3.5' : 'h-4'} w-11 object-contain`} />
                <span className="text-[5.5px] font-bold text-[#334155] leading-none">{signatureLabel}</span>
              </div>
            )}
          </div>
        )}
        <div className="shrink-0">
          <div className="h-[4px]" style={{ backgroundColor: tplPrimary, opacity: 0.65 }} />
          <div className={`${isHoriz ? 'h-[14px]' : 'h-[22px]'} flex items-center justify-center px-2`} style={{ backgroundColor: tplPrimary }}>
            {(tplEnabled.includes('address') || cardData?.address) && (
              <p className={`text-center text-[6px] font-semibold text-white leading-[1.15] ${isHoriz ? 'truncate' : 'line-clamp-2 break-words'}`}>
                {cardData?.address || 'Residential Address'}
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }
  if (template?.id === 'tpl-20' && !compact) {
    const isHoriz = (template?.orientation || 'Vertical') === 'Horizontal';
    const tplPrimary = template?.accent || template?.accentColor || '#00CEB8';
    const tplText = template?.textColor || '#0F172A';
    const subOrg = template?.subOrg || '';
    const signature = cardData?.signature || template?.signature || null;
    const signatureLabel = template?.signatureLabel || 'Authorized Signatory';
    const showBarcode = template?.showBarcode !== false;
    const bodyFont = template?.bodyFontFamily || template?.fontFamily || 'Inter, sans-serif';
    const headerFont = template?.headerFontFamily || template?.fontFamily || 'Inter, sans-serif';
    const photo = cardData?.photo || null;
    const name = cardData?.fullName || 'Student / Member Name';
    const logo = template?.logo || null;
    const org = cardData?.organization || (template?.orgName && template.orgName !== 'Enter Institution Name' ? template.orgName : '');
    const tplEnabled = template?.enabledFields || ['father', 'classOrDesig', 'section', 'phone', 'academicYear', 'idNumber'];
    const tplCustom = (template?.customFields || []).map((cf) => [cf.key, cf.name || cf.label, cardData?.[cf.key] || '—']);
    const tplRows = [
      ['father', 'Father', cardData?.father || '—'],
      ['classOrDesig', 'Class / Desig.', cardData?.classOrDesig || '—'],
      ['section', 'Section', cardData?.section || '—'],
      ['idNumber', 'ID / Roll No.', cardData?.idNumber || '—'],
      ['phone', 'Contact No.', cardData?.phone || '—'],
      ['bloodGroup', 'Blood Group', cardData?.bloodGroup || '—'],
      ...tplCustom,
    ]
      .filter(([key]) => tplEnabled.includes(key))
      .map(([, label, val]) => [label, val]);

    return (
      <div
        className={`relative mx-auto overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-md select-none ${
          isHoriz ? 'w-[300px] h-[190px]' : 'w-[216px] h-[342px]'
        }`}
        style={{ fontFamily: bodyFont, ...(tplNum === 31 ? { borderColor: tplPrimary, borderWidth: '2px' } : {}) }}
      >
        {/* Exact Top Aqua Gradient Wave + Grey Border */}
        <svg
          viewBox={isHoriz ? '0 0 300 72' : '0 0 216 125'}
          className={`absolute top-0 left-0 w-full pointer-events-none ${isHoriz ? 'h-[72px]' : 'h-[125px]'}`}
        >
          <defs>
            <linearGradient id="aquaTop" x1="0" y1="0" x2="1" y2="0.3">
              <stop offset="0%" stopColor="#F8FAFC" />
              <stop offset="45%" stopColor={tplPrimary} stopOpacity="0.45" />
              <stop offset="100%" stopColor={tplPrimary} />
            </linearGradient>
          </defs>
          {isHoriz ? (
            <>
              <path d="M0,0 H300 V50 Q180,28 0,66 Z" fill="url(#aquaTop)" />
              <path d="M0,66 Q180,28 300,50" fill="none" stroke="#94A3B8" strokeWidth="2" />
            </>
          ) : (
            <>
              <path d="M0,0 H216 V92 Q130,52 0,118 Z" fill="url(#aquaTop)" />
              <path d="M0,118 Q130,52 216,92" fill="none" stroke="#94A3B8" strokeWidth="2.5" />
            </>
          )}
        </svg>

        {/* Optional Logo / Org in Header */}
        {(logo || org || subOrg) && (
          <div className={`relative z-10 flex items-center gap-1.5 px-3 pt-2.5 ${logoPos === 'right' ? 'flex-row-reverse' : ''}`} style={{ fontFamily: headerFont }}>
            {logo ? (
              <img src={logo} alt="Logo" className="object-contain shrink-0" style={{ width: `${logoSize}px`, height: `${logoSize}px` }} />
            ) : (
              <div className="shrink-0" style={{ width: `${logoSize}px`, height: `${logoSize}px` }} />
            )}
            <div className="min-w-0 flex-1">
              {org && <p className={`font-extrabold text-[#0F172A] leading-tight truncate ${orgAlign === 'center' ? 'text-center' : 'text-left'}`} style={{ fontSize: orgFontSize }}>{org}</p>}
              {subOrg && <p className={`font-semibold text-[#334155] leading-tight truncate ${subOrgAlign === 'center' ? 'text-center' : 'text-left'}`} style={{ fontSize: subOrgFontSize }}>{subOrg}</p>}
            </div>
          </div>
        )}

        {isHoriz ? (
          <div className={`relative z-10 flex gap-3 px-4 items-start ${logo || org || subOrg ? 'mt-[36px]' : 'mt-[68px]'}`}>
            <div className="w-[58px] h-[70px] border-[2px] border-[#001A8C] bg-[#BDE0FE] overflow-hidden flex items-center justify-center shrink-0">
              {photo ? <img src={photo} alt={name} className="h-full w-full object-cover" /> : <span className="text-[9px] font-bold text-[#1E3A8A]">Photo</span>}
            </div>
            <div className="flex-1 min-w-0 space-y-0.5 text-[7.2px] leading-[1.15]" style={{ color: tplText }}>
              <p className="text-[10px] font-extrabold truncate mb-0.5" style={{ color: template?.nameColor || '#001A8C' }}>
                {name}
              </p>
              {tplRows.slice(0, 6).map(([label, val]) => (
                <div key={label} className="grid grid-cols-[58px_6px_1fr] items-baseline">
                  <span className="text-[#475569] truncate">{label}</span>
                  <span className="text-[#475569] font-semibold">:</span>
                  <span className="font-semibold truncate">{val}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            {/* Centered Photo Box */}
            <div
              className={`relative z-10 mx-auto w-[78px] h-[94px] border-[2px] border-[#001A8C] bg-[#BDE0FE] overflow-hidden flex items-center justify-center ${
                logo || org ? 'mt-[66px]' : 'mt-[96px]'
              }`}
            >
              {photo ? (
                <img src={photo} alt={name} className="h-full w-full object-cover" />
              ) : (
                <span className="text-[10px] font-bold text-[#1E3A8A]">Photo</span>
              )}
            </div>

            {/* Name + Selected Fields (staying cleanly above bottom wave) */}
            <div className="relative z-10 mt-2.5 px-4 pb-11 space-y-0.5 text-[7.5px] leading-[1.15]" style={{ color: tplText }}>
              <p className="text-[10px] font-extrabold text-center truncate mb-1" style={{ color: template?.nameColor || '#001A8C' }}>
                {name}
              </p>
              {tplRows.slice(0, 7).map(([label, val]) => (
                <div key={label} className="grid grid-cols-[62px_8px_1fr] items-baseline">
                  <span className="text-[#475569] truncate">{label}</span>
                  <span className="text-[#475569] font-semibold">:</span>
                  <span className="font-semibold truncate">{val}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {tplEnabled.includes('academicYear') && (
          <div
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 text-[8px] font-extrabold tracking-widest select-none"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', color: tplPrimary }}
          >
            {cardData?.academicYear || '2026-27'}
          </div>
        )}
        {showBarcode && (
          <div className={`absolute ${isHoriz ? 'bottom-7' : 'bottom-10'} left-3 z-10 flex gap-[1.5px] h-3 bg-white/95 px-1.5 py-[1px] rounded`}>
            {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 2].map((w, i) => (
              <div key={i} className="bg-[#111827] h-full" style={{ width: `${w}px` }} />
            ))}
          </div>
        )}
        {signature && (
          <div className={`absolute ${isHoriz ? 'bottom-6' : 'bottom-9'} right-3 z-10 flex flex-col items-center`}>
            <img src={signature} alt="Signature" className="h-5 w-12 object-contain" />
            <span className="text-[5.5px] font-bold text-[#334155] leading-none">{signatureLabel}</span>
          </div>
        )}

        {/* Exact Bottom Aqua Wave */}
        <svg
          viewBox={isHoriz ? '0 0 300 28' : '0 0 216 42'}
          className={`absolute bottom-0 left-0 w-full pointer-events-none ${isHoriz ? 'h-[28px]' : 'h-[42px]'}`}
        >
          {isHoriz ? (
            <path d="M0,8 Q150,-4 300,8 V28 H0 Z" fill={tplPrimary} />
          ) : (
            <path d="M0,12 Q108,-6 216,12 V42 H0 Z" fill={tplPrimary} />
          )}
        </svg>
        {(tplEnabled.includes('address') || cardData?.address) && (
          <p className={`absolute bottom-1 left-2 right-2 z-10 text-center text-[6px] font-semibold text-white leading-[1.15] ${isHoriz ? 'truncate' : 'line-clamp-2 break-words'}`}>
            {cardData?.address || 'Residential Address'}
          </p>
        )}
      </div>
    );
  }
  const accent = template?.accent || template?.accentColor || template?.primaryColor || template?.headerColor || '#15803D';
  const lightAccent = isLightColor(accent);
  const contrastOnAccent = lightAccent ? '#111827' : '#FFFFFF';
  const accentTextOnWhite = lightAccent ? '#111827' : accent;
  const textColor = template?.textColor || '#172B20';
  const bgColor = template?.bgColor || '#FFFFFF';
  const fontFamily = template?.fontFamily || 'Inter, sans-serif';
  const headerFontFamily = template?.headerFontFamily || fontFamily;
  const bodyFontFamily = template?.bodyFontFamily || fontFamily;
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
  const logoShape = template?.logoShape || 'square';
  const photo = cardData?.photo || null;
  const signature = cardData?.signature || template?.signature || null;
  const signatureLabel = template?.signatureLabel || 'Authorized Signatory';
  const logo = template?.logo || null;

  const enabled = template?.enabledFields || ['father', 'classOrDesig', 'section', 'phone', 'academicYear', 'idNumber'];
  const customRows = (template?.customFields || []).map((cf) => [
    cf.key,
    cf.name || cf.label,
    cardData?.[cf.key] || '—',
  ]);
  const detailRows = [
    ['father', 'Father', cardData?.father || '—'],
    ['classOrDesig', 'Class / Desig.', cardData?.classOrDesig || '—'],
    ['section', 'Section', cardData?.section || '—'],
    ['idNumber', 'ID / Roll No.', cardData?.idNumber || '—'],
    ['phone', 'Contact No.', cardData?.phone || '—'],
    ['bloodGroup', 'Blood Group', cardData?.bloodGroup || '—'],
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
          <div
            className={`pointer-events-none absolute bottom-0 left-0 right-0 ${
              isHorizontal ? 'h-5' : 'h-7'
            }`}
            style={{ backgroundColor: accent }}
          />
        </>
      )}

      {/* Header: Logo + Institution Name (fixed height so body/photo/badge never move) */}
      <div
        className={`absolute top-0 left-0 right-0 z-10 flex items-center gap-2 px-3 overflow-hidden ${
          isHorizontal ? 'h-[62px]' : 'h-[80px]'
        } ${logoPos === 'right' ? 'flex-row-reverse' : ''}`}
        style={{ fontFamily: headerFontFamily }}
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

      {/* Vertical Academic Year on Right Edge (centered with Photo) */}
      {(!enabled || enabled.includes('academicYear')) && (
        <div
          className={`pointer-events-none absolute right-0.5 -translate-y-1/2 z-20 -rotate-90 origin-center text-[8px] font-extrabold tracking-wider whitespace-nowrap ${
            isHorizontal ? 'top-[52%]' : 'top-[46%]'
          }`}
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
          className={`overflow-hidden rounded-md border-2 bg-[#F8FAFC] flex items-center justify-center shrink-0 ${
            isHorizontal ? '-mt-4' : ''
          }`}
          style={{
            borderColor: accent,
            width: `${Math.round((template?.photoSize || (isHorizontal ? 76 : 104)) * 0.85)}px`,
            height: `${template?.photoSize || (isHorizontal ? 76 : 104)}px`,
          }}
        >
          {photo ? (
            <img src={photo} alt={name} className="h-full w-full object-cover" />
          ) : (
            <span className="text-[9px] font-bold text-[#94A3B8]">Photo</span>
          )}
        </div>

        <div
          className={`w-full lining-nums tabular-nums ${isHorizontal ? 'text-left -mt-0.5' : 'mt-1'}`}
          style={{ fontFamily: bodyFontFamily, fontVariantNumeric: 'lining-nums tabular-nums' }}
        >
          <p
            className={`font-extrabold leading-tight truncate ${
              isHorizontal ? 'pl-7 pr-1 text-left' : String(name).length > 22 ? 'px-1 text-left' : 'px-1 text-center'
            } ${
              String(name).length > 22
                ? 'text-[8.5px]'
                : String(name).length > 16
                ? 'text-[9.5px]'
                : 'text-[11px]'
            }`}
            style={{ color: template?.nameColor || accent }}
          >
            {name}
          </p>
          <div className={`mt-0.5 ${isHorizontal ? 'space-y-[1px] text-[7px] leading-[1.15]' : 'space-y-0 text-[6.8px] leading-[1.08]'}`}>
            {detailRows.slice(0, 8).map(([label, val]) => (
              <div key={label} className="grid grid-cols-[62px_8px_1fr] items-baseline px-1 text-left">
                <span className="text-[#64748B] truncate">{label}</span>
                <span className="text-[#64748B] font-semibold">:</span>
                <span
                  className={`font-semibold whitespace-nowrap leading-tight ${
                    String(val).length > 18 ? 'text-[5.5px]' : String(val).length > 14 ? 'text-[6px]' : ''
                  }`}
                >
                  {val}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Barcode above footer (left side) */}
      {showBarcode && (
        <div
          className={`absolute z-10 flex gap-[1.5px] bg-white/95 px-1.5 py-[1px] rounded ${
            isHorizontal ? 'h-3.5 bottom-[20px] left-[48px] -translate-x-1/2' : 'h-3 bottom-[22px] left-3'
          }`}
        >
          {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 2].map((w, i) => (
            <div key={i} className="bg-[#111827] h-full" style={{ width: `${w}px` }} />
          ))}
        </div>
      )}

      {/* Signature above footer (right side, centered label) */}
      {signature && (
        <div
          className={`absolute right-3 z-10 flex flex-col items-center ${
            isHorizontal ? 'bottom-[22px]' : 'bottom-[29px]'
          }`}
        >
          <img
            src={signature}
            alt="Signature"
            className={isHorizontal ? 'h-5 w-12 object-contain' : 'h-6 w-16 object-contain'}
          />
          <span className="mt-0.5 text-[6px] font-bold text-[#475569] leading-none">
            {signatureLabel}
          </span>
        </div>
      )}

      {/* Footer: Address (1 line on Horizontal, 2 lines on Vertical) */}
      <div
        className={`absolute left-0 right-0 z-10 flex items-center justify-center px-3 ${
          layout === 'Classic Banner' || layout === 'Curved Wave' ? 'bottom-0' : 'bottom-3'
        } ${isHorizontal ? 'h-[20px]' : 'h-[26px]'}`}
      >
        {(enabled.includes('address') || cardData?.address) && (
          <span
            className={`text-[7px] font-semibold text-center leading-tight ${
              isHorizontal ? 'truncate max-w-full' : 'line-clamp-2 break-words'
            } ${layout === 'Classic Banner' || layout === 'Curved Wave' ? 'text-white' : ''}`}
          >
            {cardData?.address || 'Residential Address'}
          </span>
        )}
      </div>
    </div>
  );
}
