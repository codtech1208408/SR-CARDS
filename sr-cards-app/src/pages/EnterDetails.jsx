import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Upload, Crop, Plus, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

const DEFAULT_FIELDS = [
  { key: 'fullName', label: '1. Name', placeholder: 'Enter full name', enabled: true, value: '' },
  { key: 'father', label: '2. Father', placeholder: "Enter father's name", enabled: true, value: '' },
  { key: 'classOrDesig', label: '3. Class', placeholder: 'e.g. Class X', enabled: true, value: '' },
  { key: 'section', label: '4. Section', placeholder: 'e.g. Section A', enabled: true, value: '' },
  { key: 'phone', label: '5. Phone', placeholder: 'e.g. +91 98765 43210', enabled: true, value: '' },
  { key: 'academicYear', label: '6. Academic Year', placeholder: '2026-27', enabled: true, value: '2026-27' },
  { key: 'idNumber', label: '7. Roll No.', placeholder: 'e.g. SR1001', enabled: true, value: '' },
  { key: 'bloodGroup', label: '8. Blood Group', placeholder: 'e.g. O+', enabled: true, value: '' },
  { key: 'address', label: '9. Resi. Address', placeholder: 'Enter residential address', enabled: true, value: '' },
];

export default function EnterDetails() {
  const navigate = useNavigate();
  const { addCard } = useApp();
  const [fields, setFields] = useState(DEFAULT_FIELDS);
  const [customLabel, setCustomLabel] = useState('');
  const [photo, setPhoto] = useState('');
  const [signature, setSignature] = useState('');
  const [showCrop, setShowCrop] = useState(false);
  const [cropZoom, setCropZoom] = useState(1);
  const [cropX, setCropX] = useState(50);
  const [cropY, setCropY] = useState(50);

  const updateField = (idx, patch) => {
    setFields((prev) => prev.map((f, i) => (i === idx ? { ...f, ...patch } : f)));
  };

  const handleAddCustomField = () => {
    const trimmed = customLabel.trim();
    if (!trimmed) return;
    setFields((prev) => [
      ...prev,
      {
        key: `custom_${Date.now()}`,
        label: `${prev.length + 1}. ${trimmed}`,
        placeholder: `Enter ${trimmed}`,
        enabled: true,
        isCustom: true,
        value: '',
      },
    ]);
    setCustomLabel('');
  };

  const removeField = (idx) => {
    setFields((prev) => prev.filter((_, i) => i !== idx));
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSignatureUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setSignature(reader.result);
    reader.readAsDataURL(file);
  };

  const applyCrop = () => {
    if (!photo) return;
    const img = new window.Image();
    img.onload = () => {
      const size = 300;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      const scale = Math.max(size / img.width, size / img.height) * cropZoom;
      const w = img.width * scale;
      const h = img.height * scale;
      const dx = ((size - w) * cropX) / 100;
      const dy = ((size - h) * cropY) / 100;
      ctx.drawImage(img, dx, dy, w, h);
      setPhoto(canvas.toDataURL('image/jpeg', 0.92));
      setShowCrop(false);
      setCropZoom(1);
      setCropX(50);
      setCropY(50);
    };
    img.src = photo;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const map = {};
    fields.forEach((f) => {
      if (f.enabled) map[f.key] = f.value;
    });
    const card = addCard({
      fullName: map.fullName || 'Student Name',
      classOrDesig: map.classOrDesig || 'X-A',
      idNumber: map.idNumber || 'SR1001',
      ...map,
      photo,
      signature,
    });
    navigate(`/preview-card?id=${card.id}`);
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F8FAFC]">
      <header className="flex items-center gap-3 px-4 py-3 bg-white border-b border-[#E2E8F0] shrink-0">
        <button type="button" onClick={() => navigate(-1)} className="p-1 text-[#172B20]">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-base font-bold text-[#172B20]">Enter Details</h1>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3">
        <form id="details-form" onSubmit={handleSubmit} className="space-y-2.5">
          {fields.map((field, idx) => (
            <div
              key={field.key}
              className="rounded-xl border border-[#DCFCE7] bg-white p-2.5 shadow-sm"
            >
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold text-[#172B20]">{field.label}</label>
                <div className="flex items-center gap-2">
                  {field.isCustom && (
                    <button
                      type="button"
                      onClick={() => removeField(idx)}
                      className="text-red-500 hover:text-red-700 p-0.5"
                      title="Remove field"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                  <input
                    type="checkbox"
                    checked={field.enabled}
                    onChange={(e) => updateField(idx, { enabled: e.target.checked })}
                    className="h-4 w-4 accent-[#15803D] rounded cursor-pointer"
                  />
                </div>
              </div>
              {field.enabled && (
                <input
                  type="text"
                  placeholder={field.placeholder}
                  value={field.value}
                  onChange={(e) => updateField(idx, { value: e.target.value })}
                  className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 text-xs focus:border-[#15803D] focus:bg-white focus:outline-none"
                />
              )}
            </div>
          ))}

          {/* Add Custom Field */}
          <div className="flex items-center gap-2 pt-1">
            <input
              type="text"
              placeholder="Custom field (e.g. House)"
              value={customLabel}
              onChange={(e) => setCustomLabel(e.target.value)}
              className="flex-1 rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs focus:border-[#15803D] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleAddCustomField}
              className="inline-flex items-center gap-1 rounded-xl bg-[#15803D] px-3.5 py-2 text-xs font-bold text-white shrink-0"
            >
              <Plus className="h-3.5 w-3.5" />
              Add
            </button>
          </div>

          {/* Photo Upload */}
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-3">
            <label className="block text-xs font-bold text-[#172B20] mb-2">Photo</label>
            <div className="flex items-center gap-3">
              <div className="h-14 w-14 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] overflow-hidden flex items-center justify-center shrink-0">
                {photo ? (
                  <img src={photo} alt="Preview" className="h-full w-full object-cover" />
                ) : (
                  <span className="text-sm font-bold text-[#94A3B8]">Photo</span>
                )}
              </div>
              <div className="flex-1 space-y-1.5">
                <label className="flex items-center justify-center gap-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] py-1.5 text-xs font-semibold text-[#172B20] cursor-pointer hover:bg-[#F1F5F9]">
                  <Upload className="h-3.5 w-3.5 text-[#15803D]" />
                  Upload Photo
                  <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
                </label>
                <button
                  type="button"
                  onClick={() => photo && setShowCrop(true)}
                  disabled={!photo}
                  className="flex items-center justify-center gap-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] py-1.5 text-xs font-semibold text-[#172B20] disabled:opacity-50"
                >
                  <Crop className="h-3.5 w-3.5 text-[#15803D]" />
                  Crop &amp; Adjust
                </button>
              </div>
            </div>
          </div>

          {/* Signature Upload */}
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-3">
            <label className="block text-xs font-bold text-[#172B20] mb-2">Signature</label>
            <div className="flex items-center gap-3">
              <div className="h-12 w-20 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] overflow-hidden flex items-center justify-center shrink-0">
                {signature ? (
                  <img src={signature} alt="Signature" className="h-full w-full object-contain" />
                ) : (
                  <span className="text-[11px] font-bold text-[#94A3B8]">Sign</span>
                )}
              </div>
              <label className="flex-1 flex items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] py-2 text-xs font-semibold text-[#172B20] cursor-pointer hover:bg-[#F1F5F9]">
                <Upload className="h-3.5 w-3.5 text-[#15803D]" />
                Upload Signature
                <input type="file" accept="image/*" className="hidden" onChange={handleSignatureUpload} />
              </label>
            </div>
          </div>
        </form>
      </main>

      <div className="p-4 bg-white border-t border-[#E2E8F0] shrink-0">
        <button
          type="submit"
          form="details-form"
          className="w-full rounded-xl bg-[#15803D] py-3 text-sm font-bold text-white shadow-md hover:bg-[#14532D] transition-colors"
        >
          Preview Card →
        </button>
      </div>
      {/* Crop & Adjust Modal */}
      {showCrop && photo && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full rounded-2xl bg-white p-4 space-y-3 shadow-xl">
            <h2 className="text-sm font-bold text-[#172B20]">Crop &amp; Adjust Photo</h2>
            <div className="mx-auto h-40 w-40 overflow-hidden rounded-xl border-2 border-[#15803D] bg-[#F8FAFC]">
              <img
                src={photo}
                alt="Crop preview"
                className="h-full w-full object-cover"
                style={{
                  transform: `scale(${cropZoom})`,
                  objectPosition: `${cropX}% ${cropY}%`,
                }}
              />
            </div>
            <div className="space-y-2 text-xs">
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
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowCrop(false)}
                className="rounded-xl border border-[#E2E8F0] py-2 text-xs font-bold text-[#475569]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={applyCrop}
                className="rounded-xl bg-[#15803D] py-2 text-xs font-bold text-white"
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
