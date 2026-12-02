import { useState } from 'react';
import {
  Search,
  UserPlus,
  Eye,
  Edit3,
  ShieldBan,
  ShieldCheck,
  X,
  Building2,
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { usePageSEO } from '../../utils/seo';

const PAGE_SIZE = 4;

export default function UserManagement() {
  usePageSEO({
    title: 'User Management | SR CARDS Admin',
    description: 'Manage registered users, institutions, account status and access.',
    path: '/admin/users',
  });

  const { users, addAdminUser, updateAdminUser, toggleUserBlock } = useAdmin();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [page, setPage] = useState(1);

  const [viewUser, setViewUser] = useState(null);
  const [formModal, setFormModal] = useState({ open: false, mode: 'add', user: null });
  const [form, setForm] = useState({
    fullName: '',
    institutionName: '',
    email: '',
    mobile: '',
    role: 'Institution Member',
    address: '',
  });
  const [formError, setFormError] = useState('');

  const filtered = users.filter((u) => {
    const matchesStatus = statusFilter === 'All' || u.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      u.fullName.toLowerCase().includes(q) ||
      (u.institutionName || '').toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.mobile.includes(q);
    return matchesStatus && matchesQuery;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const openAdd = () => {
    setForm({
      fullName: '',
      institutionName: '',
      email: '',
      mobile: '',
      role: 'Institution Coordinator',
      address: '',
    });
    setFormError('');
    setFormModal({ open: true, mode: 'add', user: null });
  };

  const openEdit = (user) => {
    setForm({
      fullName: user.fullName,
      institutionName: user.institutionName || user.institution?.name || '',
      email: user.email,
      mobile: user.mobile,
      role: user.role || '',
      address: user.institution?.address || '',
    });
    setFormError('');
    setFormModal({ open: true, mode: 'edit', user });
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.institutionName.trim() || !form.email.trim() || !form.mobile.trim()) {
      setFormError('Full name, institution name, email, and mobile number are required.');
      return;
    }

    if (formModal.mode === 'add') {
      addAdminUser(form);
    } else if (formModal.user) {
      updateAdminUser(formModal.user.id, {
        fullName: form.fullName.trim(),
        institutionName: form.institutionName.trim(),
        email: form.email.trim().toLowerCase(),
        mobile: form.mobile.replace(/[^0-9]/g, ''),
        role: form.role.trim(),
        institution: {
          name: form.institutionName.trim(),
          address: form.address.trim(),
        },
      });
    }
    setFormModal({ open: false, mode: 'add', user: null });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B20]">User Management</h1>
          <p className="text-sm text-[#64748B] mt-1">
            View, add, edit, block or unblock registered user accounts and their institutions.
          </p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-2 self-start rounded-xl bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#14532D] transition-colors shadow-sm"
        >
          <UserPlus className="h-4 w-4" />
          Add User
        </button>
      </div>

      {/* Search & Status Filter */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search by user, institution, email or mobile..."
            className="w-full rounded-xl border border-[#E2E8F0] bg-white pl-10 pr-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
          />
        </div>

        <div className="flex items-center gap-2">
          {['All', 'Active', 'Blocked'].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => {
                setStatusFilter(status);
                setPage(1);
              }}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                statusFilter === status
                  ? 'bg-[#15803D] text-white'
                  : 'bg-white border border-[#E2E8F0] text-[#172B20] hover:border-[#15803D]'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Users Table */}
      <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white card-shadow">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left border-collapse">
            <thead>
              <tr className="bg-[#14532D] text-white text-xs uppercase tracking-wider">
                <th className="px-5 py-3.5 font-semibold">User Name</th>
                <th className="px-5 py-3.5 font-semibold">Institution Name</th>
                <th className="px-5 py-3.5 font-semibold">Email Address</th>
                <th className="px-5 py-3.5 font-semibold">Mobile Number</th>
                <th className="px-5 py-3.5 font-semibold">Registration Date</th>
                <th className="px-5 py-3.5 font-semibold">Account Status</th>
                <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-sm">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-8 text-center text-[#64748B]">
                    No users match your search criteria.
                  </td>
                </tr>
              ) : (
                paginated.map((u) => (
                  <tr key={u.id} className="hover:bg-[#F8FAFC] transition-colors">
                    <td className="px-5 py-4 font-bold text-[#172B20]">{u.fullName}</td>
                    <td className="px-5 py-4 text-[#172B20]">{u.institutionName}</td>
                    <td className="px-5 py-4 text-[#64748B]">{u.email}</td>
                    <td className="px-5 py-4 text-[#64748B]">{u.mobile}</td>
                    <td className="px-5 py-4 text-[#64748B]">{u.registeredAt}</td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-block rounded-full px-3 py-0.5 text-xs font-semibold ${
                          u.status === 'Active'
                            ? 'bg-[#DCFCE7] text-[#14532D]'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {u.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setViewUser(u)}
                          title="View User Details"
                          className="rounded-lg border border-[#E2E8F0] p-1.5 text-[#15803D] hover:bg-[#F0FDF4]"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openEdit(u)}
                          title="Edit User"
                          className="rounded-lg border border-[#E2E8F0] p-1.5 text-[#172B20] hover:bg-[#F8FAFC]"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleUserBlock(u.id)}
                          title={u.status === 'Active' ? 'Block Account' : 'Unblock Account'}
                          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold ${
                            u.status === 'Active'
                              ? 'bg-red-50 text-red-700 hover:bg-red-100'
                              : 'bg-[#DCFCE7] text-[#14532D] hover:bg-[#BBF7D0]'
                          }`}
                        >
                          {u.status === 'Active' ? (
                            <>
                              <ShieldBan className="h-3.5 w-3.5" />
                              Block
                            </>
                          ) : (
                            <>
                              <ShieldCheck className="h-3.5 w-3.5" />
                              Unblock
                            </>
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between border-t border-[#E2E8F0] px-5 py-3 text-xs text-[#64748B]">
          <span>
            Showing {paginated.length} of {filtered.length} users
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage(safePage - 1)}
              className="rounded-lg border border-[#E2E8F0] px-3 py-1 font-semibold disabled:opacity-40 hover:bg-[#F0FDF4]"
            >
              Prev
            </button>
            <span className="font-bold text-[#172B20]">
              Page {safePage} of {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage(safePage + 1)}
              className="rounded-lg border border-[#E2E8F0] px-3 py-1 font-semibold disabled:opacity-40 hover:bg-[#F0FDF4]"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* View User & Institution Details Modal */}
      {viewUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#E2E8F0]">
            <button
              type="button"
              onClick={() => setViewUser(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full p-2 text-[#64748B] hover:bg-[#F0FDF4]"
            >
              <X className="h-5 w-5" />
            </button>
            <h2 className="text-xl font-extrabold text-[#172B20]">{viewUser.fullName}</h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              {viewUser.role} • Registered {viewUser.registeredAt}
            </p>

            <div className="mt-5 space-y-3 text-sm">
              <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  Account Details
                </p>
                <p>
                  <span className="font-semibold">Email:</span> {viewUser.email}
                </p>
                <p>
                  <span className="font-semibold">Mobile:</span> {viewUser.mobile}
                </p>
                <p>
                  <span className="font-semibold">Status:</span> {viewUser.status}
                </p>
              </div>

              <div className="rounded-xl bg-[#F0FDF4] border border-[#DCFCE7] p-4 space-y-1.5">
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#14532D]">
                  <Building2 className="h-4 w-4" />
                  Associated Institution
                </p>
                <p>
                  <span className="font-semibold">Name:</span>{' '}
                  {viewUser.institution?.name || viewUser.institutionName}
                </p>
                {viewUser.institution?.tagline && (
                  <p>
                    <span className="font-semibold">Tagline:</span> {viewUser.institution.tagline}
                  </p>
                )}
                <p>
                  <span className="font-semibold">Address:</span>{' '}
                  {viewUser.institution?.address || 'Not provided'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit User Modal */}
      {formModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#E2E8F0]">
            <button
              type="button"
              onClick={() => setFormModal({ open: false, mode: 'add', user: null })}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full p-2 text-[#64748B] hover:bg-[#F0FDF4]"
            >
              <X className="h-5 w-5" />
            </button>
            <h2 className="text-xl font-extrabold text-[#172B20] mb-4">
              {formModal.mode === 'add' ? 'Add New User' : 'Edit User'}
            </h2>

            {formError && (
              <div className="mb-4 rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs text-red-700">
                {formError}
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#172B20] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#172B20] mb-1">
                    Institution Name *
                  </label>
                  <input
                    type="text"
                    value={form.institutionName}
                    onChange={(e) => setForm({ ...form, institutionName: e.target.value })}
                    className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#172B20] mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#172B20] mb-1">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    value={form.mobile}
                    onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                    className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#172B20] mb-1">
                  Institution Address
                </label>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm focus:border-[#15803D] focus:outline-none"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-[#15803D] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#14532D]"
                >
                  Save User
                </button>
                <button
                  type="button"
                  onClick={() => setFormModal({ open: false, mode: 'add', user: null })}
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
