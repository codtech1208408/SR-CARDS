import { useState, useRef } from 'react';
import {
  Save,
  CheckCircle2,
  Globe,
  Plus,
  Edit3,
  Trash2,
  Upload,
  X,
  Image as ImageIcon,
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { usePageSEO } from '../../utils/seo';

const EMPTY_BANNER = {
  badge: '',
  title: '',
  description: '',
  ctaLabel: 'Explore Templates',
  ctaTo: '/templates',
  image: '',
};

export default function WebsiteContentManagement() {
  usePageSEO({
    title: 'Website Content Management | SR CARDS Admin',
    description:
      'Manage homepage banners, upload banner images, edit headings and public contact details.',
    path: '/admin/content',
  });

  const {
    cmsContent,
    setCmsContent,
    banners,
    addBanner,
    updateBanner,
    deleteBanner,
  } = useAdmin();

  const [form, setForm] = useState(cmsContent);
  const [savedNotice, setSavedNotice] = useState('');

  const [bannerModal, setBannerModal] = useState({ open: false, mode: 'add', banner: null });
  const [bannerForm, setBannerForm] = useState(EMPTY_BANNER);
  const [bannerError, setBannerError] = useState('');
  const fileInputRef = useRef(null);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setSavedNotice('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setCmsContent(form);
    setSavedNotice('Website content saved and synced with the public website.');
  };

  const openAddBanner = () => {
    setBannerForm(EMPTY_BANNER);
    setBannerError('');
    setBannerModal({ open: true, mode: 'add', banner: null });
  };

  const openEditBanner = (banner) => {
    setBannerForm({
      badge: banner.badge || '',
      title: banner.title || '',
      description: banner.description || '',
      ctaLabel: banner.ctaLabel || 'Explore Templates',
      ctaTo: banner.ctaTo || '/templates',
      image: banner.image || '',
    });
    setBannerError('');
    setBannerModal({ open: true, mode: 'edit', banner });
  };

  const handleImageUpload = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setBannerForm((prev) => ({ ...prev, image: reader.result }));
      setBannerError('');
    };
    reader.readAsDataURL(file);
  };

  const handleSaveBanner = (e) => {
    e.preventDefault();
    if (!bannerForm.badge.trim() || !bannerForm.title.trim() || !bannerForm.description.trim()) {
      setBannerError('Badge, Banner Title, and Description are required.');
      return;
    }

    if (bannerModal.mode === 'add') {
      addBanner(bannerForm);
      setSavedNotice(`Added new homepage banner "${bannerForm.title.trim()}".`);
    } else if (bannerModal.banner) {
      updateBanner(bannerModal.banner.id, {
        ...bannerForm,
        badge: bannerForm.badge.trim(),
        title: bannerForm.title.trim(),
        description: bannerForm.description.trim(),
      });
      setSavedNotice(`Updated banner "${bannerForm.title.trim()}".`);
    }
    setBannerModal({ open: false, mode: 'add', banner: null });
  };

  const handleDeleteBanner = (banner) => {
    deleteBanner(banner.id);
    setSavedNotice(`Deleted banner "${banner.title}".`);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B20]">
          Website Content Management
        </h1>
        <p className="text-sm text-[#64748B] mt-1">
          Add, edit, or delete homepage banners with image uploads, and update public headings and
          contact details.
        </p>
      </div>

      {savedNotice && (
        <div className="flex items-center justify-between gap-2 rounded-xl border border-[#DCFCE7] bg-[#F0FDF4] px-4 py-3 text-sm font-medium text-[#14532D]">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-[#15803D]" />
            {savedNotice}
          </span>
          <button type="button" onClick={() => setSavedNotice('')} className="text-xs underline">
            Dismiss
          </button>
        </div>
      )}

      {/* Homepage Banners Manager */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 card-shadow space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-[#172B20]">
              Homepage Auto-Scrolling Banners ({banners.length})
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Upload images and manage banners shown after Slide 1 on the public homepage carousel.
            </p>
          </div>
          <button
            type="button"
            onClick={openAddBanner}
            className="inline-flex items-center gap-2 self-start rounded-xl bg-[#15803D] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#14532D] transition-colors shadow-sm"
          >
            <Plus className="h-4 w-4" />
            Add New Banner
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {banners.map((banner) => (
            <div
              key={banner.id}
              className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative h-40 bg-[#DCFCE7] overflow-hidden border-b border-[#E2E8F0]">
                  {banner.image ? (
                    <img
                      src={banner.image}
                      alt={banner.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-[#15803D]">
                      <ImageIcon className="h-10 w-10 opacity-60" />
                    </div>
                  )}
                  <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-[#14532D] shadow-sm">
                    {banner.badge}
                  </span>
                </div>

                <div className="p-4">
                  <h3 className="text-sm font-bold text-[#172B20]">{banner.title}</h3>
                  <p className="mt-1 text-xs text-[#64748B] line-clamp-2">{banner.description}</p>
                  <p className="mt-2 text-[11px] font-semibold text-[#15803D]">
                    Button: {banner.ctaLabel} ({banner.ctaTo})
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4 pt-2 border-t border-[#E2E8F0] flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEditBanner(banner)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white py-2 text-xs font-semibold text-[#172B20] hover:border-[#15803D] hover:text-[#15803D]"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteBanner(banner)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-red-50 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hero, Headings & Contact Details Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 card-shadow space-y-4">
            <h2 className="text-lg font-bold text-[#172B20] flex items-center gap-2">
              <Globe className="h-5 w-5 text-[#15803D]" />
              Main Hero Banner Content
            </h2>

            <div>
              <label className="block text-xs font-semibold text-[#172B20] mb-1">
                Hero Top Badge / Tagline
              </label>
              <input
                type="text"
                value={form.heroTagline}
                onChange={(e) => handleChange('heroTagline', e.target.value)}
                className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#172B20] mb-1">
                Main Hero Headline
              </label>
              <input
                type="text"
                value={form.heroHeading}
                onChange={(e) => handleChange('heroHeading', e.target.value)}
                className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#172B20] mb-1">
                Hero Description
              </label>
              <textarea
                rows={3}
                value={form.heroDescription}
                onChange={(e) => handleChange('heroDescription', e.target.value)}
                className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 card-shadow space-y-4">
            <h2 className="text-lg font-bold text-[#172B20]">
              Services, Templates &amp; Contact Details
            </h2>

            <div>
              <label className="block text-xs font-semibold text-[#172B20] mb-1">
                Services Section Heading
              </label>
              <input
                type="text"
                value={form.servicesHeading}
                onChange={(e) => handleChange('servicesHeading', e.target.value)}
                className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#172B20] mb-1">
                Template Gallery Heading
              </label>
              <input
                type="text"
                value={form.templatesHeading}
                onChange={(e) => handleChange('templatesHeading', e.target.value)}
                className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#172B20] mb-1">
                  Public Phone Number
                </label>
                <input
                  type="text"
                  value={form.contactPhone}
                  onChange={(e) => handleChange('contactPhone', e.target.value)}
                  className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#172B20] mb-1">
                  Public Email Address
                </label>
                <input
                  type="text"
                  value={form.contactEmail}
                  onChange={(e) => handleChange('contactEmail', e.target.value)}
                  className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#172B20] mb-1">
                Company Address
              </label>
              <textarea
                rows={2}
                value={form.contactAddress}
                onChange={(e) => handleChange('contactAddress', e.target.value)}
                className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-[#15803D] px-6 py-3 text-sm font-bold text-white hover:bg-[#14532D] transition-colors shadow-sm"
        >
          <Save className="h-4 w-4" />
          Save Website Content
        </button>
      </form>

      {/* Add / Edit Banner Modal */}
      {bannerModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#E2E8F0]">
            <button
              type="button"
              onClick={() => setBannerModal({ open: false, mode: 'add', banner: null })}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full p-2 text-[#64748B] hover:bg-[#F0FDF4]"
            >
              <X className="h-5 w-5" />
            </button>

            <h2 className="text-xl font-extrabold text-[#172B20] mb-4">
              {bannerModal.mode === 'add' ? 'Add New Banner' : 'Edit Banner'}
            </h2>

            {bannerError && (
              <div className="mb-4 rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs text-red-700">
                {bannerError}
              </div>
            )}

            <form onSubmit={handleSaveBanner} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#172B20] mb-1">
                  Badge Label *
                </label>
                <input
                  type="text"
                  value={bannerForm.badge}
                  onChange={(e) => setBannerForm({ ...bannerForm, badge: e.target.value })}
                  placeholder="e.g. School ID Cards"
                  className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#172B20] mb-1">
                  Banner Headline *
                </label>
                <input
                  type="text"
                  value={bannerForm.title}
                  onChange={(e) => setBannerForm({ ...bannerForm, title: e.target.value })}
                  placeholder="e.g. Smart & Durable Student ID Cards"
                  className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#172B20] mb-1">
                  Description *
                </label>
                <textarea
                  rows={2}
                  value={bannerForm.description}
                  onChange={(e) => setBannerForm({ ...bannerForm, description: e.target.value })}
                  placeholder="Short banner description..."
                  className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#172B20] mb-1">
                    Button Label
                  </label>
                  <input
                    type="text"
                    value={bannerForm.ctaLabel}
                    onChange={(e) => setBannerForm({ ...bannerForm, ctaLabel: e.target.value })}
                    className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#172B20] mb-1">
                    Button Link Route
                  </label>
                  <select
                    value={bannerForm.ctaTo}
                    onChange={(e) => setBannerForm({ ...bannerForm, ctaTo: e.target.value })}
                    className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                  >
                    <option value="/templates">/templates</option>
                    <option value="/services">/services</option>
                    <option value="/pricing">/pricing</option>
                    <option value="/contact">/contact</option>
                  </select>
                </div>
              </div>

              {/* Upload Banner Image */}
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-3">
                <p className="text-xs font-semibold text-[#172B20]">Banner Image Upload</p>
                {bannerForm.image && (
                  <div className="h-32 w-full overflow-hidden rounded-xl border border-[#E2E8F0]">
                    <img
                      src={bannerForm.image}
                      alt="Banner preview"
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
                    {bannerForm.image ? 'Change Image' : 'Upload Image'}
                  </button>
                  {bannerForm.image && (
                    <button
                      type="button"
                      onClick={() => setBannerForm({ ...bannerForm, image: '' })}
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
                  {bannerModal.mode === 'add' ? 'Add Banner' : 'Save Banner'}
                </button>
                <button
                  type="button"
                  onClick={() => setBannerModal({ open: false, mode: 'add', banner: null })}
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
