import { usePageSEO } from '../utils/seo';
import PageHeader from '../components/PageHeader';
import { contactInfo } from '../data/navigationData';

export default function PrivacyPolicy() {
  usePageSEO({
    title: 'Privacy Policy | SR CARDS',
    description: 'Privacy Policy for SR CARDS online ID card generation and ordering platform.',
    path: '/privacy-policy',
  });

  return (
    <>
      <PageHeader
        badge="Legal Information"
        title="Privacy Policy"
        description="Editable sample privacy policy placeholder for SR CARDS."
      />
      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-[#64748B] leading-relaxed">
          <div>
            <h2 className="text-xl font-bold text-[#172B20] mb-2">1. Information Collection</h2>
            <p>
              This is an editable placeholder describing how SR CARDS collects organisation
              details, contact information, and ID card customisation data when you use our
              platform.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#172B20] mb-2">2. How We Use Information</h2>
            <p>
              Collected information is used solely to prepare ID card previews, process printing
              orders, and communicate order updates with your institution or organisation.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#172B20] mb-2">3. Data Protection</h2>
            <p>
              We implement appropriate security measures to safeguard uploaded logos, photographs,
              and member records against unauthorised access.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#172B20] mb-2">4. Contact Us</h2>
            <p>
              For privacy-related questions, please contact us at {contactInfo.email} or{' '}
              {contactInfo.phone}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
