import { usePageSEO } from '../utils/seo';
import PageHeader from '../components/PageHeader';
import { contactInfo } from '../data/navigationData';

export default function RefundPolicy() {
  usePageSEO({
    title: 'Refund Policy | SR CARDS',
    description: 'Refund Policy placeholder for SR CARDS.',
    path: '/refund-policy',
  });

  return (
    <>
      <PageHeader
        badge="Legal Information"
        title="Refund Policy"
        description="Editable refund policy placeholder for SR CARDS."
      />
      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-[#64748B] leading-relaxed">
          <div>
            <h2 className="text-xl font-bold text-[#172B20] mb-2">1. Policy Overview</h2>
            <p>
              This section is an editable placeholder for SR CARDS&apos; official refund and
              cancellation terms. Final refund commitments will be published here prior to launch.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#172B20] mb-2">2. Support &amp; Enquiries</h2>
            <p>
              For order-related assistance, please reach out to {contactInfo.email} or{' '}
              {contactInfo.phone}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
