import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  LayoutTemplate,
  ShieldCheck,
} from 'lucide-react';

const EXTRA_BANNERS = [
  {
    id: 'banner-school',
    badge: 'School ID Cards',
    title: 'Smart & Durable Student ID Cards for Schools',
    description:
      'Customise ready-made horizontal and vertical student ID card templates with school logos, student photos, class details and barcodes.',
    ctaLabel: 'Explore Templates',
    ctaTo: '/templates',
    image: '/images/cards/school-id.jpg',
    imageAlt: 'Green and white printed student ID card with lanyard on a school desk',
  },
  {
    id: 'banner-college',
    badge: 'College & University IDs',
    title: 'Modern Campus Identity Cards Built for Institutions',
    description:
      'Issue professional PVC identity cards for college students, university scholars and faculty members with clean academic layouts.',
    ctaLabel: 'View Services',
    ctaTo: '/services',
    image: '/images/cards/college-id.jpg',
    imageAlt: 'Printed college ID card with QR code and green lanyard on textbooks',
  },
  {
    id: 'banner-corporate',
    badge: 'Corporate & Office Badges',
    title: 'Executive Employee ID Cards for Companies & Offices',
    description:
      'Elevate workplace identity with crisp corporate employee badges featuring designations, departments and verified access layouts.',
    ctaLabel: 'Browse Corporate Templates',
    ctaTo: '/templates',
    image: '/images/cards/corporate-id.jpg',
    imageAlt: 'Dark green and white corporate employee ID card with silver clip and lanyard',
  },
  {
    id: 'banner-pricing',
    badge: 'Bulk Orders & Delivery',
    title: 'Transparent Pricing from Single Cards to 500+ Bulk Orders',
    description:
      'Check per-card rates, tax breakdowns and free bulk delivery options before placing your printed ID card order.',
    ctaLabel: 'View Pricing',
    ctaTo: '/pricing',
    image: '/images/cards/office-id.jpg',
    imageAlt: 'Office employee ID card with green lanyard on a modern desk',
  },
];

const TOTAL_SLIDES = 1 + EXTRA_BANNERS.length;

export default function BannerCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % TOTAL_SLIDES);
    }, 3000);
    return () => clearInterval(timer);
  }, [paused]);

  const goPrev = () => {
    setCurrent((prev) => (prev - 1 + TOTAL_SLIDES) % TOTAL_SLIDES);
  };

  const goNext = () => {
    setCurrent((prev) => (prev + 1) % TOTAL_SLIDES);
  };

  return (
    <section
      className="relative w-full overflow-hidden border-b border-[#E2E8F0] select-none"
      aria-label="SR CARDS Hero Banners"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Full-Width Sliding Track */}
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {/* Slide 1: Design. Print. Deliver. Hero Banner */}
        <div className="w-full shrink-0 relative overflow-hidden bg-gradient-to-r from-[#14532D] via-[#15803D] to-[#166534] text-white lg:min-h-[calc(100vh-65px)] flex items-center">
          <div className="pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 -left-24 h-72 w-72 rounded-full bg-[#DCFCE7]/10 blur-3xl" />

          <div className="relative mx-auto w-full max-w-7xl px-5 pt-5 pb-12 sm:px-14 sm:py-10 lg:px-16 lg:py-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-5 sm:gap-8 lg:gap-10">
              {/* Left Content */}
              <div className="lg:col-span-6 text-center lg:text-left">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm px-3 py-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#DCFCE7]">
                  SMART ID CARD SOLUTIONS FOR EVERY ORGANISATION
                </span>

                <h1 className="mt-2.5 sm:mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1]">
                  Design. Print. <span className="text-[#86EFAC]">Deliver.</span>
                </h1>

                <p className="mt-2.5 sm:mt-4 max-w-xl mx-auto lg:mx-0 text-sm sm:text-lg text-emerald-100 leading-relaxed">
                  Create professional ID cards for your school, college, company or organisation
                  with our ready-made templates. Customise your design, preview your ID card and
                  order conveniently online.
                </p>

                <div className="mt-4 sm:mt-7 flex flex-row flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4">
                  <Link
                    to="/templates"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 sm:px-7 sm:py-3.5 text-xs sm:text-sm font-bold text-[#14532D] shadow-md hover:bg-[#F0FDF4] transition-colors"
                  >
                    Get Started
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/templates"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 backdrop-blur-sm px-5 py-2.5 sm:px-7 sm:py-3.5 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-white/20 transition-colors"
                  >
                    <LayoutTemplate className="h-4 w-4 text-[#DCFCE7]" />
                    Explore Templates
                  </Link>
                </div>

                <div className="hidden sm:inline-flex mt-6 items-center gap-2 text-sm font-semibold text-[#DCFCE7]">
                  <ShieldCheck className="h-5 w-5 text-[#86EFAC]" />
                  <span>Simple Design. Professional Identity.</span>
                </div>
              </div>

              {/* Right Content: Static Framed ID Card Image */}
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border-2 sm:border-4 border-white/20 shadow-2xl h-44 sm:h-64 lg:h-[400px] pointer-events-none select-none">
                  <img
                    src="/images/cards/university-id.jpg"
                    alt="Printed green and white PVC ID card with lanyard and silver clasp"
                    draggable={false}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slides 2-5: Full-Page Service & Feature Banners */}
        {EXTRA_BANNERS.map((banner) => (
          <div
            key={banner.id}
            className="w-full shrink-0 bg-gradient-to-r from-[#14532D] via-[#15803D] to-[#166534] text-white lg:min-h-[calc(100vh-65px)] flex items-center"
          >
            <div className="mx-auto w-full max-w-7xl px-5 pt-5 pb-12 sm:px-14 sm:py-10 lg:px-16 lg:py-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-10 items-center">
                {/* Text Content */}
                <div className="lg:col-span-6 text-center lg:text-left">
                  <span className="inline-block rounded-full bg-white/15 backdrop-blur-sm px-3 py-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#DCFCE7]">
                    {banner.badge}
                  </span>
                  <h2 className="mt-2.5 sm:mt-4 text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-white">
                    {banner.title}
                  </h2>
                  <p className="mt-2 sm:mt-4 max-w-xl mx-auto lg:mx-0 text-sm sm:text-lg text-emerald-100 leading-relaxed">
                    {banner.description}
                  </p>
                  <div className="mt-4 sm:mt-7">
                    <Link
                      to={banner.ctaTo}
                      className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 sm:px-7 sm:py-3.5 text-xs sm:text-sm font-bold text-[#14532D] shadow-md hover:bg-[#F0FDF4] transition-colors"
                    >
                      {banner.ctaLabel}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                {/* Static Framed Banner Photo */}
                <div className="lg:col-span-6">
                  <div className="overflow-hidden rounded-2xl border-2 sm:border-4 border-white/20 shadow-2xl h-44 sm:h-64 lg:h-[400px] pointer-events-none select-none">
                    <img
                      src={banner.image}
                      alt={banner.imageAlt}
                      draggable={false}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Left / Right Navigation Arrows (bottom corners on mobile, centered vertically on desktop) */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous banner"
        className="absolute left-3 sm:left-5 bottom-2.5 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 z-30 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/95 text-[#14532D] border border-[#E2E8F0] shadow-lg hover:bg-[#F0FDF4] transition-colors"
      >
        <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Next banner"
        className="absolute right-3 sm:right-5 bottom-2.5 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 z-30 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/95 text-[#14532D] border border-[#E2E8F0] shadow-lg hover:bg-[#F0FDF4] transition-colors"
      >
        <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
      </button>

      {/* Bottom Dot Indicators */}
      <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 rounded-full bg-[#14532D]/80 backdrop-blur-sm px-3.5 py-1.5 shadow-md">
        {Array.from({ length: TOTAL_SLIDES }).map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setCurrent(idx)}
            aria-label={`Go to banner ${idx + 1}`}
            className={`h-2 sm:h-2.5 rounded-full transition-all ${
              current === idx ? 'w-6 sm:w-7 bg-white' : 'w-2 sm:w-2.5 bg-white/45 hover:bg-white/75'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
