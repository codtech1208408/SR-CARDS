import { usePageSEO } from '../utils/seo';
import PageHeader from '../components/PageHeader';

export default function ShippingPolicy() {
  usePageSEO({
    title: 'Shipping Policy | SR CARDS',
    description: 'Shipping Policy placeholder for SR CARDS.',
    path: '/shipping-policy',
  });

  return (
    <>
      <PageHeader
        badge="Legal Information"
        title="Shipping Policy"
        description="Editable shipping policy placeholder for SR CARDS."
      />
      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-[#64748B] leading-relaxed">
          <div>
            <h2 className="text-xl font-bold text-[#172B20] mb-2">1. Shipping Methods</h2>
            <p>
              Editable placeholder for courier and home delivery methods used to ship printed ID
              cards.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#172B20] mb-2">2. Delivery Timelines</h2>
            <p>
              Editable placeholder for estimated production and delivery timelines based on order
              quantity and location.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#172B20] mb-2">3. Delivery Charges</h2>
            <p>
              Editable placeholder for applicable shipping fees, which will be confirmed before
              order placement.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
