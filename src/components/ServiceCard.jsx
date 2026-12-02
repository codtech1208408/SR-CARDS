import { useState } from 'react';
import * as Icons from 'lucide-react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const SERVICE_CARD_PREVIEW = {
  'School ID Cards': {
    org: 'ABC International School',
    name: 'Rahul Sharma',
    id: 'STU-2026-01',
    role: 'Class X - A',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    footer: 'STUDENT ID',
  },
  'College ID Cards': {
    org: 'City College of Science',
    name: 'Priya Singh',
    id: 'COL-2026-204',
    role: 'B.Sc. Computer Sci.',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    footer: 'COLLEGE ID',
  },
  'University ID Cards': {
    org: 'Metro State University',
    name: 'Vikram Joshi',
    id: 'UNI-26-4412',
    role: 'B.Tech • Campus Pass',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    footer: 'UNIVERSITY ID',
  },
  'Coaching Centre ID Cards': {
    org: 'Bright Coaching Centre',
    name: 'Neha Kapoor',
    id: 'BCC-567',
    role: 'NEET Batch • 2026',
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
    footer: 'COACHING ID',
  },
  'Office ID Cards': {
    org: 'Crestline Enterprises',
    name: 'Arjun Mehta',
    id: 'OFC-208',
    role: 'Operations Team',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80',
    footer: 'OFFICE ID',
  },
  'Corporate Employee ID Cards': {
    org: 'Global Tech Solutions',
    name: 'Priya Reddy',
    id: 'EMP-1025',
    role: 'Software Engineer',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    footer: 'EMPLOYEE ID',
  },
  'Organisation ID Cards': {
    org: 'GreenEarth Foundation',
    name: 'Meera Iyer',
    id: 'ORG-4092',
    role: 'Program Coordinator',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    footer: 'ORGANISATION ID',
  },
  'Event ID Cards': {
    org: 'TechSummit 2026',
    name: 'Siddharth Rao',
    id: 'EVT-VIP-09',
    role: 'Speaker • All Access',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
    footer: 'EVENT PASS',
  },
  'Membership ID Cards': {
    org: 'Greenfield Sports Club',
    name: 'Rohan Malhotra',
    id: 'MEM-5520',
    role: 'Gold Member',
    photo: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=300&q=80',
    footer: 'MEMBERSHIP ID',
  },
};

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
  const [bgError, setBgError] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const IconComponent = Icons[icon] || Icons.CreditCard;
  const preview = SERVICE_CARD_PREVIEW[title] || {
    org: 'SR CARDS',
    name: 'Sample Member',
    id: 'ID-2026',
    role: badge || 'Identity Card',
    photo: '',
    footer: 'ID CARD',
  };

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={delay}
      className="group flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden card-shadow hover:card-shadow-hover hover:-translate-y-1 transition-all duration-200"
    >
      <div>
        {/* Service Image Banner with ID Card as Main Subject */}
        <div className={`relative h-48 bg-gradient-to-br ${accent} overflow-hidden flex items-center justify-center p-4`}>
          {image && !bgError && (
            <img
              src={image}
              alt=""
              loading="lazy"
              onError={() => setBgError(true)}
              className="absolute inset-0 h-full w-full object-cover opacity-35 blur-[1px] scale-105"
            />
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14532D]/70 via-[#14532D]/30 to-[#14532D]/40" />

          {/* Prominent Hanging ID Card (Main Subject) */}
          <div className="relative z-10 flex flex-col items-center group-hover:scale-105 transition-transform duration-300">
            <div className="h-5 w-4 bg-[#15803D] rounded-t-sm shadow-sm" />
            <div className="h-2.5 w-6 rounded-sm bg-slate-200 border border-slate-400 -mt-0.5 z-10" />
            <div className="w-[230px] rounded-xl bg-white border border-white/80 shadow-xl overflow-hidden -mt-0.5">
              <div className={`bg-gradient-to-r ${accent} px-3 py-1.5 text-white flex items-center justify-between`}>
                <span className="text-[10px] font-bold tracking-wide truncate">{preview.org}</span>
                <IconComponent className="h-3.5 w-3.5 shrink-0 opacity-95" />
              </div>

              <div className="p-2.5 flex items-center gap-2.5">
                <div className="h-12 w-10 rounded-md overflow-hidden border border-[#15803D]/25 bg-[#DCFCE7] shrink-0 flex items-center justify-center">
                  {preview.photo && !avatarError ? (
                    <img
                      src={preview.photo}
                      alt={preview.name}
                      loading="lazy"
                      onError={() => setAvatarError(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <IconComponent className="h-5 w-5 text-[#15803D]" />
                  )}
                </div>
                <div className="min-w-0 flex-1 text-left">
                  <p className="text-xs font-bold text-[#172B20] truncate">{preview.name}</p>
                  <p className="text-[10px] font-semibold text-[#15803D] truncate">{preview.id}</p>
                  <p className="text-[10px] text-[#64748B] truncate">{preview.role}</p>
                </div>
              </div>

              <div className="bg-[#F0FDF4] border-t border-[#DCFCE7] px-3 py-1 flex items-center justify-between">
                <span className="text-[8px] font-bold tracking-widest text-[#14532D]">
                  {preview.footer}
                </span>
                <span className="text-[8px] font-semibold text-[#15803D]">VERIFIED</span>
              </div>
            </div>
          </div>

          {badge && (
            <span className="absolute top-3 right-3 z-20 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#14532D] shadow-sm">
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
