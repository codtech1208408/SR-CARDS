import { Link } from 'react-router-dom';
import { CheckCircle2, Info, ArrowRight } from 'lucide-react';
import { usePageSEO } from '../utils/seo';
import { useAdmin } from '../context/AdminContext';
import PageHeader from '../components/PageHeader';

export default function Pricing() {
  usePageSEO({
    title: 'ID Card Printing Pricing | SR CARDS',
    description:
      'View transparent quantity-based ID card printing pricing for individual and bulk orders at SR CARDS.',
    path: '/pricing',
  });

  const { pricingConfig: pricingData } = useAdmin();

  return (
    <>
      <PageHeader
        badge="Pricing"
        title="Simple and Transparent Pricing"
        description="Choose the quantity that matches your institution or organisation's requirements."
      />

      <section className="py-10 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          {/* Placeholder Notice */}
          <div
            data-aos="fade-up"
            className="mb-8 flex items-start gap-3 rounded-2xl border border-[#DCFCE7] bg-[#F0FDF4] p-4 sm:p-5 text-xs sm:text-sm text-[#14532D]"
          >
            <Info className="h-5 w-5 shrink-0 mt-0.5 text-[#15803D]" />
            <p>{pricingData.note}</p>
          </div>

          {/* Unified Pricing Table (Matches Desktop View on all screens, no horizontal shake) */}
          <div
            data-aos="fade-up"
            className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white card-shadow"
          >
            <table className="w-full text-left border-collapse table-fixed sm:table-auto">
              <thead>
                <tr className="bg-[#14532D] text-white text-[10px] sm:text-xs md:text-sm uppercase tracking-tight sm:tracking-wider">
                  <th className="px-2 py-3 sm:px-6 sm:py-4 font-semibold w-[22%] sm:w-auto">
                    Quantity
                  </th>
                  <th className="px-1.5 py-3 sm:px-6 sm:py-4 font-semibold w-[16%] sm:w-auto">
                    <span className="sm:hidden">Per Card</span>
                    <span className="hidden sm:inline">Price Per Card</span>
                  </th>
                  <th className="px-1.5 py-3 sm:px-6 sm:py-4 font-semibold w-[16%] sm:w-auto">
                    Subtotal
                  </th>
                  <th className="px-1.5 py-3 sm:px-6 sm:py-4 font-semibold w-[15%] sm:w-auto">
                    <span className="sm:hidden">Taxes</span>
                    <span className="hidden sm:inline">Applicable Taxes</span>
                  </th>
                  <th className="px-1.5 py-3 sm:px-6 sm:py-4 font-semibold w-[15%] sm:w-auto">
                    <span className="sm:hidden">Delivery</span>
                    <span className="hidden sm:inline">Delivery Charges</span>
                  </th>
                  <th className="px-2 py-3 sm:px-6 sm:py-4 font-semibold w-[16%] sm:w-auto">
                    <span className="sm:hidden">Total</span>
                    <span className="hidden sm:inline">Total Amount</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] text-[11px] sm:text-sm">
                {pricingData.tiers.map((tier) => (
                  <tr
                    key={tier.id}
                    className={
                      tier.highlight
                        ? 'bg-[#F0FDF4] font-medium'
                        : 'hover:bg-[#F8FAFC] transition-colors'
                    }
                  >
                    <td className="px-2 py-3 sm:px-6 sm:py-4 font-bold text-[#172B20]">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                        <span>{tier.quantity}</span>
                        {tier.tag && (
                          <span className="inline-block w-fit rounded-full bg-[#DCFCE7] px-1.5 sm:px-2.5 py-0.5 text-[9px] sm:text-[11px] font-semibold text-[#14532D]">
                            {tier.tag}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-1.5 py-3 sm:px-6 sm:py-4 text-[#15803D] font-bold">
                      {tier.pricePerCard}
                    </td>
                    <td className="px-1.5 py-3 sm:px-6 sm:py-4 text-[#64748B]">{tier.subtotal}</td>
                    <td className="px-1.5 py-3 sm:px-6 sm:py-4 text-[#64748B]">{tier.taxes}</td>
                    <td className="px-1.5 py-3 sm:px-6 sm:py-4 text-[#64748B]">{tier.delivery}</td>
                    <td className="px-2 py-3 sm:px-6 sm:py-4 font-bold text-[#172B20]">
                      {tier.total}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pricing Features + Bulk CTA */}
          <div className="mt-10 sm:mt-12 grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2 items-center">
            <div
              data-aos="fade-up"
              className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8"
            >
              <h2 className="text-xl font-bold text-[#172B20] mb-4">
                What&apos;s Included in Our Pricing
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pricingData.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2.5 text-sm text-[#172B20]">
                    <CheckCircle2 className="h-4 w-4 text-[#15803D] shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div
              data-aos="fade-up"
              data-aos-delay="100"
              className="rounded-2xl bg-gradient-to-r from-[#14532D] to-[#15803D] p-7 sm:p-8 text-white shadow-lg"
            >
              <h2 className="text-2xl font-extrabold">Need Custom Bulk Pricing?</h2>
              <p className="mt-2 text-sm sm:text-base text-emerald-100">
                Ordering for a large school, university or corporate team? Reach out to our team
                for a tailored quote.
              </p>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#14532D] hover:bg-[#F0FDF4] transition-colors shadow-sm"
              >
                Contact Us for Bulk Pricing
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
