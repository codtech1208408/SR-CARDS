import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  LayoutTemplate,
  ShieldCheck,
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function BannerCarousel() {
  const { cmsContent, banners } = useAdmin();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const totalSlides = 1 + banners.length;
  const safeCurrent = current >= totalSlides ? 0 : current;

  useEffect(() => {
    if (paused || totalSlides <= 1) return undefined;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % totalSlides);
    }, 3000);
    return () => clearInterval(timer);
  }, [paused, totalSlides]);

  const goPrev = () => {
    setCurrent((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goNext = () => {
    setCurrent((prev) => (prev + 1) % totalSlides);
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
        style={{ transform: `translateX(-${safeCurrent * 100}%)` }}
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
                  {cmsContent.heroTagline}
                </span>

                <h1 className="mt-2.5 sm:mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1]">
                  {cmsContent.heroHeading}
                </h1>

                <p className="mt-2.5 sm:mt-4 max-w-xl mx-auto lg:mx-0 text-sm sm:text-lg text-emerald-100 leading-relaxed">
                  {cmsContent.heroDescription}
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

        {/* Dynamic Admin-Managed Banners */}
        {banners.map((banner) => (
          <div
            key={banner.id}
            className="w-full shrink-0 bg-gradient-to-r from-[#14532D] via-[#15803D] to-[#166534] text-white lg:min-h-[calc(100vh-65px)] flex items-center"
          >
            <div className="mx-auto w-full max-w-7xl px-5 pt-5 pb-12 sm:px-14 sm:py-10 lg:px-16 lg:py-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-10 items-center">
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
                      to={banner.ctaTo || '/templates'}
                      className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 sm:px-7 sm:py-3.5 text-xs sm:text-sm font-bold text-[#14532D] shadow-md hover:bg-[#F0FDF4] transition-colors"
                    >
                      {banner.ctaLabel || 'Explore Templates'}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="overflow-hidden rounded-2xl border-2 sm:border-4 border-white/20 shadow-2xl h-44 sm:h-64 lg:h-[400px] pointer-events-none select-none">
                    <img
                      src={banner.image || '/images/cards/school-id.jpg'}
                      alt={banner.imageAlt || banner.title}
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

      {/* Left / Right Navigation Arrows */}
      {totalSlides > 1 && (
        <>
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
            {Array.from({ length: totalSlides }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrent(idx)}
                aria-label={`Go to banner ${idx + 1}`}
                className={`h-2 sm:h-2.5 rounded-full transition-all ${
                  safeCurrent === idx
                    ? 'w-6 sm:w-7 bg-white'
                    : 'w-2 sm:w-2.5 bg-white/45 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
