import { usePageSEO } from '../utils/seo';
import { useAdmin } from '../context/AdminContext';
import PageHeader from '../components/PageHeader';
import ServiceCard from '../components/ServiceCard';
import CTASection from '../components/CTASection';

export default function Services() {
  usePageSEO({
    title: 'ID Card Services for Schools and Companies | SR CARDS',
    description:
      'Explore all 9 ID card services offered by SR CARDS including school, college, university, coaching centre, office, corporate, event and membership ID cards.',
    path: '/services',
  });

  const { services } = useAdmin();

  return (
    <>
      <PageHeader
        badge="Our Services"
        title="Our ID Card Services"
        description="Professional identity card solutions designed for educational institutions, companies and organisations."
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard
                key={service.id}
                title={service.title}
                description={service.description}
                icon={service.icon}
                image={service.image}
                accent={service.accent}
                badge={service.badge}
                delay={(index % 3) * 70}
              />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Find the Right ID Card Design for Your Organisation"
        description="Browse our 15 ready-made templates and pick the layout that fits your institution."
        buttonLabel="Explore Templates"
        buttonTo="/templates"
      />
    </>
  );
}
