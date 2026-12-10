import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Type,
  Image,
  Palette,
  Grid,
  Layout,
  ALargeSmall,
  Shapes,
  RotateCcw,
  Check,
  Upload,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import IDCardPreview from '../components/IDCardPreview';

const TOOLS = [
  { id: 'text', label: 'Text', icon: Type },
  { id: 'logo', label: 'Logo', icon: Image },
  { id: 'color', label: 'Color', icon: Palette },
  { id: 'bg', label: 'BG', icon: Grid },
  { id: 'layout', label: 'Layout', icon: Layout },
  { id: 'font', label: 'Font', icon: ALargeSmall },
  { id: 'element', label: 'Element', icon: Shapes },
  { id: 'reset', label: 'Reset', icon: RotateCcw },
];

const FONTS = [
  { label: 'Inter (Modern Sans)', value: 'Inter, sans-serif' },
  { label: 'Plus Jakarta Sans', value: '"Plus Jakarta Sans", sans-serif' },
  { label: 'Poppins', value: 'Poppins, sans-serif' },
  { label: 'Montserrat', value: 'Montserrat, sans-serif' },
  { label: 'Roboto', value: 'Roboto, sans-serif' },
  { label: 'Open Sans', value: '"Open Sans", sans-serif' },
  { label: 'Lato', value: 'Lato, sans-serif' },
  { label: 'Calibri', value: 'Calibri, sans-serif' },
  { label: 'Arial', value: 'Arial, sans-serif' },
  { label: 'Segoe UI', value: '"Segoe UI", sans-serif' },
  { label: 'Verdana', value: 'Verdana, sans-serif' },
  { label: 'Tahoma', value: 'Tahoma, sans-serif' },
  { label: 'Oswald', value: 'Oswald, sans-serif' },
  { label: 'Bebas Neue', value: '"Bebas Neue", sans-serif' },
  { label: 'Times New Roman', value: '"Times New Roman", serif' },
  { label: 'Georgia', value: 'Georgia, serif' },
  { label: 'Cambria', value: 'Cambria, serif' },
  { label: 'Playfair Display', value: '"Playfair Display", serif' },
  { label: 'Dancing Script', value: '"Dancing Script", cursive' },
  { label: 'Courier New', value: '"Courier New", monospace' },
  { label: 'Roboto Mono', value: '"Roboto Mono", monospace' },
];

export default function CustomizeTemplate() {
  const navigate = useNavigate();
  const { selectedTemplate, setSelectedTemplate } = useApp();
  const [activeTool, setActiveTool] = useState('color');
  const [side, setSide] = useState('front');

  const handleToolClick = (id) => {
    setActiveTool(id);
    if (id === 'reset') {
      setSelectedTemplate({
        ...selectedTemplate,
        accent: '#15803D',
        bgColor: '#FFFFFF',
        bgImage: '',
        logo: '',
        fontFamily: 'Inter, sans-serif',
        showBarcode: true,
      });
    }
  };

  const handleFileUpload = (key) => (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setSelectedTemplate({ ...selectedTemplate, [key]: reader.result });
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F8FAFC]">
      <header className="flex items-center gap-3 px-4 py-3 bg-white border-b border-[#E2E8F0] shrink-0">
        <button type="button" onClick={() => navigate(-1)} className="p-1 text-[#172B20]">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-base font-bold text-[#172B20]">Customize Template</h1>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar p-4 flex flex-col items-center justify-between gap-3">
        <div className="my-auto py-1 flex flex-col items-center gap-2.5">
          <div className="grid grid-cols-2 gap-2 w-48">
            {[
              { id: 'front', label: 'Front Side' },
              { id: 'back', label: 'Back Side' },
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSide(s.id)}
                className={`py-1 rounded-xl text-[11px] font-bold border transition-colors ${
                  side === s.id
                    ? 'bg-[#15803D] text-white border-[#15803D]'
                    : 'bg-white text-[#475569] border-[#E2E8F0]'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
          <IDCardPreview template={selectedTemplate} side={side} />
          <div className="grid grid-cols-2 gap-2 w-56">
            {['Horizontal', 'Vertical'].map((orient) => {
              const active = (selectedTemplate.orientation || 'Vertical') === orient;
              return (
                <button
                  key={orient}
                  type="button"
                  onClick={() => setSelectedTemplate({ ...selectedTemplate, orientation: orient })}
                  className={`py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                    active
                      ? 'bg-[#15803D] text-white border-[#15803D]'
                      : 'bg-white text-[#475569] border-[#E2E8F0]'
                  }`}
                >
                  {orient}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Tool Panel */}
        <div className="w-full rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-sm text-xs space-y-2">
          {activeTool === 'text' && (
            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="School / College Name"
                  value={selectedTemplate.orgName || ''}
                  onChange={(e) => setSelectedTemplate({ ...selectedTemplate, orgName: e.target.value })}
                  className="rounded-lg border border-[#E2E8F0] px-2.5 py-1.5 text-xs font-bold"
                />
                <input
                  type="text"
                  placeholder="Subtitle"
                  value={selectedTemplate.subOrg || ''}
                  onChange={(e) => setSelectedTemplate({ ...selectedTemplate, subOrg: e.target.value })}
                  className="rounded-lg border border-[#E2E8F0] px-2.5 py-1.5 text-xs font-bold"
                />
              </div>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="flex items-center justify-between rounded-lg border border-[#E2E8F0] px-2 py-1">
                  <span className="text-[#64748B] font-semibold">Name:</span>
                  <div className="flex gap-1">
                    {['left', 'center'].map((a) => (
                      <button
                        key={a}
                        type="button"
                        onClick={() => setSelectedTemplate({ ...selectedTemplate, orgAlign: a })}
                        className={`px-2 py-0.5 rounded font-bold capitalize ${
                          (selectedTemplate.orgAlign || 'left') === a
                            ? 'bg-[#15803D] text-white'
                            : 'bg-[#F1F5F9] text-[#475569]'
                        }`}
                      >
                        {a}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-[#E2E8F0] px-2 py-1">
                  <span className="text-[#64748B] font-semibold">Sub:</span>
                  <div className="flex gap-1">
                    {['left', 'center'].map((a) => (
                      <button
                        key={a}
                        type="button"
                        onClick={() => setSelectedTemplate({ ...selectedTemplate, subOrgAlign: a })}
                        className={`px-2 py-0.5 rounded font-bold capitalize ${
                          (selectedTemplate.subOrgAlign || 'left') === a
                            ? 'bg-[#15803D] text-white'
                            : 'bg-[#F1F5F9] text-[#475569]'
                        }`}
                      >
                        {a}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTool === 'logo' && (
            <div className="space-y-2">
              <label className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-[#15803D] bg-[#F0FDF4] py-2 font-semibold text-[#15803D] cursor-pointer">
                <Upload className="h-4 w-4" />
                Upload Logo Image
                <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload('logo')} />
              </label>
              <div className="space-y-1.5 text-[11px]">
                <div className="flex items-center justify-between rounded-lg border border-[#E2E8F0] px-2.5 py-1.5">
                  <span className="text-[#64748B] font-semibold">Shape:</span>
                  <div className="flex gap-1.5">
                    {[
                      { id: 'square', label: 'Square' },
                      { id: 'round', label: 'Round' },
                    ].map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSelectedTemplate({ ...selectedTemplate, logoShape: s.id })}
                        className={`px-2 py-0.5 rounded font-bold ${
                          (selectedTemplate.logoShape || 'square') === s.id
                            ? 'bg-[#15803D] text-white'
                            : 'bg-[#F1F5F9] text-[#475569]'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-[#E2E8F0] px-2.5 py-1.5">
                  <span className="text-[#64748B] font-semibold">Position:</span>
                  <div className="flex gap-1.5">
                    {['left', 'right'].map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setSelectedTemplate({ ...selectedTemplate, logoPos: p })}
                        className={`px-2 py-0.5 rounded font-bold capitalize ${
                          (selectedTemplate.logoPos || 'left') === p
                            ? 'bg-[#15803D] text-white'
                            : 'bg-[#F1F5F9] text-[#475569]'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <label className="flex items-center gap-2 text-[11px] font-semibold text-[#475569]">
                <span>Size ({selectedTemplate.logoSize || 36}px)</span>
                <input
                  type="range"
                  min="24"
                  max="48"
                  value={selectedTemplate.logoSize || 36}
                  onChange={(e) => setSelectedTemplate({ ...selectedTemplate, logoSize: Number(e.target.value) })}
                  className="flex-1 accent-[#15803D]"
                />
              </label>
            </div>
          )}

          {activeTool === 'color' && (
            <div className="grid grid-cols-2 gap-3">
              <label className="flex items-center justify-between gap-2 rounded-lg border border-[#E2E8F0] px-2.5 py-1.5">
                <span className="font-semibold text-[#475569]">Primary</span>
                <input
                  type="color"
                  value={selectedTemplate.accent || selectedTemplate.accentColor || '#15803D'}
                  onChange={(e) => setSelectedTemplate({ ...selectedTemplate, accent: e.target.value })}
                  className="h-6 w-10 rounded cursor-pointer border-0 bg-transparent"
                />
              </label>
              <label className="flex items-center justify-between gap-2 rounded-lg border border-[#E2E8F0] px-2.5 py-1.5">
                <span className="font-semibold text-[#475569]">Text</span>
                <input
                  type="color"
                  value={selectedTemplate.textColor || '#172B20'}
                  onChange={(e) => setSelectedTemplate({ ...selectedTemplate, textColor: e.target.value })}
                  className="h-6 w-10 rounded cursor-pointer border-0 bg-transparent"
                />
              </label>
            </div>
          )}

          {activeTool === 'bg' && (
            <div className="flex items-center justify-between gap-2">
              <label className="flex items-center gap-2 rounded-lg border border-[#E2E8F0] px-2.5 py-1">
                <span className="font-semibold text-[#475569]">BG Color</span>
                <input
                  type="color"
                  value={selectedTemplate.bgColor || '#FFFFFF'}
                  onChange={(e) => setSelectedTemplate({ ...selectedTemplate, bgColor: e.target.value, bgImage: '' })}
                  className="h-6 w-9 rounded cursor-pointer border-0 bg-transparent"
                />
              </label>
              <label className="rounded-lg bg-[#F0FDF4] px-3 py-1.5 font-semibold text-[#15803D] cursor-pointer">
                + Upload BG Image
                <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload('bgImage')} />
              </label>
            </div>
          )}

          {activeTool === 'layout' && (
            <div className="grid grid-cols-2 gap-2">
              {['Classic Banner', 'Corner L-Frame', 'Curved Wave', 'Minimal White'].map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setSelectedTemplate({ ...selectedTemplate, layout: l })}
                  className={`py-1.5 px-2 rounded-lg font-semibold border ${
                    selectedTemplate.layout === l ? 'border-[#15803D] bg-[#F0FDF4] text-[#15803D]' : 'border-[#E2E8F0]'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          )}

          {activeTool === 'font' && (
            <select
              value={selectedTemplate.fontFamily || 'Inter, sans-serif'}
              onChange={(e) => setSelectedTemplate({ ...selectedTemplate, fontFamily: e.target.value })}
              className="w-full rounded-lg border border-[#E2E8F0] px-2.5 py-1.5 text-xs font-semibold"
            >
              {FONTS.map((f) => (
                <option key={f.label} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>
          )}

          {activeTool === 'element' && (
            <label className="flex items-center justify-between font-semibold text-[#172B20] cursor-pointer">
              <span>Show Barcode on Card</span>
              <input
                type="checkbox"
                checked={selectedTemplate.showBarcode !== false}
                onChange={(e) => setSelectedTemplate({ ...selectedTemplate, showBarcode: e.target.checked })}
                className="h-4 w-4 accent-[#15803D]"
              />
            </label>
          )}

          {activeTool === 'reset' && (
            <p className="text-center text-[#15803D] font-semibold">Template reset to default.</p>
          )}
        </div>

        {/* 8-Tool Grid */}
        <div className="w-full grid grid-cols-4 gap-2 bg-white p-2.5 rounded-2xl border border-[#E2E8F0] shadow-sm">
          {TOOLS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => handleToolClick(id)}
              className={`flex flex-col items-center justify-center gap-1 py-2 rounded-xl text-[11px] font-semibold transition-colors ${
                activeTool === id
                  ? 'bg-[#DCFCE7] text-[#14532D]'
                  : 'bg-[#F8FAFC] text-[#475569] hover:bg-[#F1F5F9]'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </main>

      <div className="p-4 bg-white border-t border-[#E2E8F0] shrink-0">
        <button
          type="button"
          onClick={() => navigate('/enter-details')}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#15803D] py-3 text-sm font-bold text-white shadow-md hover:bg-[#14532D] transition-colors"
        >
          <Check className="h-4 w-4" />
          Save Template
        </button>
      </div>
    </div>
  );
}
