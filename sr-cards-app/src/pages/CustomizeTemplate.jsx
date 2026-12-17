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
  Crop,
  RotateCw,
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

const SELECTABLE_FIELDS = [
  { key: 'father', label: '1. Father' },
  { key: 'classOrDesig', label: '2. Class' },
  { key: 'section', label: '3. Section' },
  { key: 'phone', label: '4. Phone' },
  { key: 'academicYear', label: '5. Academic Year' },
  { key: 'idNumber', label: '6. Roll No.' },
  { key: 'bloodGroup', label: '7. Blood Group' },
  { key: 'address', label: '8. Resi. Address' },
];

export default function CustomizeTemplate() {
  const navigate = useNavigate();
  const { selectedTemplate, setSelectedTemplate } = useApp();
  const [activeTool, setActiveTool] = useState('color');
  const [side, setSide] = useState('front');
  const [fieldWarning, setFieldWarning] = useState('');
  const [customFieldName, setCustomFieldName] = useState('');
  const [cropTarget, setCropTarget] = useState(null);
  const [cropZoom, setCropZoom] = useState(1);
  const [cropX, setCropX] = useState(50);
  const [cropY, setCropY] = useState(50);
  const [colorPickerTarget, setColorPickerTarget] = useState(null);
  const draftCardData = (() => {
    try {
      const raw = sessionStorage.getItem('sr_cards_draft_details');
      return raw ? JSON.parse(raw) : undefined;
    } catch {
      return undefined;
    }
  })();

  const handleRotateImage = (field) => {
    const src = selectedTemplate?.[field];
    if (!src) return;
    const img = new window.Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.height;
      canvas.height = img.width;
      const ctx = canvas.getContext('2d');
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate(Math.PI / 2);
      ctx.drawImage(img, -img.width / 2, -img.height / 2);
      setSelectedTemplate({ ...selectedTemplate, [field]: canvas.toDataURL('image/png') });
    };
    img.src = src;
  };

  const applyCropImage = () => {
    const origKey = cropTarget === 'logo' ? 'originalLogo' : 'originalSignature';
    const src = cropTarget ? (selectedTemplate?.[origKey] || selectedTemplate?.[cropTarget]) : null;
    if (!src) return;
    const img = new window.Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const isSig = cropTarget === 'signature';
      canvas.width = 400;
      canvas.height = isSig ? 200 : 400;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const baseScale = Math.max(canvas.width / img.width, canvas.height / img.height);
      const drawW = img.width * baseScale * cropZoom;
      const drawH = img.height * baseScale * cropZoom;
      const offsetX = ((cropX - 50) / 100) * canvas.width;
      const offsetY = ((cropY - 50) / 100) * canvas.height;
      const dx = (canvas.width - drawW) / 2 - offsetX;
      const dy = (canvas.height - drawH) / 2 - offsetY;
      ctx.drawImage(img, dx, dy, drawW, drawH);
      const cropKey = cropTarget === 'logo' ? 'logoCrop' : 'signatureCrop';
      setSelectedTemplate({
        ...selectedTemplate,
        [cropTarget]: canvas.toDataURL('image/png'),
        [cropKey]: { zoom: cropZoom, x: cropX, y: cropY },
      });
      setCropTarget(null);
    };
    img.src = src;
  };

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
    reader.onload = () => {
      if (key === 'logo') {
        setSelectedTemplate({ ...selectedTemplate, logo: reader.result, originalLogo: reader.result });
      } else if (key === 'signature') {
        setSelectedTemplate({ ...selectedTemplate, signature: reader.result, originalSignature: reader.result });
      } else {
        setSelectedTemplate({ ...selectedTemplate, [key]: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveBg = (field, originalField) => {
    const src = selectedTemplate[originalField] || selectedTemplate[field];
    if (!src) return;
    const img = new window.Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const d = imageData.data;
      // Sample top-left corner pixel as background color
      const bgR = d[0], bgG = d[1], bgB = d[2];
      const tolerance = 48;
      for (let i = 0; i < d.length; i += 4) {
        const dist = Math.hypot(d[i] - bgR, d[i + 1] - bgG, d[i + 2] - bgB);
        if (dist < tolerance) {
          d[i + 3] = 0;
        } else if (dist < tolerance + 20) {
          d[i + 3] = Math.round(((dist - tolerance) / 20) * d[i + 3]);
        }
      }
      ctx.putImageData(imageData, 0, 0);
      setSelectedTemplate({ ...selectedTemplate, [field]: canvas.toDataURL('image/png') });
    };
    img.src = src;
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
          <IDCardPreview template={selectedTemplate} side={side} cardData={draftCardData} />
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
                <textarea
                  rows={2}
                  placeholder="School / College Name"
                  value={selectedTemplate.orgName || ''}
                  onChange={(e) => setSelectedTemplate({ ...selectedTemplate, orgName: e.target.value })}
                  className="rounded-lg border border-[#E2E8F0] px-2.5 py-1.5 text-xs font-bold resize-none leading-tight"
                />
                <textarea
                  rows={2}
                  placeholder="Subtitle"
                  value={selectedTemplate.subOrg || ''}
                  onChange={(e) => setSelectedTemplate({ ...selectedTemplate, subOrg: e.target.value })}
                  className="rounded-lg border border-[#E2E8F0] px-2.5 py-1.5 text-xs font-bold resize-none leading-tight"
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
              <div className="grid grid-cols-2 gap-2 text-[11px] font-semibold text-[#475569]">
                <label className="flex flex-col gap-1">
                  <span>Name Size ({selectedTemplate.orgFontSize || 8}px)</span>
                  <input
                    type="range"
                    min="8"
                    max="16"
                    value={selectedTemplate.orgFontSize || 8}
                    onChange={(e) => setSelectedTemplate({ ...selectedTemplate, orgFontSize: Number(e.target.value) })}
                    className="w-full accent-[#15803D]"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span>Sub Size ({selectedTemplate.subOrgFontSize || 8}px)</span>
                  <input
                    type="range"
                    min="6"
                    max="14"
                    value={selectedTemplate.subOrgFontSize || 8}
                    onChange={(e) => setSelectedTemplate({ ...selectedTemplate, subOrgFontSize: Number(e.target.value) })}
                    className="w-full accent-[#15803D]"
                  />
                </label>
              </div>
            </div>
          )}

          {activeTool === 'logo' && (
            <div className="space-y-3">
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 space-y-2.5">
                <p className="text-[11px] font-bold text-[#172B20]">Logo</p>
                <div className="flex items-center gap-2.5">
                  <div className="h-10 w-16 rounded-xl border border-[#E2E8F0] bg-white overflow-hidden flex items-center justify-center shrink-0">
                    {selectedTemplate.logo ? (
                      <img src={selectedTemplate.logo} alt="Logo" className="h-full w-full object-contain" />
                    ) : (
                      <span className="text-[10px] font-bold text-[#94A3B8]">Logo</span>
                    )}
                  </div>
                  <label className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-dashed border-[#15803D] bg-[#F0FDF4] py-2 font-semibold text-[#15803D] cursor-pointer">
                    <Upload className="h-4 w-4" />
                    Upload Logo Image
                    <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload('logo')} />
                  </label>
                </div>
              {selectedTemplate.logo && (
                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                    const saved = selectedTemplate?.logoCrop;
                    setCropZoom(saved?.zoom ?? 1);
                    setCropX(saved?.x ?? 50);
                    setCropY(saved?.y ?? 50);
                    setCropTarget('logo');
                  }}
                      className="flex items-center justify-center gap-1 rounded-lg bg-[#15803D] py-1.5 text-[11px] font-bold text-white"
                    >
                      Preview
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                    const saved = selectedTemplate?.logoCrop;
                    setCropZoom(saved?.zoom ?? 1);
                    setCropX(saved?.x ?? 50);
                    setCropY(saved?.y ?? 50);
                    setCropTarget('logo');
                  }}
                      className="flex items-center justify-center gap-1 rounded-lg border border-[#E2E8F0] bg-white py-1.5 text-[11px] font-semibold text-[#172B20]"
                    >
                      <Crop className="h-3.5 w-3.5 text-[#15803D]" />
                      Crop &amp; Adjust
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleRemoveBg('logo', 'originalLogo')}
                      className="rounded-lg bg-[#15803D] py-1.5 text-[11px] font-bold text-white"
                    >
                      Remove Background
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        selectedTemplate.originalLogo &&
                        setSelectedTemplate({ ...selectedTemplate, logo: selectedTemplate.originalLogo })
                      }
                      className="rounded-lg border border-[#E2E8F0] bg-white py-1.5 text-[11px] font-bold text-[#475569]"
                    >
                      Restore Original
                    </button>
                  </div>
                  {selectedTemplate.originalLogo && selectedTemplate.logo !== selectedTemplate.originalLogo && (
                    <div className="grid grid-cols-2 gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-1.5 text-center text-[10px] font-semibold text-[#64748B]">
                      <div>
                        <img
                          src={selectedTemplate.originalLogo}
                          alt="Original"
                          className="mx-auto h-8 w-8 object-contain"
                        />
                        <span>Original</span>
                      </div>
                      <div>
                        <img
                          src={selectedTemplate.logo}
                          alt="Transparent"
                          className="mx-auto h-8 w-8 object-contain"
                        />
                        <span className="text-[#15803D]">Transparent</span>
                      </div>
                    </div>
                  )}
                </div>
              )}
              <div className="space-y-1.5 text-[11px]">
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

              {/* Signature Upload + Signatory Label */}
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 space-y-2.5">
                <p className="text-[11px] font-bold text-[#172B20]">Signature</p>
                <div className="flex items-center gap-2.5">
                  <div className="h-10 w-16 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] overflow-hidden flex items-center justify-center shrink-0">
                    {selectedTemplate.signature ? (
                      <img src={selectedTemplate.signature} alt="Signature" className="h-full w-full object-contain" />
                    ) : (
                      <span className="text-[10px] font-bold text-[#94A3B8]">Sign</span>
                    )}
                  </div>
                  <label className="flex-1 flex items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] py-2 text-xs font-semibold text-[#172B20] cursor-pointer hover:bg-[#F1F5F9]">
                    <Upload className="h-3.5 w-3.5 text-[#15803D]" />
                    Upload Signature
                    <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload('signature')} />
                  </label>
                </div>
                {selectedTemplate.signature && (
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => {
                      const saved = selectedTemplate?.signatureCrop;
                      setCropZoom(saved?.zoom ?? 1);
                      setCropX(saved?.x ?? 50);
                      setCropY(saved?.y ?? 50);
                      setCropTarget('signature');
                    }}
                      className="flex items-center justify-center gap-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] py-1.5 text-[11px] font-semibold text-[#172B20]"
                    >
                      <Crop className="h-3.5 w-3.5 text-[#15803D]" />
                      Crop &amp; Adjust
                    </button>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleRemoveBg('signature', 'originalSignature')}
                        className="rounded-lg bg-[#15803D] py-1.5 text-[11px] font-bold text-white"
                      >
                        Remove Background
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          selectedTemplate.originalSignature &&
                          setSelectedTemplate({ ...selectedTemplate, signature: selectedTemplate.originalSignature })
                        }
                        className="rounded-lg border border-[#E2E8F0] bg-white py-1.5 text-[11px] font-bold text-[#475569]"
                      >
                        Restore Original
                      </button>
                    </div>
                  </div>
                )}
                <input
                  type="text"
                  placeholder="Authorized Signatory"
                  value={selectedTemplate.signatureLabel ?? ''}
                  onChange={(e) => setSelectedTemplate({ ...selectedTemplate, signatureLabel: e.target.value })}
                  className="w-full rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs text-[#172B20] placeholder:text-[#94A3B8] focus:border-[#15803D] focus:outline-none"
                />
              </div>
              </div>
            </div>
          )}

          {activeTool === 'color' && (
            <div className="space-y-2.5">
              <div className="grid grid-cols-3 gap-2">
                {[
                  { key: 'accent', label: 'Primary', val: selectedTemplate.accent || selectedTemplate.accentColor || '#15803D' },
                  { key: 'textColor', label: 'Text', val: selectedTemplate.textColor || '#172B20' },
                  { key: 'nameColor', label: 'Name', val: selectedTemplate.nameColor || selectedTemplate.accentColor || '#15803D' },
                ].map(({ key, label, val }) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setColorPickerTarget(colorPickerTarget === key ? null : key)}
                    className={`flex items-center justify-between gap-1.5 rounded-lg border px-2 py-1.5 ${
                      colorPickerTarget === key ? 'border-[#15803D] bg-[#F0FDF4]' : 'border-[#E2E8F0] bg-white'
                    }`}
                  >
                    <span className="font-semibold text-[#475569] text-[11px]">{label}</span>
                    <span className="h-5 w-7 rounded border border-black/15 shrink-0" style={{ backgroundColor: val }} />
                  </button>
                ))}
              </div>
              {colorPickerTarget && (
                <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#172B20]">
                      Select {colorPickerTarget === 'accent' ? 'Primary' : colorPickerTarget === 'textColor' ? 'Text' : 'Name'} Color
                    </span>
                    <button
                      type="button"
                      onClick={() => setColorPickerTarget(null)}
                      className="text-[11px] font-bold text-[#15803D]"
                    >
                      Done
                    </button>
                  </div>
                  <div className="grid grid-cols-8 gap-1.5">
                    {[
                      '#15803D', '#166534', '#0F766E', '#0369A1', '#1D4ED8', '#1E3A8A', '#6D28D9', '#7E22CE',
                      '#BE123C', '#DC2626', '#EA580C', '#D97706', '#CA8A04', '#172B20', '#334155', '#000000',
                    ].map((hex) => (
                      <button
                        key={hex}
                        type="button"
                        onClick={() => setSelectedTemplate({ ...selectedTemplate, [colorPickerTarget]: hex })}
                        className="h-7 w-full rounded-md border border-black/15 active:scale-95 transition-transform"
                        style={{ backgroundColor: hex }}
                        aria-label={hex}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="text"
                      value={
                        selectedTemplate[colorPickerTarget] ||
                        (colorPickerTarget === 'textColor' ? '#172B20' : selectedTemplate.accentColor || '#15803D')
                      }
                      onChange={(e) => setSelectedTemplate({ ...selectedTemplate, [colorPickerTarget]: e.target.value })}
                      placeholder="#15803D"
                      className="flex-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 text-xs font-mono text-[#172B20]"
                    />
                    <input
                      type="color"
                      value={
                        selectedTemplate[colorPickerTarget] ||
                        (colorPickerTarget === 'textColor' ? '#172B20' : selectedTemplate.accentColor || '#15803D')
                      }
                      onChange={(e) => setSelectedTemplate({ ...selectedTemplate, [colorPickerTarget]: e.target.value })}
                      className="h-7 w-10 rounded border border-[#E2E8F0] bg-white cursor-pointer"
                    />
                  </div>
                </div>
              )}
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
            <div className="space-y-2">
              <label className="block text-[11px] font-semibold text-[#475569]">
                Header Font
                <select
                  value={selectedTemplate.headerFontFamily || selectedTemplate.fontFamily || 'Inter, sans-serif'}
                  onChange={(e) => setSelectedTemplate({ ...selectedTemplate, headerFontFamily: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#E2E8F0] px-2.5 py-1.5 text-xs font-semibold text-[#172B20]"
                >
                  {FONTS.map((f) => (
                    <option key={f.label} value={f.value}>
                      {f.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block text-[11px] font-semibold text-[#475569]">
                Bottom Fields Font
                <select
                  value={selectedTemplate.bodyFontFamily || selectedTemplate.fontFamily || 'Inter, sans-serif'}
                  onChange={(e) => setSelectedTemplate({ ...selectedTemplate, bodyFontFamily: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#E2E8F0] px-2.5 py-1.5 text-xs font-semibold text-[#172B20]"
                >
                  {FONTS.map((f) => (
                    <option key={f.label} value={f.value}>
                      {f.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          )}

          {activeTool === 'element' && (
            <div className="space-y-2">
              <label className="flex items-center justify-between font-semibold text-[#172B20] cursor-pointer">
                <span>Show Barcode on Card</span>
                <input
                  type="checkbox"
                  checked={selectedTemplate.showBarcode !== false}
                  onChange={(e) => setSelectedTemplate({ ...selectedTemplate, showBarcode: e.target.checked })}
                  className="h-4 w-4 accent-[#15803D]"
                />
              </label>
            </div>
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

        {/* Select Fields (Checkboxes Only, Max 6) */}
        <div className="w-full rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-bold text-[#172B20]">Select Fields</p>
            <span className="text-[10px] font-semibold text-[#64748B]">
              {(selectedTemplate.enabledFields || SELECTABLE_FIELDS.slice(0, 6).map((f) => f.key)).length}/8
            </span>
          </div>
          {fieldWarning && (
            <p className="mb-2 rounded-lg bg-amber-50 border border-amber-200 px-2.5 py-1.5 text-[10.5px] font-semibold text-amber-800">
              {fieldWarning}
            </p>
          )}
          <div className="grid grid-cols-3 gap-1.5 text-[10.5px]">
            {[...SELECTABLE_FIELDS, ...(selectedTemplate.customFields || [])].map(({ key, label }) => {
              const current = selectedTemplate.enabledFields || SELECTABLE_FIELDS.slice(0, 6).map((f) => f.key);
              const checked = current.includes(key);
              return (
                <label
                  key={key}
                  className={`flex items-center gap-1.5 rounded-lg border px-2 py-1.5 cursor-pointer font-semibold ${
                    checked ? 'border-[#15803D] bg-[#F0FDF4] text-[#14532D]' : 'border-[#E2E8F0] text-[#64748B]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => {
                      if (!checked && current.length >= 8) {
                        setFieldWarning('Maximum 8 fields allowed. Please uncheck any one of the 8 fields first.');
                        return;
                      }
                      setFieldWarning('');
                      const next = checked ? current.filter((k) => k !== key) : [...current, key];
                      setSelectedTemplate({ ...selectedTemplate, enabledFields: next });
                    }}
                    className="h-3.5 w-3.5 accent-[#15803D] rounded shrink-0"
                  />
                  <span className="truncate">{label}</span>
                </label>
              );
            })}
          </div>
          <div className="mt-2.5 flex items-center gap-2">
            <input
              type="text"
              placeholder="Custom field (e.g. House)"
              value={customFieldName}
              onChange={(e) => setCustomFieldName(e.target.value)}
              className="flex-1 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs focus:border-[#15803D] focus:bg-white focus:outline-none"
            />
            <button
              type="button"
              onClick={() => {
                const trimmed = customFieldName.trim();
                if (!trimmed) return;
                const current = selectedTemplate.enabledFields || SELECTABLE_FIELDS.slice(0, 6).map((f) => f.key);
                if (current.length >= 8) {
                  setFieldWarning('Maximum 8 fields allowed. Please uncheck any one of the 8 fields first.');
                  return;
                }
                setFieldWarning('');
                const existingCustom = selectedTemplate.customFields || [];
                const newKey = `custom_${Date.now()}`;
                const newField = {
                  key: newKey,
                  label: `${SELECTABLE_FIELDS.length + existingCustom.length + 1}. ${trimmed}`,
                  name: trimmed,
                };
                setSelectedTemplate({
                  ...selectedTemplate,
                  customFields: [...existingCustom, newField],
                  enabledFields: [...current, newKey],
                });
                setCustomFieldName('');
              }}
              className="rounded-xl bg-[#15803D] px-3.5 py-1.5 text-xs font-bold text-white shrink-0"
            >
              + Add
            </button>
          </div>
        </div>
      </main>

      <div className="p-4 bg-white border-t border-[#E2E8F0] shrink-0 grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white py-3 text-sm font-bold text-[#172B20] hover:bg-[#F8FAFC] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>
        <button
          type="button"
          onClick={() => {
            const missing = [];
            const orgName = selectedTemplate?.orgName?.trim() || '';
            const subOrg = selectedTemplate?.subOrg?.trim() || '';
            if (!orgName || orgName === 'Enter Institution Name') missing.push('Institution / Organization Name');
            if (!subOrg || subOrg === 'Enter Sub Title') missing.push('Sub Title');
            if (!selectedTemplate?.logo) missing.push('Logo Image');
            if (!selectedTemplate?.signature) missing.push('Signature Image');
            if (!selectedTemplate?.signatureLabel?.trim()) missing.push('Authorized Signature Label');
            if (Array.isArray(selectedTemplate?.fields) && selectedTemplate.fields.filter((f) => f.enabled).length === 0) {
              missing.push('At least one Card Field');
            }
            if (missing.length > 0) {
              alert(`Please fill all mandatory details before proceeding:\n• ${missing.join('\n• ')}`);
              return;
            }
            navigate('/enter-details');
          }}
          className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-[#15803D] py-3 text-sm font-bold text-white shadow-md hover:bg-[#14532D] transition-colors"
        >
          <Check className="h-4 w-4" />
          Save &amp; Next
        </button>
      </div>

      {cropTarget && selectedTemplate?.[cropTarget] && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-[340px] rounded-2xl bg-white p-4 space-y-4">
            <h3 className="text-sm font-bold text-[#172B20]">
              Crop &amp; Adjust {cropTarget === 'logo' ? 'Logo' : 'Signature'}
            </h3>
            <div
              className={`mx-auto rounded-xl border-2 border-[#15803D] overflow-hidden bg-[#F8FAFC] ${
                cropTarget === 'signature' ? 'w-full h-24' : 'h-44 w-44'
              }`}
            >
              <img
                src={selectedTemplate[cropTarget === 'logo' ? 'originalLogo' : 'originalSignature'] || selectedTemplate[cropTarget]}
                alt="Crop preview"
                className="h-full w-full object-cover"
                style={{
                  transform: `translate(${50 - cropX}%, ${50 - cropY}%) scale(${cropZoom})`,
                  transformOrigin: 'center',
                }}
              />
            </div>
            <div className="space-y-2 text-xs">
              <button
                type="button"
                onClick={() => handleRotateImage(cropTarget)}
                className="flex items-center justify-center gap-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] py-1.5 text-xs font-semibold text-[#172B20]"
              >
                <RotateCw className="h-3.5 w-3.5 text-[#15803D]" />
                Rotate
              </button>
              <label className="block">
                <span className="font-semibold text-[#475569]">Zoom ({cropZoom.toFixed(1)}x)</span>
                <input
                  type="range"
                  min="1"
                  max="2.5"
                  step="0.1"
                  value={cropZoom}
                  onChange={(e) => setCropZoom(Number(e.target.value))}
                  className="w-full accent-[#15803D]"
                />
              </label>
              <label className="block">
                <span className="font-semibold text-[#475569]">Horizontal</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={cropX}
                  onChange={(e) => setCropX(Number(e.target.value))}
                  className="w-full accent-[#15803D]"
                />
              </label>
              <label className="block">
                <span className="font-semibold text-[#475569]">Vertical</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={cropY}
                  onChange={(e) => setCropY(Number(e.target.value))}
                  className="w-full accent-[#15803D]"
                />
              </label>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setCropTarget(null)}
                className="flex-1 rounded-xl border border-[#E2E8F0] py-2 text-xs font-bold text-[#475569]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={applyCropImage}
                className="flex-1 rounded-xl bg-[#15803D] py-2 text-xs font-bold text-white"
              >
                Apply Crop
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
