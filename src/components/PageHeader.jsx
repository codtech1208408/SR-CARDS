export default function PageHeader({ badge, title, description }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F0FDF4] to-white border-b border-[#E2E8F0] py-14 sm:py-20">
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#DCFCE7]/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#DCFCE7]/50 blur-3xl" />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8" data-aos="fade-up">
        {badge && (
          <span className="inline-block rounded-full bg-[#DCFCE7] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#14532D] mb-4">
            {badge}
          </span>
        )}
        <h1 className="text-3xl font-extrabold tracking-tight text-[#172B20] sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-[#64748B] leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
