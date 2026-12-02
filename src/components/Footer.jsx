import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react';
import {
  footerQuickLinks,
  footerServiceLinks,
  legalLinks,
  contactInfo,
} from '../data/navigationData';

export default function Footer() {
  return (
    <footer className="bg-[#14532D] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Company Info */}
          <div>
            <Link to="/" className="inline-flex items-center">
              <img
                src="/logo-white.png"
                alt="SR CARDS Logo"
                className="h-11 sm:h-12 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-emerald-100/90">
              SR CARDS provides professional ID card design and ordering solutions for schools,
              colleges, companies and organisations.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={contactInfo.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SR CARDS Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#15803D] transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={contactInfo.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SR CARDS Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#15803D] transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-base font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-emerald-100/85">
              {footerQuickLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h3 className="text-base font-semibold text-white mb-4">Our Services</h3>
            <ul className="space-y-2.5 text-sm text-emerald-100/85">
              {footerServiceLinks.map((item) => (
                <li key={item.label}>
                  <Link to={item.path} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="text-base font-semibold text-white mb-4">Contact Information</h3>
            <ul className="space-y-3 text-sm text-emerald-100/90">
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 mt-0.5 shrink-0 text-[#DCFCE7]" />
                <span>{contactInfo.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 mt-0.5 shrink-0 text-[#DCFCE7]" />
                <span>{contactInfo.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-[#DCFCE7]" />
                <span>{contactInfo.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-white/15 pt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-emerald-100/80">© 2026 SR CARDS. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-emerald-100/80">
            {legalLinks.map((link) => (
              <Link key={link.path} to={link.path} className="hover:text-white transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
