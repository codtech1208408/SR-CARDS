import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

/**
 * Reusable back button and active-tab badge shown across desktop and mobile views.
 */
export default function BackNavigationBar({
  fallbackPath = '/',
  sectionLabel = '',
  currentLabel = '',
  className = '',
}) {
  const navigate = useNavigate();

  const handleBack = () => {
    const historyIndex = window.history.state?.idx;
    if (typeof historyIndex === 'number' && historyIndex > 0) {
      navigate(-1);
    } else {
      navigate(fallbackPath);
    }
  };

  return (
    <div className={`flex items-center justify-between gap-2 ${className}`}>
      <button
        type="button"
        onClick={handleBack}
        aria-label="Go back"
        className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs sm:text-sm font-semibold text-[#172B20] shadow-sm hover:border-[#15803D] hover:bg-[#F0FDF4] hover:text-[#14532D] active:scale-[0.98] transition-all"
      >
        <ArrowLeft className="h-4 w-4 text-[#15803D] shrink-0" />
        <span>Back</span>
      </button>

      {(sectionLabel || currentLabel) && (
        <div className="flex items-center gap-1.5 text-xs font-medium text-[#64748B] min-w-0">
          {sectionLabel && <span className="hidden sm:inline shrink-0">{sectionLabel}</span>}
          {sectionLabel && currentLabel && (
            <span className="hidden sm:inline text-[#CBD5E1] shrink-0">/</span>
          )}
          {currentLabel && (
            <span className="rounded-full bg-[#DCFCE7]/80 px-2.5 py-0.5 font-semibold text-[#14532D] truncate">
              {currentLabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
