import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Upload, Crop, RotateCw, Home, ShoppingCart, FolderPlus, Folder, ChevronRight, X, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import IDCardPreview from '../components/IDCardPreview';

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
  const [searchParams] = useSearchParams();
  const { addCard, updateCard, generatedCards, selectedTemplate, setCartIds, folders, createFolder, addCardToFolder } = useApp();
  const [showFolderModal, setShowFolderModal] = useState(false);
  const [folderMode, setFolderMode] = useState('existing');
  const [selectedFolderId, setSelectedFolderId] = useState('');
  const [newFolderName, setNewFolderName] = useState('');
  const [folderToast, setFolderToast] = useState('');
  const editId = searchParams.get('id');
  const existingCard = editId ? generatedCards.find((c) => c.id === editId) : null;
  const draft = (() => {
    try {
      const raw = sessionStorage.getItem('sr_cards_draft_details');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  })();
  const sourceData = existingCard || draft;
  const [fields, setFields] = useState(() => {
    const enabled = selectedTemplate?.enabledFields || ['father', 'classOrDesig', 'section', 'phone', 'academicYear', 'idNumber'];
    const custom = (selectedTemplate?.customFields || []).map((cf) => ({
      key: cf.key,
      label: cf.label,
      placeholder: `Enter ${cf.name || cf.label}`,
      enabled: !enabled || enabled.includes(cf.key),
      value: sourceData?.[cf.key] ?? '',
    }));
    return [
      ...DEFAULT_FIELDS.map((f) => ({
        ...f,
        enabled: f.key === 'fullName' || !enabled || enabled.includes(f.key),
        value: sourceData?.[f.key] ?? f.value,
      })),
      ...custom,
    ].filter((f) => f.enabled);
  });
  const [photo, setPhoto] = useState(sourceData?.photo || '');
  const [signature, setSignature] = useState(sourceData?.signature || '');

  useEffect(() => {
    try {
      const map = {};
      fields.forEach((f) => {
        map[f.key] = f.value;
      });
      sessionStorage.setItem('sr_cards_draft_details', JSON.stringify({ ...map, photo, signature }));
    } catch {
      // ignore storage quota errors
    }
  }, [fields, photo, signature]);
  const [showCrop, setShowCrop] = useState(false);
  const [originalPhoto, setOriginalPhoto] = useState(existingCard?.photo || '');
  const [savedPhotoCrop, setSavedPhotoCrop] = useState({ zoom: 1, x: 50, y: 50 });
  const [pendingSavePayload, setPendingSavePayload] = useState(null);
  const [saveSuccess, setSaveSuccess] = useState(false);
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
    reader.onload = () => {
      setPhoto(reader.result);
      setOriginalPhoto(reader.result);
    };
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
    const src = originalPhoto || photo;
    if (!src) return;
    const img = new window.Image();
    img.onload = () => {
      const cw = 300;
      const ch = 340;
      const canvas = document.createElement('canvas');
      canvas.width = cw;
      canvas.height = ch;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, cw, ch);
      const scale = Math.max(cw / img.width, ch / img.height) * cropZoom;
      const w = img.width * scale;
      const h = img.height * scale;
      const offsetX = ((cropX - 50) / 100) * cw;
      const offsetY = ((cropY - 50) / 100) * ch;
      const dx = (cw - w) / 2 - offsetX;
      const dy = (ch - h) / 2 - offsetY;
      ctx.drawImage(img, dx, dy, w, h);
      setPhoto(canvas.toDataURL('image/jpeg', 0.92));
      setSavedPhotoCrop({ zoom: cropZoom, x: cropX, y: cropY });
      setShowCrop(false);
    };
    img.src = src;
  };

  const handleRotatePhoto = () => {
    if (!photo) return;
    const img = new window.Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.height;
      canvas.height = img.width;
      const ctx = canvas.getContext('2d');
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate(Math.PI / 2);
      ctx.drawImage(img, -img.width / 2, -img.height / 2);
      setPhoto(canvas.toDataURL('image/jpeg', 0.92));
    };
    img.src = photo;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const missingField = fields.find((f) => {
      if (!f.enabled) return false;
      const val = String(f.value || '').trim();
      if (!val) return true;
      if (f.key === 'phone' && val.replace(/^\+?91\s*/, '').replace(/[^0-9]/g, '').length < 10) return true;
      return false;
    });
    if (missingField) {
      window.alert(`Please fill in ${missingField.label.replace(/^\d+\.\s*/, '')} properly.`);
      return;
    }
    if (!photo) {
      window.alert('Please upload a photo before proceeding.');
      return;
    }
    const map = {};
    fields.forEach((f) => {
      if (f.enabled) map[f.key] = f.value;
    });
    const payload = {
      fullName: map.fullName || 'Student Name',
      classOrDesig: map.classOrDesig || 'X-A',
      idNumber: map.idNumber || 'SR1001',
      ...map,
      photo,
      signature,
      template: selectedTemplate ? JSON.parse(JSON.stringify(selectedTemplate)) : null,
      cartOnly: searchParams.get('new') === '1',
    };
    if (!existingCard) {
      const compareKeys = ['fullName', 'father', 'classOrDesig', 'section', 'idNumber', 'phone', 'bloodGroup', 'address'];
      const isDuplicate = generatedCards.some((c) =>
        compareKeys.every((k) => String(c?.[k] || '').trim() === String(payload?.[k] || '').trim())
      );
      if (isDuplicate) {
        alert('This card is already saved!');
        return;
      }
    }
    setPendingSavePayload(payload);
  };

  const confirmSaveCard = () => {
    if (!pendingSavePayload) return;
    if (existingCard) {
      updateCard(existingCard.id, pendingSavePayload);
    } else {
      const saved = addCard(pendingSavePayload);
      if (searchParams.get('new') === '1' && saved?.id) {
        setCartIds((prev) => (prev.includes(saved.id) ? prev : [saved.id, ...prev]));
      }
    }
    try {
      sessionStorage.removeItem('sr_cards_draft_details');
    } catch {
      // ignore
    }
    setFields((prev) => prev.map((f) => ({ ...f, value: f.key === 'academicYear' ? '2026-27' : '' })));
    setPhoto('');
    setPendingSavePayload(null);
    setSaveSuccess(true);
    setTimeout(() => {
      if (searchParams.get('fromCart') === '1') {
        navigate('/cart');
      } else {
        navigate(searchParams.get('new') === '1' ? '/cart' : '/generated-cards');
      }
    }, 900);
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F8FAFC]">
      <header className="flex items-center gap-3 px-4 py-3 bg-white border-b border-[#E2E8F0] shrink-0">
        <button type="button" onClick={() => navigate(-1)} className="p-1 text-[#172B20]">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-base font-bold text-[#172B20]">Enter Details</h1>
        <div className="ml-auto flex items-center gap-1">
          <button
            type="button"
            onClick={() => navigate('/cart')}
            className="p-1.5 rounded-lg text-[#15803D] hover:bg-[#F0FDF4]"
            title="Cart"
          >
            <ShoppingCart className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => navigate('/home')}
            className="p-1.5 rounded-lg text-[#15803D] hover:bg-[#F0FDF4]"
            title="Go to Home"
          >
            <Home className="h-5 w-5" />
          </button>
        </div>
      </header>

      <div className="px-2 py-2 bg-[#F8FAFC] border-b border-[#E2E8F0] shrink-0 flex justify-center overflow-hidden">
        <div className="scale-[1.13] my-3 origin-center">
          <IDCardPreview
            template={selectedTemplate}
            cardData={{
              ...Object.fromEntries(fields.filter((f) => f.enabled).map((f) => [f.key, f.value])),
              photo,
              signature,
            }}
          />
          {pendingSavePayload && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 p-4">
          <div className="w-full max-w-[320px] rounded-2xl bg-white p-5 space-y-4 shadow-xl">
            <h3 className="text-sm font-bold text-[#172B20] text-center">
              Are you sure do you want to save?
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPendingSavePayload(null)}
                className="rounded-xl border border-[#E2E8F0] bg-white py-2.5 text-xs font-bold text-[#475569] hover:bg-[#F8FAFC]"
              >
                No
              </button>
              <button
                type="button"
                onClick={confirmSaveCard}
                className="rounded-xl bg-[#15803D] py-2.5 text-xs font-bold text-white hover:bg-[#14532D]"
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}

      {saveSuccess && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 p-4">
          <div className="rounded-2xl bg-white px-6 py-4 shadow-xl text-center">
            <p className="text-sm font-bold text-[#15803D]">Successfully saved!</p>
          </div>
        </div>
      )}
    </div>
        {pendingSavePayload && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 p-4">
          <div className="w-full max-w-[320px] rounded-2xl bg-white p-5 space-y-4 shadow-xl">
            <h3 className="text-sm font-bold text-[#172B20] text-center">
              Are you sure do you want to save?
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPendingSavePayload(null)}
                className="rounded-xl border border-[#E2E8F0] bg-white py-2.5 text-xs font-bold text-[#475569] hover:bg-[#F8FAFC]"
              >
                No
              </button>
              <button
                type="button"
                onClick={confirmSaveCard}
                className="rounded-xl bg-[#15803D] py-2.5 text-xs font-bold text-white hover:bg-[#14532D]"
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}

      {saveSuccess && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 p-4">
          <div className="rounded-2xl bg-white px-6 py-4 shadow-xl text-center">
            <p className="text-sm font-bold text-[#15803D]">Successfully saved!</p>
          </div>
        </div>
      )}
    </div>

      <main className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3">
        <form id="details-form" onSubmit={handleSubmit} className="space-y-2.5">
          {fields.map((field, idx) => (
            <div
              key={field.key}
              className="rounded-xl border border-[#DCFCE7] bg-white p-2 shadow-sm"
            >
              {field.key === 'bloodGroup' ? (
                <select
                  required
                  value={field.key === 'phone' && String(field.value || '').trim() === '+91' ? '' : field.value}
                  onChange={(e) => updateField(idx, { value: e.target.value })}
                  className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-2 text-xs focus:border-[#15803D] focus:bg-white focus:outline-none"
                >
                  <option value="">{`${idx + 1}. Select Blood Group`}</option>
                  <option value="A+">A Positive (A+)</option>
                  <option value="A-">A Negative (A-)</option>
                  <option value="B+">B Positive (B+)</option>
                  <option value="B-">B Negative (B-)</option>
                  <option value="AB+">AB Positive (AB+)</option>
                  <option value="AB-">AB Negative (AB-)</option>
                  <option value="O+">O Positive (O+)</option>
                  <option value="O-">O Negative (O-)</option>
                </select>
              ) : (
                <input
                  type="text"
                  required
                  placeholder={
                    field.key === 'phone'
                      ? `${idx + 1}. Enter Mobile Number`
                      : `${idx + 1}. Enter ${field.label.replace(/^\d+\.\s*/, '')}`
                  }
                  value={field.key === 'phone' && String(field.value || '').trim() === '+91' ? '' : field.value}
                  onChange={(e) => {
                    let val = e.target.value;
                    if (field.key === 'fullName' || field.key === 'father') {
                      val = val.replace(/[^a-zA-Z\s.]/g, '');
                    } else if (field.key === 'idNumber') {
                      val = val.replace(/[^0-9]/g, '');
                    } else if (field.key === 'phone') {
                      const digits = val.replace(/^\+?91\s*/, '').replace(/[^0-9]/g, '').slice(0, 10);
                      val = digits ? `+91 ${digits}` : '';
                    }
                    updateField(idx, { value: val });
                  }}
                  className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 text-xs text-[#172B20] placeholder:text-[#94A3B8] focus:border-[#15803D] focus:bg-white focus:outline-none"
                />
              )}
              {pendingSavePayload && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 p-4">
          <div className="w-full max-w-[320px] rounded-2xl bg-white p-5 space-y-4 shadow-xl">
            <h3 className="text-sm font-bold text-[#172B20] text-center">
              Are you sure do you want to save?
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPendingSavePayload(null)}
                className="rounded-xl border border-[#E2E8F0] bg-white py-2.5 text-xs font-bold text-[#475569] hover:bg-[#F8FAFC]"
              >
                No
              </button>
              <button
                type="button"
                onClick={confirmSaveCard}
                className="rounded-xl bg-[#15803D] py-2.5 text-xs font-bold text-white hover:bg-[#14532D]"
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}

      {saveSuccess && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 p-4">
          <div className="rounded-2xl bg-white px-6 py-4 shadow-xl text-center">
            <p className="text-sm font-bold text-[#15803D]">Successfully saved!</p>
          </div>
        </div>
      )}
    </div>
          ))}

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
                {pendingSavePayload && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 p-4">
          <div className="w-full max-w-[320px] rounded-2xl bg-white p-5 space-y-4 shadow-xl">
            <h3 className="text-sm font-bold text-[#172B20] text-center">
              Are you sure do you want to save?
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPendingSavePayload(null)}
                className="rounded-xl border border-[#E2E8F0] bg-white py-2.5 text-xs font-bold text-[#475569] hover:bg-[#F8FAFC]"
              >
                No
              </button>
              <button
                type="button"
                onClick={confirmSaveCard}
                className="rounded-xl bg-[#15803D] py-2.5 text-xs font-bold text-white hover:bg-[#14532D]"
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}

      {saveSuccess && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 p-4">
          <div className="rounded-2xl bg-white px-6 py-4 shadow-xl text-center">
            <p className="text-sm font-bold text-[#15803D]">Successfully saved!</p>
          </div>
        </div>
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
                  onClick={() => {
                    if (!photo) return;
                    setCropZoom(savedPhotoCrop.zoom);
                    setCropX(savedPhotoCrop.x);
                    setCropY(savedPhotoCrop.y);
                    setShowCrop(true);
                  }}
                  disabled={!photo}
                  className="flex items-center justify-center gap-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] py-1.5 text-xs font-semibold text-[#172B20] disabled:opacity-50"
                >
                  <Crop className="h-3.5 w-3.5 text-[#15803D]" />
                  Crop &amp; Adjust
                </button>
                {pendingSavePayload && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 p-4">
          <div className="w-full max-w-[320px] rounded-2xl bg-white p-5 space-y-4 shadow-xl">
            <h3 className="text-sm font-bold text-[#172B20] text-center">
              Are you sure do you want to save?
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPendingSavePayload(null)}
                className="rounded-xl border border-[#E2E8F0] bg-white py-2.5 text-xs font-bold text-[#475569] hover:bg-[#F8FAFC]"
              >
                No
              </button>
              <button
                type="button"
                onClick={confirmSaveCard}
                className="rounded-xl bg-[#15803D] py-2.5 text-xs font-bold text-white hover:bg-[#14532D]"
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}

      {saveSuccess && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 p-4">
          <div className="rounded-2xl bg-white px-6 py-4 shadow-xl text-center">
            <p className="text-sm font-bold text-[#15803D]">Successfully saved!</p>
          </div>
        </div>
      )}
    </div>
              {pendingSavePayload && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 p-4">
          <div className="w-full max-w-[320px] rounded-2xl bg-white p-5 space-y-4 shadow-xl">
            <h3 className="text-sm font-bold text-[#172B20] text-center">
              Are you sure do you want to save?
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPendingSavePayload(null)}
                className="rounded-xl border border-[#E2E8F0] bg-white py-2.5 text-xs font-bold text-[#475569] hover:bg-[#F8FAFC]"
              >
                No
              </button>
              <button
                type="button"
                onClick={confirmSaveCard}
                className="rounded-xl bg-[#15803D] py-2.5 text-xs font-bold text-white hover:bg-[#14532D]"
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}

      {saveSuccess && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 p-4">
          <div className="rounded-2xl bg-white px-6 py-4 shadow-xl text-center">
            <p className="text-sm font-bold text-[#15803D]">Successfully saved!</p>
          </div>
        </div>
      )}
    </div>
            {pendingSavePayload && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 p-4">
          <div className="w-full max-w-[320px] rounded-2xl bg-white p-5 space-y-4 shadow-xl">
            <h3 className="text-sm font-bold text-[#172B20] text-center">
              Are you sure do you want to save?
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPendingSavePayload(null)}
                className="rounded-xl border border-[#E2E8F0] bg-white py-2.5 text-xs font-bold text-[#475569] hover:bg-[#F8FAFC]"
              >
                No
              </button>
              <button
                type="button"
                onClick={confirmSaveCard}
                className="rounded-xl bg-[#15803D] py-2.5 text-xs font-bold text-white hover:bg-[#14532D]"
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}

      {saveSuccess && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 p-4">
          <div className="rounded-2xl bg-white px-6 py-4 shadow-xl text-center">
            <p className="text-sm font-bold text-[#15803D]">Successfully saved!</p>
          </div>
        </div>
      )}
    </div>

        </form>
      </main>

      <div className="p-4 bg-white border-t border-[#E2E8F0] shrink-0 space-y-2.5">
        {folderToast && (
          <div className="rounded-xl bg-[#ECFDF5] border border-[#86EFAC] px-3 py-2 text-xs font-bold text-[#15803D] text-center">
            {folderToast}
          </div>
        )}
        <button
          type="button"
          onClick={() => {
            const form = document.getElementById('details-form');
            if (form && !form.reportValidity()) return;
            setFolderMode(folders.length > 0 ? 'existing' : 'new');
            setSelectedFolderId(folders[0]?.id || '');
            setShowFolderModal(true);
          }}
          className="w-full flex items-center justify-between rounded-xl border border-[#86EFAC] bg-[#F0FDF4] px-3.5 py-2.5 text-sm font-bold text-[#172B20] hover:bg-[#DCFCE7] transition-colors"
        >
          <span className="flex items-center gap-2">
            <FolderPlus className="h-4 w-4 text-[#15803D]" />
            Add to Folder
          </span>
          <ChevronRight className="h-4 w-4 text-[#64748B]" />
        </button>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white py-3 text-sm font-bold text-[#172B20] hover:bg-[#F8FAFC] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
          <button
            type="submit"
            form="details-form"
            className="w-full rounded-xl bg-[#15803D] py-3 text-sm font-bold text-white shadow-md hover:bg-[#14532D] transition-colors"
          >
            {searchParams.get('new') === '1' ? 'Save & Add to Cart' : 'Save & Next →'}
          </button>
        </div>
        {showFolderModal && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 p-3">
            <div className="w-full max-w-[330px] rounded-2xl bg-white p-4 space-y-3.5 shadow-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Folder className="h-5 w-5 text-[#15803D]" />
                  <h3 className="text-base font-bold text-[#172B20]">Add to Folder</h3>
                </div>
                <button type="button" onClick={() => setShowFolderModal(false)} className="p-1 text-[#64748B] hover:text-[#172B20]">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setFolderMode('existing')}
                  className={`flex items-start gap-2 rounded-xl border p-2.5 text-left transition-all ${
                    folderMode === 'existing' ? 'border-[#15803D] bg-[#F0FDF4]' : 'border-[#E2E8F0] bg-white'
                  }`}
                >
                  <span className={`mt-0.5 h-4 w-4 rounded-full border-2 flex items-center justify-center shrink-0 ${folderMode === 'existing' ? 'border-[#15803D]' : 'border-[#CBD5E1]'}`}>
                    {folderMode === 'existing' && <span className="h-2 w-2 rounded-full bg-[#15803D]" />}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#172B20]">Add to Existing Folder</p>
                    <p className="text-[10px] text-[#64748B]">Choose from your folders</p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setFolderMode('new')}
                  className={`flex items-start gap-2 rounded-xl border p-2.5 text-left transition-all ${
                    folderMode === 'new' ? 'border-[#15803D] bg-[#F0FDF4]' : 'border-[#E2E8F0] bg-white'
                  }`}
                >
                  <span className={`mt-0.5 h-4 w-4 rounded-full border-2 flex items-center justify-center shrink-0 ${folderMode === 'new' ? 'border-[#15803D]' : 'border-[#CBD5E1]'}`}>
                    {folderMode === 'new' && <span className="h-2 w-2 rounded-full bg-[#15803D]" />}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#172B20]">Create New Folder</p>
                    <p className="text-[10px] text-[#64748B]">Create a new folder name</p>
                  </div>
                </button>
              </div>
              {folderMode === 'existing' ? (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-[#172B20]">
                    <span>Select Folder</span>
                    <span className="text-[#64748B] font-semibold">{folders.length} Folders</span>
                  </div>
                  <div className="max-h-[200px] overflow-y-auto space-y-2 pr-1">
                    {folders.length === 0 ? (
                      <p className="text-xs text-[#64748B] text-center py-4">No folders yet. Switch to Create New Folder.</p>
                    ) : (
                      folders.map((fld) => {
                        const checked = selectedFolderId === fld.id;
                        return (
                          <button
                            key={fld.id}
                            type="button"
                            onClick={() => setSelectedFolderId(fld.id)}
                            className={`w-full flex items-center gap-3 rounded-xl border p-3 text-left transition-all ${
                              checked ? 'border-[#15803D] bg-[#F0FDF4]' : 'border-[#E2E8F0] bg-white'
                            }`}
                          >
                            <span className={`h-5 w-5 rounded-md border flex items-center justify-center shrink-0 ${checked ? 'bg-[#15803D] border-[#15803D] text-white' : 'border-[#CBD5E1] bg-white'}`}>
                              {checked && <Check className="h-3.5 w-3.5" />}
                            </span>
                            <Folder className="h-6 w-6 text-[#F59E0B] fill-[#FBBF24] shrink-0" />
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-bold text-[#172B20] truncate">{fld.name}</p>
                              <p className="text-[11px] text-[#64748B]">{fld.cards?.length || 0} Cards</p>
                            </div>
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#172B20]">New Folder Name</label>
                  <input
                    type="text"
                    value={newFolderName}
                    onChange={(e) => setNewFolderName(e.target.value)}
                    placeholder="e.g. Class 10 - Section A"
                    className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2.5 text-sm text-[#172B20] focus:border-[#15803D] focus:outline-none"
                  />
                </div>
              )}
              <button
                type="button"
                onClick={() => {
                  const dataObj = {};
                  fields.forEach((f) => {
                    dataObj[f.key] = f.value;
                  });
                  const cardPayload = {
                    id: `card-${Date.now()}`,
                    templateId: selectedTemplate?.id,
                    template: selectedTemplate,
                    ...dataObj,
                    photo,
                    signature,
                    createdAt: new Date().toISOString(),
                  };
                  let targetName = '';
                  if (folderMode === 'new') {
                    const created = createFolder(newFolderName);
                    if (!created) return;
                    addCardToFolder(created.id, cardPayload);
                    targetName = created.name;
                    setNewFolderName('');
                  } else {
                    const target = folders.find((f) => f.id === selectedFolderId);
                    if (!target) return;
                    const compareKeys = ['fullName', 'father', 'classOrDesig', 'section', 'idNumber', 'phone', 'bloodGroup', 'address'];
                    const isDup = (target.cards || []).some((c) =>
                      compareKeys.every((k) => String(c?.[k] || '').trim() === String(cardPayload?.[k] || '').trim())
                    );
                    if (isDup) {
                      alert('This card is already in this folder!');
                      return;
                    }
                    addCardToFolder(target.id, cardPayload);
                    targetName = target.name;
                  }
                  setShowFolderModal(false);
                  setFolderToast(`Added to "${targetName}"`);
                  setTimeout(() => setFolderToast(''), 2500);
                }}
                className="w-full rounded-xl bg-[#15803D] py-3 text-sm font-bold text-white shadow-md hover:bg-[#14532D] transition-colors"
              >
                Add to Folder
              </button>
            </div>
          </div>
        )}
        {pendingSavePayload && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 p-4">
          <div className="w-full max-w-[320px] rounded-2xl bg-white p-5 space-y-4 shadow-xl">
            <h3 className="text-sm font-bold text-[#172B20] text-center">
              Are you sure do you want to save?
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPendingSavePayload(null)}
                className="rounded-xl border border-[#E2E8F0] bg-white py-2.5 text-xs font-bold text-[#475569] hover:bg-[#F8FAFC]"
              >
                No
              </button>
              <button
                type="button"
                onClick={confirmSaveCard}
                className="rounded-xl bg-[#15803D] py-2.5 text-xs font-bold text-white hover:bg-[#14532D]"
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}

      {saveSuccess && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 p-4">
          <div className="rounded-2xl bg-white px-6 py-4 shadow-xl text-center">
            <p className="text-sm font-bold text-[#15803D]">Successfully saved!</p>
          </div>
        </div>
      )}
    </div>
      {/* Crop & Adjust Modal */}
      {showCrop && photo && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full rounded-2xl bg-white p-4 space-y-3 shadow-xl">
            <h2 className="text-sm font-bold text-[#172B20]">Crop &amp; Adjust Photo</h2>
            <div className="mx-auto w-40 h-[182px] overflow-hidden rounded-xl border-2 border-[#15803D] bg-[#F8FAFC]">
              <img
                src={originalPhoto || photo}
                alt="Crop preview"
                className="h-full w-full object-cover"
                style={{
                  transform: `translate(${50 - cropX}%, ${50 - cropY}%) scale(${cropZoom})`,
                  transformOrigin: 'center',
                }}
              />
              {pendingSavePayload && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 p-4">
          <div className="w-full max-w-[320px] rounded-2xl bg-white p-5 space-y-4 shadow-xl">
            <h3 className="text-sm font-bold text-[#172B20] text-center">
              Are you sure do you want to save?
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPendingSavePayload(null)}
                className="rounded-xl border border-[#E2E8F0] bg-white py-2.5 text-xs font-bold text-[#475569] hover:bg-[#F8FAFC]"
              >
                No
              </button>
              <button
                type="button"
                onClick={confirmSaveCard}
                className="rounded-xl bg-[#15803D] py-2.5 text-xs font-bold text-white hover:bg-[#14532D]"
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}

      {saveSuccess && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 p-4">
          <div className="rounded-2xl bg-white px-6 py-4 shadow-xl text-center">
            <p className="text-sm font-bold text-[#15803D]">Successfully saved!</p>
          </div>
        </div>
      )}
    </div>
            <div className="space-y-2 text-xs">
              <button
                type="button"
                onClick={handleRotatePhoto}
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
              {pendingSavePayload && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 p-4">
          <div className="w-full max-w-[320px] rounded-2xl bg-white p-5 space-y-4 shadow-xl">
            <h3 className="text-sm font-bold text-[#172B20] text-center">
              Are you sure do you want to save?
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPendingSavePayload(null)}
                className="rounded-xl border border-[#E2E8F0] bg-white py-2.5 text-xs font-bold text-[#475569] hover:bg-[#F8FAFC]"
              >
                No
              </button>
              <button
                type="button"
                onClick={confirmSaveCard}
                className="rounded-xl bg-[#15803D] py-2.5 text-xs font-bold text-white hover:bg-[#14532D]"
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}

      {saveSuccess && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 p-4">
          <div className="rounded-2xl bg-white px-6 py-4 shadow-xl text-center">
            <p className="text-sm font-bold text-[#15803D]">Successfully saved!</p>
          </div>
        </div>
      )}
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
              {pendingSavePayload && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 p-4">
          <div className="w-full max-w-[320px] rounded-2xl bg-white p-5 space-y-4 shadow-xl">
            <h3 className="text-sm font-bold text-[#172B20] text-center">
              Are you sure do you want to save?
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPendingSavePayload(null)}
                className="rounded-xl border border-[#E2E8F0] bg-white py-2.5 text-xs font-bold text-[#475569] hover:bg-[#F8FAFC]"
              >
                No
              </button>
              <button
                type="button"
                onClick={confirmSaveCard}
                className="rounded-xl bg-[#15803D] py-2.5 text-xs font-bold text-white hover:bg-[#14532D]"
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}

      {saveSuccess && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 p-4">
          <div className="rounded-2xl bg-white px-6 py-4 shadow-xl text-center">
            <p className="text-sm font-bold text-[#15803D]">Successfully saved!</p>
          </div>
        </div>
      )}
    </div>
            {pendingSavePayload && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 p-4">
          <div className="w-full max-w-[320px] rounded-2xl bg-white p-5 space-y-4 shadow-xl">
            <h3 className="text-sm font-bold text-[#172B20] text-center">
              Are you sure do you want to save?
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPendingSavePayload(null)}
                className="rounded-xl border border-[#E2E8F0] bg-white py-2.5 text-xs font-bold text-[#475569] hover:bg-[#F8FAFC]"
              >
                No
              </button>
              <button
                type="button"
                onClick={confirmSaveCard}
                className="rounded-xl bg-[#15803D] py-2.5 text-xs font-bold text-white hover:bg-[#14532D]"
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}

      {saveSuccess && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 p-4">
          <div className="rounded-2xl bg-white px-6 py-4 shadow-xl text-center">
            <p className="text-sm font-bold text-[#15803D]">Successfully saved!</p>
          </div>
        </div>
      )}
    </div>
          {pendingSavePayload && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 p-4">
          <div className="w-full max-w-[320px] rounded-2xl bg-white p-5 space-y-4 shadow-xl">
            <h3 className="text-sm font-bold text-[#172B20] text-center">
              Are you sure do you want to save?
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPendingSavePayload(null)}
                className="rounded-xl border border-[#E2E8F0] bg-white py-2.5 text-xs font-bold text-[#475569] hover:bg-[#F8FAFC]"
              >
                No
              </button>
              <button
                type="button"
                onClick={confirmSaveCard}
                className="rounded-xl bg-[#15803D] py-2.5 text-xs font-bold text-white hover:bg-[#14532D]"
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}

      {saveSuccess && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 p-4">
          <div className="rounded-2xl bg-white px-6 py-4 shadow-xl text-center">
            <p className="text-sm font-bold text-[#15803D]">Successfully saved!</p>
          </div>
        </div>
      )}
    </div>
      )}
      {pendingSavePayload && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 p-4">
          <div className="w-full max-w-[320px] rounded-2xl bg-white p-5 space-y-4 shadow-xl">
            <h3 className="text-sm font-bold text-[#172B20] text-center">
              Are you sure do you want to save?
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPendingSavePayload(null)}
                className="rounded-xl border border-[#E2E8F0] bg-white py-2.5 text-xs font-bold text-[#475569] hover:bg-[#F8FAFC]"
              >
                No
              </button>
              <button
                type="button"
                onClick={confirmSaveCard}
                className="rounded-xl bg-[#15803D] py-2.5 text-xs font-bold text-white hover:bg-[#14532D]"
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}

      {saveSuccess && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 p-4">
          <div className="rounded-2xl bg-white px-6 py-4 shadow-xl text-center">
            <p className="text-sm font-bold text-[#15803D]">Successfully saved!</p>
          </div>
        </div>
      )}
    </div>
  );
}
