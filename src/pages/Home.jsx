import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Smartphone, Download } from 'lucide-react';
import { usePageSEO } from '../utils/seo';
import { contactInfo } from '../data/navigationData';
import { useAdmin } from '../context/AdminContext';
import BannerCarousel from '../components/BannerCarousel';
import FeatureCard from '../components/FeatureCard';
import ServiceCard from '../components/ServiceCard';
import TemplateCard from '../components/TemplateCard';
import TemplatePreviewModal from '../components/TemplatePreviewModal';
import HowItWorks from '../components/HowItWorks';
import CTASection from '../components/CTASection';

const mainBenefits = [
  {
    icon: 'Zap',
    title: 'Fast Design',
    description: 'Create professional ID cards quickly.',
  },
  {
    icon: 'LayoutTemplate',
    title: '15 Templates',
    description: 'Choose from ready-made professional designs.',
  },
  {
    icon: 'ShoppingCart',
    title: 'Easy Ordering',
    description: 'Preview and order your cards conveniently.',
  },
  {
    icon: 'Truck',
    title: 'Home Delivery',
    description: 'Get printed ID cards delivered to your location.',
  },
];

const whyChooseUs = [
  {
    icon: 'Palette',
    title: 'Professional Designs',
    description: 'Attractive and professional ID card templates.',
  },
  {
    icon: 'SlidersHorizontal',
    title: 'Easy Customisation',
    description: 'Customise card details, photos and logos.',
  },
  {
    icon: 'Eye',
    title: 'Preview Before Ordering',
    description: 'Review your card design before placing an order.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Quality Focused',
    description: 'Designed for professional printing and presentation.',
  },
  {
    icon: 'Clock',
    title: 'Time Saving',
    description: 'Create multiple ID cards through a simple process.',
  },
  {
    icon: 'Truck',
    title: 'Convenient Delivery',
    description: 'Order printed cards for delivery to your location.',
  },
];

export default function Home() {
  usePageSEO({
    title: 'SR CARDS | Professional ID Card Design and Ordering',
    description:
      'Create professional ID cards for your school, college, company or organisation with 15 ready-made templates. Design, print and deliver online with SR CARDS.',
    path: '/',
  });

  const { services, templates, templateStatus, cmsContent } = useAdmin();
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const homeServices = services.filter((s) => s.featuredOnHome).slice(0, 4);
  const enabledTemplates = templates.filter((t) => templateStatus[t.id] !== false);
  const homeTemplates = enabledTemplates.filter((t) => t.featuredOnHome).slice(0, 6);

  return (
    <>
      {/* Full-Page Auto-Scrolling Hero Banners */}
      <BannerCarousel />

      {/* B. Main Benefits Section */}
      <section className="py-10 sm:py-12 bg-white border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8" data-aos="fade-up">
            <h2 className="text-2xl font-extrabold text-[#172B20] sm:text-3xl">
              Everything You Need for Professional ID Cards
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {mainBenefits.map((benefit, idx) => (
              <FeatureCard
                key={benefit.title}
                icon={benefit.icon}
                title={benefit.title}
                description={benefit.description}
                delay={idx * 70}
              />
            ))}
          </div>
        </div>
      </section>

      {/* C. Our Services Section */}
      <section className="py-16 sm:py-20 bg-[#F0FDF4]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
            data-aos="fade-up"
          >
            <div>
              <span className="inline-block rounded-full bg-[#DCFCE7] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#14532D]">
                Our Services
              </span>
              <h2 className="mt-3 text-3xl font-extrabold text-[#172B20] sm:text-4xl">
                {cmsContent.servicesHeading}
              </h2>
              <p className="mt-2 max-w-2xl text-base text-[#64748B]">
                Professional identity card solutions for educational institutions, businesses and
                organisations.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 self-start md:self-auto rounded-xl bg-white border border-[#E2E8F0] px-5 py-2.5 text-sm font-semibold text-[#15803D] hover:border-[#15803D] hover:bg-[#DCFCE7]/40 transition-colors"
            >
              View All Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {homeServices.map((service, idx) => (
              <ServiceCard
                key={service.id}
                title={service.title}
                description={service.homeDescription || service.description}
                icon={service.icon}
                image={service.image}
                accent={service.accent}
                badge={service.badge}
                delay={idx * 70}
              />
            ))}
          </div>
        </div>
      </section>

      {/* D. Templates Showcase */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
            data-aos="fade-up"
          >
            <div>
              <span className="inline-block rounded-full bg-[#DCFCE7] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#14532D]">
                Ready-Made Designs
              </span>
              <h2 className="mt-3 text-3xl font-extrabold text-[#172B20] sm:text-4xl">
                {cmsContent.templatesHeading}
              </h2>
              <p className="mt-2 max-w-2xl text-base text-[#64748B]">
                Find the perfect horizontal or vertical ID card design for your institution or
                organisation.
              </p>
            </div>
            <Link
              to="/templates"
              className="inline-flex items-center gap-2 self-start md:self-auto rounded-xl bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#14532D] transition-colors shadow-sm"
            >
              View All Templates
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {homeTemplates.map((template, idx) => (
              <TemplateCard
                key={template.id}
                template={template}
                onSelect={setSelectedTemplate}
                delay={idx * 60}
              />
            ))}
          </div>
        </div>
      </section>

      {/* E. Why Choose Us */}
      <section className="py-16 sm:py-20 bg-white border-t border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12" data-aos="fade-up">
            <span className="inline-block rounded-full bg-[#DCFCE7] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#14532D]">
              Why SR CARDS
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#172B20] sm:text-4xl">
              Why Organisations Choose SR CARDS
            </h2>
            <p className="mt-3 text-base text-[#64748B]">
              We make professional ID card creation simple and convenient for every organisation.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((item, idx) => (
              <FeatureCard
                key={item.title}
                icon={item.icon}
                title={item.title}
                description={item.description}
                delay={idx * 60}
              />
            ))}
          </div>
        </div>
      </section>

      {/* F. How It Works */}
      <HowItWorks />

      {/* G. Mobile App Download Section */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#F0FDF4] border border-[#DCFCE7] p-8 sm:p-12 lg:p-14">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
              <div data-aos="fade-up">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#DCFCE7] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#14532D]">
                  <Smartphone className="h-3.5 w-3.5" />
                  Mobile Experience
                </span>
                <h2 className="mt-4 text-3xl font-extrabold text-[#172B20] sm:text-4xl">
                  Create ID Cards Anytime, Anywhere
                </h2>
                <p className="mt-3 text-base text-[#64748B] leading-relaxed">
                  Experience convenient ID card creation and ordering through our mobile
                  application.
                </p>

                <div className="mt-7 flex flex-wrap gap-4">
                  <a
                    href={contactInfo.playStoreUrl}
                    className="inline-flex items-center gap-3 rounded-xl bg-[#14532D] px-5 py-3 text-white hover:bg-[#15803D] transition-colors shadow-sm"
                  >
                    <Download className="h-5 w-5" />
                    <div className="text-left">
                      <span className="block text-[10px] uppercase tracking-wider text-emerald-200">
                        Coming Soon on
                      </span>
                      <span className="block text-sm font-bold">Google Play Store</span>
                    </div>
                  </a>

                  <a
                    href={contactInfo.appStoreUrl}
                    className="inline-flex items-center gap-3 rounded-xl bg-white border border-[#E2E8F0] px-5 py-3 text-[#172B20] hover:border-[#15803D] transition-colors shadow-sm"
                  >
                    <Download className="h-5 w-5 text-[#15803D]" />
                    <div className="text-left">
                      <span className="block text-[10px] uppercase tracking-wider text-[#64748B]">
                        Coming Soon on
                      </span>
                      <span className="block text-sm font-bold">Apple App Store</span>
                    </div>
                  </a>
                </div>
              </div>

              {/* Smartphone Mockup */}
              <div data-aos="fade-up" className="flex justify-center">
                <div className="w-[260px] rounded-[2.2rem] border-8 border-[#172B20] bg-white p-3 shadow-2xl">
                  <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-slate-200" />
                  <div className="rounded-2xl bg-[#F0FDF4] p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-[#14532D]">SR CARDS</span>
                      <span className="rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[10px] font-semibold text-[#15803D]">
                        App
                      </span>
                    </div>
                    <div className="rounded-xl bg-white p-3 border border-[#E2E8F0] shadow-sm">
                      <p className="text-[11px] font-bold text-[#172B20]">Quick ID Preview</p>
                      <p className="text-[10px] text-[#64748B] mt-0.5">
                        15 templates ready to customise
                      </p>
                      <div className="mt-2 h-16 rounded-lg bg-gradient-to-r from-[#14532D] to-[#15803D] p-2.5 text-white flex flex-col justify-between">
                        <span className="text-[9px] font-bold uppercase">ABC School</span>
                        <span className="text-[10px] font-semibold">Rahul Sharma • STU2026001</span>
                      </div>
                    </div>
                    <div className="rounded-xl bg-[#15803D] py-2 text-center text-xs font-semibold text-white">
                      Order Printed Cards
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H. Final CTA */}
      <CTASection />

      {/* Template Preview Modal */}
      <TemplatePreviewModal
        template={selectedTemplate}
        onClose={() => setSelectedTemplate(null)}
      />
    </>
  );
}
