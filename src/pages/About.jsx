import { CheckCircle2, Target, Eye, Compass } from 'lucide-react';
import { usePageSEO } from '../utils/seo';
import PageHeader from '../components/PageHeader';
import CTASection from '../components/CTASection';

const highlights = [
  '15 ready-made professional templates',
  'Horizontal and vertical card designs',
  'Easy customisation options',
  'Institution logo and photo support',
  'Convenient online ordering',
  'Professional and user-friendly platform',
];

export default function About() {
  usePageSEO({
    title: 'About Us | SR CARDS',
    description:
      'Learn about SR CARDS, an online ID card generation and ordering platform helping schools, colleges, companies and organisations create professional identity cards.',
    path: '/about',
  });

  return (
    <>
      <PageHeader
        badge="About SR CARDS"
        title="About SR CARDS"
        description="Making professional ID card creation simple, accessible and convenient for everyone."
      />

      {/* Who We Are */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 items-center">
            <div data-aos="fade-up">
              <span className="inline-block rounded-full bg-[#DCFCE7] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#14532D]">
                Company Introduction
              </span>
              <h2 className="mt-3 text-3xl font-extrabold text-[#172B20] sm:text-4xl">
                Who We Are
              </h2>
              <p className="mt-4 text-base text-[#64748B] leading-relaxed">
                SR CARDS is an online ID card generation and ordering platform that helps
                educational institutions, businesses and organisations create professional identity
                cards using ready-made templates and simple customisation options.
              </p>
              <p className="mt-4 text-base text-[#64748B] leading-relaxed">
                Whether you represent a school, college, university, coaching centre, corporate
                office or event team, our platform streamlines the entire journey from template
                selection to printed delivery.
              </p>
            </div>

            <div
              data-aos="fade-up"
              className="rounded-3xl bg-[#F0FDF4] border border-[#DCFCE7] p-8 sm:p-10"
            >
              <h3 className="text-xl font-bold text-[#14532D] mb-5">Why Choose SR CARDS?</h3>
              <ul className="space-y-3.5">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#15803D] shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base font-medium text-[#172B20]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Aim, Vision, Mission */}
      <section className="py-16 sm:py-20 bg-[#F0FDF4] border-y border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div
              data-aos="fade-up"
              className="rounded-2xl bg-white border border-[#E2E8F0] p-7 card-shadow"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#15803D]">
                <Target className="h-6 w-6" />
              </div>
              <h2 className="text-xl font-bold text-[#172B20]">Our Aim</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                To simplify ID card creation by providing accessible templates, easy customisation
                and a convenient online ordering experience.
              </p>
            </div>

            <div
              data-aos="fade-up"
              data-aos-delay="80"
              className="rounded-2xl bg-white border border-[#E2E8F0] p-7 card-shadow"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#15803D]">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="text-xl font-bold text-[#172B20]">Our Vision</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                To become a trusted ID card solution provider for educational institutions,
                businesses and organisations.
              </p>
            </div>

            <div
              data-aos="fade-up"
              data-aos-delay="160"
              className="rounded-2xl bg-white border border-[#E2E8F0] p-7 card-shadow"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#15803D]">
                <Compass className="h-6 w-6" />
              </div>
              <h2 className="text-xl font-bold text-[#172B20]">Our Mission</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                To provide professional ID card design and ordering solutions through a simple,
                efficient and user-friendly digital platform.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Let's Create Your Organisation's Identity"
        description="Explore our 15 ready-made horizontal and vertical templates to get started."
        buttonLabel="Explore Templates"
        buttonTo="/templates"
      />
    </>
  );
}
