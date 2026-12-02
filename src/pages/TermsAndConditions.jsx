import { usePageSEO } from '../utils/seo';
import PageHeader from '../components/PageHeader';

export default function TermsAndConditions() {
  usePageSEO({
    title: 'Terms and Conditions | SR CARDS',
    description: 'Terms and Conditions for using the SR CARDS platform.',
    path: '/terms-and-conditions',
  });

  return (
    <>
      <PageHeader
        badge="Legal Information"
        title="Terms and Conditions"
        description="Editable sample terms and conditions placeholder for SR CARDS."
      />
      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-[#64748B] leading-relaxed">
          <div>
            <h2 className="text-xl font-bold text-[#172B20] mb-2">1. Platform Usage</h2>
            <p>
              By accessing SR CARDS, you agree to use the platform for lawful ID card design and
              ordering purposes on behalf of your school, college, company or organisation.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#172B20] mb-2">2. Template Selection</h2>
            <p>
              All 15 ready-made templates are provided for customisation and printing through SR
              CARDS.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#172B20] mb-2">3. Customer Responsibilities</h2>
            <p>
              Customers are responsible for verifying spelling, ID numbers, logos, and photographs
              in the card preview before confirming an order.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
