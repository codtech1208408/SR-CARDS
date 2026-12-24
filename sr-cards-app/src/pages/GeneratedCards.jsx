import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bookmark, ShoppingCart, Plus, Trash2, Pencil, Home } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function GeneratedCards() {
  const navigate = useNavigate();
  const { generatedCards, removeCard, cartIds, setCartIds, templates, setSelectedTemplate } = useApp();
  const [deleteTarget, setDeleteTarget] = useState(null);
  const myCards = generatedCards.filter((c) => !c.cartOnly);

  const allSelected = myCards.length > 0 && myCards.every((c) => cartIds.includes(c.id));

  const toggleAll = () => {
    setCartIds(allSelected ? [] : myCards.map((c) => c.id));
  };

  const toggleOne = (id) => {
    setCartIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F8FAFC]">
      <header className="flex items-center gap-3 px-4 py-3 bg-white border-b border-[#E2E8F0] shrink-0">
        <button type="button" onClick={() => navigate(-1)} className="p-1 text-[#172B20]">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-base font-bold text-[#172B20]">Generated Cards</h1>
        <button
          type="button"
          onClick={() => navigate('/home')}
          className="ml-auto p-1.5 rounded-lg text-[#15803D] hover:bg-[#F0FDF4]"
          title="Go to Home"
        >
          <Home className="h-5 w-5" />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3">
        <div className="flex items-center justify-between text-xs font-bold text-[#172B20]">
          <span>Total Cards : {generatedCards.length}</span>
          <label className="flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={allSelected}
              onChange={toggleAll}
              className="h-4 w-4 accent-[#15803D] rounded"
            />
            Select All
          </label>
        </div>

        <div className="space-y-2.5">
          {myCards.map((card) => {
            const checked = cartIds.includes(card.id);
            return (
              <div
                key={card.id}
                onClick={() => toggleOne(card.id)}
                className="flex items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-sm cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onClick={(e) => e.stopPropagation()}
                  onChange={() => toggleOne(card.id)}
                  className="h-4 w-4 accent-[#15803D] rounded shrink-0"
                />
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/preview-card?id=${card.id}&view=1`);
                  }}
                  className="h-11 w-11 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] overflow-hidden flex items-center justify-center shrink-0 cursor-pointer"
                >
                  {card.photo ? (
                    <img src={card.photo} alt={card.fullName} className="h-full w-full object-cover" />
                  ) : (
                    <span className="font-bold text-[#15803D]">{card.fullName.charAt(0)}</span>
                  )}
                </div>
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/preview-card?id=${card.id}&view=1`);
                  }}
                  className="flex-1 min-w-0 cursor-pointer"
                >
                  <p className="text-sm font-bold text-[#172B20] truncate">{card.fullName}</p>
                  <p className="text-xs text-[#64748B]">
                    {card.classOrDesig} | {card.idNumber}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/enter-details?id=${card.id}`);
                    }}
                    className="p-1.5 text-[#15803D] hover:bg-[#F0FDF4] rounded-lg"
                    title="Edit card"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setDeleteTarget(card);
                    }}
                    className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"
                    title="Remove card"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <div className="p-4 bg-white border-t border-[#E2E8F0] space-y-2 shrink-0">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white py-2.5 text-xs font-bold text-[#172B20]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#15803D]" />
            Back
          </button>
          <button
            type="button"
            onClick={() => {
              const selectedIds = myCards.filter((c) => cartIds.includes(c.id)).map((c) => c.id);
              if (selectedIds.length === 0) {
                alert('Please select a card first.');
                return;
              }
              if (selectedIds.length > 1) {
                alert('Please select only one card to make more cards.');
                return;
              }
              const selectedCard = generatedCards.find((c) => c.id === selectedIds[0]);
              if (selectedCard?.template) {
                setSelectedTemplate(selectedCard.template);
              } else if (selectedCard?.templateId && Array.isArray(templates)) {
                const tpl = templates.find((t) => t.id === selectedCard.templateId);
                if (tpl) setSelectedTemplate(tpl);
              }
              try {
                sessionStorage.removeItem('sr_cards_draft_details');
              } catch {
                // ignore
              }
              navigate('/enter-details?new=1');
            }}
            className="w-full flex items-center justify-center gap-1 rounded-xl border border-[#15803D] bg-[#F0FDF4] px-1.5 py-2.5 text-[9.5px] font-bold text-[#15803D] hover:bg-[#DCFCE7] transition-colors shadow-sm whitespace-nowrap overflow-hidden"
          >
            <Plus className="h-3.5 w-3.5 shrink-0" />
            <span>Select to Make More Cards</span>
          </button>
        </div>
        <button
          type="button"
          onClick={() => {
            const selectedCount = myCards.filter((c) => cartIds.includes(c.id)).length;
            if (selectedCount === 0) {
              alert('Please select at least one card to add to cart.');
              return;
            }
            navigate('/cart');
          }}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#15803D] py-3 text-sm font-bold text-white shadow-md hover:bg-[#14532D]"
        >
          <ShoppingCart className="h-4 w-4" />
          Add to Cart
        </button>
      </div>

      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-[320px] rounded-2xl bg-white p-5 space-y-4 shadow-xl">
            <div className="space-y-1 text-center">
              <h3 className="text-sm font-bold text-[#172B20]">Are you sure you want to delete it?</h3>
              <p className="text-xs text-[#64748B] truncate">{deleteTarget.fullName}</p>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-xl border border-[#E2E8F0] bg-white py-2.5 text-xs font-bold text-[#475569] hover:bg-[#F8FAFC]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  removeCard(deleteTarget.id);
                  setDeleteTarget(null);
                }}
                className="rounded-xl bg-red-600 py-2.5 text-xs font-bold text-white hover:bg-red-700"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
