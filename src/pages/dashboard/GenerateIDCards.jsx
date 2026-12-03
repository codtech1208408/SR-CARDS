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
  GraduationCap,
  CheckCircle2,
  Trash2,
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

const FIELD_DEFINITIONS = [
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

function UploadBox({ label, preview, onUpload, onClear }) {
  return (
    <div className="flex flex-col items-center">
      <span className="inline-block rounded-t-xl bg-[#15803D] px-3.5 py-1 text-[11px] font-bold text-white shadow-sm">
        {label}
      </span>
      <div className="relative w-full rounded-2xl border-2 border-[#15803D]/50 bg-[#F0FDF4] p-3 text-center transition-colors hover:border-[#15803D] hover:bg-[#DCFCE7]/50">
        {preview ? (
          <div className="flex flex-col items-center gap-1.5">
            <img
              src={preview}
              alt={label}
              className="h-12 max-w-full rounded-lg object-contain bg-white p-0.5 border border-[#DCFCE7]"
            />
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
    description: 'Create, customise and preview your ID card design with live institution and student fields.',
    path: '/dashboard/generate',
  });

  const location = useLocation();
  const navigate = useNavigate();
  const { institution, addSavedCard } = useAuth();
  const { templates } = useAdmin();
  const previewSectionRef = useRef(null);

  const enabledTemplates = templates.filter((t) => t.status !== 'Disabled');
  const incomingCard = location.state?.card || null;

  const initialTemplate =
    enabledTemplates.find((t) => t.id === incomingCard?.templateId) ||
    enabledTemplates[0] || {
      id: 'tpl-01',
      name: 'Classic Student',
      orientation: 'Horizontal',
      category: 'School',
      headerBg: 'bg-gradient-to-r from-[#14532D] to-[#15803D]',
      badgeBg: 'bg-[#DCFCE7] text-[#14532D]',
    };

  const [selectedTemplate, setSelectedTemplate] = useState(initialTemplate);
  const [orientation, setOrientation] = useState(
    incomingCard?.orientation || initialTemplate.orientation || 'Horizontal'
  );

  // Left SELECT checklist state
  const [selectedFields, setSelectedFields] = useState({
    name: true,
    father: true,
    className: true,
    section: true,
    phone: true,
    academicYear: true,
    rollNo: true,
    bloodGroup: true,
    resiAddress: true,
  });

  // Left field values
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

  // Middle institution inputs & uploads
  const [institutionName, setInstitutionName] = useState(
    incomingCard?.sampleData?.org || ''
  );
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

  const [previewGenerated, setPreviewGenerated] = useState(false);
  const [designModalOpen, setDesignModalOpen] = useState(false);
  const [notice, setNotice] = useState('');

  const handleFileUpload = (file, setter) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setter(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const toggleField = (key) => {
    setSelectedFields((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleFieldChange = (key, value) => {
    setFieldValues((prev) => ({ ...prev, [key]: value }));
  };

  const handleFillFromProfile = () => {
    if (institution?.name) setInstitutionName(institution.name);
    if (institution?.address) setInstitutionAddress(institution.address);
    setNotice('Institution name and address filled from your Institution Details.');
  };

  const handleGeneratePreview = () => {
    setPreviewGenerated(true);
    setNotice('Live ID card preview generated! Review it in the Preview panel.');
    if (window.innerWidth < 1024 && previewSectionRef.current) {
      previewSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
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
        father: fieldValues.father,
        section: fieldValues.section,
        phone: fieldValues.phone,
        academicYear: fieldValues.academicYear,
        resiAddress: fieldValues.resiAddress,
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

  const handlePrintExactCard = () => {
    const spec = ID_CARD_PRINT_SPECS[orientation] || ID_CARD_PRINT_SPECS.Horizontal;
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

  const visibleFields = FIELD_DEFINITIONS.filter((f) => selectedFields[f.key]);
  const displayOrg = institutionName.trim() || 'Enter Institution Name';
  const displayName = fieldValues.name.trim() || 'Student / Member Name';
  const displayInitials =
    displayName
      .split(' ')
      .filter(Boolean)
      .map((w) => w[0])
      .slice(0, 2)
      .join('')
      .toUpperCase() || 'ID';

  const headerBgClass =
    selectedTemplate.headerBg || 'bg-gradient-to-r from-[#14532D] to-[#15803D]';

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B20]">
            Generate ID Cards
          </h1>
          <p className="text-sm text-[#64748B] mt-1">
            Select fields, enter institution &amp; cardholder details, upload assets, and preview live.
          </p>
        </div>
        <button
          type="button"
          onClick={handleFillFromProfile}
          className="self-start rounded-xl border border-[#DCFCE7] bg-[#F0FDF4] px-3.5 py-2 text-xs font-semibold text-[#14532D] hover:bg-[#DCFCE7] transition-colors"
        >
          Fill Institution From Profile
        </button>
      </div>

      {notice && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#DCFCE7] bg-[#F0FDF4] px-4 py-3 text-xs sm:text-sm text-[#14532D]">
          <span className="flex items-center gap-2 font-medium">
            <CheckCircle2 className="h-4 w-4 text-[#15803D] shrink-0" />
            {notice}
          </span>
          <button type="button" onClick={() => setNotice('')} className="text-xs underline shrink-0">
            Dismiss
          </button>
        </div>
      )}

      {/* 3-Column Generator Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Column 1: SELECT Checklist + Field Inputs */}
        <div className="lg:col-span-4 rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden card-shadow">
          <div className="bg-[#14532D] px-4 py-3 text-center">
            <h2 className="text-sm font-extrabold tracking-wider text-white uppercase">SELECT</h2>
          </div>

          <div className="p-3.5 space-y-2.5">
            {FIELD_DEFINITIONS.map((field) => {
              const checked = selectedFields[field.key];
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
                    <span className="text-xs sm:text-sm font-bold text-[#14532D]">
                      {field.num}. {field.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleField(field.key)}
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

                  {checked && (
                    <div className="mt-2">
                      {field.key === 'resiAddress' ? (
                        <textarea
                          rows={2}
                          value={fieldValues[field.key]}
                          onChange={(e) => handleFieldChange(field.key, e.target.value)}
                          placeholder={field.placeholder}
                          className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs text-[#172B20] focus:border-[#15803D] focus:outline-none"
                        />
                      ) : (
                        <input
                          type="text"
                          value={fieldValues[field.key]}
                          onChange={(e) => handleFieldChange(field.key, e.target.value)}
                          placeholder={field.placeholder}
                          className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs text-[#172B20] focus:border-[#15803D] focus:outline-none"
                        />
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Column 2: Institution Header, Tagline, Address, Uploads & Action Buttons */}
        <div className="lg:col-span-4 rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-5 space-y-4 card-shadow">
          {/* Curved Institution Name Banner Input */}
          <div className="rounded-tl-2xl rounded-br-2xl rounded-tr-md rounded-bl-md bg-gradient-to-r from-[#14532D] to-[#15803D] p-4 shadow-sm">
            <label
              htmlFor="gen-inst-name"
              className="block text-[10px] font-bold uppercase tracking-wider text-[#DCFCE7] mb-1"
            >
              Institution Name
            </label>
            <input
              id="gen-inst-name"
              type="text"
              value={institutionName}
              onChange={(e) => setInstitutionName(e.target.value)}
              placeholder="Enter Institution Name"
              className="w-full rounded-xl bg-white/15 border border-white/25 px-3 py-2 text-center text-sm sm:text-base font-bold text-white placeholder:text-white/75 focus:bg-white/20 focus:outline-none"
            />
          </div>

          {/* Tagline + Checkbox */}
          <div className="flex items-center gap-2">
            <div className="flex-1 rounded-xl bg-[#14532D] px-3 py-2">
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                disabled={!includeTagline}
                placeholder="Tagline if any..."
                className="w-full bg-transparent text-center text-xs sm:text-sm font-semibold text-white placeholder:text-white/75 focus:outline-none disabled:opacity-50"
              />
            </div>
            <button
              type="button"
              onClick={() => setIncludeTagline(!includeTagline)}
              aria-label="Toggle Tagline"
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                includeTagline
                  ? 'border-[#15803D] bg-[#DCFCE7] text-[#14532D]'
                  : 'border-[#CBD5E1] bg-[#F8FAFC] text-transparent'
              }`}
            >
              <Check className="h-4 w-4" strokeWidth={3} />
            </button>
          </div>

          {/* Institution Address */}
          <div className="rounded-xl bg-[#15803D] px-3 py-2">
            <input
              type="text"
              value={institutionAddress}
              onChange={(e) => setInstitutionAddress(e.target.value)}
              placeholder="Institution Address"
              className="w-full bg-transparent text-center text-xs sm:text-sm font-semibold text-white placeholder:text-white/80 focus:outline-none"
            />
          </div>

          {/* Uploads: Logo & Signature on top, Photo centered below */}
          <div className="pt-1 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <UploadBox
                label="Upload Logo"
                preview={logoPreview}
                onUpload={(f) => handleFileUpload(f, setLogoPreview)}
                onClear={() => setLogoPreview('')}
              />
              <UploadBox
                label="Upload Signature"
                preview={signaturePreview}
                onUpload={(f) => handleFileUpload(f, setSignaturePreview)}
                onClear={() => setSignaturePreview('')}
              />
            </div>
            <div className="max-w-[220px] mx-auto">
              <UploadBox
                label="Upload Photo"
                preview={photoPreview}
                onUpload={(f) => handleFileUpload(f, setPhotoPreview)}
                onClear={() => setPhotoPreview('')}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 space-y-2.5">
            <button
              type="button"
              onClick={handleGeneratePreview}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#14532D] px-4 py-2.5 text-sm font-bold text-[#FEF08A] hover:bg-[#15803D] transition-colors shadow-sm"
            >
              <Sparkles className="h-4 w-4" />
              Generate Preview
            </button>

            <button
              type="button"
              onClick={() => setDesignModalOpen(true)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#15803D] px-4 py-2.5 text-sm font-bold text-[#FEF08A] hover:bg-[#14532D] transition-colors shadow-sm"
            >
              <Palette className="h-4 w-4" />
              Change Design ({selectedTemplate.name})
            </button>
          </div>
        </div>

        {/* Column 3: Live Preview + Horizontal / Vertical Toggle */}
        <div
          ref={previewSectionRef}
          className="lg:col-span-4 rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-5 flex flex-col items-center space-y-4 card-shadow"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#14532D] px-5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-white">
            Preview
          </span>
          <p className="text-[11px] font-semibold text-[#14532D] bg-[#F0FDF4] border border-[#DCFCE7] rounded-full px-3 py-0.5">
            Print Size:{' '}
            {orientation === 'Vertical' ? '5.4cm (W) × 8.56cm (H)' : '8.56cm (W) × 5.4cm (H)'}
          </p>

          {/* Live Card Frame */}
          <div
            className={`w-full rounded-2xl border-2 p-4 flex items-center justify-center bg-[#F0FDF4]/80 transition-all ${
              previewGenerated ? 'border-[#15803D] ring-2 ring-[#DCFCE7]' : 'border-[#DCFCE7]'
            }`}
          >
            {orientation === 'Vertical' ? (
              /* Vertical ID Card Live Preview */
              <div className="w-[240px] rounded-2xl border border-[#CBD5E1] bg-white shadow-lg overflow-hidden flex flex-col justify-between">
                <div className={`${headerBgClass} px-3 py-3 text-white text-center`}>
                  <div className="mx-auto mb-1.5 h-8 w-8 rounded-full bg-white/20 flex items-center justify-center overflow-hidden">
                    {logoPreview ? (
                      <img src={logoPreview} alt="Logo" className="h-full w-full object-contain bg-white" />
                    ) : (
                      <GraduationCap className="h-4 w-4 text-white" />
                    )}
                  </div>
                  <p className="text-xs font-extrabold leading-tight line-clamp-2">{displayOrg}</p>
                  {includeTagline && tagline.trim() && (
                    <p className="text-[9px] text-white/85 mt-0.5 line-clamp-1">{tagline}</p>
                  )}
                  {institutionAddress.trim() && (
                    <p className="text-[8px] text-white/80 mt-0.5 line-clamp-1">
                      {institutionAddress}
                    </p>
                  )}
                </div>

                <div className="px-3 py-3 flex-1 flex flex-col items-center">
                  <div className="h-16 w-14 rounded-xl border-2 border-[#DCFCE7] bg-[#F0FDF4] flex items-center justify-center overflow-hidden mb-2">
                    {photoPreview ? (
                      <img src={photoPreview} alt="Portrait" className="h-full w-full object-cover" />
                    ) : (
                      <span className="text-sm font-extrabold text-[#14532D]">{displayInitials}</span>
                    )}
                  </div>

                  {selectedFields.name && (
                    <p className="text-xs font-extrabold text-[#172B20] text-center mb-1.5">
                      {displayName}
                    </p>
                  )}

                  <div className="w-full space-y-0.5 text-[10px] text-[#334155]">
                    {visibleFields
                      .filter((f) => f.key !== 'name')
                      .map((f) => (
                        <div key={f.key} className="flex justify-between gap-2 border-b border-slate-100 pb-0.5">
                          <span className="font-semibold text-[#64748B] shrink-0">{f.label}:</span>
                          <span className="font-semibold text-[#172B20] text-right truncate">
                            {fieldValues[f.key]?.trim() || '—'}
                          </span>
                        </div>
                      ))}
                  </div>
                </div>

                <div className="px-3 pb-2.5 flex items-end justify-between border-t border-slate-100 pt-1.5">
                  <span className="text-[8px] font-bold uppercase text-[#15803D]">
                    {selectedTemplate.name}
                  </span>
                  <div className="text-right">
                    {signaturePreview ? (
                      <img
                        src={signaturePreview}
                        alt="Signature"
                        className="h-5 max-w-[64px] object-contain ml-auto"
                      />
                    ) : (
                      <span className="text-[8px] italic text-[#64748B]">Auth. Sign</span>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              /* Horizontal ID Card Live Preview */
              <div className="w-full max-w-[330px] rounded-2xl border border-[#CBD5E1] bg-white shadow-lg overflow-hidden">
                <div className={`${headerBgClass} px-3.5 py-2.5 text-white flex items-center gap-2.5`}>
                  <div className="h-8 w-8 shrink-0 rounded-lg bg-white/20 flex items-center justify-center overflow-hidden">
                    {logoPreview ? (
                      <img src={logoPreview} alt="Logo" className="h-full w-full object-contain bg-white" />
                    ) : (
                      <GraduationCap className="h-4 w-4 text-white" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-extrabold truncate">{displayOrg}</p>
                    {includeTagline && tagline.trim() && (
                      <p className="text-[9px] text-white/85 truncate">{tagline}</p>
                    )}
                    {institutionAddress.trim() && (
                      <p className="text-[8px] text-white/80 truncate">{institutionAddress}</p>
                    )}
                  </div>
                </div>

                <div className="p-3 flex gap-3 items-start">
                  <div className="flex flex-col items-center gap-1.5 shrink-0">
                    <div className="h-16 w-14 rounded-xl border-2 border-[#DCFCE7] bg-[#F0FDF4] flex items-center justify-center overflow-hidden">
                      {photoPreview ? (
                        <img src={photoPreview} alt="Portrait" className="h-full w-full object-cover" />
                      ) : (
                        <span className="text-sm font-extrabold text-[#14532D]">
                          {displayInitials}
                        </span>
                      )}
                    </div>
                    {signaturePreview ? (
                      <img
                        src={signaturePreview}
                        alt="Signature"
                        className="h-4 max-w-[56px] object-contain"
                      />
                    ) : (
                      <span className="text-[8px] italic text-[#64748B]">Auth. Sign</span>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    {selectedFields.name && (
                      <p className="text-xs font-extrabold text-[#172B20] truncate mb-1">
                        {displayName}
                      </p>
                    )}
                    <div className="space-y-0.5 text-[9.5px] text-[#334155]">
                      {visibleFields
                        .filter((f) => f.key !== 'name')
                        .map((f) => (
                          <div key={f.key} className="flex justify-between gap-1.5">
                            <span className="font-semibold text-[#64748B] shrink-0">{f.label}:</span>
                            <span className="font-semibold text-[#172B20] text-right truncate">
                              {fieldValues[f.key]?.trim() || '—'}
                            </span>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>

                <div className="bg-[#F0FDF4] px-3 py-1.5 border-t border-[#DCFCE7] flex items-center justify-between text-[9px] font-bold text-[#14532D]">
                  <span>{selectedTemplate.name}</span>
                  <span>{fieldValues.academicYear.trim() || '2026-27'}</span>
                </div>
              </div>
            )}
          </div>

          {/* Horizontal / Vertical Orientation Buttons */}
          <div className="grid grid-cols-2 gap-3 w-full">
            <button
              type="button"
              onClick={() => setOrientation('Horizontal')}
              className={`rounded-full py-2 text-xs sm:text-sm font-bold transition-all ${
                orientation === 'Horizontal'
                  ? 'bg-[#14532D] text-white shadow-sm'
                  : 'border border-[#15803D] bg-white text-[#14532D] hover:bg-[#F0FDF4]'
              }`}
            >
              Horizontal
            </button>
            <button
              type="button"
              onClick={() => setOrientation('Vertical')}
              className={`rounded-full py-2 text-xs sm:text-sm font-bold transition-all ${
                orientation === 'Vertical'
                  ? 'bg-[#14532D] text-white shadow-sm'
                  : 'border border-[#15803D] bg-white text-[#14532D] hover:bg-[#F0FDF4]'
              }`}
            >
              Vertical
            </button>
          </div>

          {/* Save & Print Actions */}
          <div className="w-full pt-1 flex flex-col sm:flex-row gap-2">
            <button
              type="button"
              onClick={handleSaveCard}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#15803D] px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#14532D] transition-colors shadow-sm"
            >
              <Save className="h-4 w-4" />
              Save ID Card
            </button>
            <button
              type="button"
              onClick={handlePrintExactCard}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#DCFCE7] px-3.5 py-2.5 text-xs sm:text-sm font-bold text-[#14532D] hover:bg-[#BBF7D0] transition-colors"
            >
              <Printer className="h-4 w-4" />
              Print Card
            </button>
            <button
              type="button"
              onClick={() => navigate('/dashboard/saved-cards')}
              className="rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#172B20] hover:border-[#15803D] hover:text-[#15803D] transition-colors"
            >
              View Saved
            </button>
          </div>
        </div>
      </div>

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
              Select from available templates to update your ID card theme and layout.
            </p>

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
                      <div className="h-28 w-full rounded-xl overflow-hidden bg-[#F8FAFC] mb-2.5 border border-[#E2E8F0]">
                        <img
                          src={tpl.cardImage}
                          alt={tpl.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-bold text-[#172B20] truncate">{tpl.name}</p>
                      <span className="shrink-0 rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[10px] font-bold text-[#14532D]">
                        {tpl.orientation}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#64748B] mt-1 line-clamp-2">
                      {tpl.description}
                    </p>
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
