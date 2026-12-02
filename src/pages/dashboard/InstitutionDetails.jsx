import { useState, useRef } from 'react';
import {
  Building2,
  Upload,
  Trash2,
  Save,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { usePageSEO } from '../../utils/seo';

export default function InstitutionDetails() {
  usePageSEO({
    title: 'Institution Details | SR CARDS Dashboard',
    description:
      'Save your school, college or company name, tagline, address, logo and authorised signature for ID cards.',
    path: '/dashboard/institution',
  });

  const { institution, updateInstitution } = useAuth();

  const [form, setForm] = useState({
    name: institution.name || '',
    tagline: institution.tagline || '',
    showTagline: institution.showTagline ?? true,
    address: institution.address || '',
    logoUrl: institution.logoUrl || '',
    signatureUrl: institution.signatureUrl || '',
  });

  const [error, setError] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  const logoInputRef = useRef(null);
  const sigInputRef = useRef(null);

  const handleFileUpload = (field, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, [field]: reader.result }));
      setSavedNotice(false);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Institution Name is mandatory.');
      return;
    }

    setError('');
    updateInstitution({
      ...form,
      name: form.name.trim(),
      tagline: form.tagline.trim(),
      address: form.address.trim(),
    });
    setSavedNotice(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B20]">Institution Details</h1>
        <p className="text-sm text-[#64748B] mt-1">
          Save your institution details, logo and authorised signature to reuse across all ID cards.
        </p>
      </div>

      {savedNotice && (
        <div className="flex items-center gap-2.5 rounded-xl border border-[#DCFCE7] bg-[#F0FDF4] px-4 py-3 text-sm font-medium text-[#14532D]">
          <CheckCircle2 className="h-5 w-5 text-[#15803D]" />
          <span>Institution details saved successfully and ready for ID card creation.</span>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12 items-start">
        {/* Left Form matching Reference Dashboard */}
        <form
          onSubmit={handleSubmit}
          className="xl:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-7 card-shadow space-y-5"
        >
          <div>
            <label className="block text-sm font-semibold text-[#172B20] mb-1.5">
              Institution Name *
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => {
                setForm({ ...form, name: e.target.value });
                setError('');
                setSavedNotice(false);
              }}
              placeholder="e.g. Riverdale Public School"
              className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
            />
          </div>

          {/* Tagline + Show / Hide Toggle */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-sm font-semibold text-[#172B20]">
                Institution Tagline (Optional)
              </label>
              <button
                type="button"
                onClick={() => {
                  setForm({ ...form, showTagline: !form.showTagline });
                  setSavedNotice(false);
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                  form.showTagline
                    ? 'bg-[#DCFCE7] text-[#14532D]'
                    : 'bg-slate-100 text-[#64748B]'
                }`}
              >
                {form.showTagline ? (
                  <>
                    <Eye className="h-3.5 w-3.5" />
                    Show on Card
                  </>
                ) : (
                  <>
                    <EyeOff className="h-3.5 w-3.5" />
                    Hidden on Card
                  </>
                )}
              </button>
            </div>
            <input
              type="text"
              value={form.tagline}
              onChange={(e) => {
                setForm({ ...form, tagline: e.target.value });
                setSavedNotice(false);
              }}
              placeholder="e.g. Knowledge • Discipline • Growth"
              className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#172B20] mb-1.5">
              Institution Address
            </label>
            <textarea
              rows={2}
              value={form.address}
              onChange={(e) => {
                setForm({ ...form, address: e.target.value });
                setSavedNotice(false);
              }}
              placeholder="Complete school, college or company address"
              className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
            />
          </div>

          {/* Logo & Signature Uploads */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-1">
            {/* Institution Logo */}
            <div className="rounded-xl border border-[#E2E8F0] p-4 bg-[#F8FAFC]">
              <p className="text-sm font-semibold text-[#172B20] mb-3">Upload Institution Logo</p>
              <div className="flex items-center gap-3">
                <div className="h-16 w-16 rounded-xl bg-white border border-[#E2E8F0] flex items-center justify-center overflow-hidden shrink-0">
                  {form.logoUrl ? (
                    <img
                      src={form.logoUrl}
                      alt="Institution Logo"
                      className="h-full w-full object-contain p-1"
                    />
                  ) : (
                    <Building2 className="h-7 w-7 text-[#15803D]" />
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  <input
                    ref={logoInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleFileUpload('logoUrl', e.target.files?.[0])}
                  />
                  <button
                    type="button"
                    onClick={() => logoInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#DCFCE7] px-3 py-1.5 text-xs font-semibold text-[#14532D] hover:bg-[#BBF7D0] transition-colors"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    {form.logoUrl ? 'Change' : 'Upload'}
                  </button>
                  {form.logoUrl && (
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, logoUrl: '' })}
                      className="inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Authorised Signature */}
            <div className="rounded-xl border border-[#E2E8F0] p-4 bg-[#F8FAFC]">
              <p className="text-sm font-semibold text-[#172B20] mb-3">
                Upload Authorised Signature
              </p>
              <div className="flex items-center gap-3">
                <div className="h-16 w-20 rounded-xl bg-white border border-[#E2E8F0] flex items-center justify-center overflow-hidden shrink-0">
                  {form.signatureUrl ? (
                    <img
                      src={form.signatureUrl}
                      alt="Authorised Signature"
                      className="h-full w-full object-contain p-1"
                    />
                  ) : (
                    <span className="text-xs italic text-[#64748B]">Sign</span>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  <input
                    ref={sigInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleFileUpload('signatureUrl', e.target.files?.[0])}
                  />
                  <button
                    type="button"
                    onClick={() => sigInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#DCFCE7] px-3 py-1.5 text-xs font-semibold text-[#14532D] hover:bg-[#BBF7D0] transition-colors"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    {form.signatureUrl ? 'Change' : 'Upload'}
                  </button>
                  {form.signatureUrl && (
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, signatureUrl: '' })}
                      className="inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-[#15803D] px-6 py-3 text-sm font-bold text-white hover:bg-[#14532D] transition-colors shadow-sm"
          >
            <Save className="h-4 w-4" />
            Save Institution Details
          </button>
        </form>

        {/* Right Live Preview Card matching Reference Dashboard */}
        <div className="xl:col-span-5 rounded-2xl border border-[#E2E8F0] bg-[#F0FDF4] p-6 card-shadow">
          <p className="text-xs font-bold uppercase tracking-wider text-[#14532D] text-center mb-4">
            Live Institution Card Header Preview
          </p>

          <div className="mx-auto w-full max-w-[260px] rounded-2xl bg-white border border-[#E2E8F0] pvc-card-shadow overflow-hidden">
            <div className="bg-gradient-to-r from-[#14532D] via-[#15803D] to-[#16A34A] px-4 py-3 text-white text-center">
              <div className="flex items-center justify-center gap-2.5">
                <div className="h-9 w-9 rounded-lg bg-white flex items-center justify-center overflow-hidden shrink-0">
                  {form.logoUrl ? (
                    <img
                      src={form.logoUrl}
                      alt="Preview logo"
                      className="h-full w-full object-contain p-0.5"
                    />
                  ) : (
                    <GraduationCap className="h-5 w-5 text-[#14532D]" />
                  )}
                </div>
                <p className="text-xs font-extrabold uppercase tracking-wide text-left leading-tight">
                  {form.name || 'Institution Name'}
                </p>
              </div>
              {form.showTagline && form.tagline && (
                <p className="mt-1.5 text-[10px] font-medium text-[#DCFCE7]">{form.tagline}</p>
              )}
            </div>

            <div className="p-4 text-center">
              <div className="mx-auto h-20 w-20 rounded-xl overflow-hidden border-2 border-[#15803D]/25 bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80"
                  alt="Sample Student"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <p className="mt-2.5 text-sm font-extrabold text-[#172B20]">Ananya Sharma</p>
              <p className="text-[11px] font-semibold text-[#15803D]">Class X • Roll No: 1024</p>

              {/* Signature & Address Preview */}
              <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex items-end justify-between gap-2 text-left">
                <p className="text-[9px] text-[#64748B] line-clamp-2 flex-1">
                  {form.address || 'Institution address appears here'}
                </p>
                <div className="text-center shrink-0">
                  {form.signatureUrl ? (
                    <img
                      src={form.signatureUrl}
                      alt="Authorised Signature"
                      className="h-6 w-14 object-contain mx-auto"
                    />
                  ) : (
                    <span className="block text-[10px] italic text-[#14532D] font-semibold">
                      Auth. Sign
                    </span>
                  )}
                  <span className="block border-t border-slate-300 text-[8px] text-[#64748B] pt-0.5">
                    Principal
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-[#14532D] py-1.5 text-center text-[10px] font-bold tracking-widest text-white">
              IDENTITY CARD
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
