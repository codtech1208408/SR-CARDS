import { useState } from 'react';
import { Eye, Sparkles } from 'lucide-react';

const PORTRAIT_URLS = {
  'tpl-01': 'https://randomuser.me/api/portraits/men/32.jpg',
  'tpl-02': 'https://randomuser.me/api/portraits/women/44.jpg',
  'tpl-03': 'https://randomuser.me/api/portraits/men/45.jpg',
  'tpl-04': 'https://randomuser.me/api/portraits/women/68.jpg',
  'tpl-05': 'https://randomuser.me/api/portraits/men/22.jpg',
  'tpl-06': 'https://randomuser.me/api/portraits/women/65.jpg',
  'tpl-07': 'https://randomuser.me/api/portraits/men/52.jpg',
  'tpl-08': 'https://randomuser.me/api/portraits/women/28.jpg',
  'tpl-09': 'https://randomuser.me/api/portraits/men/36.jpg',
  'tpl-10': 'https://randomuser.me/api/portraits/women/33.jpg',
  'tpl-11': 'https://randomuser.me/api/portraits/men/61.jpg',
  'tpl-12': 'https://randomuser.me/api/portraits/women/50.jpg',
  'tpl-13': 'https://randomuser.me/api/portraits/men/75.jpg',
  'tpl-14': 'https://randomuser.me/api/portraits/women/19.jpg',
  'tpl-15': 'https://randomuser.me/api/portraits/men/83.jpg',
};

function PortraitAvatar({ templateId, personName, initials, category }) {
  const [imgError, setImgError] = useState(false);
  const photoUrl = PORTRAIT_URLS[templateId];

  if (photoUrl && !imgError) {
    return (
      <img
        src={photoUrl}
        alt={`${personName} portrait`}
        loading="lazy"
        onError={() => setImgError(true)}
        className="h-full w-full object-cover"
      />
    );
  }

  const isCorp = category === 'Corporate' || category === 'Office';
  const suitColor = isCorp ? '#1E293B' : '#14532D';
  const shirtColor = '#FFFFFF';
  const tieColor = '#15803D';

  return (
    <svg
      viewBox="0 0 80 90"
      className="h-full w-full"
      role="img"
      aria-label={`Portrait of ${initials}`}
    >
      <rect width="80" height="90" fill="#DCFCE7" />
      {/* Shoulders / Attire */}
      <path d="M12 90 C12 66, 26 60, 40 60 C54 60, 68 66, 68 90 Z" fill={suitColor} />
      {/* Shirt Collar */}
      <polygon points="33,60 40,74 47,60" fill={shirtColor} />
      {/* Tie */}
      <polygon points="38,63 42,63 41,78 39,78" fill={tieColor} />
      {/* Neck */}
      <rect x="34" y="50" width="12" height="12" rx="4" fill="#F1C27D" />
      {/* Head */}
      <circle cx="40" cy="36" r="16" fill="#F1C27D" />
      {/* Hair */}
      <path
        d="M24 34 C24 20, 56 20, 56 34 C54 27, 46 25, 40 25 C34 25, 26 27, 24 34 Z"
        fill="#1E293B"
      />
      {/* Subtle Eyes */}
      <circle cx="34" cy="36" r="1.5" fill="#1E293B" />
      <circle cx="46" cy="36" r="1.5" fill="#1E293B" />
      {/* Smile */}
      <path d="M35 42 Q40 46 45 42" stroke="#9A5B3C" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function IDCardMockup({ template, compact = false }) {
  const { orientation, headerBg, sampleData, category } = template;
  const isHorizontal = orientation === 'Horizontal';

  if (isHorizontal) {
    return (
      <div
        className={`w-full ${
          compact ? 'max-w-[300px]' : 'max-w-[340px]'
        } mx-auto rounded-xl bg-white border border-[#E2E8F0] shadow-md overflow-hidden select-none`}
      >
        {/* Top Header */}
        <div className={`${headerBg} px-3.5 py-2.5 text-white flex items-center justify-between`}>
          <div className="flex items-center gap-2 min-w-0">
            <div className="h-6 w-6 rounded-md bg-white/20 flex items-center justify-center text-[10px] font-bold shrink-0">
              {sampleData.org.slice(0, 2).toUpperCase()}
            </div>
            <span className="text-xs font-bold tracking-wide truncate">{sampleData.org}</span>
          </div>
          <span className="text-[9px] font-semibold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded-full shrink-0">
            ID
          </span>
        </div>

        {/* Body */}
        <div className="p-3.5 flex items-center gap-3.5">
          {/* Photo Avatar */}
          <div className="h-16 w-14 rounded-lg overflow-hidden border border-[#15803D]/25 shrink-0">
            <PortraitAvatar
              templateId={template.id}
              personName={sampleData.personName}
              initials={sampleData.initials}
              category={category}
            />
          </div>

          {/* Details */}
          <div className="min-w-0 flex-1 space-y-1 text-left">
            <p className="text-sm font-bold text-[#172B20] truncate">{sampleData.personName}</p>
            <p className="text-[11px] text-[#64748B] truncate">
              <span className="font-semibold text-[#172B20]">{sampleData.idLabel}:</span>{' '}
              {sampleData.idNumber}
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

        {/* Bottom Strip */}
        <div className="bg-[#F0FDF4] border-t border-[#DCFCE7] px-3.5 py-1.5 flex items-center justify-between">
          <span className="text-[9px] font-bold tracking-wider text-[#14532D]">
            {sampleData.footerText}
          </span>
          <div className="flex gap-0.5" aria-hidden="true">
            {[3, 1, 2, 1, 3, 2, 1, 2].map((w, i) => (
              <span
                key={i}
                className="h-3 bg-[#172B20]/70 inline-block"
                style={{ width: `${w}px` }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Vertical Card
  return (
    <div
      className={`w-full ${
        compact ? 'max-w-[200px]' : 'max-w-[220px]'
      } mx-auto rounded-xl bg-white border border-[#E2E8F0] shadow-md overflow-hidden select-none`}
    >
      {/* Lanyard Slot */}
      <div className="bg-[#F8FAFC] pt-2 pb-1 flex justify-center">
        <div className="h-1.5 w-8 rounded-full bg-[#CBD5E1]" />
      </div>

      {/* Top Header */}
      <div className={`${headerBg} px-3 py-2.5 text-center text-white`}>
        <p className="text-[11px] font-bold tracking-wide truncate">{sampleData.org}</p>
      </div>

      {/* Body */}
      <div className="p-3.5 text-center">
        <div className="mx-auto h-16 w-14 rounded-xl overflow-hidden border-2 border-[#15803D]/25 mb-2.5">
          <PortraitAvatar
            templateId={template.id}
            personName={sampleData.personName}
            initials={sampleData.initials}
            category={category}
          />
        </div>

        <p className="text-sm font-bold text-[#172B20] truncate">{sampleData.personName}</p>
        <p className="text-[11px] font-semibold text-[#15803D] mt-0.5">{sampleData.idNumber}</p>

        <div className="mt-2.5 space-y-1 border-t border-[#E2E8F0] pt-2 text-[11px] text-[#64748B]">
          <p className="truncate">
            <span className="font-semibold text-[#172B20]">{sampleData.field1Label}:</span>{' '}
            {sampleData.field1Value}
          </p>
          <p className="truncate">
            <span className="font-semibold text-[#172B20]">{sampleData.field2Label}:</span>{' '}
            {sampleData.field2Value}
          </p>
        </div>
      </div>

      {/* Footer Strip */}
      <div className={`${headerBg} py-1.5 text-center text-[9px] font-bold tracking-wider text-white`}>
        {sampleData.footerText}
      </div>
    </div>
  );
}

export default function TemplateCard({ template, onSelect, delay = 0 }) {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={delay}
      className="group flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5 card-shadow hover:card-shadow-hover hover:-translate-y-1 transition-all duration-200"
    >
      <div>
        <div className="rounded-xl bg-[#F0FDF4] p-4 flex items-center justify-center min-h-[220px] border border-[#DCFCE7]/70">
          <IDCardMockup template={template} compact />
        </div>

        <div className="mt-4 flex items-center justify-between gap-2">
          <h3 className="text-lg font-bold text-[#172B20] group-hover:text-[#15803D] transition-colors">
            {template.name}
          </h3>
          <span
            className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${template.badgeBg}`}
          >
            {template.orientation}
          </span>
        </div>

        <p className="mt-1.5 text-sm text-[#64748B] line-clamp-2">{template.description}</p>
      </div>

      <button
        type="button"
        onClick={() => onSelect(template)}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#15803D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#14532D] transition-colors shadow-sm"
      >
        <Eye className="h-4 w-4" />
        Use This Template
        <Sparkles className="h-3.5 w-3.5 opacity-80" />
      </button>
    </div>
  );
}
