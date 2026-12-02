import { useState } from 'react';
import { User, Mail, Phone, Briefcase, Edit3, Save, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { usePageSEO } from '../../utils/seo';
import { isValidEmail, isValidMobile } from '../../utils/validation';

export default function MyProfile() {
  usePageSEO({
    title: 'My Profile | SR CARDS Dashboard',
    description: 'View and update your SR CARDS personal profile information.',
    path: '/dashboard/profile',
  });

  const { currentUser, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    fullName: currentUser?.fullName || '',
    email: currentUser?.email || '',
    mobile: currentUser?.mobile || '',
    role: currentUser?.role || '',
    bio: currentUser?.bio || '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    if (savedNotice) setSavedNotice(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      newErrors.fullName = 'Full name is required.';
    }
    if (!isValidEmail(form.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!isValidMobile(form.mobile)) {
      newErrors.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    updateProfile({
      fullName: form.fullName.trim(),
      email: form.email.trim().toLowerCase(),
      mobile: form.mobile.replace(/[^0-9]/g, ''),
      role: form.role.trim(),
      bio: form.bio.trim(),
    });
    setEditing(false);
    setSavedNotice(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B20]">My Profile</h1>
          <p className="text-sm text-[#64748B] mt-1">
            View and update your personal contact and profile information.
          </p>
        </div>
        {!editing && (
          <button
            type="button"
            onClick={() => {
              setEditing(true);
              setSavedNotice(false);
            }}
            className="inline-flex items-center gap-2 self-start rounded-xl bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#14532D] transition-colors shadow-sm"
          >
            <Edit3 className="h-4 w-4" />
            Edit Profile
          </button>
        )}
      </div>

      {savedNotice && (
        <div className="flex items-center gap-2.5 rounded-xl border border-[#DCFCE7] bg-[#F0FDF4] px-4 py-3 text-sm font-medium text-[#14532D]">
          <CheckCircle2 className="h-5 w-5 text-[#15803D]" />
          <span>Profile information updated successfully.</span>
        </div>
      )}

      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 card-shadow">
        <form onSubmit={handleSave} className="space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-[#172B20] mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
                <input
                  type="text"
                  name="fullName"
                  disabled={!editing}
                  value={form.fullName}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#E2E8F0] pl-10 pr-4 py-2.5 text-sm disabled:bg-[#F8FAFC] disabled:text-[#64748B] focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                />
              </div>
              {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#172B20] mb-1.5">
                Designation / Role
              </label>
              <div className="relative">
                <Briefcase className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
                <input
                  type="text"
                  name="role"
                  disabled={!editing}
                  value={form.role}
                  onChange={handleChange}
                  placeholder="e.g. Principal / HR Manager"
                  className="w-full rounded-xl border border-[#E2E8F0] pl-10 pr-4 py-2.5 text-sm disabled:bg-[#F8FAFC] disabled:text-[#64748B] focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#172B20] mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
                <input
                  type="email"
                  name="email"
                  disabled={!editing}
                  value={form.email}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#E2E8F0] pl-10 pr-4 py-2.5 text-sm disabled:bg-[#F8FAFC] disabled:text-[#64748B] focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                />
              </div>
              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#172B20] mb-1.5">
                Mobile Number
              </label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
                <input
                  type="tel"
                  name="mobile"
                  disabled={!editing}
                  value={form.mobile}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#E2E8F0] pl-10 pr-4 py-2.5 text-sm disabled:bg-[#F8FAFC] disabled:text-[#64748B] focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                />
              </div>
              {errors.mobile && <p className="mt-1 text-xs text-red-600">{errors.mobile}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#172B20] mb-1.5">
              Profile Information
            </label>
            <textarea
              name="bio"
              rows={3}
              disabled={!editing}
              value={form.bio}
              onChange={handleChange}
              placeholder="Add notes about your organisation or ID card preferences..."
              className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm disabled:bg-[#F8FAFC] disabled:text-[#64748B] focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
            />
          </div>

          {editing && (
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-[#15803D] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#14532D] transition-colors shadow-sm"
              >
                <Save className="h-4 w-4" />
                Save Changes
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditing(false);
                  setErrors({});
                  setForm({
                    fullName: currentUser?.fullName || '',
                    email: currentUser?.email || '',
                    mobile: currentUser?.mobile || '',
                    role: currentUser?.role || '',
                    bio: currentUser?.bio || '',
                  });
                }}
                className="rounded-xl border border-[#E2E8F0] px-5 py-2.5 text-sm font-semibold text-[#172B20] hover:bg-[#F8FAFC]"
              >
                Cancel
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
