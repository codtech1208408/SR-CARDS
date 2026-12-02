import { useState } from 'react';
import {
  GraduationCap,
  School,
  Landmark,
  Building2,
  Ticket,
  Award,
  BriefcaseBusiness,
  QrCode,
} from 'lucide-react';

const CATEGORY_ICON = {
  School: GraduationCap,
  College: School,
  University: Landmark,
  Corporate: Building2,
  Office: BriefcaseBusiness,
  Event: Ticket,
  Membership: Award,
};

function PortraitAvatar({ photo, personName, initials }) {
  const [imgError, setImgError] = useState(false);

  if (photo && !imgError) {
    return (
      <img
        src={photo}
        alt={`${personName} passport photo`}
        loading="lazy"
        onError={() => setImgError(true)}
        className="h-full w-full object-cover object-top"
      />
    );
  }

  return (
    <div className="h-full w-full flex items-center justify-center bg-[#DCFCE7] text-[#14532D] font-bold text-sm">
      {initials}
    </div>
  );
}

function MiniBarcode({ dark = true }) {
  return (
    <div className="flex gap-0.5" aria-hidden="true">
      {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2].map((w, i) => (
        <span
          key={i}
          className={`h-3 inline-block ${dark ? 'bg-[#172B20]/80' : 'bg-white/85'}`}
          style={{ width: `${w}px` }}
        />
      ))}
    </div>
  );
}

export function IDCardMockup({ template, compact = false }) {
  const { orientation, headerBg, sampleData, category, variant = 'classic', photo } = template;
  const isHorizontal = orientation === 'Horizontal';
  const CrestIcon = CATEGORY_ICON[category] || GraduationCap;

  if (isHorizontal) {
    return (
      <div
        className={`w-full ${
          compact ? 'max-w-[308px]' : 'max-w-[348px]'
        } mx-auto rounded-xl bg-white border border-slate-200 shadow-md overflow-hidden select-none`}
      >
        <div className={`${headerBg} px-3.5 py-2 text-white flex items-center justify-between gap-2`}>
          <div className="flex items-center gap-2 min-w-0">
            <div className="h-7 w-7 rounded-lg bg-white/20 border border-white/25 flex items-center justify-center shrink-0">
              <CrestIcon className="h-4 w-4 text-white" />
            </div>
            <div className="min-w-0 text-left">
              <span className="block text-xs font-extrabold tracking-wide truncate">{sampleData.org}</span>
              <span className="block text-[8px] text-emerald-100 uppercase tracking-wider">Identity Card</span>
            </div>
          </div>
          <span className="text-[8px] font-bold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded-md shrink-0">
            {category}
          </span>
        </div>

        <div className="p-3.5 flex items-center gap-3.5 bg-white">
          <div className="h-[72px] w-[58px] rounded-lg overflow-hidden border-2 border-[#15803D]/30 bg-slate-100 shadow-sm shrink-0">
            <PortraitAvatar photo={photo} personName={sampleData.personName} initials={sampleData.initials} />
          </div>

          <div className="min-w-0 flex-1 space-y-1 text-left">
            <p className="text-sm font-extrabold text-[#172B20] truncate">{sampleData.personName}</p>
            <p className="text-[11px] text-[#64748B] truncate">
              <span className="font-semibold text-[#172B20]">{sampleData.idLabel}:</span>{' '}
              <span className="font-semibold text-[#15803D]">{sampleData.idNumber}</span>
            </p>
            <p className="text-[11px] text-[#64748B] truncate">
              <span className="font-semibold text-[#172B20]">{sampleData.field1Label}:</span>{' '}
              {sampleData.field1Value}
            </p>
            <p className="text-[11px] text-[#64748B] truncate">
              <span className="font-semibold text-[#172B20]">{sampleData.field2Label}:</span>{' '}
              {sampleData.field2Value}
            </p>
          </div>
        </div>

        <div className="bg-[#F0FDF4] border-t border-[#DCFCE7] px-3.5 py-1.5 flex items-center justify-between">
          <span className="text-[9px] font-bold tracking-wider text-[#14532D]">{sampleData.footerText}</span>
          {variant === 'badge' ? <QrCode className="h-4 w-4 text-[#14532D]" /> : <MiniBarcode />}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`w-full ${
        compact ? 'max-w-[205px]' : 'max-w-[225px]'
      } mx-auto rounded-xl bg-white border border-slate-200 shadow-md overflow-hidden select-none`}
    >
      <div className="bg-[#F8FAFC] pt-2 pb-1 flex justify-center">
        <div className="h-1.5 w-8 rounded-full bg-slate-300" />
      </div>

      <div className={`${headerBg} px-3 py-2.5 text-center text-white`}>
        <div className="mx-auto mb-1 flex h-6 w-6 items-center justify-center rounded-md bg-white/20 border border-white/25">
          <CrestIcon className="h-3.5 w-3.5 text-white" />
        </div>
        <p className="text-[11px] font-extrabold tracking-wide truncate">{sampleData.org}</p>
      </div>

      <div className="p-3.5 text-center bg-white">
        <div className="mx-auto h-[74px] w-[62px] rounded-lg overflow-hidden border-2 border-[#15803D]/30 bg-slate-100 shadow-sm mb-2">
          <PortraitAvatar photo={photo} personName={sampleData.personName} initials={sampleData.initials} />
        </div>

        <p className="text-sm font-extrabold text-[#172B20] truncate">{sampleData.personName}</p>
        <p className="text-[11px] font-bold text-[#15803D] mt-0.5">{sampleData.idNumber}</p>

        <div className="mt-2 space-y-1 border-t border-[#E2E8F0] pt-2 text-[10px] text-[#64748B]">
          <p className="truncate">
            <span className="font-semibold text-[#172B20]">{sampleData.field1Label}:</span>{' '}
            {sampleData.field1Value}
          </p>
          <p className="truncate">
            <span className="font-semibold text-[#172B20]">{sampleData.field2Label}:</span>{' '}
            {sampleData.field2Value}
          </p>
        </div>

        <div className="mt-2 pt-1.5 flex items-center justify-between text-[8px] text-[#64748B]">
          <MiniBarcode />
          <span className="italic border-t border-slate-300 pt-0.5">Principal / Auth.</span>
        </div>
      </div>

      <div className={`${headerBg} py-1.5 text-center text-[9px] font-bold tracking-wider text-white`}>
        {sampleData.footerText}
      </div>
    </div>
  );
}
