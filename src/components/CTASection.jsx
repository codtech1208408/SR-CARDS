import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CTASection({
  title = 'Ready to Create Professional ID Cards?',
  description = 'Explore our templates and discover a simpler way to create ID cards for your organisation.',
  buttonLabel = 'Get Started Today',
  buttonTo = '/templates',
}) {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          data-aos="fade-up"
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#14532D] to-[#15803D] px-6 py-12 text-center text-white shadow-xl sm:px-12 sm:py-16"
        >
          <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
            <p className="mt-4 text-base sm:text-lg text-emerald-100">{description}</p>
            <div className="mt-8">
              <Link
                to={buttonTo}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-[#14532D] shadow-md hover:bg-[#F0FDF4] transition-colors"
              >
                {buttonLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
