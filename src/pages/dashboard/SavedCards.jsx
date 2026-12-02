import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Edit3, Trash2, Plus, X, Sparkles, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { usePageSEO } from '../../utils/seo';
import { IDCardMockup } from '../../components/TemplateCard';

export default function SavedCards() {
  usePageSEO({
    title: 'Saved ID Cards | SR CARDS Dashboard',
    description: 'View, preview, edit or reopen your saved ID card designs.',
    path: '/dashboard/saved-cards',
  });

  const { savedCards, deleteSavedCard } = useAuth();
  const [previewCard, setPreviewCard] = useState(null);
  const [reopenNotice, setReopenNotice] = useState('');

  const toMockupTemplate = (card) => ({
    id: card.templateId,
    name: card.templateName,
    orientation: card.orientation,
    category: card.category,
    headerBg: card.headerBg,
    badgeBg: card.badgeBg,
    sampleData: card.sampleData,
  });

  const handleReopen = (card) => {
    setReopenNotice(
      `"${card.sampleData.personName}" (${card.templateName}) is queued to open in the ID Card Generator module once Phase 2 editor integration is connected.`
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B20]">Saved ID Cards</h1>
          <p className="text-sm text-[#64748B] mt-1">
            View, preview or reopen your saved ID card drafts anytime.
          </p>
        </div>
        <Link
          to="/templates"
          className="inline-flex items-center gap-2 self-start rounded-xl bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#14532D] transition-colors shadow-sm"
        >
          <Plus className="h-4 w-4" />
          Choose New Template
        </Link>
      </div>

      {reopenNotice && (
        <div className="flex items-start justify-between gap-3 rounded-xl border border-[#DCFCE7] bg-[#F0FDF4] px-4 py-3 text-sm text-[#14532D]">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-5 w-5 text-[#15803D] shrink-0" />
            <span>{reopenNotice}</span>
          </div>
          <button
            type="button"
            onClick={() => setReopenNotice('')}
            aria-label="Dismiss notice"
            className="text-[#64748B] hover:text-[#14532D]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {savedCards.length === 0 ? (
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-10 text-center card-shadow">
          <p className="text-lg font-bold text-[#172B20]">No Saved ID Cards Yet</p>
          <p className="mt-1 text-sm text-[#64748B]">
            Explore our 15 ready-made templates to create your first ID card.
          </p>
          <Link
            to="/templates"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#14532D]"
          >
            Explore Templates
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {savedCards.map((card) => (
            <div
              key={card.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5 card-shadow"
            >
              <div>
                <div className="rounded-xl bg-[#F0FDF4] p-4 flex items-center justify-center min-h-[210px] border border-[#DCFCE7]/80">
                  <IDCardMockup template={toMockupTemplate(card)} compact />
                </div>

                <div className="mt-4 flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-base font-bold text-[#172B20]">
                      {card.sampleData.personName}
                    </h2>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      {card.templateName} • {card.sampleData.idNumber}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] font-semibold text-[#14532D]">
                    {card.orientation}
                  </span>
                </div>

                <p className="mt-2 text-xs text-[#64748B]">Last updated: {card.updatedAt}</p>
              </div>

              <div className="mt-4 pt-4 border-t border-[#E2E8F0] flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewCard(card)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#15803D] px-3 py-2 text-xs font-semibold text-white hover:bg-[#14532D] transition-colors"
                >
                  <Eye className="h-3.5 w-3.5" />
                  View
                </button>
                <button
                  type="button"
                  onClick={() => handleReopen(card)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs font-semibold text-[#172B20] hover:border-[#15803D] hover:text-[#15803D] transition-colors"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  Edit / Reopen
                </button>
                <button
                  type="button"
                  onClick={() => deleteSavedCard(card.id)}
                  aria-label={`Delete ${card.sampleData.personName}`}
                  className="rounded-xl border border-[#E2E8F0] p-2 text-red-600 hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Enlarged Preview Modal */}
      {previewCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#E2E8F0]">
            <button
              type="button"
              onClick={() => setPreviewCard(null)}
              aria-label="Close card preview"
              className="absolute right-4 top-4 rounded-full p-2 text-[#64748B] hover:bg-[#F0FDF4] hover:text-[#14532D]"
            >
              <X className="h-5 w-5" />
            </button>

            <h2 className="text-xl font-extrabold text-[#172B20] mb-1">
              {previewCard.sampleData.personName}
            </h2>
            <p className="text-xs text-[#64748B] mb-5">
              {previewCard.templateName} ({previewCard.orientation}) • {previewCard.sampleData.org}
            </p>

            <div className="rounded-2xl bg-[#F0FDF4] border border-[#DCFCE7] p-6 flex items-center justify-center">
              <IDCardMockup template={toMockupTemplate(previewCard)} />
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  handleReopen(previewCard);
                  setPreviewCard(null);
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#14532D]"
              >
                <Sparkles className="h-4 w-4" />
                Reopen in Generator
              </button>
              <button
                type="button"
                onClick={() => setPreviewCard(null)}
                className="rounded-xl border border-[#E2E8F0] px-5 py-2.5 text-sm font-semibold text-[#172B20] hover:bg-[#F8FAFC]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
