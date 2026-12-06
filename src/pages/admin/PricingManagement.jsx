import { useState } from 'react';
import { Save, CheckCircle2, IndianRupee } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { usePageSEO } from '../../utils/seo';

export default function PricingManagement() {
  usePageSEO({
    title: 'Pricing Management | SR CARDS Admin',
    description: 'Configure per-card prices, quantity slabs, tax percentage and delivery fees.',
    path: '/admin/pricing',
  });

  const { pricingConfig, setPricingConfig } = useAdmin();
  const [tiers, setTiers] = useState(pricingConfig.tiers || []);
  const [taxPercent, setTaxPercent] = useState(pricingConfig.taxPercent ?? 18);
  const [basePrice, setBasePrice] = useState(pricingConfig.basePricePerCard ?? 120);
  const [note, setNote] = useState(pricingConfig.note || '');
  const [savedNotice, setSavedNotice] = useState(false);

  const handleTierChange = (idx, field, value) => {
    setTiers((prev) =>
      prev.map((t, i) => (i === idx ? { ...t, [field]: value } : t))
    );
    setSavedNotice(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setPricingConfig({
      ...pricingConfig,
      taxPercent: Number(taxPercent) || 0,
      basePricePerCard: Number(basePrice) || 0,
      note,
      tiers,
    });
    setSavedNotice(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B20]">Pricing Management</h1>
        <p className="text-sm text-[#64748B] mt-1">
          Configure base card pricing, quantity-based slabs, tax percentages, and delivery charges.
          Changes reflect on the public Pricing page.
        </p>
      </div>

      {savedNotice && (
        <div className="flex items-center gap-2 rounded-xl border border-[#DCFCE7] bg-[#F0FDF4] px-4 py-3 text-sm font-medium text-[#14532D]">
          <CheckCircle2 className="h-5 w-5 text-[#15803D]" />
          Pricing changes saved and synced with the public Pricing page.
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* Global Pricing Settings */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 card-shadow grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div>
            <label className="block text-xs font-semibold text-[#172B20] mb-1.5">
              Base Price Per Card (₹)
            </label>
            <div className="relative">
              <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
              <input
                type="number"
                value={basePrice}
                onChange={(e) => {
                  setBasePrice(e.target.value);
                  setSavedNotice(false);
                }}
                className="w-full rounded-xl border border-[#E2E8F0] pl-9 pr-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#172B20] mb-1.5">
              Tax Percentage (GST %)
            </label>
            <input
              type="number"
              value={taxPercent}
              onChange={(e) => {
                setTaxPercent(e.target.value);
                setSavedNotice(false);
              }}
              className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <label className="block text-xs font-semibold text-[#172B20] mb-1.5">
              Public Pricing Note
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => {
                setNote(e.target.value);
                setSavedNotice(false);
              }}
              className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none"
            />
          </div>
        </div>

        {/* Quantity Slabs Mobile Card List */}
        <div className="space-y-3 md:hidden">
          {tiers.map((tier, idx) => (
            <div
              key={tier.id}
              className="rounded-2xl border border-[#E2E8F0] bg-white p-4 card-shadow space-y-3"
            >
              <p className="text-sm font-bold text-[#14532D] border-b border-[#F1F5F9] pb-2">
                {tier.quantity}
              </p>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-[#64748B] mb-1">Price / Card</label>
                  <input
                    type="text"
                    value={tier.pricePerCard}
                    onChange={(e) => handleTierChange(idx, 'pricePerCard', e.target.value)}
                    className="w-full rounded-lg border border-[#E2E8F0] px-2.5 py-1.5 font-semibold text-[#15803D]"
                  />
                </div>
                <div>
                  <label className="block text-[#64748B] mb-1">Subtotal</label>
                  <input
                    type="text"
                    value={tier.subtotal}
                    onChange={(e) => handleTierChange(idx, 'subtotal', e.target.value)}
                    className="w-full rounded-lg border border-[#E2E8F0] px-2.5 py-1.5"
                  />
                </div>
                <div>
                  <label className="block text-[#64748B] mb-1">Taxes</label>
                  <input
                    type="text"
                    value={tier.taxes}
                    onChange={(e) => handleTierChange(idx, 'taxes', e.target.value)}
                    className="w-full rounded-lg border border-[#E2E8F0] px-2.5 py-1.5"
                  />
                </div>
                <div>
                  <label className="block text-[#64748B] mb-1">Delivery</label>
                  <input
                    type="text"
                    value={tier.delivery}
                    onChange={(e) => handleTierChange(idx, 'delivery', e.target.value)}
                    className="w-full rounded-lg border border-[#E2E8F0] px-2.5 py-1.5"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-[#64748B] mb-1">Total Amount</label>
                  <input
                    type="text"
                    value={tier.total}
                    onChange={(e) => handleTierChange(idx, 'total', e.target.value)}
                    className="w-full rounded-lg border border-[#E2E8F0] px-2.5 py-1.5 font-bold text-[#172B20]"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quantity Slabs Desktop Table */}
        <div className="hidden md:block overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white card-shadow">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left border-collapse">
              <thead>
                <tr className="bg-[#14532D] text-white text-xs uppercase tracking-wider">
                  <th className="px-4 py-3.5 font-semibold">Quantity Slab</th>
                  <th className="px-4 py-3.5 font-semibold">Price Per Card</th>
                  <th className="px-4 py-3.5 font-semibold">Subtotal</th>
                  <th className="px-4 py-3.5 font-semibold">Applicable Taxes</th>
                  <th className="px-4 py-3.5 font-semibold">Delivery Charges</th>
                  <th className="px-4 py-3.5 font-semibold">Total Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] text-sm">
                {tiers.map((tier, idx) => (
                  <tr key={tier.id}>
                    <td className="px-4 py-3 font-bold text-[#172B20]">{tier.quantity}</td>
                    <td className="px-4 py-3">
                      <input
                        type="text"
                        value={tier.pricePerCard}
                        onChange={(e) => handleTierChange(idx, 'pricePerCard', e.target.value)}
                        className="w-24 rounded-lg border border-[#E2E8F0] px-2.5 py-1.5 text-xs font-semibold text-[#15803D]"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="text"
                        value={tier.subtotal}
                        onChange={(e) => handleTierChange(idx, 'subtotal', e.target.value)}
                        className="w-24 rounded-lg border border-[#E2E8F0] px-2.5 py-1.5 text-xs"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="text"
                        value={tier.taxes}
                        onChange={(e) => handleTierChange(idx, 'taxes', e.target.value)}
                        className="w-24 rounded-lg border border-[#E2E8F0] px-2.5 py-1.5 text-xs"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="text"
                        value={tier.delivery}
                        onChange={(e) => handleTierChange(idx, 'delivery', e.target.value)}
                        className="w-24 rounded-lg border border-[#E2E8F0] px-2.5 py-1.5 text-xs"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="text"
                        value={tier.total}
                        onChange={(e) => handleTierChange(idx, 'total', e.target.value)}
                        className="w-28 rounded-lg border border-[#E2E8F0] px-2.5 py-1.5 text-xs font-bold text-[#14532D]"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-[#15803D] px-6 py-3 text-sm font-bold text-white hover:bg-[#14532D] transition-colors shadow-sm"
        >
          <Save className="h-4 w-4" />
          Save Pricing Changes
        </button>
      </form>
    </div>
  );
}
