import { useRef, useState, useEffect } from 'react';
import { GraduationCap } from 'lucide-react';
import { BarcodeSVG, QRMatrixSVG } from './BarcodeQR';

const FONT_MAP = {
  sans: '"Inter", ui-sans-serif, system-ui, sans-serif',
  clean: '"Plus Jakarta Sans", "Segoe UI", sans-serif',
  serif: 'Georgia, Cambria, "Times New Roman", serif',
  mono: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  poppins: '"Poppins", sans-serif',
  montserrat: '"Montserrat", sans-serif',
  roboto: '"Roboto", sans-serif',
  'open-sans': '"Open Sans", sans-serif',
  lato: '"Lato", sans-serif',
  nunito: '"Nunito", sans-serif',
  raleway: '"Raleway", sans-serif',
  'dm-sans': '"DM Sans", sans-serif',
  'work-sans': '"Work Sans", sans-serif',
  oswald: '"Oswald", sans-serif',
  'bebas-neue': '"Bebas Neue", sans-serif',
  anton: '"Anton", sans-serif',
  'archivo-black': '"Archivo Black", sans-serif',
  righteous: '"Righteous", sans-serif',
  cinzel: '"Cinzel", serif',
  playfair: '"Playfair Display", serif',
  merriweather: '"Merriweather", serif',
  lora: '"Lora", serif',
  'pt-serif': '"PT Serif", serif',
  'libre-baskerville': '"Libre Baskerville", serif',
  cormorant: '"Cormorant Garamond", serif',
  'dancing-script': '"Dancing Script", cursive',
  pacifico: '"Pacifico", cursive',
  'great-vibes': '"Great Vibes", cursive',
  caveat: '"Caveat", cursive',
  sacramento: '"Sacramento", cursive',
  'roboto-mono': '"Roboto Mono", monospace',
  'jetbrains-mono': '"JetBrains Mono", monospace',
  'space-mono': '"Space Mono", monospace',
  arial: 'Arial, Helvetica, sans-serif',
  calibri: 'Calibri, "Segoe UI", sans-serif',
  'times-new-roman': '"Times New Roman", Times, serif',
  cambria: 'Cambria, Georgia, serif',
  tahoma: 'Tahoma, Verdana, sans-serif',
  verdana: 'Verdana, Geneva, sans-serif',
  trebuchet: '"Trebuchet MS", Helvetica, sans-serif',
  'segoe-ui': '"Segoe UI", Tahoma, sans-serif',
  garamond: 'Garamond, "Times New Roman", serif',
  'century-gothic': '"Century Gothic", "Trebuchet MS", sans-serif',
  'arial-black': '"Arial Black", Impact, sans-serif',
  impact: 'Impact, "Arial Black", sans-serif',
  'comic-sans': '"Comic Sans MS", cursive, sans-serif',
  'book-antiqua': '"Book Antiqua", Palatino, serif',
  'courier-new': '"Courier New", Courier, monospace',
  consolas: 'Consolas, "Courier New", monospace',
};

const RADIUS_MAP = {
  sharp: '4px',
  rounded: '14px',
  pill: '22px',
};

/**
 * Interactive CR80 ID card canvas supporting Front & Back live preview,
 * drag-to-position offsets, snap-to-grid, safe/bleed guides, and custom styling.
 */
export default function CardCanvasRenderer({
  side = 'front',
  orientation = 'Horizontal',
  design,
  personData,
  visibleFields,
  institutionName,
  tagline,
  includeTagline,
  institutionAddress,
  logoPreview,
  signaturePreview,
  photoPreview,
  zoom = 1,
  showGuides = false,
  snapToGrid = false,
  onUpdateOffset,
  selectedElement,
  onSelectElement,
}) {
  const containerRef = useRef(null);
  const cardRef = useRef(null);
  const [dragging, setDragging] = useState(null);
  const [fitScale, setFitScale] = useState(1);

  const isVertical = orientation === 'Vertical';
  const baseWidth = isVertical ? 240 : 350;
  const baseHeight = isVertical ? 380 : 222;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateScale = () => {
      const avail = el.clientWidth;
      if (avail > 0) {
        setFitScale(Math.min(1, avail / baseWidth));
      }
    };
    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, [baseWidth]);

  const effectiveZoom = fitScale * zoom;

  const offsets = design.offsets || {};
  const locked = design.locked || {};

  const handlePointerDown = (e, elementKey) => {
    if (locked[elementKey] || !onUpdateOffset) return;
    e.stopPropagation();
    onSelectElement?.(elementKey);
    const current = offsets[elementKey] || { x: 0, y: 0 };
    setDragging({
      key: elementKey,
      startX: e.clientX,
      startY: e.clientY,
      origX: current.x,
      origY: current.y,
    });
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragging || !onUpdateOffset) return;
    let dx = (e.clientX - dragging.startX) / effectiveZoom;
    let dy = (e.clientY - dragging.startY) / effectiveZoom;
    let nx = dragging.origX + dx;
    let ny = dragging.origY + dy;
    if (snapToGrid) {
      nx = Math.round(nx / 6) * 6;
      ny = Math.round(ny / 6) * 6;
    }
    onUpdateOffset(dragging.key, { x: Math.round(nx), y: Math.round(ny) });
  };

  const handlePointerUp = () => {
    setDragging(null);
  };

  const getDragStyle = (key) => {
    const pos = offsets[key] || { x: 0, y: 0 };
    const isSel = selectedElement === key;
    return {
      transform: `translate(${pos.x}px, ${pos.y}px)`,
      cursor: locked[key] ? 'default' : 'grab',
      outline: isSel ? '1.5px dashed #15803D' : 'none',
      outlineOffset: '2px',
    };
  };

  const primary = design.primaryColor || '#14532D';
  const secondary = design.secondaryColor || '#15803D';
  const textColor = design.textColor || '#172B20';
  const fontFamily = FONT_MAP[design.fontFamily] || FONT_MAP.sans;
  const fontSizeBase = Number(design.fontSize || 11);
  const lineHeight = Number(design.lineHeight || 1.35);
  const letterSpacing = `${Number(design.letterSpacing || 0)}px`;

  const layoutStyle = design.layoutStyle || 'banner';
  const isLightHeader = layoutStyle === 'corner-frame' || layoutStyle === 'minimal-white';

  const headerBgStyle = isLightHeader
    ? { background: 'transparent', color: primary }
    : design.bgMode === 'solid'
    ? { background: primary, color: '#FFFFFF' }
    : { background: `linear-gradient(135deg, ${primary}, ${secondary})`, color: '#FFFFFF' };

  const cardBgStyle = {
    backgroundColor: design.cardBgColor || '#FFFFFF',
    borderRadius: RADIUS_MAP[design.cornerStyle] || '14px',
    border: `${design.borderWidth ?? 1}px solid ${design.borderColor || '#CBD5E1'}`,
    fontFamily,
    lineHeight,
    letterSpacing,
    width: `${baseWidth}px`,
    minHeight: `${baseHeight}px`,
  };

  const photoShapeClass =
    design.photoShape === 'circle'
      ? 'rounded-full'
      : design.photoShape === 'rectangle'
      ? 'rounded-none'
      : 'rounded-xl';

  const displayOrg = institutionName?.trim() || 'Enter Institution Name';
  const displayName = personData?.name?.trim() || 'Student / Member Name';
  const displayInitials =
    displayName
      .split(' ')
      .filter(Boolean)
      .map((w) => w[0])
      .slice(0, 2)
      .join('')
      .toUpperCase() || 'ID';

  const codeValue = `${personData?.rollNo || 'SR2026'}-${displayName}`;

  return (
    <div ref={containerRef} className="w-full flex justify-center overflow-x-auto py-1">
      <div
        style={{
          width: `${Math.round(baseWidth * effectiveZoom)}px`,
          minHeight: `${Math.round(baseHeight * effectiveZoom)}px`,
        }}
        className="flex justify-center shrink-0"
      >
        <div
          style={{
            transform: `scale(${effectiveZoom})`,
            transformOrigin: 'top center',
          }}
          className="transition-transform duration-150 select-none shrink-0"
        >
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        style={cardBgStyle}
        className="relative overflow-hidden shadow-lg flex flex-col justify-between"
      >
        {/* Corner L-Frame Accents (like Shakthi Public School style) */}
        {layoutStyle === 'corner-frame' && (
          <>
            <div
              className="pointer-events-none absolute top-0 left-0 h-5 w-1/2 z-0"
              style={{ backgroundColor: secondary }}
            />
            <div
              className="pointer-events-none absolute top-0 left-0 w-3.5 h-3/4 z-0"
              style={{ backgroundColor: secondary }}
            />
            <div
              className="pointer-events-none absolute bottom-0 right-0 h-5 w-1/2 z-0"
              style={{ backgroundColor: secondary }}
            />
            <div
              className="pointer-events-none absolute bottom-0 right-0 w-3.5 h-3/4 z-0"
              style={{ backgroundColor: secondary }}
            />
            <div
              className="pointer-events-none absolute inset-2.5 bg-white rounded-sm z-0"
            />
          </>
        )}

        {/* Optional Uploaded Background Image */}
        {design.bgImage && (
          <img
            src={design.bgImage}
            alt="Card background"
            style={{ opacity: Number(design.bgOpacity ?? 0.15) }}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />
        )}

        {/* Optional Decorative Pattern Overlay */}
        {design.showPattern && (
          <div
            className="pointer-events-none absolute inset-0 opacity-10"
            style={{
              backgroundImage: `radial-gradient(${primary} 1px, transparent 1px)`,
              backgroundSize: '12px 12px',
            }}
          />
        )}

        {/* Optional Safe-Area & Bleed Guides */}
        {showGuides && (
          <>
            <div className="pointer-events-none absolute inset-1.5 border border-dashed border-red-400/70 rounded-lg z-30" />
            <div className="pointer-events-none absolute inset-3 border border-dotted border-sky-500/70 rounded-md z-30" />
          </>
        )}

        {/* Optional Snap Grid */}
        {snapToGrid && (
          <div
            className="pointer-events-none absolute inset-0 opacity-15 z-20"
            style={{
              backgroundImage:
                'linear-gradient(to right, #94A3B8 1px, transparent 1px), linear-gradient(to bottom, #94A3B8 1px, transparent 1px)',
              backgroundSize: '12px 12px',
            }}
          />
        )}

        {side === 'front' ? (
          <>
            {/* FRONT HEADER */}
            <div
              style={{
                ...headerBgStyle,
                ...getDragStyle('header'),
                ...(layoutStyle === 'wave'
                  ? { borderBottomLeftRadius: '40% 14px', borderBottomRightRadius: '40% 14px' }
                  : {}),
                ...(layoutStyle === 'minimal-white'
                  ? { borderBottom: `2px solid ${secondary}` }
                  : {}),
              }}
              onPointerDown={(e) => handlePointerDown(e, 'header')}
              className={`relative z-10 px-3.5 py-2.5 ${
                isVertical ? 'text-center' : 'flex items-center gap-2.5'
              }`}
            >
              <div
                style={getDragStyle('logo')}
                onPointerDown={(e) => handlePointerDown(e, 'logo')}
                className={`${
                  isVertical ? 'mx-auto mb-1.5' : 'shrink-0'
                } h-9 w-9 rounded-lg ${
                  logoPreview
                    ? 'bg-transparent ring-1 ring-black/15'
                    : isLightHeader
                    ? 'bg-[#F0FDF4] border border-[#CBD5E1]'
                    : 'bg-white/20'
                } flex items-center justify-center overflow-hidden`}
              >
                {logoPreview ? (
                  <img
                    src={logoPreview}
                    alt="Logo"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <GraduationCap
                    className={`h-4 w-4 ${isLightHeader ? 'text-[#14532D]' : 'text-white'}`}
                  />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p
                  style={{
                    fontWeight: design.bold ? 800 : 700,
                    fontStyle: design.italic ? 'italic' : 'normal',
                    textDecoration: design.underline ? 'underline' : 'none',
                    textAlign: design.align || (isVertical ? 'center' : 'left'),
                    color: isLightHeader ? primary : '#FFFFFF',
                  }}
                  className="text-xs leading-tight break-words"
                >
                  {displayOrg}
                </p>
                {includeTagline && tagline?.trim() && (
                  <p
                    className="text-[9px] break-words mt-0.5"
                    style={{ color: isLightHeader ? '#334155' : 'rgba(255,255,255,0.88)' }}
                  >
                    {tagline}
                  </p>
                )}
                {institutionAddress?.trim() && (
                  <p
                    className="text-[8px] break-words mt-0.5"
                    style={{ color: isLightHeader ? '#475569' : 'rgba(255,255,255,0.82)' }}
                  >
                    {institutionAddress}
                  </p>
                )}
              </div>
            </div>

            {/* FRONT BODY */}
            <div
              className={`relative z-10 flex-1 p-3 ${
                isVertical ? 'flex flex-col items-center' : 'flex gap-3 items-start'
              }`}
            >
              {/* Photo + Signature */}
              <div
                style={getDragStyle('photo')}
                onPointerDown={(e) => handlePointerDown(e, 'photo')}
                className={`flex flex-col items-center gap-1.5 ${isVertical ? 'mb-2' : 'shrink-0'}`}
              >
                <div
                  className={`h-16 w-14 border-2 bg-[#F0FDF4] flex items-center justify-center overflow-hidden ${photoShapeClass}`}
                  style={{ borderColor: secondary }}
                >
                  {photoPreview ? (
                    <img
                      src={photoPreview}
                      alt="Portrait"
                      className={`h-full w-full ${
                        design.photoFit === 'contain' ? 'object-contain' : 'object-cover'
                      }`}
                    />
                  ) : (
                    <span className="text-sm font-extrabold" style={{ color: primary }}>
                      {displayInitials}
                    </span>
                  )}
                </div>

                {!isVertical && (
                  <div
                    style={getDragStyle('signature')}
                    onPointerDown={(e) => handlePointerDown(e, 'signature')}
                    className="text-center"
                  >
                    {signaturePreview ? (
                      <img
                        src={signaturePreview}
                        alt="Signature"
                        className="h-4 max-w-[56px] object-contain mx-auto"
                      />
                    ) : (
                      <span className="text-[8px] italic text-[#64748B]">Auth. Sign</span>
                    )}
                  </div>
                )}
              </div>

              {/* Dynamic Fields */}
              <div
                style={{
                  ...getDragStyle('fields'),
                  color: textColor,
                  fontSize: `${fontSizeBase}px`,
                  textAlign: design.align || 'left',
                }}
                onPointerDown={(e) => handlePointerDown(e, 'fields')}
                className="flex-1 min-w-0 w-full"
              >
                {personData?.showName !== false && (
                  <p
                    style={{
                      fontWeight: design.bold !== false ? 800 : 600,
                      fontStyle: design.italic ? 'italic' : 'normal',
                    }}
                    className={`truncate mb-1 ${isVertical ? 'text-center' : ''}`}
                  >
                    {displayName}
                  </p>
                )}

                {design.customText?.trim() && (
                  <p
                    className="text-[9px] font-bold uppercase tracking-wide mb-1"
                    style={{ color: secondary }}
                  >
                    {design.customText}
                  </p>
                )}

                <div className="space-y-0.5 text-[9.5px]">
                  {visibleFields
                    .filter((f) => f.key !== 'name')
                    .map((f) => (
                      <div key={f.key} className="flex justify-between items-start gap-2">
                        <span className="font-semibold text-[#64748B] shrink-0">{f.label}:</span>
                        <span className="font-semibold text-right break-words min-w-0">
                          {personData?.[f.key]?.trim() || '—'}
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            </div>

            {/* FRONT FOOTER */}
            <div
              style={{
                backgroundColor: `${primary}12`,
                borderTop: `1px solid ${primary}25`,
              }}
              className="relative z-10 px-3 py-1.5 flex items-center justify-between gap-2"
            >
              {design.codeType === 'qr' ? (
                <QRMatrixSVG value={codeValue} size={40} />
              ) : design.codeType === 'barcode' ? (
                <BarcodeSVG value={personData?.rollNo || 'SR2026'} height={22} className="max-w-[140px]" />
              ) : (
                <span className="text-[8.5px] font-bold" style={{ color: primary }}>
                  {design.footerBadge || 'IDENTITY CARD'}
                </span>
              )}

              <div className="text-right">
                {isVertical && signaturePreview ? (
                  <img
                    src={signaturePreview}
                    alt="Signature"
                    className="h-4 max-w-[56px] object-contain ml-auto"
                  />
                ) : (
                  <span className="text-[8.5px] font-bold" style={{ color: primary }}>
                    {personData?.academicYear?.trim() || '2026-27'}
                  </span>
                )}
              </div>
            </div>
          </>
        ) : (
          /* REVERSE / BACK SIDE PREVIEW */
          <div className="relative z-10 flex-1 flex flex-col justify-between text-[#172B20]">
            <div style={headerBgStyle} className="px-3.5 py-2 text-white text-center">
              <p className="text-[10px] font-extrabold uppercase tracking-wider leading-snug break-words">
                {displayOrg} — Instructions
              </p>
            </div>

            <div className="px-3.5 py-2 space-y-1.5 text-[9.5px] flex-1">
              {design.backOptions?.showOrgAddress !== false && (
                <div>
                  <p className="font-bold text-[8.5px] uppercase text-[#64748B]">
                    Organisation Address
                  </p>
                  <p className="font-medium">
                    {institutionAddress?.trim() || '123, Academy Road, Sector 10'}
                  </p>
                </div>
              )}

              {design.backOptions?.showEmergency !== false && (
                <div>
                  <p className="font-bold text-[8.5px] uppercase text-[#64748B]">
                    Emergency Contact
                  </p>
                  <p className="font-semibold">
                    {design.backOptions?.emergencyContact ||
                      personData?.phone ||
                      '+91 98765 43210'}
                  </p>
                </div>
              )}

              {design.backOptions?.showReturn !== false && (
                <p className="text-[8.5px] text-[#475569] leading-snug">
                  {design.backOptions?.returnText ||
                    'If found, please return this card to the issuing institution office.'}
                </p>
              )}

              {design.backOptions?.showTerms && (
                <p className="text-[8px] text-[#64748B] italic">
                  {design.backOptions?.termsText ||
                    'Non-transferable. Must be worn on campus at all times.'}
                </p>
              )}
            </div>

            <div className="px-3.5 py-2 border-t border-slate-200 flex items-end justify-between gap-2">
              {design.backOptions?.showQr !== false ? (
                <QRMatrixSVG value={codeValue} size={48} />
              ) : (
                <span className="text-[8px] font-bold" style={{ color: primary }}>
                  Valid: {personData?.academicYear || '2026-27'}
                </span>
              )}

              {design.backOptions?.showSignature !== false && (
                <div className="text-right">
                  {signaturePreview ? (
                    <img
                      src={signaturePreview}
                      alt="Authorised Signatory"
                      className="h-5 max-w-[68px] object-contain ml-auto"
                    />
                  ) : (
                    <p className="text-[8px] italic text-[#64748B]">Authorised Signatory</p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  </div>
  );
}
