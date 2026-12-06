import { useState, useMemo } from 'react';
import {
  UserPlus,
  Upload,
  Download,
  Search,
  Trash2,
  Eye,
  Save,
  AlertTriangle,
  CheckCircle2,
  Images,
} from 'lucide-react';
import { downloadCSV } from '../../utils/exportUtils';

/**
 * Section 4: Batch & People manager for adding cardholders one-by-one or via CSV,
 * mapping bulk photos by ID/filename, validating rows, and saving to Saved ID Cards.
 */
export default function BatchPeopleManager({
  batchName,
  onChangeBatchName,
  batchPeople,
  onChangeBatchPeople,
  activeFields,
  onPreviewPerson,
  onSaveBatchToSaved,
  onProceedToOrder,
}) {
  const [search, setSearch] = useState('');
  const [filterMode, setFilterMode] = useState('All');
  const [newPerson, setNewPerson] = useState({
    name: '',
    rollNo: '',
    father: '',
    className: '',
    section: '',
    phone: '',
    academicYear: '2026-27',
    bloodGroup: '',
    resiAddress: '',
    photoUrl: '',
  });
  const [statusMsg, setStatusMsg] = useState('');

  // Row-level validation: mandatory Name & Roll No., duplicate IDs, text overflow
  const validatedPeople = useMemo(() => {
    const idCounts = {};
    batchPeople.forEach((p) => {
      const id = (p.rollNo || '').trim().toLowerCase();
      if (id) idCounts[id] = (idCounts[id] || 0) + 1;
    });

    return batchPeople.map((p) => {
      const errors = [];
      if (!p.name?.trim()) errors.push('Name is required');
      if (!p.rollNo?.trim()) errors.push('Roll No. / ID is required');
      const idKey = (p.rollNo || '').trim().toLowerCase();
      if (idKey && idCounts[idKey] > 1) errors.push('Duplicate ID number');
      if ((p.name || '').length > 34) errors.push('Name may overflow card width');
      return { ...p, errors };
    });
  }, [batchPeople]);

  const filteredPeople = useMemo(() => {
    return validatedPeople.filter((p) => {
      const q = search.trim().toLowerCase();
      const matchesQ =
        !q ||
        (p.name || '').toLowerCase().includes(q) ||
        (p.rollNo || '').toLowerCase().includes(q) ||
        (p.className || '').toLowerCase().includes(q);
      if (!matchesQ) return false;
      if (filterMode === 'Valid') return p.errors.length === 0;
      if (filterMode === 'Errors') return p.errors.length > 0;
      return true;
    });
  }, [validatedPeople, search, filterMode]);

  const handleAddPerson = (e) => {
    e.preventDefault();
    onChangeBatchPeople([
      ...batchPeople,
      { ...newPerson, id: `p-${Date.now()}-${Math.random().toString(36).slice(2, 6)}` },
    ]);
    setNewPerson({
      name: '',
      rollNo: '',
      father: '',
      className: '',
      section: '',
      phone: '',
      academicYear: '2026-27',
      bloodGroup: '',
      resiAddress: '',
      photoUrl: '',
    });
    setStatusMsg('Added person to batch.');
  };

  const handleDownloadSampleCSV = () => {
    downloadCSV(
      'sr-cards-sample-batch.csv',
      ['Name', 'Roll No', 'Father', 'Class', 'Section', 'Phone', 'Academic Year', 'Blood Group', 'Address'],
      [
        ['Aarav Sharma', 'STU2026001', 'Rajesh Sharma', 'Class X', 'A', '9876543210', '2026-27', 'O+', '12, Sector 10, Noida'],
        ['Ananya Verma', 'STU2026002', 'Suresh Verma', 'Class IX', 'B', '9811223344', '2026-27', 'B+', '45, Green Park, Delhi'],
      ]
    );
    setStatusMsg('Downloaded sample CSV sheet.');
  };

  const handleImportCSV = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '');
      const lines = text.split(/\r?\n/).filter((l) => l.trim());
      if (lines.length < 2) {
        setStatusMsg('CSV file needs a header row and at least 1 person row.');
        return;
      }
      const imported = lines.slice(1).map((line, idx) => {
        const cols = line.split(',').map((c) => c.replace(/^"|"$/g, '').trim());
        return {
          id: `csv-${Date.now()}-${idx}`,
          name: cols[0] || '',
          rollNo: cols[1] || '',
          father: cols[2] || '',
          className: cols[3] || '',
          section: cols[4] || '',
          phone: cols[5] || '',
          academicYear: cols[6] || '2026-27',
          bloodGroup: cols[7] || '',
          resiAddress: cols[8] || '',
          photoUrl: '',
        };
      });
      onChangeBatchPeople([...batchPeople, ...imported]);
      setStatusMsg(`Imported ${imported.length} records from CSV.`);
    };
    reader.readAsText(file);
  };

  const handleBulkPhotoUpload = (fileList) => {
    const files = Array.from(fileList || []);
    if (files.length === 0) return;

    let matched = 0;
    files.forEach((file) => {
      const baseName = file.name.replace(/\.[^/.]+$/, '').trim().toLowerCase();
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = String(reader.result || '');
        onChangeBatchPeople((prev) =>
          prev.map((p) => {
            const idMatch = (p.rollNo || '').trim().toLowerCase();
            if (idMatch && (baseName === idMatch || baseName.includes(idMatch))) {
              matched += 1;
              return { ...p, photoUrl: dataUrl };
            }
            return p;
          })
        );
      };
      reader.readAsDataURL(file);
    });
    setStatusMsg(`Processed ${files.length} photo(s). Matched filenames to Roll No. / ID.`);
  };

  const handleRemovePerson = (id) => {
    onChangeBatchPeople(batchPeople.filter((p) => p.id !== id));
  };

  const errorCount = validatedPeople.filter((p) => p.errors.length > 0).length;

  return (
    <div className="space-y-5">
      {/* Batch Header + CSV / Photo Actions */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 card-shadow space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex-1 max-w-md">
            <label className="block text-xs font-bold text-[#172B20] mb-1">Batch Name</label>
            <input
              type="text"
              value={batchName}
              onChange={(e) => onChangeBatchName(e.target.value)}
              placeholder="e.g. Class X 2026-27 Batch"
              className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2 text-sm text-[#172B20] focus:border-[#15803D] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleDownloadSampleCSV}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-xs font-semibold text-[#172B20] hover:border-[#15803D]"
            >
              <Download className="h-3.5 w-3.5 text-[#15803D]" />
              Sample CSV
            </button>

            <label className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-[#DCFCE7] px-3.5 py-2 text-xs font-bold text-[#14532D] hover:bg-[#BBF7D0]">
              <Upload className="h-3.5 w-3.5" />
              Import CSV
              <input
                type="file"
                accept=".csv,text/csv"
                onChange={(e) => handleImportCSV(e.target.files?.[0])}
                className="hidden"
              />
            </label>

            <label className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-[#F0FDF4] border border-[#DCFCE7] px-3.5 py-2 text-xs font-bold text-[#14532D] hover:bg-[#DCFCE7]">
              <Images className="h-3.5 w-3.5" />
              Map Photos by ID
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => handleBulkPhotoUpload(e.target.files)}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {statusMsg && (
          <div className="flex items-center justify-between rounded-xl bg-[#F0FDF4] border border-[#DCFCE7] px-3.5 py-2 text-xs text-[#14532D]">
            <span>{statusMsg}</span>
            <button type="button" onClick={() => setStatusMsg('')} className="underline">
              Dismiss
            </button>
          </div>
        )}
      </div>

      {/* Add Person Form */}
      <form
        onSubmit={handleAddPerson}
        className="rounded-2xl border border-[#E2E8F0] bg-white p-5 card-shadow space-y-3"
      >
        <h3 className="text-sm font-extrabold text-[#172B20] flex items-center gap-2">
          <UserPlus className="h-4 w-4 text-[#15803D]" />
          Add Person to Batch
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {activeFields.map((f) => (
            <div key={f.key}>
              <label className="block text-[11px] font-semibold text-[#64748B] mb-1">
                {f.label} {(f.key === 'name' || f.key === 'rollNo') && '*'}
              </label>
              <input
                type="text"
                value={newPerson[f.key] || ''}
                onChange={(e) => setNewPerson((prev) => ({ ...prev, [f.key]: e.target.value }))}
                placeholder={f.placeholder}
                className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs text-[#172B20] focus:border-[#15803D] focus:outline-none"
              />
            </div>
          ))}
        </div>

        <div className="flex justify-end pt-1">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#15803D] px-4 py-2 text-xs font-bold text-white hover:bg-[#14532D]"
          >
            <UserPlus className="h-3.5 w-3.5" />
            Add Person
          </button>
        </div>
      </form>

      {/* Batch Records Table + Validation */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 card-shadow space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-extrabold text-[#172B20]">
              Batch Records ({batchPeople.length})
            </h3>
            {errorCount > 0 ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                <AlertTriangle className="h-3 w-3" />
                {errorCount} need attention
              </span>
            ) : batchPeople.length > 0 ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] font-bold text-[#14532D]">
                <CheckCircle2 className="h-3 w-3" />
                All valid
              </span>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="h-3.5 w-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name or ID..."
                className="rounded-xl border border-[#E2E8F0] pl-8 pr-3 py-1.5 text-xs focus:border-[#15803D] focus:outline-none"
              />
            </div>

            {['All', 'Valid', 'Errors'].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setFilterMode(m)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
                  filterMode === m ? 'bg-[#15803D] text-white' : 'bg-[#F8FAFC] text-[#64748B]'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {filteredPeople.length === 0 ? (
          <p className="py-8 text-center text-xs text-[#64748B]">
            No records in batch yet. Add people above or import a CSV sheet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#E2E8F0] text-[#64748B]">
                  <th className="py-2 pr-3">Photo</th>
                  <th className="py-2 pr-3">Name</th>
                  <th className="py-2 pr-3">Roll No. / ID</th>
                  <th className="py-2 pr-3">Class / Dept</th>
                  <th className="py-2 pr-3">Validation</th>
                  <th className="py-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredPeople.map((p) => (
                  <tr key={p.id}>
                    <td className="py-2 pr-3">
                      {p.photoUrl ? (
                        <img
                          src={p.photoUrl}
                          alt={p.name}
                          className="h-8 w-8 rounded-lg object-cover border border-[#DCFCE7]"
                        />
                      ) : (
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#F0FDF4] text-[10px] font-bold text-[#14532D]">
                          {(p.name || 'ID').slice(0, 2).toUpperCase()}
                        </span>
                      )}
                    </td>
                    <td className="py-2 pr-3 font-bold text-[#172B20]">{p.name || '—'}</td>
                    <td className="py-2 pr-3 text-[#15803D] font-semibold">{p.rollNo || '—'}</td>
                    <td className="py-2 pr-3 text-[#64748B]">
                      {[p.className, p.section].filter(Boolean).join(' - ') || '—'}
                    </td>
                    <td className="py-2 pr-3">
                      {p.errors.length === 0 ? (
                        <span className="rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[10px] font-bold text-[#14532D]">
                          Ready
                        </span>
                      ) : (
                        <span className="text-[11px] font-semibold text-amber-700">
                          {p.errors.join(', ')}
                        </span>
                      )}
                    </td>
                    <td className="py-2 text-right space-x-1.5">
                      <button
                        type="button"
                        onClick={() => onPreviewPerson(p)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] px-2.5 py-1 font-semibold text-[#172B20] hover:border-[#15803D]"
                      >
                        <Eye className="h-3 w-3 text-[#15803D]" />
                        Preview
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemovePerson(p.id)}
                        className="inline-flex items-center rounded-lg p-1 text-red-600 hover:bg-red-50"
                        aria-label="Remove person"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {batchPeople.length > 0 && (
          <div className="pt-3 border-t border-[#E2E8F0] flex flex-wrap justify-end gap-2.5">
            <button
              type="button"
              onClick={onSaveBatchToSaved}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#DCFCE7] px-4 py-2 text-xs sm:text-sm font-bold text-[#14532D] hover:bg-[#BBF7D0]"
            >
              <Save className="h-4 w-4" />
              Save All to Saved Cards
            </button>
            <button
              type="button"
              onClick={onProceedToOrder}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#15803D] px-5 py-2 text-xs sm:text-sm font-bold text-white hover:bg-[#14532D]"
            >
              Continue to Order →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
