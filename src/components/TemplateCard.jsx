import { useState } from 'react';
import { Eye, Sparkles } from 'lucide-react';
import { IDCardMockup as InteractiveCardMockup } from './InteractiveCardMockup';

export { InteractiveCardMockup as IDCardMockup };

export default function TemplateCard({ template, onSelect, delay = 0 }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={delay}
      className="group flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden card-shadow hover:card-shadow-hover hover:-translate-y-1 transition-all duration-200"
    >
      <div>
        {/* Full uncropped ID Card Template Preview */}
        <div className="relative h-60 bg-gradient-to-br from-[#F0FDF4] to-[#DCFCE7] overflow-hidden border-b border-[#E2E8F0] p-3 flex items-center justify-center">
          {template.cardImage && !imgError ? (
            <img
              src={template.cardImage}
              alt={`${template.name} (${template.orientation})`}
              loading="lazy"
              onError={() => setImgError(true)}
              className="max-h-full max-w-full object-contain rounded-lg shadow-sm"
            />
          ) : (
            <div className="p-2 flex items-center justify-center h-full">
              <InteractiveCardMockup template={template} compact />
            </div>
          )}

          <span
            className={`absolute top-3 right-3 z-10 rounded-full px-3 py-1 text-[11px] font-bold shadow-sm border border-[#E2E8F0] bg-white/95 text-[#14532D]`}
          >
            {template.orientation}
          </span>
        </div>

        <div className="p-5 pb-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-lg font-bold text-[#172B20] group-hover:text-[#15803D] transition-colors">
              {template.name}
            </h3>
            <span
              className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${template.badgeBg}`}
            >
              {template.category}
            </span>
          </div>

          <p className="mt-1.5 text-sm text-[#64748B] line-clamp-2">{template.description}</p>
        </div>
      </div>

      <div className="px-5 pb-5">
        <button
          type="button"
          onClick={() => onSelect(template)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#15803D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#14532D] transition-colors shadow-sm"
        >
          <Eye className="h-4 w-4" />
          Use This Template
          <Sparkles className="h-3.5 w-3.5 opacity-80" />
        </button>
      </div>
    </div>
  );
}
