import { useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Check,
  Upload,
  Sparkles,
  Palette,
  Save,
  Printer,
  X,
  CheckCircle2,
  Trash2,
  Undo2,
  Redo2,
  Grid,
  Scan,
  ZoomIn,
  ZoomOut,
  Plus,
  Lock,
  Unlock,
  RotateCcw,
  AlertTriangle,
  Layers,
  Users,
  ShoppingCart,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useAdmin } from '../../context/AdminContext';
import { usePageSEO } from '../../utils/seo';
import {
  ID_CARD_PRINT_SPECS,
  buildExactPrintCardsHtml,
  openRawHtmlWindow,
  downloadRawHtmlFile,
} from '../../utils/exportUtils';
import CardCanvasRenderer from '../../components/generator/CardCanvasRenderer';
import BatchPeopleManager from '../../components/generator/BatchPeopleManager';
import OrderCheckoutPanel from '../../components/generator/OrderCheckoutPanel';
import { createBarcodeSvgMarkup, createQrDataUrl } from '../../components/generator/BarcodeQR';

const BASE_FIELDS = [
  { key: 'name', num: 1, label: 'Name', placeholder: 'Enter full name' },
  { key: 'father', num: 2, label: 'Father', placeholder: "Enter father's name" },
  { key: 'className', num: 3, label: 'Class', placeholder: 'e.g. Class X' },
  { key: 'section', num: 4, label: 'Section', placeholder: 'e.g. Section A' },
  { key: 'phone', num: 5, label: 'Phone', placeholder: 'e.g. +91 98765 43210' },
  { key: 'academicYear', num: 6, label: 'Academic Year', placeholder: 'e.g. 2026-27' },
  { key: 'rollNo', num: 7, label: 'Roll No.', placeholder: 'e.g. STU2026001' },
  { key: 'bloodGroup', num: 8, label: 'Blood Group', placeholder: 'e.g. O+' },
  { key: 'resiAddress', num: 9, label: 'Resi. Address', placeholder: 'Enter residential address' },
];

const DEFAULT_DESIGN = {
  layoutStyle: 'banner',
  primaryColor: '#14532D',
  secondaryColor: '#15803D',
  cardBgColor: '#FFFFFF',
  textColor: '#172B20',
  bgMode: 'gradient',
  bgImage: '',
  bgOpacity: 0.15,
  showPattern: false,
  cornerStyle: 'rounded',
  borderWidth: 1,
  borderColor: '#CBD5E1',
  fontFamily: 'sans',
  fontSize: 11,
  lineHeight: 1.35,
  letterSpacing: 0,
  bold: true,
  italic: false,
  underline: false,
  align: 'left',
  photoShape: 'rounded',
  photoFit: 'cover',
  codeType: 'barcode',
  footerBadge: 'IDENTITY CARD',
  customText: '',
  offsets: {},
  locked: {},
  backOptions: {
    showOrgAddress: true,
    showEmergency: true,
    emergencyContact: '',
    showReturn: true,
    returnText: 'If found, please return this card to the issuing institution office.',
    showTerms: false,
    termsText: 'Non-transferable. Must be worn on campus at all times.',
    showQr: true,
    showSignature: true,
  },
};

function UploadBox({ label, preview, lowResWarn, onUpload, onClear }) {
  return (
    <div className="flex flex-col items-center">
      <span className="inline-block rounded-t-xl bg-[#15803D] px-3.5 py-1 text-[11px] font-bold text-white shadow-sm">
        {label}
      </span>
      <div className="relative w-full rounded-2xl border-2 border-[#15803D]/50 bg-[#F0FDF4] p-2.5 text-center transition-colors hover:border-[#15803D]">
        {preview ? (
          <div className="flex flex-col items-center gap-1">
            <img
              src={preview}
              alt={label}
              className="h-11 max-w-full rounded-lg object-contain bg-white p-0.5 border border-[#DCFCE7]"
            />
            {lowResWarn && (
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-amber-700">
                <AlertTriangle className="h-3 w-3" />
                Low res
              </span>
            )}
            <div className="flex items-center gap-2">
              <label className="cursor-pointer text-[11px] font-semibold text-[#15803D] hover:underline">
                Change
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => onUpload(e.target.files?.[0])}
                  className="hidden"
                />
              </label>
              <button
                type="button"
                onClick={onClear}
                aria-label={`Remove ${label}`}
                className="text-[11px] font-semibold text-red-600 hover:underline inline-flex items-center gap-0.5"
              >
                <Trash2 className="h-3 w-3" />
                Remove
              </button>
            </div>
          </div>
        ) : (
          <label className="flex cursor-pointer flex-col items-center justify-center gap-1 py-2">
            <Upload className="h-4 w-4 text-[#15803D]" />
            <span className="text-xs font-medium text-[#172B20]">Click here to upload</span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => onUpload(e.target.files?.[0])}
              className="hidden"
            />
          </label>
        )}
      </div>
    </div>
  );
}

export default function GenerateIDCards() {
  usePageSEO({
    title: 'Generate ID Cards | SR CARDS Dashboard',
    description:
      'Visual ID card design editor, batch CSV/photo import, front/back preview, and combined order placement.',
    path: '/dashboard/generate',
  });

  const location = useLocation();
  const navigate = useNavigate();
  const { institution, addSavedCard, masterDesigns, saveMasterDesign, deleteMasterDesign } = useAuth();
  const { templates, templateStatus } = useAdmin();
  const previewSectionRef = useRef(null);
  const fieldsListRef = useRef(null);

  const enabledTemplates = templates.filter((t) => templateStatus[t.id] !== false);
  const incomingCard = location.state?.card || null;

  const initialTemplate =
    enabledTemplates.find((t) => t.id === incomingCard?.templateId) ||
    enabledTemplates[0] || {
      id: 'tpl-01',
      name: 'Teal Curve Staff',
      orientation: 'Horizontal',
      category: 'School',
    };

  const [activeTab, setActiveTab] = useState('editor'); // 'editor' | 'batch' | 'order'
  const [selectedTemplate, setSelectedTemplate] = useState(initialTemplate);
  const [orientation, setOrientation] = useState(
    incomingCard?.orientation || initialTemplate.orientation || 'Horizontal'
  );

  // Fields & Custom Fields
  const [customFields, setCustomFields] = useState([]);
  const [newCustomLabel, setNewCustomLabel] = useState('');
  const allFields = [...BASE_FIELDS, ...customFields];

  const [selectedFields, setSelectedFields] = useState(
    incomingCard?.generatorMeta?.selectedFields || {
      name: true,
      father: true,
      className: true,
      section: true,
      phone: true,
      academicYear: true,
      rollNo: true,
      bloodGroup: true,
      resiAddress: true,
    }
  );

  const [fieldValues, setFieldValues] = useState({
    name: incomingCard?.sampleData?.personName || '',
    father: incomingCard?.generatorMeta?.father || '',
    className: incomingCard?.sampleData?.field1Value || '',
    section: incomingCard?.generatorMeta?.section || '',
    phone: incomingCard?.generatorMeta?.phone || '',
    academicYear: incomingCard?.generatorMeta?.academicYear || '2026-27',
    rollNo: incomingCard?.sampleData?.idNumber || '',
    bloodGroup: incomingCard?.sampleData?.field2Value || '',
    resiAddress: incomingCard?.generatorMeta?.resiAddress || '',
  });

  // Institution & Uploads
  const [institutionName, setInstitutionName] = useState(incomingCard?.sampleData?.org || '');
  const [tagline, setTagline] = useState(incomingCard?.generatorMeta?.tagline || '');
  const [includeTagline, setIncludeTagline] = useState(
    incomingCard?.generatorMeta?.includeTagline ?? true
  );
  const [institutionAddress, setInstitutionAddress] = useState(
    incomingCard?.generatorMeta?.institutionAddress || ''
  );

  const [logoPreview, setLogoPreview] = useState(incomingCard?.generatorMeta?.logoPreview || '');
  const [signaturePreview, setSignaturePreview] = useState(
    incomingCard?.generatorMeta?.signaturePreview || ''
  );
  const [photoPreview, setPhotoPreview] = useState(incomingCard?.generatorMeta?.photoPreview || '');
  const [lowResFlags, setLowResFlags] = useState({ logo: false, signature: false, photo: false });

  // Visual Editor State + Undo/Redo History
  const [design, setDesign] = useState(DEFAULT_DESIGN);
  const [history, setHistory] = useState([DEFAULT_DESIGN]);
  const [historyIdx, setHistoryIdx] = useState(0);
  const [editorSubPanel, setEditorSubPanel] = useState('colours'); // 'colours' | 'typography' | 'shapes' | 'back'
  const [previewSide, setPreviewSide] = useState('front'); // 'front' | 'back' | 'both'
  const [zoom, setZoom] = useState(1);
  const [showGuides, setShowGuides] = useState(false);
  const [snapToGrid, setSnapToGrid] = useState(false);
  const [selectedElement, setSelectedElement] = useState(null);

  // Batch & People State
  const [batchName, setBatchName] = useState('Main Batch 2026-27');
  const [batchPeople, setBatchPeople] = useState([]);

  const [designModalOpen, setDesignModalOpen] = useState(false);
  const [masterNameInput, setMasterNameInput] = useState('');
  const [notice, setNotice] = useState('');

  const updateDesign = (updater) => {
    setDesign((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : { ...prev, ...updater };
      const sliced = history.slice(0, historyIdx + 1);
      setHistory([...sliced, next]);
      setHistoryIdx(sliced.length);
      return next;
    });
  };

  const handleUndo = () => {
    if (historyIdx > 0) {
      const nextIdx = historyIdx - 1;
      setHistoryIdx(nextIdx);
      setDesign(history[nextIdx]);
    }
  };

  const handleRedo = () => {
    if (historyIdx < history.length - 1) {
      const nextIdx = historyIdx + 1;
      setHistoryIdx(nextIdx);
      setDesign(history[nextIdx]);
    }
  };

  const handleResetDesign = () => {
    updateDesign(DEFAULT_DESIGN);
    setNotice('Reset design to default preset.');
  };

  const handleFileUpload = (file, setter, flagKey) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      setter(reader.result);
      const img = new Image();
      img.onload = () => {
        const isLow = img.naturalWidth < 250 || img.naturalHeight < 250;
        if (flagKey) {
          setLowResFlags((prev) => ({ ...prev, [flagKey]: isLow }));
        }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  const handleAddCustomField = () => {
    const label = newCustomLabel.trim();
    if (!label) {
      setNotice('Please type a field name (e.g. House, Bus Route) before clicking Add.');
      return;
    }
    const key = `custom_${Date.now()}`;
    const num = BASE_FIELDS.length + customFields.length + 1;
    setCustomFields((prev) => [
      ...prev,
      { key, num, label, placeholder: `Enter ${label}` },
    ]);
    setSelectedFields((prev) => ({ ...prev, [key]: true }));
    setFieldValues((prev) => ({ ...prev, [key]: '' }));
    setNewCustomLabel('');
    setNotice(`Added custom field "${label}".`);
    setTimeout(() => {
      if (fieldsListRef.current) {
        fieldsListRef.current.scrollTop = fieldsListRef.current.scrollHeight;
      }
    }, 50);
  };

  const handleRemoveCustomField = (key) => {
    setCustomFields((prev) => prev.filter((f) => f.key !== key));
    setSelectedFields((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const handleSaveMasterDesign = () => {
    const name = masterNameInput.trim() || `${selectedTemplate.name} Master`;
    saveMasterDesign({
      name,
      orientation,
      templateId: selectedTemplate.id,
      design,
      institutionName,
      tagline,
      includeTagline,
      institutionAddress,
    });
    setMasterNameInput('');
    setNotice(`Master design "${name}" saved for reuse across batches.`);
  };

  const handleSaveCard = () => {
    const personName = fieldValues.name.trim() || 'Sample Cardholder';
    const initials = personName
      .split(' ')
      .filter(Boolean)
      .map((w) => w[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();

    addSavedCard({
      id: incomingCard?.id,
      templateId: selectedTemplate.id,
      templateName: selectedTemplate.name,
      orientation,
      category: selectedTemplate.category || 'School',
      headerBg: selectedTemplate.headerBg || 'bg-gradient-to-r from-[#14532D] to-[#15803D]',
      badgeBg: selectedTemplate.badgeBg || 'bg-[#DCFCE7] text-[#14532D]',
      sampleData: {
        org: institutionName.trim() || institution?.name || 'SR Institution',
        personName,
        idLabel: 'Roll No.',
        idNumber: fieldValues.rollNo.trim() || 'ID-2026-01',
        field1Label: 'Class',
        field1Value:
          [fieldValues.className.trim(), fieldValues.section.trim()].filter(Boolean).join(' - ') ||
          'General',
        field2Label: 'Blood Group',
        field2Value: fieldValues.bloodGroup.trim() || 'O+',
        footerText:
          (includeTagline && tagline.trim()) ||
          `ACADEMIC YEAR • ${fieldValues.academicYear.trim() || '2026-27'}`,
        initials: initials || 'ID',
      },
      generatorMeta: {
        ...fieldValues,
        tagline,
        includeTagline,
        institutionAddress,
        logoPreview,
        signaturePreview,
        photoPreview,
        selectedFields,
      },
    });
    setNotice('ID Card saved to Saved ID Cards!');
  };

  const visibleFields = allFields.filter((f) => selectedFields[f.key]);

  const handlePrintExactCard = async () => {
    const spec = ID_CARD_PRINT_SPECS[orientation] || ID_CARD_PRINT_SPECS.Horizontal;
    const rollVal = fieldValues.rollNo.trim() || 'SR2026001';
    const qrPayload = `${rollVal} | ${fieldValues.name.trim() || 'Student'} | ${
      institutionName.trim() || institution?.name || 'SR Institution'
    }`;

    let codeMarkup = '';
    if (design.codeType === 'qr') {
      const qrUrl = await createQrDataUrl(qrPayload, 120);
      if (qrUrl) {
        codeMarkup = `<img src="${qrUrl}" alt="QR Code" style="width:7.5mm;height:7.5mm;object-fit:contain;display:block;border-radius:1mm;" />`;
      }
    } else if (design.codeType === 'barcode') {
      codeMarkup = createBarcodeSvgMarkup(rollVal);
    }

    const htmlDoc = buildExactPrintCardsHtml({
      title: `ID Card — ${fieldValues.name.trim() || 'Generated Card'}`,
      order: {
        orderId: fieldValues.academicYear.trim() || 'SR CARDS',
        institutionName: institutionName.trim() || institution?.name || 'SR Institution',
        templateName: selectedTemplate.name,
      },
      cards: [
        {
          name: fieldValues.name.trim() || 'Student / Member Name',
          idNo: fieldValues.rollNo.trim() || 'ID-2026-01',
          detail:
            [fieldValues.className.trim(), fieldValues.section.trim()].filter(Boolean).join(' - ') ||
            'General',
          bloodGroup: fieldValues.bloodGroup.trim() || 'O+',
          phone: fieldValues.phone.trim(),
          photoUrl: photoPreview,
          signatureUrl: signaturePreview,
          tagline: includeTagline ? tagline.trim() : '',
          codeMarkup,
          hdrStyle: `background: linear-gradient(135deg, ${design.primaryColor}, ${design.secondaryColor});`,
          extraFields: visibleFields
            .filter((f) => f.key !== 'name')
            .map((f) => ({
              label: f.label,
              value: fieldValues[f.key]?.trim() || '—',
            })),
        },
      ],
      orientation,
      mode: 'individual',
    });

    const opened = openRawHtmlWindow(htmlDoc);
    if (!opened) {
      downloadRawHtmlFile(`id-card-${orientation.toLowerCase()}.html`, htmlDoc);
    }
    setNotice(`Opened print view (${orientation}: ${spec.widthCm}cm × ${spec.heightCm}cm).`);
  };

  const handleSaveBatchToSaved = () => {
    batchPeople.forEach((p) => {
      const personName = p.name?.trim() || 'Batch Member';
      addSavedCard({
        templateId: selectedTemplate.id,
        templateName: selectedTemplate.name,
        orientation,
        category: selectedTemplate.category || 'School',
        headerBg: selectedTemplate.headerBg || 'bg-gradient-to-r from-[#14532D] to-[#15803D]',
        badgeBg: selectedTemplate.badgeBg || 'bg-[#DCFCE7] text-[#14532D]',
        sampleData: {
          org: institutionName.trim() || institution?.name || 'SR Institution',
          personName,
          idLabel: 'Roll No.',
          idNumber: p.rollNo?.trim() || 'ID-BATCH',
          field1Label: 'Class',
          field1Value: [p.className, p.section].filter(Boolean).join(' - ') || 'General',
          field2Label: 'Blood Group',
          field2Value: p.bloodGroup || 'O+',
          footerText: batchName,
          initials: personName.slice(0, 2).toUpperCase(),
        },
      });
    });
    setNotice(`Saved ${batchPeople.length} batch cards to Saved ID Cards!`);
  };

  return (
    <div className="space-y-5">
      {/* Top Header & Workflow Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B20]">
            ID Card Studio &amp; Bulk Generator
          </h1>
          <p className="text-sm text-[#64748B] mt-1">
            Customise your master design, add individuals or CSV batches, and place one combined
            order.
          </p>
        </div>

        <div className="inline-flex flex-wrap rounded-2xl bg-white p-1 border border-[#E2E8F0] shadow-sm">
          {[
            { id: 'editor', label: '1. Design Editor', icon: Layers },
            { id: 'batch', label: `2. Batch & People (${batchPeople.length})`, icon: Users },
            { id: 'order', label: '3. Review & Order', icon: ShoppingCart },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                  active
                    ? 'bg-[#15803D] text-white shadow-sm'
                    : 'text-[#172B20] hover:bg-[#F0FDF4]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {notice && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#DCFCE7] bg-[#F0FDF4] px-4 py-2.5 text-xs sm:text-sm text-[#14532D]">
          <span className="flex items-center gap-2 font-medium">
            <CheckCircle2 className="h-4 w-4 text-[#15803D] shrink-0" />
            {notice}
          </span>
          <button type="button" onClick={() => setNotice('')} className="text-xs underline shrink-0">
            Dismiss
          </button>
        </div>
      )}

      {activeTab === 'editor' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Column 1: SELECT Checklist + Custom Fields */}
          <div className="lg:col-span-3 rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden card-shadow">
            <div className="bg-[#14532D] px-4 py-3 text-center">
              <h2 className="text-sm font-extrabold tracking-wider text-white uppercase">
                SELECT FIELDS
              </h2>
            </div>

            <div
              ref={fieldsListRef}
              className="p-3.5 space-y-2 max-h-[540px] overflow-y-auto overflow-x-hidden"
            >
              {allFields.map((field) => {
                const checked = selectedFields[field.key];
                const isCustom = field.key.startsWith('custom_');
                return (
                  <div
                    key={field.key}
                    className={`rounded-xl border p-2.5 transition-colors ${
                      checked
                        ? 'border-[#DCFCE7] bg-[#F0FDF4]/80'
                        : 'border-[#E2E8F0] bg-[#F8FAFC] opacity-70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-bold text-[#14532D] truncate">
                        {field.num}. {field.label}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {isCustom && (
                          <button
                            type="button"
                            onClick={() => handleRemoveCustomField(field.key)}
                            aria-label={`Remove ${field.label}`}
                            className="rounded p-1 text-red-500 hover:bg-red-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedFields((prev) => ({ ...prev, [field.key]: !prev[field.key] }))
                          }
                          aria-label={`Toggle ${field.label}`}
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors ${
                            checked
                              ? 'border-[#15803D] bg-[#15803D] text-white'
                              : 'border-[#CBD5E1] bg-white text-transparent'
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" strokeWidth={3} />
                        </button>
                      </div>
                    </div>

                    {checked && (
                      <div className="mt-2">
                        <input
                          type="text"
                          value={fieldValues[field.key] || ''}
                          onChange={(e) =>
                            setFieldValues((prev) => ({ ...prev, [field.key]: e.target.value }))
                          }
                          placeholder={field.placeholder}
                          className="w-full min-w-0 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs text-[#172B20] focus:border-[#15803D] focus:outline-none"
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Pinned Add Custom Field Footer (never overflows horizontally) */}
            <div className="p-3 border-t border-[#E2E8F0] bg-[#F8FAFC] flex items-center gap-2">
              <input
                type="text"
                value={newCustomLabel}
                onChange={(e) => setNewCustomLabel(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddCustomField();
                  }
                }}
                placeholder="Custom field (e.g. House)"
                className="flex-1 min-w-0 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs focus:border-[#15803D] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddCustomField}
                className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-[#15803D] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#14532D] transition-colors"
              >
                <Plus className="h-3.5 w-3.5" />
                Add
              </button>
            </div>
          </div>

          {/* Column 2: Institution Details, Uploads & Visual Design Controls */}
          <div className="lg:col-span-4 space-y-4">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 space-y-3 card-shadow">
              <div className="rounded-tl-2xl rounded-br-2xl rounded-tr-md rounded-bl-md bg-gradient-to-r from-[#14532D] to-[#15803D] p-3.5">
                <input
                  type="text"
                  value={institutionName}
                  onChange={(e) => setInstitutionName(e.target.value)}
                  placeholder="Enter Institution Name"
                  className="w-full rounded-xl bg-white/15 border border-white/25 px-3 py-2 text-center text-sm font-bold text-white placeholder:text-white/75 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2">
                <div className="flex-1 rounded-xl bg-[#14532D] px-3 py-2">
                  <input
                    type="text"
                    value={tagline}
                    onChange={(e) => setTagline(e.target.value)}
                    disabled={!includeTagline}
                    placeholder="Tagline if any..."
                    className="w-full bg-transparent text-center text-xs font-semibold text-white placeholder:text-white/75 focus:outline-none disabled:opacity-50"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setIncludeTagline(!includeTagline)}
                  aria-label="Toggle Tagline"
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                    includeTagline
                      ? 'border-[#15803D] bg-[#DCFCE7] text-[#14532D]'
                      : 'border-[#CBD5E1] bg-[#F8FAFC] text-transparent'
                  }`}
                >
                  <Check className="h-4 w-4" strokeWidth={3} />
                </button>
              </div>

              <div className="rounded-xl bg-[#15803D] px-3 py-2">
                <input
                  type="text"
                  value={institutionAddress}
                  onChange={(e) => setInstitutionAddress(e.target.value)}
                  placeholder="Institution Address"
                  className="w-full bg-transparent text-center text-xs font-semibold text-white placeholder:text-white/80 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <UploadBox
                  label="Upload Logo"
                  preview={logoPreview}
                  lowResWarn={lowResFlags.logo}
                  onUpload={(f) => handleFileUpload(f, setLogoPreview, 'logo')}
                  onClear={() => setLogoPreview('')}
                />
                <UploadBox
                  label="Upload Signature"
                  preview={signaturePreview}
                  lowResWarn={lowResFlags.signature}
                  onUpload={(f) => handleFileUpload(f, setSignaturePreview, 'signature')}
                  onClear={() => setSignaturePreview('')}
                />
              </div>
              <div className="max-w-[220px] mx-auto">
                <UploadBox
                  label="Upload Photo"
                  preview={photoPreview}
                  lowResWarn={lowResFlags.photo}
                  onUpload={(f) => handleFileUpload(f, setPhotoPreview, 'photo')}
                  onClear={() => setPhotoPreview('')}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setDesignModalOpen(true)}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#15803D] px-3 py-2.5 text-xs font-bold text-[#FEF08A] hover:bg-[#14532D] transition-colors"
                >
                  <Palette className="h-4 w-4 shrink-0" />
                  <span className="truncate">Change Design</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTemplate({
                      id: 'custom-blank',
                      name: 'Blank Custom Card',
                      orientation,
                      category: 'Custom',
                    });
                    setInstitutionName('');
                    setTagline('');
                    setInstitutionAddress('');
                    setLogoPreview('');
                    setSignaturePreview('');
                    setPhotoPreview('');
                    setFieldValues({
                      name: '',
                      father: '',
                      className: '',
                      section: '',
                      phone: '',
                      academicYear: '',
                      rollNo: '',
                      bloodGroup: '',
                      resiAddress: '',
                    });
                    setSelectedFields({
                      name: false,
                      father: false,
                      className: false,
                      section: false,
                      phone: false,
                      academicYear: false,
                      rollNo: false,
                      bloodGroup: false,
                      resiAddress: false,
                    });
                    updateDesign({
                      ...DEFAULT_DESIGN,
                      primaryColor: '#1E293B',
                      secondaryColor: '#334155',
                      cardBgColor: '#FFFFFF',
                      bgImage: '',
                      codeType: 'none',
                      footerBadge: '',
                    });
                    setNotice('Blank Custom Card ready! Tick the fields you want on the left and design freely.');
                  }}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#15803D] bg-[#F0FDF4] px-3 py-2.5 text-xs font-bold text-[#14532D] hover:bg-[#DCFCE7] transition-colors"
                >
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span>Blank Custom Card</span>
                </button>
              </div>
            </div>

            {/* Visual Design Controls Accordion / Sub-Tabs */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 space-y-3 card-shadow">
              <div className="flex flex-wrap gap-1 border-b border-[#E2E8F0] pb-2">
                {[
                  { id: 'colours', label: 'Colours & BG' },
                  { id: 'typography', label: 'Typography' },
                  { id: 'shapes', label: 'Frames & Codes' },
                  { id: 'back', label: 'Back Side' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setEditorSubPanel(t.id)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors ${
                      editorSubPanel === t.id
                        ? 'bg-[#15803D] text-white'
                        : 'bg-[#F8FAFC] text-[#64748B] hover:text-[#172B20]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {editorSubPanel === 'colours' && (
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="col-span-2">
                    <label className="block text-[11px] font-semibold text-[#64748B] mb-1">
                      Card Layout Style
                    </label>
                    <select
                      value={design.layoutStyle || 'banner'}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val === 'corner-frame') {
                          updateDesign({
                            layoutStyle: val,
                            primaryColor: '#1E1B8B',
                            secondaryColor: '#EA580C',
                            photoShape: 'rectangle',
                            cornerStyle: 'sharp',
                          });
                        } else {
                          updateDesign({ layoutStyle: val });
                        }
                      }}
                      className="w-full rounded-lg border border-[#E2E8F0] px-2.5 py-1.5 text-xs font-semibold text-[#172B20]"
                    >
                      <option value="banner">Classic Banner Header</option>
                      <option value="corner-frame">Corner L-Frame (School Border Style)</option>
                      <option value="wave">Curved Wave Header</option>
                      <option value="minimal-white">Minimal White Header</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#64748B] mb-1">
                      Primary Colour
                    </label>
                    <input
                      type="color"
                      value={design.primaryColor}
                      onChange={(e) => updateDesign({ primaryColor: e.target.value })}
                      className="h-8 w-full rounded-lg border border-[#E2E8F0] cursor-pointer"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#64748B] mb-1">
                      Secondary Colour
                    </label>
                    <input
                      type="color"
                      value={design.secondaryColor}
                      onChange={(e) => updateDesign({ secondaryColor: e.target.value })}
                      className="h-8 w-full rounded-lg border border-[#E2E8F0] cursor-pointer"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#64748B] mb-1">
                      Corner Style
                    </label>
                    <select
                      value={design.cornerStyle}
                      onChange={(e) => updateDesign({ cornerStyle: e.target.value })}
                      className="w-full rounded-lg border border-[#E2E8F0] px-2 py-1.5 text-xs"
                    >
                      <option value="rounded">Rounded</option>
                      <option value="sharp">Sharp</option>
                      <option value="pill">Extra Curved</option>
                    </select>
                  </div>
                  <label className="flex items-center gap-2 pt-5 font-semibold text-[#172B20]">
                    <input
                      type="checkbox"
                      checked={design.showPattern}
                      onChange={(e) => updateDesign({ showPattern: e.target.checked })}
                      className="accent-[#15803D]"
                    />
                    Pattern Overlay
                  </label>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#64748B] mb-1">
                      Card Background
                    </label>
                    <input
                      type="color"
                      value={design.cardBgColor}
                      onChange={(e) => updateDesign({ cardBgColor: e.target.value })}
                      className="h-8 w-full rounded-lg border border-[#E2E8F0] cursor-pointer"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#64748B] mb-1">
                      Border Colour
                    </label>
                    <input
                      type="color"
                      value={design.borderColor}
                      onChange={(e) => updateDesign({ borderColor: e.target.value })}
                      className="h-8 w-full rounded-lg border border-[#E2E8F0] cursor-pointer"
                    />
                  </div>
                  <div className="col-span-2 pt-1 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
                    <label className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg bg-[#F0FDF4] border border-[#DCFCE7] px-3 py-1.5 text-[11px] font-bold text-[#14532D] hover:bg-[#DCFCE7]">
                      <Upload className="h-3.5 w-3.5" />
                      {design.bgImage ? 'Change BG Image' : 'Upload BG Image'}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const reader = new FileReader();
                          reader.onload = () => {
                            if (typeof reader.result === 'string') {
                              updateDesign({ bgImage: reader.result });
                            }
                          };
                          reader.readAsDataURL(file);
                        }}
                        className="hidden"
                      />
                    </label>
                    {design.bgImage && (
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-[#64748B]">Opacity</span>
                        <input
                          type="range"
                          min="0.05"
                          max="0.6"
                          step="0.05"
                          value={design.bgOpacity}
                          onChange={(e) => updateDesign({ bgOpacity: Number(e.target.value) })}
                          className="w-20 accent-[#15803D]"
                        />
                        <button
                          type="button"
                          onClick={() => updateDesign({ bgImage: '' })}
                          className="text-[11px] font-semibold text-red-600 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {editorSubPanel === 'typography' && (
                <div className="space-y-2.5 text-xs">
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={design.fontFamily}
                      onChange={(e) => updateDesign({ fontFamily: e.target.value })}
                      className="rounded-lg border border-[#E2E8F0] px-2 py-1.5 text-xs"
                    >
                      <optgroup label="Sans-Serif (Modern)">
                        <option value="sans">Inter (Modern Sans)</option>
                        <option value="clean">Plus Jakarta Sans</option>
                        <option value="poppins">Poppins</option>
                        <option value="montserrat">Montserrat</option>
                        <option value="roboto">Roboto</option>
                        <option value="open-sans">Open Sans</option>
                        <option value="lato">Lato</option>
                        <option value="nunito">Nunito</option>
                        <option value="raleway">Raleway</option>
                        <option value="dm-sans">DM Sans</option>
                        <option value="work-sans">Work Sans</option>
                        <option value="calibri">Calibri</option>
                        <option value="arial">Arial</option>
                        <option value="segoe-ui">Segoe UI</option>
                        <option value="tahoma">Tahoma</option>
                        <option value="verdana">Verdana</option>
                        <option value="trebuchet">Trebuchet MS</option>
                        <option value="century-gothic">Century Gothic</option>
                      </optgroup>
                      <optgroup label="Display & Bold Headings">
                        <option value="oswald">Oswald</option>
                        <option value="bebas-neue">Bebas Neue</option>
                        <option value="anton">Anton</option>
                        <option value="archivo-black">Archivo Black</option>
                        <option value="righteous">Righteous</option>
                        <option value="cinzel">Cinzel</option>
                        <option value="arial-black">Arial Black</option>
                        <option value="impact">Impact</option>
                      </optgroup>
                      <optgroup label="Serif (Classic & Formal)">
                        <option value="serif">Georgia Classic</option>
                        <option value="playfair">Playfair Display</option>
                        <option value="merriweather">Merriweather</option>
                        <option value="lora">Lora</option>
                        <option value="pt-serif">PT Serif</option>
                        <option value="libre-baskerville">Libre Baskerville</option>
                        <option value="cormorant">Cormorant Garamond</option>
                        <option value="times-new-roman">Times New Roman</option>
                        <option value="cambria">Cambria</option>
                        <option value="garamond">Garamond</option>
                        <option value="book-antiqua">Book Antiqua</option>
                      </optgroup>
                      <optgroup label="Handwriting & Script">
                        <option value="dancing-script">Dancing Script</option>
                        <option value="pacifico">Pacifico</option>
                        <option value="great-vibes">Great Vibes</option>
                        <option value="caveat">Caveat</option>
                        <option value="sacramento">Sacramento</option>
                        <option value="comic-sans">Comic Sans MS</option>
                      </optgroup>
                      <optgroup label="Monospace & Technical">
                        <option value="roboto-mono">Roboto Mono</option>
                        <option value="jetbrains-mono">JetBrains Mono</option>
                        <option value="space-mono">Space Mono</option>
                        <option value="courier-new">Courier New</option>
                        <option value="consolas">Consolas</option>
                      </optgroup>
                    </select>
                    <input
                      type="color"
                      value={design.textColor}
                      onChange={(e) => updateDesign({ textColor: e.target.value })}
                      title="Text Colour"
                      className="h-8 w-full rounded-lg border border-[#E2E8F0]"
                    />
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { k: 'bold', label: 'B' },
                      { k: 'italic', label: 'I' },
                      { k: 'underline', label: 'U' },
                    ].map((btn) => (
                      <button
                        key={btn.k}
                        type="button"
                        onClick={() => updateDesign((d) => ({ ...d, [btn.k]: !d[btn.k] }))}
                        className={`h-7 w-8 rounded-lg border text-xs font-bold ${
                          design[btn.k]
                            ? 'bg-[#15803D] text-white border-[#15803D]'
                            : 'bg-white text-[#172B20] border-[#E2E8F0]'
                        }`}
                      >
                        {btn.label}
                      </button>
                    ))}
                    {['left', 'center', 'right'].map((al) => (
                      <button
                        key={al}
                        type="button"
                        onClick={() => updateDesign({ align: al })}
                        className={`px-2.5 h-7 rounded-lg border text-[11px] font-semibold capitalize ${
                          design.align === al
                            ? 'bg-[#DCFCE7] text-[#14532D] border-[#15803D]'
                            : 'bg-white text-[#64748B] border-[#E2E8F0]'
                        }`}
                      >
                        {al}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {editorSubPanel === 'shapes' && (
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#64748B] mb-1">
                      Photo Frame
                    </label>
                    <select
                      value={design.photoShape}
                      onChange={(e) => updateDesign({ photoShape: e.target.value })}
                      className="w-full rounded-lg border border-[#E2E8F0] px-2 py-1.5"
                    >
                      <option value="rounded">Rounded</option>
                      <option value="rectangle">Rectangle</option>
                      <option value="circle">Circle</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#64748B] mb-1">
                      Code Type
                    </label>
                    <select
                      value={design.codeType}
                      onChange={(e) => updateDesign({ codeType: e.target.value })}
                      className="w-full rounded-lg border border-[#E2E8F0] px-2 py-1.5"
                    >
                      <option value="barcode">Barcode</option>
                      <option value="qr">QR Code</option>
                      <option value="none">Text Badge</option>
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="block text-[11px] font-semibold text-[#64748B] mb-1">
                      Custom Role / Highlight Badge
                    </label>
                    <input
                      type="text"
                      value={design.customText}
                      onChange={(e) => updateDesign({ customText: e.target.value })}
                      placeholder="e.g. ALL ACCESS / STUDENT PASS"
                      className="w-full rounded-lg border border-[#E2E8F0] px-2.5 py-1.5 text-xs"
                    />
                  </div>
                </div>
              )}

              {editorSubPanel === 'back' && (
                <div className="space-y-2 text-xs">
                  {[
                    { k: 'showOrgAddress', label: 'Show Organisation Address' },
                    { k: 'showEmergency', label: 'Show Emergency Contact' },
                    { k: 'showReturn', label: 'Show Return Instructions' },
                    { k: 'showTerms', label: 'Show Terms & Conditions' },
                    { k: 'showQr', label: 'Show Back QR Code' },
                    { k: 'showSignature', label: 'Show Authorised Signature' },
                  ].map((opt) => (
                    <label key={opt.k} className="flex items-center gap-2 font-medium text-[#172B20]">
                      <input
                        type="checkbox"
                        checked={design.backOptions?.[opt.k] !== false}
                        onChange={(e) =>
                          updateDesign((d) => ({
                            ...d,
                            backOptions: { ...d.backOptions, [opt.k]: e.target.checked },
                          }))
                        }
                        className="accent-[#15803D]"
                      />
                      {opt.label}
                    </label>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Column 3: Live Front/Back Preview + Canvas Controls + Save/Print */}
          <div
            ref={previewSectionRef}
            className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-white p-4 space-y-3.5 card-shadow flex flex-col items-center"
          >
            {/* Undo / Redo / Guides / Zoom Toolbar */}
            <div className="w-full flex flex-wrap items-center justify-between gap-1.5 border-b border-[#E2E8F0] pb-2.5">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleUndo}
                  disabled={historyIdx === 0}
                  title="Undo"
                  className="rounded-lg border border-[#E2E8F0] p-1.5 text-[#172B20] disabled:opacity-40"
                >
                  <Undo2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleRedo}
                  disabled={historyIdx >= history.length - 1}
                  title="Redo"
                  className="rounded-lg border border-[#E2E8F0] p-1.5 text-[#172B20] disabled:opacity-40"
                >
                  <Redo2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleResetDesign}
                  title="Reset Design"
                  className="rounded-lg border border-[#E2E8F0] p-1.5 text-[#172B20]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setSnapToGrid(!snapToGrid)}
                  title="Snap to Grid"
                  className={`rounded-lg border p-1.5 ${
                    snapToGrid ? 'bg-[#DCFCE7] border-[#15803D] text-[#14532D]' : 'border-[#E2E8F0]'
                  }`}
                >
                  <Grid className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setShowGuides(!showGuides)}
                  title="Bleed & Safe-Area Guides"
                  className={`rounded-lg border p-1.5 ${
                    showGuides ? 'bg-[#DCFCE7] border-[#15803D] text-[#14532D]' : 'border-[#E2E8F0]'
                  }`}
                >
                  <Scan className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.1).toFixed(2)))}
                  title="Zoom Out"
                  className="rounded-lg border border-[#E2E8F0] p-1.5"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(1.25, +(z + 0.1).toFixed(2)))}
                  title="Zoom In"
                  className="rounded-lg border border-[#E2E8F0] p-1.5"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Front / Back Toggle */}
            <div className="flex items-center justify-between w-full gap-2">
              <div className="inline-flex rounded-xl bg-[#F0FDF4] p-1 border border-[#DCFCE7]">
                {['front', 'back'].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setPreviewSide(s)}
                    className={`rounded-lg px-3 py-1 text-xs font-bold capitalize ${
                      previewSide === s ? 'bg-[#15803D] text-white' : 'text-[#14532D]'
                    }`}
                  >
                    {s} Side
                  </button>
                ))}
              </div>
              <span className="text-[11px] font-semibold text-[#14532D] bg-[#F0FDF4] border border-[#DCFCE7] rounded-full px-2.5 py-0.5">
                {orientation === 'Vertical' ? '5.4 × 8.56 cm' : '8.56 × 5.4 cm'}
              </span>
            </div>

            {/* Interactive Canvas */}
            <div className="w-full rounded-2xl border-2 border-[#DCFCE7] bg-[#F0FDF4]/60 p-3 flex flex-col items-center justify-center min-h-[260px]">
              <CardCanvasRenderer
                side={previewSide}
                orientation={orientation}
                design={design}
                personData={fieldValues}
                visibleFields={visibleFields}
                institutionName={institutionName}
                tagline={tagline}
                includeTagline={includeTagline}
                institutionAddress={institutionAddress}
                logoPreview={logoPreview}
                signaturePreview={signaturePreview}
                photoPreview={photoPreview}
                zoom={zoom}
                showGuides={showGuides}
                snapToGrid={snapToGrid}
                selectedElement={selectedElement}
                onSelectElement={setSelectedElement}
                onUpdateOffset={(key, pos) =>
                  setDesign((prev) => ({
                    ...prev,
                    offsets: { ...prev.offsets, [key]: pos },
                  }))
                }
              />
              {selectedElement && (
                <div className="mt-3 flex items-center gap-2 text-[11px] text-[#64748B]">
                  <span>Selected: {selectedElement}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setDesign((prev) => ({
                        ...prev,
                        locked: {
                          ...prev.locked,
                          [selectedElement]: !prev.locked?.[selectedElement],
                        },
                      }))
                    }
                    className="inline-flex items-center gap-1 rounded-md border border-[#E2E8F0] bg-white px-2 py-0.5 font-semibold text-[#172B20]"
                  >
                    {design.locked?.[selectedElement] ? (
                      <>
                        <Lock className="h-3 w-3" /> Locked
                      </>
                    ) : (
                      <>
                        <Unlock className="h-3 w-3" /> Lock
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>

            {/* Horizontal / Vertical Buttons */}
            <div className="grid grid-cols-2 gap-3 w-full">
              {['Horizontal', 'Vertical'].map((ori) => (
                <button
                  key={ori}
                  type="button"
                  onClick={() => setOrientation(ori)}
                  className={`rounded-full py-2 text-xs sm:text-sm font-bold transition-all ${
                    orientation === ori
                      ? 'bg-[#14532D] text-white shadow-sm'
                      : 'border border-[#15803D] bg-white text-[#14532D] hover:bg-[#F0FDF4]'
                  }`}
                >
                  {ori}
                </button>
              ))}
            </div>

            {/* Save Master Design + Save Card + Print */}
            <div className="w-full space-y-2 pt-1">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={masterNameInput}
                  onChange={(e) => setMasterNameInput(e.target.value)}
                  placeholder="Master template name..."
                  className="flex-1 rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs focus:border-[#15803D] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleSaveMasterDesign}
                  className="rounded-xl border border-[#15803D] px-3 py-2 text-xs font-bold text-[#14532D] hover:bg-[#F0FDF4]"
                >
                  Save Master
                </button>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <button
                  type="button"
                  onClick={handleSaveCard}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#15803D] px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#14532D]"
                >
                  <Save className="h-4 w-4" />
                  Save Card
                </button>
                <button
                  type="button"
                  onClick={handlePrintExactCard}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#DCFCE7] px-3.5 py-2.5 text-xs sm:text-sm font-bold text-[#14532D] hover:bg-[#BBF7D0]"
                >
                  <Printer className="h-4 w-4" />
                  Print
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('batch')}
                  className="rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#172B20] hover:border-[#15803D]"
                >
                  Batch →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'batch' && (
        <BatchPeopleManager
          batchName={batchName}
          onChangeBatchName={setBatchName}
          batchPeople={batchPeople}
          onChangeBatchPeople={setBatchPeople}
          activeFields={visibleFields}
          onPreviewPerson={(p) => {
            setFieldValues((prev) => ({ ...prev, ...p }));
            if (p.photoUrl) setPhotoPreview(p.photoUrl);
            setActiveTab('editor');
            setNotice(`Loaded "${p.name}" onto the Design Editor preview.`);
          }}
          onSaveBatchToSaved={handleSaveBatchToSaved}
          onProceedToOrder={() => setActiveTab('order')}
        />
      )}

      {activeTab === 'order' && (
        <OrderCheckoutPanel
          batchPeople={batchPeople}
          currentCardFallback={{
            id: 'current-single',
            name: fieldValues.name.trim() || 'Sample Cardholder',
            idNo: fieldValues.rollNo.trim() || 'ID-2026-01',
            detail:
              [fieldValues.className.trim(), fieldValues.section.trim()]
                .filter(Boolean)
                .join(' - ') || 'General',
            bloodGroup: fieldValues.bloodGroup.trim() || 'O+',
          }}
          selectedTemplate={selectedTemplate}
          orientation={orientation}
          institutionName={institutionName}
        />
      )}

      {/* Change Design Template Selector Modal */}
      {designModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl border border-[#E2E8F0]">
            <button
              type="button"
              onClick={() => setDesignModalOpen(false)}
              aria-label="Close design selector"
              className="absolute right-4 top-4 rounded-full p-2 text-[#64748B] hover:bg-[#F0FDF4]"
            >
              <X className="h-5 w-5" />
            </button>

            <h2 className="text-xl font-extrabold text-[#172B20]">Choose ID Card Design</h2>
            <p className="text-xs text-[#64748B] mt-1">
              Select from our 15 templates or load your saved custom master designs ({masterDesigns.length}).
            </p>

            {masterDesigns.length > 0 && (
              <div className="mt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#14532D] mb-2">
                  Your Saved Master Designs
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {masterDesigns.map((md) => (
                    <div
                      key={md.id}
                      className="flex items-center justify-between gap-2 rounded-xl border border-[#DCFCE7] bg-[#F0FDF4]/70 px-3 py-2 text-xs"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          if (md.design) updateDesign(md.design);
                          if (md.orientation) setOrientation(md.orientation);
                          if (md.institutionName !== undefined) setInstitutionName(md.institutionName);
                          if (md.tagline !== undefined) setTagline(md.tagline);
                          if (md.institutionAddress !== undefined) setInstitutionAddress(md.institutionAddress);
                          setSelectedTemplate({
                            id: md.templateId || 'custom-master',
                            name: md.name,
                            orientation: md.orientation || orientation,
                          });
                          setDesignModalOpen(false);
                          setNotice(`Loaded saved master design "${md.name}".`);
                        }}
                        className="text-left flex-1 min-w-0"
                      >
                        <p className="font-bold text-[#14532D] truncate">{md.name}</p>
                        <p className="text-[11px] text-[#64748B]">{md.orientation} • {md.updatedAt}</p>
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteMasterDesign(md.id)}
                        aria-label={`Delete ${md.name}`}
                        className="rounded p-1 text-red-600 hover:bg-red-50 shrink-0"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {enabledTemplates.map((tpl) => {
                const isSelected = selectedTemplate.id === tpl.id;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => {
                      setSelectedTemplate(tpl);
                      if (tpl.orientation) setOrientation(tpl.orientation);
                      const isAdminUpload = Boolean(tpl.cardImage && !String(tpl.id || '').startsWith('tpl-'));
                      const isCornerTpl = tpl.id === 'tpl-03' || tpl.id === 'tpl-04';
                      const nextLayout = isAdminUpload
                        ? 'minimal-white'
                        : isCornerTpl
                        ? 'corner-frame'
                        : tpl.variant === 'swoosh'
                        ? 'wave'
                        : 'banner';
                      updateDesign({
                        layoutStyle: nextLayout,
                        bgImage: isAdminUpload ? tpl.cardImage : '',
                        primaryColor: isCornerTpl ? '#1E1B8B' : tpl.accentColor || '#14532D',
                        secondaryColor: tpl.accentColor || '#15803D',
                        ...(isCornerTpl ? { photoShape: 'rectangle', cornerStyle: 'sharp' } : {}),
                      });
                      setDesignModalOpen(false);
                      setNotice(`Design switched to "${tpl.name}" (${tpl.orientation}).`);
                    }}
                    className={`text-left rounded-2xl border p-3 transition-all ${
                      isSelected
                        ? 'border-[#15803D] bg-[#F0FDF4] ring-2 ring-[#DCFCE7]'
                        : 'border-[#E2E8F0] hover:border-[#15803D]'
                    }`}
                  >
                    {tpl.cardImage && (
                      <div className="h-32 w-full rounded-xl overflow-hidden bg-[#F0FDF4] mb-2.5 border border-[#DCFCE7] p-2 flex items-center justify-center">
                        <img
                          src={tpl.cardImage}
                          alt={tpl.name}
                          className="max-h-full max-w-full object-contain rounded-md shadow-sm"
                        />
                      </div>
                    )}
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-bold text-[#172B20] truncate">{tpl.name}</p>
                      <span className="shrink-0 rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[10px] font-bold text-[#14532D]">
                        {tpl.orientation}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
