import { useState } from 'react';
import { Search, Eye, Mail, Phone, Building2, X } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { usePageSEO } from '../../utils/seo';

export default function EnquiryManagement() {
  usePageSEO({
    title: 'Enquiry Management | SR CARDS Admin',
    description: 'View and respond to customer enquiries submitted via the Contact Us page.',
    path: '/admin/enquiries',
  });

  const { enquiries, updateEnquiryStatus } = useAdmin();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const filtered = enquiries.filter((e) => {
    const matchStatus = statusFilter === 'All' || e.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchQuery =
      !q ||
      e.fullName.toLowerCase().includes(q) ||
      e.institutionName.toLowerCase().includes(q) ||
      e.email.toLowerCase().includes(q) ||
      e.phone.includes(q);
    return matchStatus && matchQuery;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B20]">Enquiry Management</h1>
        <p className="text-sm text-[#64748B] mt-1">
          Review all customer enquiries submitted from the public Contact Us form.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search enquiries by name, institution, email or phone..."
            className="w-full rounded-xl border border-[#E2E8F0] bg-white pl-10 pr-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {['All', 'New', 'Reviewed', 'Resolved'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                statusFilter === tab
                  ? 'bg-[#15803D] text-white'
                  : 'bg-white border border-[#E2E8F0] text-[#172B20] hover:border-[#15803D]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Card List */}
      <div className="space-y-3 md:hidden">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 text-center text-sm text-[#64748B] card-shadow">
            No enquiries found.
          </div>
        ) : (
          filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[#E2E8F0] bg-white p-4 card-shadow space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-[#172B20]">{item.fullName}</p>
                  <p className="text-xs text-[#64748B]">{item.institutionName}</p>
                </div>
                <span className="text-[11px] text-[#64748B] shrink-0">{item.date}</span>
              </div>
              <div className="text-xs text-[#64748B] space-y-0.5">
                <p>{item.email}</p>
                <p>{item.phone}</p>
              </div>
              <p className="text-xs text-[#475569] line-clamp-2">{item.message}</p>
              <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F9]">
                <select
                  value={item.status}
                  onChange={(e) => updateEnquiryStatus(item.id, e.target.value)}
                  className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-semibold text-[#172B20] focus:border-[#15803D] focus:outline-none"
                >
                  <option value="New">New</option>
                  <option value="Reviewed">Reviewed</option>
                  <option value="Resolved">Resolved</option>
                </select>
                <button
                  type="button"
                  onClick={() => setSelected(item)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] px-3 py-1.5 text-xs font-semibold text-[#15803D] hover:bg-[#F0FDF4]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Details
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white card-shadow">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left border-collapse">
            <thead>
              <tr className="bg-[#14532D] text-white text-xs uppercase tracking-wider">
                <th className="px-5 py-3.5 font-semibold">Customer Name</th>
                <th className="px-5 py-3.5 font-semibold">Institution Name</th>
                <th className="px-5 py-3.5 font-semibold">Contact</th>
                <th className="px-5 py-3.5 font-semibold">Message</th>
                <th className="px-5 py-3.5 font-semibold">Date</th>
                <th className="px-5 py-3.5 font-semibold">Status</th>
                <th className="px-5 py-3.5 font-semibold text-right">View</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-sm">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-8 text-center text-[#64748B]">
                    No enquiries found.
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-[#F8FAFC] transition-colors">
                    <td className="px-5 py-4 font-bold text-[#172B20]">{item.fullName}</td>
                    <td className="px-5 py-4 text-[#172B20]">{item.institutionName}</td>
                    <td className="px-5 py-4 text-xs text-[#64748B]">
                      <p>{item.email}</p>
                      <p className="mt-0.5">{item.phone}</p>
                    </td>
                    <td className="px-5 py-4 max-w-xs truncate text-xs text-[#64748B]">
                      {item.message}
                    </td>
                    <td className="px-5 py-4 text-xs text-[#64748B]">{item.date}</td>
                    <td className="px-5 py-4">
                      <select
                        value={item.status}
                        onChange={(e) => updateEnquiryStatus(item.id, e.target.value)}
                        className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-semibold text-[#172B20] focus:border-[#15803D] focus:outline-none"
                      >
                        <option value="New">New</option>
                        <option value="Reviewed">Reviewed</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelected(item)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] px-3 py-1.5 text-xs font-semibold text-[#15803D] hover:bg-[#F0FDF4]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Details
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#E2E8F0]">
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full p-2 text-[#64748B] hover:bg-[#F0FDF4]"
            >
              <X className="h-5 w-5" />
            </button>
            <span className="inline-block rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-bold text-[#14532D]">
              Enquiry • {selected.date}
            </span>
            <h2 className="mt-3 text-xl font-extrabold text-[#172B20]">{selected.fullName}</h2>
            <p className="flex items-center gap-1.5 text-sm text-[#15803D] font-semibold mt-1">
              <Building2 className="h-4 w-4" />
              {selected.institutionName}
            </p>

            <div className="mt-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 text-sm text-[#172B20] leading-relaxed">
              {selected.message}
            </div>

            <div className="mt-5 flex flex-wrap gap-3 text-xs">
              <a
                href={`mailto:${selected.email}`}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#15803D] px-4 py-2.5 font-bold text-white hover:bg-[#14532D]"
              >
                <Mail className="h-4 w-4" />
                {selected.email}
              </a>
              <a
                href={`tel:${selected.phone}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] px-4 py-2.5 font-bold text-[#172B20] hover:border-[#15803D]"
              >
                <Phone className="h-4 w-4 text-[#15803D]" />
                {selected.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
