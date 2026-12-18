import { useState, useRef } from 'react';
import {
  Eye,
  CheckCircle2,
  Ban,
  X,
  Plus,
  Edit3,
  Trash2,
  Upload,
  Image as ImageIcon,
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { usePageSEO } from '../../utils/seo';

const EMPTY_TEMPLATE = {
  name: '',
  orientation: 'Horizontal',
  category: 'School',
  description: '',
  cardImage: '',
  org: 'SR CARDS Institution',
  personName: 'Sample Member',
  idNumber: 'SR2026001',
  accentColor: '#15803D',
};

export default function TemplateManagement() {
  usePageSEO({
    title: 'Template Management | SR CARDS Admin',
    description: 'Add, edit, upload images, enable, disable, or delete ID card templates.',
    path: '/admin/templates',
  });

  const {
    templates,
    templateStatus,
    toggleTemplateStatus,
    addTemplate,
    updateTemplate,
    deleteTemplate,
  } = useAdmin();

  const [filter, setFilter] = useState('All');
  const [previewTpl, setPreviewTpl] = useState(null);
  const [formModal, setFormModal] = useState({ open: false, mode: 'add', tpl: null });
  const [form, setForm] = useState(EMPTY_TEMPLATE);
  const [formError, setFormError] = useState('');
  const [notice, setNotice] = useState('');
  const imageInputRef = useRef(null);

  const filtered =
    filter === 'All' ? templates : templates.filter((t) => t.orientation === filter);

  const enabledCount = templates.filter((t) => templateStatus[t.id] !== false).length;

  const openAdd = () => {
    setForm(EMPTY_TEMPLATE);
    setFormError('');
    setFormModal({ open: true, mode: 'add', tpl: null });
  };

  const openEdit = (tpl) => {
    setForm({
      name: tpl.name,
      orientation: tpl.orientation,
      category: tpl.category,
      description: tpl.description,
      cardImage: tpl.cardImage || '',
      org: tpl.sampleData?.org || '',
      personName: tpl.sampleData?.personName || '',
      idNumber: tpl.sampleData?.idNumber || '',
      accentColor: tpl.accentColor || tpl.accent || '#15803D',
    });
    setFormError('');
    setFormModal({ open: true, mode: 'edit', tpl });
  };

  const handleImageUpload = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      setForm((prev) => ({ ...prev, cardImage: dataUrl }));
      setFormError('');
      const img = new window.Image();
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          const w = 80;
          const h = 80;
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
            if (min > 215 && max > 215) continue; // skip white/near-white
            const sat = max === 0 ? 0 : (max - min) / max;
            const score = sat * 2 + (1 - Math.abs(max / 255 - 0.5));
            if (score > bestScore) {
              bestScore = score;
              bestR = r; bestG = g; bestB = b;
            }
          }
          if (bestScore > 0) {
            const toHex = (n) => n.toString(16).padStart(2, '0');
            setForm((prev) => ({ ...prev, accentColor: `#${toHex(bestR)}${toHex(bestG)}${toHex(bestB)}` }));
          }
        } catch {
          // ignore
        }
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.description.trim()) {
      setFormError('Template Name and Description are required.');
      return;
    }

    if (formModal.mode === 'add') {
      addTemplate(form);
      setNotice(`Added new template "${form.name.trim()}" to the public gallery.`);
    } else if (formModal.tpl) {
      updateTemplate(formModal.tpl.id, form);
      setNotice(`Updated template "${form.name.trim()}".`);
    }
    setFormModal({ open: false, mode: 'add', tpl: null });
  };

  const handleDelete = (tpl) => {
    deleteTemplate(tpl.id);
    setNotice(`Deleted template "${tpl.name}".`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B20]">
            Template Management
          </h1>
          <p className="text-sm text-[#64748B] mt-1">
            Add new templates with image uploads, edit or delete templates, and control availability
            ({enabledCount}/{templates.length} enabled).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-xl bg-white p-1 border border-[#E2E8F0]">
            {['All', 'Horizontal', 'Vertical'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  filter === tab ? 'bg-[#15803D] text-white' : 'text-[#172B20] hover:text-[#15803D]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#15803D] px-4 py-2 text-xs font-bold text-white hover:bg-[#14532D] shadow-sm"
          >
            <Plus className="h-4 w-4" />
            Add New Template
          </button>
        </div>
      </div>

      {notice && (
        <div className="flex items-center justify-between rounded-xl border border-[#DCFCE7] bg-[#F0FDF4] px-4 py-3 text-sm text-[#14532D]">
          <span className="flex items-center gap-2 font-medium">
            <CheckCircle2 className="h-4 w-4 text-[#15803D]" />
            {notice}
          </span>
          <button type="button" onClick={() => setNotice('')} className="text-xs underline">
            Dismiss
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((tpl) => {
          const isEnabled = templateStatus[tpl.id] !== false;
          return (
            <div
              key={tpl.id}
              className={`rounded-2xl border bg-white overflow-hidden card-shadow flex flex-col justify-between transition-opacity ${
                isEnabled ? 'border-[#E2E8F0]' : 'border-red-200 opacity-80'
              }`}
            >
              <div>
                <div className="relative h-52 bg-[#F0FDF4] overflow-hidden border-b border-[#E2E8F0] p-3 flex items-center justify-center">
                  {tpl.cardImage ? (
                    <img
                      src={tpl.cardImage}
                      alt={tpl.name}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain rounded-lg shadow-sm"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-[#15803D]">
                      <ImageIcon className="h-10 w-10 opacity-60" />
                    </div>
                  )}
                  <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-[#14532D] shadow-sm">
                    {tpl.orientation}
                  </span>
                  <span
                    className={`absolute top-3 right-3 rounded-full px-2.5 py-0.5 text-[11px] font-bold shadow-sm ${
                      isEnabled
                        ? 'bg-[#DCFCE7] text-[#14532D]'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {isEnabled ? 'Enabled' : 'Disabled'}
                  </span>
                </div>

                <div className="p-5 pb-3">
                  <h2 className="text-base font-bold text-[#172B20]">{tpl.name}</h2>
                  <p className="text-xs text-[#64748B] mt-1 line-clamp-2">{tpl.description}</p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-[#E2E8F0] grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewTpl(tpl)}
                  className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#E2E8F0] py-2 text-xs font-semibold text-[#172B20] hover:border-[#15803D]"
                >
                  <Eye className="h-3.5 w-3.5 text-[#15803D]" />
                  View
                </button>
                <button
                  type="button"
                  onClick={() => toggleTemplateStatus(tpl.id)}
                  className={`inline-flex items-center justify-center gap-1 rounded-xl py-2 text-xs font-bold transition-colors ${
                    isEnabled
                      ? 'bg-amber-50 text-amber-800 hover:bg-amber-100'
                      : 'bg-[#15803D] text-white hover:bg-[#14532D]'
                  }`}
                >
                  {isEnabled ? (
                    <>
                      <Ban className="h-3.5 w-3.5" />
                      Disable
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Enable
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => openEdit(tpl)}
                  className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#E2E8F0] py-2 text-xs font-semibold text-[#172B20] hover:border-[#15803D] hover:text-[#15803D]"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(tpl)}
                  className="inline-flex items-center justify-center gap-1 rounded-xl bg-red-50 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Preview Modal */}
      {previewTpl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#E2E8F0]">
            <button
              type="button"
              onClick={() => setPreviewTpl(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full p-2 text-[#64748B] hover:bg-[#F0FDF4]"
            >
              <X className="h-5 w-5" />
            </button>
            <h2 className="text-xl font-extrabold text-[#172B20]">{previewTpl.name}</h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              {previewTpl.orientation} • {previewTpl.category}
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-[#DCFCE7] bg-[#F0FDF4] p-4 flex items-center justify-center">
              {previewTpl.cardImage ? (
                <img
                  src={previewTpl.cardImage}
                  alt={previewTpl.name}
                  className="max-h-80 w-auto max-w-full object-contain rounded-xl shadow-md"
                />
              ) : (
                <div className="h-52 flex items-center justify-center text-sm text-[#64748B]">
                  No preview image uploaded
                </div>
              )}
            </div>
            <p className="mt-4 text-sm text-[#64748B]">{previewTpl.description}</p>
          </div>
        </div>
      )}

      {/* Add / Edit Template Modal */}
      {formModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#E2E8F0]">
            <button
              type="button"
              onClick={() => setFormModal({ open: false, mode: 'add', tpl: null })}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full p-2 text-[#64748B] hover:bg-[#F0FDF4]"
            >
              <X className="h-5 w-5" />
            </button>

            <h2 className="text-xl font-extrabold text-[#172B20] mb-4">
              {formModal.mode === 'add' ? 'Add New Template' : 'Edit Template'}
            </h2>

            {formError && (
              <div className="mb-4 rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs text-red-700">
                {formError}
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#172B20] mb-1">
                  Template Name *
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Modern Academy Pass"
                  className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#172B20] mb-1">
                    Orientation *
                  </label>
                  <select
                    value={form.orientation}
                    onChange={(e) => setForm({ ...form, orientation: e.target.value })}
                    className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                  >
                    <option value="Horizontal">Horizontal</option>
                    <option value="Vertical">Vertical</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#172B20] mb-1">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                  >
                    <option value="School">School</option>
                    <option value="College">College</option>
                    <option value="University">University</option>
                    <option value="Corporate">Corporate</option>
                    <option value="Office">Office</option>
                    <option value="Event">Event</option>
                    <option value="Membership">Membership</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#172B20]">Theme Color</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={form.accentColor || '#15803D'}
                    onChange={(e) => setForm((prev) => ({ ...prev, accentColor: e.target.value }))}
                    className="h-9 w-12 rounded-lg border border-[#E2E8F0] bg-white cursor-pointer"
                  />
                  <input
                    type="text"
                    value={form.accentColor || '#15803D'}
                    onChange={(e) => setForm((prev) => ({ ...prev, accentColor: e.target.value }))}
                    placeholder="#15803D"
                    className="flex-1 rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs font-mono text-[#172B20] focus:border-[#15803D] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#172B20] mb-1">
                  Description *
                </label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Short description of this ID card template..."
                  className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                />
              </div>

              {/* Upload Template Image */}
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-3">
                <p className="text-xs font-semibold text-[#172B20]">Template Preview Image Upload</p>
                {form.cardImage && (
                  <div className="h-36 w-full overflow-hidden rounded-xl border border-[#E2E8F0]">
                    <img
                      src={form.cardImage}
                      alt="Template preview"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    ref={imageInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleImageUpload(e.target.files?.[0])}
                  />
                  <button
                    type="button"
                    onClick={() => imageInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#DCFCE7] px-3.5 py-2 text-xs font-bold text-[#14532D] hover:bg-[#BBF7D0]"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    {form.cardImage ? 'Change Image' : 'Upload Image'}
                  </button>
                  {form.cardImage && (
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, cardImage: '' })}
                      className="text-xs font-semibold text-red-600 hover:underline"
                    >
                      Remove Image
                    </button>
                  )}
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-[#15803D] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#14532D]"
                >
                  {formModal.mode === 'add' ? 'Add Template' : 'Save Changes'}
                </button>
                <button
                  type="button"
                  onClick={() => setFormModal({ open: false, mode: 'add', tpl: null })}
                  className="rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm font-semibold text-[#172B20]"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
