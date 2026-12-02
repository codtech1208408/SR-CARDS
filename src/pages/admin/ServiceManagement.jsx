import { useState, useRef } from 'react';
import {
  Plus,
  Edit3,
  Trash2,
  Upload,
  X,
  CheckCircle2,
  Image as ImageIcon,
  Star,
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { usePageSEO } from '../../utils/seo';

const ICON_OPTIONS = [
  'GraduationCap',
  'School',
  'Landmark',
  'BookOpen',
  'BriefcaseBusiness',
  'Building2',
  'Users',
  'Ticket',
  'ContactRound',
  'CreditCard',
  'Award',
  'ShieldCheck',
];

const EMPTY_SERVICE = {
  title: '',
  badge: '',
  description: '',
  icon: 'CreditCard',
  image: '',
  featuredOnHome: false,
};

export default function ServiceManagement() {
  usePageSEO({
    title: 'Service Management | SR CARDS Admin',
    description: 'Add, edit, upload images, and delete ID card services shown on SR CARDS.',
    path: '/admin/services',
  });

  const { services, addService, updateService, deleteService } = useAdmin();

  const [modal, setModal] = useState({ open: false, mode: 'add', service: null });
  const [form, setForm] = useState(EMPTY_SERVICE);
  const [formError, setFormError] = useState('');
  const [notice, setNotice] = useState('');
  const fileInputRef = useRef(null);

  const openAdd = () => {
    setForm(EMPTY_SERVICE);
    setFormError('');
    setModal({ open: true, mode: 'add', service: null });
  };

  const openEdit = (svc) => {
    setForm({
      title: svc.title || '',
      badge: svc.badge || '',
      description: svc.description || '',
      icon: svc.icon || 'CreditCard',
      image: svc.image || '',
      featuredOnHome: Boolean(svc.featuredOnHome),
    });
    setFormError('');
    setModal({ open: true, mode: 'edit', service: svc });
  };

  const handleImageUpload = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, image: reader.result }));
      setFormError('');
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.description.trim()) {
      setFormError('Service Title and Description are required.');
      return;
    }

    if (modal.mode === 'add') {
      addService(form);
      setNotice(`Added new service "${form.title.trim()}".`);
    } else if (modal.service) {
      updateService(modal.service.id, form);
      setNotice(`Updated service "${form.title.trim()}".`);
    }
    setModal({ open: false, mode: 'add', service: null });
  };

  const handleDelete = (svc) => {
    deleteService(svc.id);
    setNotice(`Deleted service "${svc.title}".`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B20]">
            Service Management
          </h1>
          <p className="text-sm text-[#64748B] mt-1">
            Add new ID card services, upload service photos, edit details, or delete services (
            {services.length} total).
          </p>
        </div>

        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-2 self-start rounded-xl bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#14532D] transition-colors shadow-sm"
        >
          <Plus className="h-4 w-4" />
          Add New Service
        </button>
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
        {services.map((svc) => (
          <div
            key={svc.id}
            className="rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden card-shadow flex flex-col justify-between"
          >
            <div>
              <div className="relative h-48 bg-[#F0FDF4] overflow-hidden border-b border-[#E2E8F0]">
                {svc.image ? (
                  <img
                    src={svc.image}
                    alt={svc.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-[#15803D]">
                    <ImageIcon className="h-10 w-10 opacity-60" />
                  </div>
                )}
                {svc.badge && (
                  <span className="absolute top-3 right-3 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-[#14532D] shadow-sm">
                    {svc.badge}
                  </span>
                )}
                {svc.featuredOnHome && (
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#15803D] px-2.5 py-0.5 text-[10px] font-bold text-white shadow-sm">
                    <Star className="h-3 w-3 fill-current" />
                    Homepage
                  </span>
                )}
              </div>

              <div className="p-5 pb-3">
                <h2 className="text-base font-bold text-[#172B20]">{svc.title}</h2>
                <p className="text-xs text-[#64748B] mt-1 line-clamp-2">{svc.description}</p>
              </div>
            </div>

            <div className="px-5 pb-5 pt-3 border-t border-[#E2E8F0] flex items-center gap-2">
              <button
                type="button"
                onClick={() => openEdit(svc)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] py-2 text-xs font-semibold text-[#172B20] hover:border-[#15803D] hover:text-[#15803D]"
              >
                <Edit3 className="h-3.5 w-3.5" />
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(svc)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-red-50 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Service Modal */}
      {modal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#E2E8F0]">
            <button
              type="button"
              onClick={() => setModal({ open: false, mode: 'add', service: null })}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full p-2 text-[#64748B] hover:bg-[#F0FDF4]"
            >
              <X className="h-5 w-5" />
            </button>

            <h2 className="text-xl font-extrabold text-[#172B20] mb-4">
              {modal.mode === 'add' ? 'Add New Service' : 'Edit Service'}
            </h2>

            {formError && (
              <div className="mb-4 rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs text-red-700">
                {formError}
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#172B20] mb-1">
                  Service Title *
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Hospital & Clinic ID Cards"
                  className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#172B20] mb-1">
                    Badge Label
                  </label>
                  <input
                    type="text"
                    value={form.badge}
                    onChange={(e) => setForm({ ...form, badge: e.target.value })}
                    placeholder="e.g. Healthcare"
                    className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#172B20] mb-1">Icon</label>
                  <select
                    value={form.icon}
                    onChange={(e) => setForm({ ...form, icon: e.target.value })}
                    className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                  >
                    {ICON_OPTIONS.map((ic) => (
                      <option key={ic} value={ic}>
                        {ic}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#172B20] mb-1">
                  Description *
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Short description of this ID card service..."
                  className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                />
              </div>

              <label className="flex items-center gap-2.5 text-xs font-semibold text-[#14532D] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.featuredOnHome}
                  onChange={(e) => setForm({ ...form, featuredOnHome: e.target.checked })}
                  className="h-4 w-4 rounded border-[#15803D] text-[#15803D]"
                />
                <span>Feature on Homepage Services Section</span>
              </label>

              {/* Upload Service Image */}
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-3">
                <p className="text-xs font-semibold text-[#172B20]">Service Card Image Upload</p>
                {form.image && (
                  <div className="h-36 w-full overflow-hidden rounded-xl border border-[#E2E8F0]">
                    <img
                      src={form.image}
                      alt="Service preview"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleImageUpload(e.target.files?.[0])}
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#DCFCE7] px-3.5 py-2 text-xs font-bold text-[#14532D] hover:bg-[#BBF7D0]"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    {form.image ? 'Change Image' : 'Upload Image'}
                  </button>
                  {form.image && (
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, image: '' })}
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
                  {modal.mode === 'add' ? 'Add Service' : 'Save Changes'}
                </button>
                <button
                  type="button"
                  onClick={() => setModal({ open: false, mode: 'add', service: null })}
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
