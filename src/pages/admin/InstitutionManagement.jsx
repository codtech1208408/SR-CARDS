import { useState } from 'react';
import { Building2, Search, MapPin, Users, Edit3, X, CheckCircle2 } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { usePageSEO } from '../../utils/seo';

export default function InstitutionManagement() {
  usePageSEO({
    title: 'Institution Management | SR CARDS Admin',
    description: 'View and manage registered schools, colleges, coaching centres and companies.',
    path: '/admin/institutions',
  });

  const { users, updateAdminUser } = useAdmin();
  const [search, setSearch] = useState('');
  const [editingUser, setEditingUser] = useState(null);
  const [instForm, setInstForm] = useState({ name: '', tagline: '', address: '', studentsCount: '' });
  const [savedNotice, setSavedNotice] = useState('');

  const filtered = users.filter((u) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    const instName = (u.institution?.name || u.institutionName || '').toLowerCase();
    return (
      instName.includes(q) ||
      u.fullName.toLowerCase().includes(q) ||
      (u.institution?.address || '').toLowerCase().includes(q)
    );
  });

  const openEdit = (user) => {
    setEditingUser(user);
    setInstForm({
      name: user.institution?.name || user.institutionName || '',
      tagline: user.institution?.tagline || '',
      address: user.institution?.address || '',
      studentsCount: user.institution?.studentsCount || '',
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!instForm.name.trim()) return;
    updateAdminUser(editingUser.id, {
      institutionName: instForm.name.trim(),
      institution: {
        name: instForm.name.trim(),
        tagline: instForm.tagline.trim(),
        address: instForm.address.trim(),
        studentsCount: instForm.studentsCount.trim(),
      },
    });
    setSavedNotice(`Updated institution details for "${instForm.name.trim()}".`);
    setEditingUser(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B20]">
            Institution Management
          </h1>
          <p className="text-sm text-[#64748B] mt-1">
            Review and update schools, colleges, coaching institutes and corporate organisations.
          </p>
        </div>

        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search institutions or contact person..."
            className="w-full rounded-xl border border-[#E2E8F0] bg-white pl-10 pr-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
          />
        </div>
      </div>

      {savedNotice && (
        <div className="flex items-center justify-between gap-2 rounded-xl border border-[#DCFCE7] bg-[#F0FDF4] px-4 py-3 text-sm text-[#14532D]">
          <span className="flex items-center gap-2 font-medium">
            <CheckCircle2 className="h-4 w-4 text-[#15803D]" />
            {savedNotice}
          </span>
          <button type="button" onClick={() => setSavedNotice('')} className="text-xs underline">
            Dismiss
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {filtered.map((u) => (
          <div
            key={u.id}
            className="rounded-2xl border border-[#E2E8F0] bg-white p-6 card-shadow flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#14532D]">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-[#172B20]">
                      {u.institution?.name || u.institutionName}
                    </h2>
                    {u.institution?.tagline && (
                      <p className="text-xs text-[#15803D] font-medium">{u.institution.tagline}</p>
                    )}
                  </div>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    u.status === 'Active'
                      ? 'bg-[#DCFCE7] text-[#14532D]'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {u.status}
                </span>
              </div>

              <div className="mt-4 space-y-2 text-xs text-[#64748B]">
                <p className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-[#15803D] shrink-0 mt-0.5" />
                  <span>{u.institution?.address || 'No address saved'}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-[#15803D] shrink-0" />
                  <span>
                    Admin: <strong className="text-[#172B20]">{u.fullName}</strong> ({u.mobile})
                  </span>
                </p>
                {u.institution?.studentsCount && (
                  <p className="text-xs font-semibold text-[#14532D]">
                    Strength: {u.institution.studentsCount}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[#E2E8F0] flex justify-end">
              <button
                type="button"
                onClick={() => openEdit(u)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] px-4 py-2 text-xs font-semibold text-[#15803D] hover:border-[#15803D] hover:bg-[#F0FDF4]"
              >
                <Edit3 className="h-3.5 w-3.5" />
                Edit Institution
              </button>
            </div>
          </div>
        ))}
      </div>

      {editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-md rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#E2E8F0]">
            <button
              type="button"
              onClick={() => setEditingUser(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full p-2 text-[#64748B] hover:bg-[#F0FDF4]"
            >
              <X className="h-5 w-5" />
            </button>
            <h2 className="text-xl font-extrabold text-[#172B20] mb-4">Edit Institution</h2>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#172B20] mb-1">
                  Institution Name *
                </label>
                <input
                  type="text"
                  required
                  value={instForm.name}
                  onChange={(e) => setInstForm({ ...instForm, name: e.target.value })}
                  className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#172B20] mb-1">Tagline</label>
                <input
                  type="text"
                  value={instForm.tagline}
                  onChange={(e) => setInstForm({ ...instForm, tagline: e.target.value })}
                  className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#172B20] mb-1">Address</label>
                <textarea
                  rows={2}
                  value={instForm.address}
                  onChange={(e) => setInstForm({ ...instForm, address: e.target.value })}
                  className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#172B20] mb-1">
                  Member / Student Strength
                </label>
                <input
                  type="text"
                  value={instForm.studentsCount}
                  onChange={(e) => setInstForm({ ...instForm, studentsCount: e.target.value })}
                  className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-[#15803D] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#14532D]"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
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
