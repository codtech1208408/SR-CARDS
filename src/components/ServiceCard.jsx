import { useState } from 'react';
import * as Icons from 'lucide-react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function ServiceCard({
  title,
  description,
  icon,
  image,
  accent = 'from-emerald-600 to-green-800',
  badge,
  showButton = true,
  delay = 0,
}) {
  const [imgError, setImgError] = useState(false);
  const IconComponent = Icons[icon] || Icons.CreditCard;
  const hasRealCardPhoto = Boolean(image) && !imgError;

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={delay}
      className="group flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden card-shadow hover:card-shadow-hover hover:-translate-y-1 transition-all duration-200"
    >
      <div>
        {/* Natural Photorealistic Service ID Card Image */}
        <div className="relative h-52 bg-gradient-to-br from-[#F0FDF4] to-[#DCFCE7] overflow-hidden border-b border-[#E2E8F0]">
          {hasRealCardPhoto ? (
            <img
              src={image}
              alt={title}
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${accent} text-white`}>
              <IconComponent className="h-12 w-12 opacity-90" />
            </div>
          )}

          {badge && (
            <span className="absolute top-3 right-3 z-20 rounded-full bg-white/95 border border-[#E2E8F0] px-3 py-1 text-[11px] font-bold text-[#14532D] shadow-sm">
              {badge}
            </span>
          )}
        </div>

        <div className="p-6 pb-4">
          <h3 className="text-lg font-bold text-[#172B20] group-hover:text-[#15803D] transition-colors">
            {title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{description}</p>
        </div>
      </div>

      {showButton && (
        <div className="px-6 pb-6 pt-3 border-t border-[#E2E8F0]">
          <Link
            to="/templates"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] hover:text-[#14532D] transition-colors"
          >
            Explore Templates
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      )}
    </div>
  );
}
