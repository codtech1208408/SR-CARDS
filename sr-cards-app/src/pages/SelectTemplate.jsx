import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import IDCardPreview from '../components/IDCardPreview';

const TABS = ['Templates', 'My Templates'];

export default function SelectTemplate() {
  const navigate = useNavigate();
  const { templates, selectedTemplate, setSelectedTemplate, generatedCards } = useApp();
  const [tab, setTab] = useState('Templates');
  const [selectedMyCardId, setSelectedMyCardId] = useState(null);

  const handleSelectTemplate = (tpl) => {
    setSelectedTemplate(tpl);
    if (tpl?.cardImage && (!tpl.accentColor || tpl.accentColor === '#15803D') && !tpl.accent) {
      const img = new window.Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          const w = 80, h = 80;
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          const pixels = ctx.getImageData(0, 0, w, Math.floor(h * 0.25)).data;
          let bestR = 21, bestG = 128, bestB = 61, bestScore = -1;
          for (let i = 0; i < pixels.length; i += 4) {
            const r = pixels[i], g = pixels[i + 1], b = pixels[i + 2], a = pixels[i + 3];
            if (a < 128) continue;
            const max = Math.max(r, g, b), min = Math.min(r, g, b);
            if (min > 215 && max > 215) continue;
            const sat = max === 0 ? 0 : (max - min) / max;
            const score = sat * 2 + (1 - Math.abs(max / 255 - 0.5));
            if (score > bestScore) {
              bestScore = score;
              bestR = r; bestG = g; bestB = b;
            }
          }
          if (bestScore > 0) {
            const toHex = (n) => n.toString(16).padStart(2, '0');
            const hex = `#${toHex(bestR)}${toHex(bestG)}${toHex(bestB)}`;
            setSelectedTemplate({ ...tpl, accent: hex, accentColor: hex });
          }
        } catch {
          // ignore
        }
      };
      img.src = tpl.cardImage;
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F8FAFC]">
      <header className="flex items-center gap-3 px-4 py-3 bg-white border-b border-[#E2E8F0] shrink-0">
        <button type="button" onClick={() => navigate(-1)} className="p-1 text-[#172B20]">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-base font-bold text-[#172B20]">Select Template</h1>
      </header>

      {/* Tabs */}
      <div className="grid grid-cols-2 gap-2 px-4 py-3 shrink-0 bg-white border-b border-[#F1F5F9]">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`py-2 rounded-xl text-xs font-bold transition-colors ${
              tab === t ? 'bg-[#15803D] text-white shadow-sm' : 'bg-[#F1F5F9] text-[#475569]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* 2-Column Grid */}
      <main className="flex-1 overflow-y-auto no-scrollbar p-4">
        {tab === 'Templates' ? (
          <div className="grid grid-cols-2 gap-3">
            {templates.map((tpl) => {
              const isSelected = selectedTemplate.id === tpl.id;
              const handleSelectTemplate = (tpl) => {
    setSelectedTemplate(tpl);
    if (tpl?.cardImage && (!tpl.accentColor || tpl.accentColor === '#15803D') && !tpl.accent) {
      const img = new window.Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          const w = 80, h = 80;
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          const pixels = ctx.getImageData(0, 0, w, Math.floor(h * 0.25)).data;
          let bestR = 21, bestG = 128, bestB = 61, bestScore = -1;
          for (let i = 0; i < pixels.length; i += 4) {
            const r = pixels[i], g = pixels[i + 1], b = pixels[i + 2], a = pixels[i + 3];
            if (a < 128) continue;
            const max = Math.max(r, g, b), min = Math.min(r, g, b);
            if (min > 215 && max > 215) continue;
            const sat = max === 0 ? 0 : (max - min) / max;
            const score = sat * 2 + (1 - Math.abs(max / 255 - 0.5));
            if (score > bestScore) {
              bestScore = score;
              bestR = r; bestG = g; bestB = b;
            }
          }
          if (bestScore > 0) {
            const toHex = (n) => n.toString(16).padStart(2, '0');
            const hex = `#${toHex(bestR)}${toHex(bestG)}${toHex(bestB)}`;
            setSelectedTemplate({ ...tpl, accent: hex, accentColor: hex });
          }
        } catch {
          // ignore
        }
      };
      img.src = tpl.cardImage;
    }
  };

  return (
                <div
                  key={tpl.id}
                  onClick={() => handleSelectTemplate(tpl)}
                  className={`relative rounded-2xl p-2 bg-white border-2 transition-all cursor-pointer ${
                    isSelected ? 'border-[#15803D] shadow-md' : 'border-[#E2E8F0]'
                  }`}
                >
                  {isSelected && (
                    <div className="absolute -top-2 -right-2 z-20 flex h-6 w-6 items-center justify-center rounded-full bg-[#15803D] text-white shadow">
                      <Check className="h-3.5 w-3.5" />
                    </div>
                  )}
                  {tpl.cardImage || tpl.thumbnail || tpl.image || tpl.previewImage ? (
                    <div className="space-y-1.5">
                      <img
                        src={tpl.cardImage || tpl.thumbnail || tpl.image || tpl.previewImage}
                        alt={tpl.name}
                        className="w-full h-36 object-contain rounded-xl bg-[#F8FAFC]"
                      />
                      <p className="text-[11px] font-bold text-[#172B20] truncate text-center">
                        {tpl.name}
                      </p>
                    </div>
                  ) : (
                    <IDCardPreview template={tpl} compact />
                  )}
                </div>
              );
            })}
          </div>
        ) : generatedCards.filter((c) => !c.cartOnly).length === 0 ? (
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 text-center text-xs text-[#64748B]">
            No saved cards yet. Save a card to see it in My Templates.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {generatedCards.filter((c) => !c.cartOnly).map((card) => {
              const isSelected = selectedMyCardId === card.id;
              const handleSelectTemplate = (tpl) => {
    setSelectedTemplate(tpl);
    if (tpl?.cardImage && (!tpl.accentColor || tpl.accentColor === '#15803D') && !tpl.accent) {
      const img = new window.Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          const w = 80, h = 80;
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          const pixels = ctx.getImageData(0, 0, w, Math.floor(h * 0.25)).data;
          let bestR = 21, bestG = 128, bestB = 61, bestScore = -1;
          for (let i = 0; i < pixels.length; i += 4) {
            const r = pixels[i], g = pixels[i + 1], b = pixels[i + 2], a = pixels[i + 3];
            if (a < 128) continue;
            const max = Math.max(r, g, b), min = Math.min(r, g, b);
            if (min > 215 && max > 215) continue;
            const sat = max === 0 ? 0 : (max - min) / max;
            const score = sat * 2 + (1 - Math.abs(max / 255 - 0.5));
            if (score > bestScore) {
              bestScore = score;
              bestR = r; bestG = g; bestB = b;
            }
          }
          if (bestScore > 0) {
            const toHex = (n) => n.toString(16).padStart(2, '0');
            const hex = `#${toHex(bestR)}${toHex(bestG)}${toHex(bestB)}`;
            setSelectedTemplate({ ...tpl, accent: hex, accentColor: hex });
          }
        } catch {
          // ignore
        }
      };
      img.src = tpl.cardImage;
    }
  };

  return (
                <div
                  key={card.id}
                  onClick={() => {
                    setSelectedMyCardId(card.id);
                    if (card.template) setSelectedTemplate(card.template);
                  }}
                  className={`relative rounded-2xl p-2 bg-white border-2 transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                    isSelected ? 'border-[#15803D] shadow-md' : 'border-[#E2E8F0]'
                  }`}
                >
                  {isSelected && (
                    <div className="absolute -top-2 -right-2 z-20 flex h-6 w-6 items-center justify-center rounded-full bg-[#15803D] text-white shadow">
                      <Check className="h-3.5 w-3.5" />
                    </div>
                  )}
                  <div className="w-full h-36 overflow-hidden flex items-center justify-center rounded-xl bg-[#F8FAFC]">
                    <div className="scale-[0.45] origin-center pointer-events-none">
                      <IDCardPreview template={card.template || selectedTemplate} cardData={card} />
                    </div>
                  </div>
                  <p className="text-[11px] font-bold text-[#172B20] truncate w-full text-center">
                    {card.fullName}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <div className="p-4 bg-white border-t border-[#E2E8F0] shrink-0">
        <button
          type="button"
          onClick={() => navigate('/customize')}
          className="w-full rounded-xl bg-[#15803D] py-3 text-sm font-bold text-white shadow-md hover:bg-[#14532D] transition-colors"
        >
          Use This Template →
        </button>
      </div>
    </div>
  );
}
