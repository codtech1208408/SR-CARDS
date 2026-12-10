import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Pencil, Layers } from 'lucide-react';
import { useApp } from '../context/AppContext';
import IDCardPreview from '../components/IDCardPreview';

export default function PreviewCard() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { selectedTemplate, generatedCards } = useApp();
  const cardId = searchParams.get('id');
  const card = generatedCards.find((c) => c.id === cardId) || generatedCards[0];

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F8FAFC]">
      <header className="flex items-center gap-3 px-4 py-3 bg-white border-b border-[#E2E8F0] shrink-0">
        <button type="button" onClick={() => navigate(-1)} className="p-1 text-[#172B20]">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-base font-bold text-[#172B20]">Preview Card</h1>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar p-4 flex flex-col items-center justify-between gap-4">
        <div className="my-auto flex flex-col items-center gap-3">
          <IDCardPreview template={selectedTemplate} cardData={card} />
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#15803D]" />
            <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
            <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
          </div>
        </div>

        <div className="w-full grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => navigate('/enter-details')}
            className="flex flex-col items-center justify-center gap-1 rounded-xl border border-[#E2E8F0] bg-white py-3 text-xs font-semibold text-[#172B20]"
          >
            <Pencil className="h-4 w-4 text-[#15803D]" />
            Edit
          </button>
          <button
            type="button"
            onClick={() => navigate('/templates')}
            className="flex flex-col items-center justify-center gap-1 rounded-xl border border-[#E2E8F0] bg-white py-3 text-xs font-semibold text-[#172B20]"
          >
            <Layers className="h-4 w-4 text-[#15803D]" />
            Change Template
          </button>
        </div>
      </main>

      <div className="p-4 bg-white border-t border-[#E2E8F0] shrink-0">
        <button
          type="button"
          onClick={() => navigate('/generated-cards')}
          className="w-full rounded-xl bg-[#15803D] py-3 text-sm font-bold text-white shadow-md hover:bg-[#14532D] transition-colors"
        >
          + Add to List
        </button>
      </div>
    </div>
  );
}
