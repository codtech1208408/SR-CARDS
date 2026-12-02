import * as Icons from 'lucide-react';

export default function FeatureCard({ icon, title, description, delay = 0 }) {
  const IconComponent = Icons[icon] || Icons.Sparkles;

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={delay}
      className="group rounded-2xl border border-[#E2E8F0] bg-white p-6 card-shadow hover:card-shadow-hover hover:-translate-y-1 transition-all duration-200"
    >
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#15803D] group-hover:bg-[#15803D] group-hover:text-white transition-colors">
        <IconComponent className="h-6 w-6" />
      </div>
      <h3 className="text-lg font-bold text-[#172B20]">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{description}</p>
    </div>
  );
}
