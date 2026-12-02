import { Link } from 'react-router-dom';
import { ArrowRight, LayoutTemplate, ShieldCheck } from 'lucide-react';

function StudentPortrait() {
  return (
    <svg viewBox="0 0 100 110" className="h-full w-full" role="img" aria-label="Rahul Sharma portrait">
      <rect width="100" height="110" fill="#E2E8F0" />
      <path d="M14 110 C14 78, 32 70, 50 70 C68 70, 86 78, 86 110 Z" fill="#14532D" />
      <polygon points="40,70 50,88 60,70" fill="#FFFFFF" />
      <polygon points="48,74 52,74 51,92 49,92" fill="#15803D" />
      <rect x="42" y="56" width="16" height="16" rx="6" fill="#E6B89C" />
      <circle cx="50" cy="42" r="20" fill="#E6B89C" />
      <path d="M30 40 C30 20, 70 20, 70 40 C67 30, 58 27, 50 27 C42 27, 33 30, 30 40 Z" fill="#1E293B" />
      <circle cx="43" cy="42" r="2" fill="#1E293B" />
      <circle cx="57" cy="42" r="2" fill="#1E293B" />
      <path d="M44 50 Q50 55 56 50" stroke="#9A5B3C" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function EmployeePortrait() {
  return (
    <svg viewBox="0 0 100 110" className="h-full w-full" role="img" aria-label="Priya Reddy portrait">
      <rect width="100" height="110" fill="#E2E8F0" />
      <path d="M24 38 C24 18, 76 18, 76 38 L78 68 L22 68 Z" fill="#1E293B" />
      <path d="M14 110 C14 78, 32 70, 50 70 C68 70, 86 78, 86 110 Z" fill="#0F172A" />
      <polygon points="41,70 50,88 59,70" fill="#FFFFFF" />
      <rect x="43" y="56" width="14" height="16" rx="6" fill="#E6B89C" />
      <circle cx="50" cy="42" r="19" fill="#E6B89C" />
      <path d="M31 38 C32 23, 68 23, 69 38 C64 31, 56 29, 50 29 C44 29, 36 31, 31 38 Z" fill="#1E293B" />
      <circle cx="43" cy="42" r="2" fill="#1E293B" />
      <circle cx="57" cy="42" r="2" fill="#1E293B" />
      <path d="M44 50 Q50 54 56 50" stroke="#9A5B3C" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#F0FDF4]/70 to-[#DCFCE7]/60 pt-10 pb-16 sm:pt-14 sm:pb-24">
      <div className="pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full bg-[#DCFCE7]/60 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-24 h-72 w-72 rounded-full bg-[#F0FDF4] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-10">
          {/* Left Content */}
          <div data-aos="fade-up" className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#DCFCE7] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#14532D]">
              SMART ID CARD SOLUTIONS FOR EVERY ORGANISATION
            </span>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#172B20] sm:text-5xl lg:text-6xl leading-[1.1]">
              Design. Print. <span className="text-[#15803D]">Deliver.</span>
            </h1>

            <p className="mt-5 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-[#64748B] leading-relaxed">
              Create professional ID cards for your school, college, company or organisation with
              our ready-made templates. Customise your design, preview your ID card and order
              conveniently online.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                to="/templates"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#15803D] px-7 py-3.5 text-sm font-bold text-white shadow-md hover:bg-[#14532D] transition-all"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/templates"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-7 py-3.5 text-sm font-bold text-[#172B20] shadow-sm hover:border-[#15803D] hover:text-[#15803D] transition-all"
              >
                <LayoutTemplate className="h-4 w-4 text-[#15803D]" />
                Explore Templates
              </Link>
            </div>

            <div className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#14532D]">
              <ShieldCheck className="h-5 w-5 text-[#15803D]" />
              <span>Simple Design. Professional Identity.</span>
            </div>
          </div>

          {/* Right Visual: Two Realistic Hanging ID Card Mockups */}
          <div
            data-aos="fade-left"
            className="relative flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-5 pt-2 lg:pt-0"
          >
            {/* Card 1: Vertical Student ID Card */}
            <div className="relative flex flex-col items-center sm:-rotate-6 hover:rotate-0 transition-transform duration-300">
              {/* Green Lanyard extending from top */}
              <div className="h-28 w-7 -mt-14 bg-gradient-to-b from-[#14532D] via-[#15803D] to-[#16A34A] rounded-t-sm shadow-sm rotate-6 origin-bottom" />
              {/* Realistic Silver Metal Clasp */}
              <div className="h-5 w-7 rounded-md bg-gradient-to-b from-slate-100 via-slate-300 to-slate-400 border border-slate-400 -mt-1 z-20 shadow-md flex items-center justify-center">
                <div className="h-2.5 w-2.5 rounded-full border border-slate-500 bg-slate-200" />
              </div>
              {/* Plastic Holder Outer Frame */}
              <div className="w-[225px] rounded-2xl bg-white p-2 border border-[#E2E8F0] pvc-card-shadow -mt-1.5">
                <div className="rounded-xl overflow-hidden border border-slate-100 bg-white">
                  <div className="bg-gradient-to-r from-[#14532D] to-[#16A34A] px-3 py-2.5 text-center text-white">
                    <p className="text-[11px] font-extrabold tracking-wide uppercase">
                      ABC International School
                    </p>
                    <p className="text-[9px] text-emerald-100 mt-0.5">Academic Year: 2026-27</p>
                  </div>

                  <div className="p-3.5 text-center">
                    <div className="mx-auto h-24 w-20 rounded-xl overflow-hidden border-2 border-[#15803D]/25 shadow-sm bg-slate-100">
                      <img
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
                        alt="Rahul Sharma"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>

                    <h2 className="mt-2.5 text-base font-extrabold text-[#172B20]">Rahul Sharma</h2>
                    <p className="text-[11px] font-bold text-[#15803D]">STU2026001</p>

                    <div className="mt-2.5 space-y-1 border-t border-[#E2E8F0] pt-2 text-[11px] text-[#64748B] text-left">
                      <div className="flex justify-between">
                        <span className="font-medium text-[#172B20]">Class:</span>
                        <span>Class X - A</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium text-[#172B20]">Blood Group:</span>
                        <span className="font-semibold text-[#15803D]">O+</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-[#14532D] to-[#15803D] py-1.5 text-center text-[10px] font-bold tracking-widest text-white">
                    STUDENT ID
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: Vertical Corporate Employee ID Card */}
            <div className="relative flex flex-col items-center sm:rotate-3 sm:mt-6 hover:rotate-0 transition-transform duration-300">
              {/* Green Lanyard extending from top */}
              <div className="h-28 w-7 -mt-14 bg-gradient-to-b from-[#15803D] via-[#16A34A] to-[#14532D] rounded-t-sm shadow-sm -rotate-6 origin-bottom" />
              {/* Realistic Silver Metal Clasp */}
              <div className="h-5 w-7 rounded-md bg-gradient-to-b from-slate-100 via-slate-300 to-slate-400 border border-slate-400 -mt-1 z-20 shadow-md flex items-center justify-center">
                <div className="h-2.5 w-2.5 rounded-full border border-slate-500 bg-slate-200" />
              </div>
              {/* Plastic Holder Outer Frame */}
              <div className="w-[225px] rounded-2xl bg-white p-2 border border-[#E2E8F0] pvc-card-shadow -mt-1.5">
                <div className="rounded-xl overflow-hidden border border-slate-100 bg-white">
                  <div className="bg-gradient-to-r from-[#15803D] to-[#14532D] px-3 py-2.5 text-center text-white">
                    <p className="text-[11px] font-extrabold tracking-wide">Global Tech Solutions</p>
                    <p className="text-[9px] text-emerald-100 mt-0.5">Corporate Identity</p>
                  </div>

                  <div className="p-3.5 text-center">
                    <div className="mx-auto h-24 w-20 rounded-xl overflow-hidden border-2 border-[#15803D]/25 shadow-sm bg-slate-100">
                      <img
                        src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80"
                        alt="Priya Reddy"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>

                    <h2 className="mt-2.5 text-base font-extrabold text-[#172B20]">Priya Reddy</h2>
                    <p className="text-[11px] font-bold text-[#15803D]">EMP1025</p>

                    <div className="mt-2.5 space-y-1 border-t border-[#E2E8F0] pt-2 text-[11px] text-[#64748B] text-left">
                      <div className="flex justify-between">
                        <span className="font-medium text-[#172B20]">Role:</span>
                        <span className="truncate ml-2">Software Eng.</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium text-[#172B20]">Dept:</span>
                        <span>IT Department</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-[#172B20] to-[#14532D] py-1.5 text-center text-[10px] font-bold tracking-widest text-white">
                    EMPLOYEE ID
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
