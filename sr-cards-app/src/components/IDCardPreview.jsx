import { GraduationCap } from 'lucide-react';

function isLightColor(hex) {
  const tplNum = template?.id?.startsWith('tpl-') ? Number(template.id.slice(4)) : 0;
  if (tplNum >= 22 && tplNum <= 35 && !compact && template?.cardImage) {
    const isHoriz = (template?.orientation || 'Horizontal') === 'Horizontal';
    const photo = cardData?.photo || null;
    const name = cardData?.fullName || 'Student / Member Name';
    const logo = template?.logo || null;
    const org = cardData?.organization || (template?.orgName && template.orgName !== 'Enter Institution Name' ? template.orgName : '');
    const signature = cardData?.signature || template?.signature || null;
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
      >
        <img src={template.cardImage} alt={template.name} className="absolute inset-0 h-full w-full object-fill pointer-events-none" />
        {(logo || org) && (
          <div className="relative z-10 flex items-center gap-1.5 px-3 pt-2">
            {logo && <img src={logo} alt="Logo" className="h-6 w-6 object-contain rounded bg-white/90 p-0.5 shrink-0" />}
            {org && <p className="text-[9px] font-extrabold text-white drop-shadow leading-tight truncate">{org}</p>}
          </div>
        )}
        {isHoriz ? (
          <div className="relative z-10 flex gap-2.5 px-3.5 pt-6 items-start">
            <div className="w-[62px] h-[74px] rounded border border-black/20 bg-white/80 overflow-hidden flex items-center justify-center shrink-0">
              {photo ? <img src={photo} alt={name} className="h-full w-full object-cover" /> : <span className="text-[8px] font-bold text-[#64748B]">Photo</span>}
            </div>
            <div className="flex-1 min-w-0 bg-white/85 rounded-lg px-2 py-1">
              <p className="text-[9.5px] font-extrabold truncate" style={{ color: template?.nameColor || template?.accent || '#0F172A' }}>
                {name}
              </p>
              <div className="mt-0.5 space-y-[1px] text-[6.8px] leading-[1.1]" style={{ color: template?.textColor || '#0F172A' }}>
                {tplRows.slice(0, 6).map(([label, val]) => (
                  <div key={label} className="grid grid-cols-[54px_6px_1fr] items-baseline">
                    <span className="truncate font-semibold">{label}</span>
                    <span>:</span>
                    <span className="truncate font-bold">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="relative z-10 flex flex-col items-center px-4 pt-8">
            <div className="w-[74px] h-[88px] rounded border border-black/20 bg-white/80 overflow-hidden flex items-center justify-center shrink-0">
              {photo ? <img src={photo} alt={name} className="h-full w-full object-cover" /> : <span className="text-[9px] font-bold text-[#64748B]">Photo</span>}
            </div>
            <div className="mt-2 w-full bg-white/85 rounded-lg px-2.5 py-1.5">
              <p className="text-[9.5px] font-extrabold text-center truncate" style={{ color: template?.nameColor || template?.accent || '#0F172A' }}>
                {name}
              </p>
              <div className="mt-1 space-y-0.5 text-[7.2px] leading-[1.15]" style={{ color: template?.textColor || '#0F172A' }}>
                {tplRows.slice(0, 6).map(([label, val]) => (
                  <div key={label} className="grid grid-cols-[58px_6px_1fr] items-baseline">
                    <span className="truncate font-semibold">{label}</span>
                    <span>:</span>
                    <span className="truncate font-bold">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        {signature && (
          <img src={signature} alt="Signature" className="absolute bottom-5 right-3 z-10 h-5 w-12 object-contain" />
        )}
      </div>
    );
  }

  if (
    template?.id === 'tpl-21' &&
    !compact &&
    (template?.orientation || 'Vertical') === 'Vertical' &&
    (!template?.layout || template.layout === 'Classic Banner')
  ) {
    const photo = cardData?.photo || null;
    const name = cardData?.fullName || 'Student / Member Name';
    const logo = template?.logo || null;
    const org = cardData?.organization || (template?.orgName && template.orgName !== 'Enter Institution Name' ? template.orgName : '');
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
      <div className="relative mx-auto w-[216px] h-[342px] overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-md select-none flex flex-col">
        {/* Top Navy Header + Glossy Layered Stripes */}
        <div className="shrink-0">
          <div className="h-[46px] px-3 flex items-center gap-2" style={{ backgroundColor: tplPrimary }}>
            {logo && <img src={logo} alt="Logo" className="h-7 w-7 object-contain rounded bg-white p-0.5 shrink-0" />}
            {org && <p className="text-[9px] font-extrabold text-white leading-tight truncate">{org}</p>}
          </div>
          <div className="h-[5px] bg-[#2E86DE]" />
          <div className="h-[5px] bg-[#A3D2FA]" />
        </div>

        {/* Body */}
        <div className="flex-1 flex flex-col items-center px-4 pt-2 pb-1">
          <p className="text-[11px] font-extrabold tracking-wide text-[#7D0066]">IDENTITY CARD</p>
          <div className="mt-1.5 w-[76px] h-[92px] rounded border-[2px] border-[#002266] bg-[#BDE0FE] overflow-hidden flex items-center justify-center shrink-0">
            {photo ? (
              <img src={photo} alt={name} className="h-full w-full object-cover" />
            ) : (
              <span className="text-[10px] font-bold text-[#1E3A8A]">Photo</span>
            )}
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

        {/* Bottom Glossy Layered Stripes + Navy Footer */}
        <div className="shrink-0">
          <div className="h-[5px] bg-[#A3D2FA]" />
          <div className="h-[5px] bg-[#2E86DE]" />
          <div className="h-[16px]" style={{ backgroundColor: tplPrimary }} />
        </div>
      </div>
    );
  }

  if (!hex || typeof hex !== 'string') return false;
  const c = hex.replace('#', '');
  const tplNum = template?.id?.startsWith('tpl-') ? Number(template.id.slice(4)) : 0;
  if (tplNum >= 22 && tplNum <= 35 && !compact && template?.cardImage) {
    const isHoriz = (template?.orientation || 'Horizontal') === 'Horizontal';
    const photo = cardData?.photo || null;
    const name = cardData?.fullName || 'Student / Member Name';
    const logo = template?.logo || null;
    const org = cardData?.organization || (template?.orgName && template.orgName !== 'Enter Institution Name' ? template.orgName : '');
    const signature = cardData?.signature || template?.signature || null;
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
      >
        <img src={template.cardImage} alt={template.name} className="absolute inset-0 h-full w-full object-fill pointer-events-none" />
        {(logo || org) && (
          <div className="relative z-10 flex items-center gap-1.5 px-3 pt-2">
            {logo && <img src={logo} alt="Logo" className="h-6 w-6 object-contain rounded bg-white/90 p-0.5 shrink-0" />}
            {org && <p className="text-[9px] font-extrabold text-white drop-shadow leading-tight truncate">{org}</p>}
          </div>
        )}
        {isHoriz ? (
          <div className="relative z-10 flex gap-2.5 px-3.5 pt-6 items-start">
            <div className="w-[62px] h-[74px] rounded border border-black/20 bg-white/80 overflow-hidden flex items-center justify-center shrink-0">
              {photo ? <img src={photo} alt={name} className="h-full w-full object-cover" /> : <span className="text-[8px] font-bold text-[#64748B]">Photo</span>}
            </div>
            <div className="flex-1 min-w-0 bg-white/85 rounded-lg px-2 py-1">
              <p className="text-[9.5px] font-extrabold truncate" style={{ color: template?.nameColor || template?.accent || '#0F172A' }}>
                {name}
              </p>
              <div className="mt-0.5 space-y-[1px] text-[6.8px] leading-[1.1]" style={{ color: template?.textColor || '#0F172A' }}>
                {tplRows.slice(0, 6).map(([label, val]) => (
                  <div key={label} className="grid grid-cols-[54px_6px_1fr] items-baseline">
                    <span className="truncate font-semibold">{label}</span>
                    <span>:</span>
                    <span className="truncate font-bold">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="relative z-10 flex flex-col items-center px-4 pt-8">
            <div className="w-[74px] h-[88px] rounded border border-black/20 bg-white/80 overflow-hidden flex items-center justify-center shrink-0">
              {photo ? <img src={photo} alt={name} className="h-full w-full object-cover" /> : <span className="text-[9px] font-bold text-[#64748B]">Photo</span>}
            </div>
            <div className="mt-2 w-full bg-white/85 rounded-lg px-2.5 py-1.5">
              <p className="text-[9.5px] font-extrabold text-center truncate" style={{ color: template?.nameColor || template?.accent || '#0F172A' }}>
                {name}
              </p>
              <div className="mt-1 space-y-0.5 text-[7.2px] leading-[1.15]" style={{ color: template?.textColor || '#0F172A' }}>
                {tplRows.slice(0, 6).map(([label, val]) => (
                  <div key={label} className="grid grid-cols-[58px_6px_1fr] items-baseline">
                    <span className="truncate font-semibold">{label}</span>
                    <span>:</span>
                    <span className="truncate font-bold">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        {signature && (
          <img src={signature} alt="Signature" className="absolute bottom-5 right-3 z-10 h-5 w-12 object-contain" />
        )}
      </div>
    );
  }

  if (
    template?.id === 'tpl-21' &&
    !compact &&
    (template?.orientation || 'Vertical') === 'Vertical' &&
    (!template?.layout || template.layout === 'Classic Banner')
  ) {
    const photo = cardData?.photo || null;
    const name = cardData?.fullName || 'Student / Member Name';
    const logo = template?.logo || null;
    const org = cardData?.organization || (template?.orgName && template.orgName !== 'Enter Institution Name' ? template.orgName : '');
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
      <div className="relative mx-auto w-[216px] h-[342px] overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-md select-none flex flex-col">
        {/* Top Navy Header + Glossy Layered Stripes */}
        <div className="shrink-0">
          <div className="h-[46px] px-3 flex items-center gap-2" style={{ backgroundColor: tplPrimary }}>
            {logo && <img src={logo} alt="Logo" className="h-7 w-7 object-contain rounded bg-white p-0.5 shrink-0" />}
            {org && <p className="text-[9px] font-extrabold text-white leading-tight truncate">{org}</p>}
          </div>
          <div className="h-[5px] bg-[#2E86DE]" />
          <div className="h-[5px] bg-[#A3D2FA]" />
        </div>

        {/* Body */}
        <div className="flex-1 flex flex-col items-center px-4 pt-2 pb-1">
          <p className="text-[11px] font-extrabold tracking-wide text-[#7D0066]">IDENTITY CARD</p>
          <div className="mt-1.5 w-[76px] h-[92px] rounded border-[2px] border-[#002266] bg-[#BDE0FE] overflow-hidden flex items-center justify-center shrink-0">
            {photo ? (
              <img src={photo} alt={name} className="h-full w-full object-cover" />
            ) : (
              <span className="text-[10px] font-bold text-[#1E3A8A]">Photo</span>
            )}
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

        {/* Bottom Glossy Layered Stripes + Navy Footer */}
        <div className="shrink-0">
          <div className="h-[5px] bg-[#A3D2FA]" />
          <div className="h-[5px] bg-[#2E86DE]" />
          <div className="h-[16px]" style={{ backgroundColor: tplPrimary }} />
        </div>
      </div>
    );
  }

  if (c.length !== 6) return false;
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.72;
}

export default function IDCardPreview({ template, cardData, compact = false, side = 'front' }) {
  const tplNum = template?.id?.startsWith('tpl-') ? Number(template.id.slice(4)) : 0;
  if (tplNum >= 22 && tplNum <= 35 && !compact && template?.cardImage) {
    const isHoriz = (template?.orientation || 'Horizontal') === 'Horizontal';
    const photo = cardData?.photo || null;
    const name = cardData?.fullName || 'Student / Member Name';
    const logo = template?.logo || null;
    const org = cardData?.organization || (template?.orgName && template.orgName !== 'Enter Institution Name' ? template.orgName : '');
    const signature = cardData?.signature || template?.signature || null;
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
      >
        <img src={template.cardImage} alt={template.name} className="absolute inset-0 h-full w-full object-fill pointer-events-none" />
        {(logo || org) && (
          <div className="relative z-10 flex items-center gap-1.5 px-3 pt-2">
            {logo && <img src={logo} alt="Logo" className="h-6 w-6 object-contain rounded bg-white/90 p-0.5 shrink-0" />}
            {org && <p className="text-[9px] font-extrabold text-white drop-shadow leading-tight truncate">{org}</p>}
          </div>
        )}
        {isHoriz ? (
          <div className="relative z-10 flex gap-2.5 px-3.5 pt-6 items-start">
            <div className="w-[62px] h-[74px] rounded border border-black/20 bg-white/80 overflow-hidden flex items-center justify-center shrink-0">
              {photo ? <img src={photo} alt={name} className="h-full w-full object-cover" /> : <span className="text-[8px] font-bold text-[#64748B]">Photo</span>}
            </div>
            <div className="flex-1 min-w-0 bg-white/85 rounded-lg px-2 py-1">
              <p className="text-[9.5px] font-extrabold truncate" style={{ color: template?.nameColor || template?.accent || '#0F172A' }}>
                {name}
              </p>
              <div className="mt-0.5 space-y-[1px] text-[6.8px] leading-[1.1]" style={{ color: template?.textColor || '#0F172A' }}>
                {tplRows.slice(0, 6).map(([label, val]) => (
                  <div key={label} className="grid grid-cols-[54px_6px_1fr] items-baseline">
                    <span className="truncate font-semibold">{label}</span>
                    <span>:</span>
                    <span className="truncate font-bold">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="relative z-10 flex flex-col items-center px-4 pt-8">
            <div className="w-[74px] h-[88px] rounded border border-black/20 bg-white/80 overflow-hidden flex items-center justify-center shrink-0">
              {photo ? <img src={photo} alt={name} className="h-full w-full object-cover" /> : <span className="text-[9px] font-bold text-[#64748B]">Photo</span>}
            </div>
            <div className="mt-2 w-full bg-white/85 rounded-lg px-2.5 py-1.5">
              <p className="text-[9.5px] font-extrabold text-center truncate" style={{ color: template?.nameColor || template?.accent || '#0F172A' }}>
                {name}
              </p>
              <div className="mt-1 space-y-0.5 text-[7.2px] leading-[1.15]" style={{ color: template?.textColor || '#0F172A' }}>
                {tplRows.slice(0, 6).map(([label, val]) => (
                  <div key={label} className="grid grid-cols-[58px_6px_1fr] items-baseline">
                    <span className="truncate font-semibold">{label}</span>
                    <span>:</span>
                    <span className="truncate font-bold">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        {signature && (
          <img src={signature} alt="Signature" className="absolute bottom-5 right-3 z-10 h-5 w-12 object-contain" />
        )}
      </div>
    );
  }

  if (
    template?.id === 'tpl-21' &&
    !compact &&
    (template?.orientation || 'Vertical') === 'Vertical' &&
    (!template?.layout || template.layout === 'Classic Banner')
  ) {
    const photo = cardData?.photo || null;
    const name = cardData?.fullName || 'Student / Member Name';
    const logo = template?.logo || null;
    const org = cardData?.organization || (template?.orgName && template.orgName !== 'Enter Institution Name' ? template.orgName : '');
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
      <div className="relative mx-auto w-[216px] h-[342px] overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-md select-none flex flex-col">
        {/* Top Navy Header + Glossy Layered Stripes */}
        <div className="shrink-0">
          <div className="h-[46px] px-3 flex items-center gap-2" style={{ backgroundColor: tplPrimary }}>
            {logo && <img src={logo} alt="Logo" className="h-7 w-7 object-contain rounded bg-white p-0.5 shrink-0" />}
            {org && <p className="text-[9px] font-extrabold text-white leading-tight truncate">{org}</p>}
          </div>
          <div className="h-[5px] bg-[#2E86DE]" />
          <div className="h-[5px] bg-[#A3D2FA]" />
        </div>

        {/* Body */}
        <div className="flex-1 flex flex-col items-center px-4 pt-2 pb-1">
          <p className="text-[11px] font-extrabold tracking-wide text-[#7D0066]">IDENTITY CARD</p>
          <div className="mt-1.5 w-[76px] h-[92px] rounded border-[2px] border-[#002266] bg-[#BDE0FE] overflow-hidden flex items-center justify-center shrink-0">
            {photo ? (
              <img src={photo} alt={name} className="h-full w-full object-cover" />
            ) : (
              <span className="text-[10px] font-bold text-[#1E3A8A]">Photo</span>
            )}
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

        {/* Bottom Glossy Layered Stripes + Navy Footer */}
        <div className="shrink-0">
          <div className="h-[5px] bg-[#A3D2FA]" />
          <div className="h-[5px] bg-[#2E86DE]" />
          <div className="h-[16px]" style={{ backgroundColor: tplPrimary }} />
        </div>
      </div>
    );
  }

  if (
    template?.id === 'tpl-20' &&
    !compact &&
    (template?.orientation || 'Vertical') === 'Vertical' &&
    (!template?.layout || template.layout === 'Curved Wave')
  ) {
    const photo = cardData?.photo || null;
    const name = cardData?.fullName || 'Student / Member Name';
    const logo = template?.logo || null;
    const org = cardData?.organization || (template?.orgName && template.orgName !== 'Enter Institution Name' ? template.orgName : '');
    const tplPrimary = template?.accent || template?.accentColor || '#00CEB8';
    const tplText = template?.textColor || '#0F172A';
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
      <div className="relative mx-auto w-[216px] h-[342px] overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-md select-none">
        {/* Exact Top Aqua Gradient Wave + Grey Border */}
        <svg viewBox="0 0 216 125" className="absolute top-0 left-0 w-full h-[125px] pointer-events-none">
          <defs>
            <linearGradient id="aquaTop" x1="0" y1="0" x2="1" y2="0.3">
              <stop offset="0%" stopColor="#F8FAFC" />
              <stop offset="45%" stopColor={tplPrimary} stopOpacity="0.45" />
              <stop offset="100%" stopColor={tplPrimary} />
            </linearGradient>
          </defs>
          <path d="M0,0 H216 V92 Q130,52 0,118 Z" fill="url(#aquaTop)" />
          <path d="M0,118 Q130,52 216,92" fill="none" stroke="#94A3B8" strokeWidth="2.5" />
        </svg>

        {/* Optional Logo / Org in Header */}
        {(logo || org) && (
          <div className="relative z-10 flex items-center gap-1.5 px-3 pt-2.5">
            {logo && <img src={logo} alt="Logo" className="h-7 w-7 object-contain rounded" />}
            {org && <p className="text-[9px] font-extrabold text-[#0F172A] leading-tight truncate">{org}</p>}
          </div>
        )}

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

        {/* Exact Bottom Aqua Wave */}
        <svg viewBox="0 0 216 42" className="absolute bottom-0 left-0 w-full h-[42px] pointer-events-none">
          <path d="M0,12 Q108,-6 216,12 V42 H0 Z" fill={tplPrimary} />
        </svg>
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
  const tplNum = template?.id?.startsWith('tpl-') ? Number(template.id.slice(4)) : 0;
  if (tplNum >= 22 && tplNum <= 35 && !compact && template?.cardImage) {
    const isHoriz = (template?.orientation || 'Horizontal') === 'Horizontal';
    const photo = cardData?.photo || null;
    const name = cardData?.fullName || 'Student / Member Name';
    const logo = template?.logo || null;
    const org = cardData?.organization || (template?.orgName && template.orgName !== 'Enter Institution Name' ? template.orgName : '');
    const signature = cardData?.signature || template?.signature || null;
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
      >
        <img src={template.cardImage} alt={template.name} className="absolute inset-0 h-full w-full object-fill pointer-events-none" />
        {(logo || org) && (
          <div className="relative z-10 flex items-center gap-1.5 px-3 pt-2">
            {logo && <img src={logo} alt="Logo" className="h-6 w-6 object-contain rounded bg-white/90 p-0.5 shrink-0" />}
            {org && <p className="text-[9px] font-extrabold text-white drop-shadow leading-tight truncate">{org}</p>}
          </div>
        )}
        {isHoriz ? (
          <div className="relative z-10 flex gap-2.5 px-3.5 pt-6 items-start">
            <div className="w-[62px] h-[74px] rounded border border-black/20 bg-white/80 overflow-hidden flex items-center justify-center shrink-0">
              {photo ? <img src={photo} alt={name} className="h-full w-full object-cover" /> : <span className="text-[8px] font-bold text-[#64748B]">Photo</span>}
            </div>
            <div className="flex-1 min-w-0 bg-white/85 rounded-lg px-2 py-1">
              <p className="text-[9.5px] font-extrabold truncate" style={{ color: template?.nameColor || template?.accent || '#0F172A' }}>
                {name}
              </p>
              <div className="mt-0.5 space-y-[1px] text-[6.8px] leading-[1.1]" style={{ color: template?.textColor || '#0F172A' }}>
                {tplRows.slice(0, 6).map(([label, val]) => (
                  <div key={label} className="grid grid-cols-[54px_6px_1fr] items-baseline">
                    <span className="truncate font-semibold">{label}</span>
                    <span>:</span>
                    <span className="truncate font-bold">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="relative z-10 flex flex-col items-center px-4 pt-8">
            <div className="w-[74px] h-[88px] rounded border border-black/20 bg-white/80 overflow-hidden flex items-center justify-center shrink-0">
              {photo ? <img src={photo} alt={name} className="h-full w-full object-cover" /> : <span className="text-[9px] font-bold text-[#64748B]">Photo</span>}
            </div>
            <div className="mt-2 w-full bg-white/85 rounded-lg px-2.5 py-1.5">
              <p className="text-[9.5px] font-extrabold text-center truncate" style={{ color: template?.nameColor || template?.accent || '#0F172A' }}>
                {name}
              </p>
              <div className="mt-1 space-y-0.5 text-[7.2px] leading-[1.15]" style={{ color: template?.textColor || '#0F172A' }}>
                {tplRows.slice(0, 6).map(([label, val]) => (
                  <div key={label} className="grid grid-cols-[58px_6px_1fr] items-baseline">
                    <span className="truncate font-semibold">{label}</span>
                    <span>:</span>
                    <span className="truncate font-bold">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        {signature && (
          <img src={signature} alt="Signature" className="absolute bottom-5 right-3 z-10 h-5 w-12 object-contain" />
        )}
      </div>
    );
  }

  if (
    template?.id === 'tpl-21' &&
    !compact &&
    (template?.orientation || 'Vertical') === 'Vertical' &&
    (!template?.layout || template.layout === 'Classic Banner')
  ) {
    const photo = cardData?.photo || null;
    const name = cardData?.fullName || 'Student / Member Name';
    const logo = template?.logo || null;
    const org = cardData?.organization || (template?.orgName && template.orgName !== 'Enter Institution Name' ? template.orgName : '');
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
      <div className="relative mx-auto w-[216px] h-[342px] overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-md select-none flex flex-col">
        {/* Top Navy Header + Glossy Layered Stripes */}
        <div className="shrink-0">
          <div className="h-[46px] px-3 flex items-center gap-2" style={{ backgroundColor: tplPrimary }}>
            {logo && <img src={logo} alt="Logo" className="h-7 w-7 object-contain rounded bg-white p-0.5 shrink-0" />}
            {org && <p className="text-[9px] font-extrabold text-white leading-tight truncate">{org}</p>}
          </div>
          <div className="h-[5px] bg-[#2E86DE]" />
          <div className="h-[5px] bg-[#A3D2FA]" />
        </div>

        {/* Body */}
        <div className="flex-1 flex flex-col items-center px-4 pt-2 pb-1">
          <p className="text-[11px] font-extrabold tracking-wide text-[#7D0066]">IDENTITY CARD</p>
          <div className="mt-1.5 w-[76px] h-[92px] rounded border-[2px] border-[#002266] bg-[#BDE0FE] overflow-hidden flex items-center justify-center shrink-0">
            {photo ? (
              <img src={photo} alt={name} className="h-full w-full object-cover" />
            ) : (
              <span className="text-[10px] font-bold text-[#1E3A8A]">Photo</span>
            )}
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

        {/* Bottom Glossy Layered Stripes + Navy Footer */}
        <div className="shrink-0">
          <div className="h-[5px] bg-[#A3D2FA]" />
          <div className="h-[5px] bg-[#2E86DE]" />
          <div className="h-[16px]" style={{ backgroundColor: tplPrimary }} />
        </div>
      </div>
    );
  }

  if (compact && !cardData && template?.cardImage) {
    return (
      <div className="relative mx-auto w-36 h-48 overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-sm">
        <img src={template.cardImage} alt={template.name} className="h-full w-full object-contain" />
      </div>
    );
  }

  const tplNum = template?.id?.startsWith('tpl-') ? Number(template.id.slice(4)) : 0;
  if (tplNum >= 22 && tplNum <= 35 && !compact && template?.cardImage) {
    const isHoriz = (template?.orientation || 'Horizontal') === 'Horizontal';
    const photo = cardData?.photo || null;
    const name = cardData?.fullName || 'Student / Member Name';
    const logo = template?.logo || null;
    const org = cardData?.organization || (template?.orgName && template.orgName !== 'Enter Institution Name' ? template.orgName : '');
    const signature = cardData?.signature || template?.signature || null;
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
      >
        <img src={template.cardImage} alt={template.name} className="absolute inset-0 h-full w-full object-fill pointer-events-none" />
        {(logo || org) && (
          <div className="relative z-10 flex items-center gap-1.5 px-3 pt-2">
            {logo && <img src={logo} alt="Logo" className="h-6 w-6 object-contain rounded bg-white/90 p-0.5 shrink-0" />}
            {org && <p className="text-[9px] font-extrabold text-white drop-shadow leading-tight truncate">{org}</p>}
          </div>
        )}
        {isHoriz ? (
          <div className="relative z-10 flex gap-2.5 px-3.5 pt-6 items-start">
            <div className="w-[62px] h-[74px] rounded border border-black/20 bg-white/80 overflow-hidden flex items-center justify-center shrink-0">
              {photo ? <img src={photo} alt={name} className="h-full w-full object-cover" /> : <span className="text-[8px] font-bold text-[#64748B]">Photo</span>}
            </div>
            <div className="flex-1 min-w-0 bg-white/85 rounded-lg px-2 py-1">
              <p className="text-[9.5px] font-extrabold truncate" style={{ color: template?.nameColor || template?.accent || '#0F172A' }}>
                {name}
              </p>
              <div className="mt-0.5 space-y-[1px] text-[6.8px] leading-[1.1]" style={{ color: template?.textColor || '#0F172A' }}>
                {tplRows.slice(0, 6).map(([label, val]) => (
                  <div key={label} className="grid grid-cols-[54px_6px_1fr] items-baseline">
                    <span className="truncate font-semibold">{label}</span>
                    <span>:</span>
                    <span className="truncate font-bold">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="relative z-10 flex flex-col items-center px-4 pt-8">
            <div className="w-[74px] h-[88px] rounded border border-black/20 bg-white/80 overflow-hidden flex items-center justify-center shrink-0">
              {photo ? <img src={photo} alt={name} className="h-full w-full object-cover" /> : <span className="text-[9px] font-bold text-[#64748B]">Photo</span>}
            </div>
            <div className="mt-2 w-full bg-white/85 rounded-lg px-2.5 py-1.5">
              <p className="text-[9.5px] font-extrabold text-center truncate" style={{ color: template?.nameColor || template?.accent || '#0F172A' }}>
                {name}
              </p>
              <div className="mt-1 space-y-0.5 text-[7.2px] leading-[1.15]" style={{ color: template?.textColor || '#0F172A' }}>
                {tplRows.slice(0, 6).map(([label, val]) => (
                  <div key={label} className="grid grid-cols-[58px_6px_1fr] items-baseline">
                    <span className="truncate font-semibold">{label}</span>
                    <span>:</span>
                    <span className="truncate font-bold">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        {signature && (
          <img src={signature} alt="Signature" className="absolute bottom-5 right-3 z-10 h-5 w-12 object-contain" />
        )}
      </div>
    );
  }

  if (
    template?.id === 'tpl-21' &&
    !compact &&
    (template?.orientation || 'Vertical') === 'Vertical' &&
    (!template?.layout || template.layout === 'Classic Banner')
  ) {
    const photo = cardData?.photo || null;
    const name = cardData?.fullName || 'Student / Member Name';
    const logo = template?.logo || null;
    const org = cardData?.organization || (template?.orgName && template.orgName !== 'Enter Institution Name' ? template.orgName : '');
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
      <div className="relative mx-auto w-[216px] h-[342px] overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-md select-none flex flex-col">
        {/* Top Navy Header + Glossy Layered Stripes */}
        <div className="shrink-0">
          <div className="h-[46px] px-3 flex items-center gap-2" style={{ backgroundColor: tplPrimary }}>
            {logo && <img src={logo} alt="Logo" className="h-7 w-7 object-contain rounded bg-white p-0.5 shrink-0" />}
            {org && <p className="text-[9px] font-extrabold text-white leading-tight truncate">{org}</p>}
          </div>
          <div className="h-[5px] bg-[#2E86DE]" />
          <div className="h-[5px] bg-[#A3D2FA]" />
        </div>

        {/* Body */}
        <div className="flex-1 flex flex-col items-center px-4 pt-2 pb-1">
          <p className="text-[11px] font-extrabold tracking-wide text-[#7D0066]">IDENTITY CARD</p>
          <div className="mt-1.5 w-[76px] h-[92px] rounded border-[2px] border-[#002266] bg-[#BDE0FE] overflow-hidden flex items-center justify-center shrink-0">
            {photo ? (
              <img src={photo} alt={name} className="h-full w-full object-cover" />
            ) : (
              <span className="text-[10px] font-bold text-[#1E3A8A]">Photo</span>
            )}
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

        {/* Bottom Glossy Layered Stripes + Navy Footer */}
        <div className="shrink-0">
          <div className="h-[5px] bg-[#A3D2FA]" />
          <div className="h-[5px] bg-[#2E86DE]" />
          <div className="h-[16px]" style={{ backgroundColor: tplPrimary }} />
        </div>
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
