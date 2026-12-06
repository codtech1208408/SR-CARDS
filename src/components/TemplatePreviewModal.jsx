import { useNavigate } from 'react-router-dom';
import { X, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { IDCardMockup } from './TemplateCard';

export default function TemplatePreviewModal({ template, onClose }) {
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  if (!template) return null;

  const { sampleData } = template;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="template-preview-title"
    >
      <div className="relative w-full max-w-2xl rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#E2E8F0] max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close template preview"
          className="absolute right-4 top-4 rounded-full p-2 text-[#64748B] hover:bg-[#F0FDF4] hover:text-[#14532D] transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 items-center">
          {/* Enlarged Template Preview */}
          <div className="rounded-2xl bg-[#F0FDF4] border border-[#DCFCE7] overflow-hidden flex items-center justify-center p-4">
            {template.cardImage ? (
              <img
                src={template.cardImage}
                alt={`${template.name} preview`}
                className="max-h-72 sm:max-h-80 w-auto max-w-full object-contain rounded-xl shadow-md"
              />
            ) : (
              <div className="p-4">
                <IDCardMockup template={template} />
              </div>
            )}
          </div>

          {/* Template Details */}
          <div>
            <span className="inline-block rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-semibold text-[#14532D]">
              {template.orientation} • {template.category}
            </span>
            <h2 id="template-preview-title" className="mt-3 text-2xl font-extrabold text-[#172B20]">
              {template.name}
            </h2>
            <p className="mt-2 text-sm text-[#64748B] leading-relaxed">{template.description}</p>

            <div className="mt-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-2 text-xs text-[#64748B]">
              <p className="font-semibold text-[#172B20] uppercase tracking-wider">
                Sample Card Details
              </p>
              <p>
                <span className="font-medium text-[#172B20]">Organisation:</span> {sampleData.org}
              </p>
              <p>
                <span className="font-medium text-[#172B20]">Name:</span> {sampleData.personName}
              </p>
              <p>
                <span className="font-medium text-[#172B20]">{sampleData.idLabel}:</span>{' '}
                {sampleData.idNumber}
              </p>
              <p>
                <span className="font-medium text-[#172B20]">{sampleData.field1Label}:</span>{' '}
                {sampleData.field1Value}
              </p>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-[#15803D] font-medium">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>Customisable logo, photo, and fields in Phase 2</span>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate(currentUser ? '/dashboard' : '/register');
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#15803D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#14532D] transition-colors shadow-sm"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-[#E2E8F0] px-4 py-3 text-sm font-semibold text-[#172B20] hover:bg-[#F0FDF4] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
