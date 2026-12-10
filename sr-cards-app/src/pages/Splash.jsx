import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Splash() {
  const navigate = useNavigate();
  const { user } = useApp();

  useEffect(() => {
    const t = setTimeout(() => {
      navigate(user ? '/home' : '/login', { replace: true });
    }, 1600);
    return () => clearTimeout(t);
  }, [navigate, user]);

  return (
    <div
      onClick={() => navigate(user ? '/home' : '/login')}
      className="relative flex-1 flex flex-col items-center justify-center bg-white overflow-hidden cursor-pointer select-none px-6 text-center"
    >
      {/* Top Layered Green Waves */}
      <svg
        viewBox="0 0 400 180"
        className="absolute top-0 left-0 w-full pointer-events-none"
        preserveAspectRatio="none"
      >
        <path d="M0,0 L400,0 L400,45 C310,95 210,15 110,85 C60,120 25,135 0,145 Z" fill="#BEF264" opacity="0.7" />
        <path d="M0,0 L400,0 L400,25 C290,75 180,-10 90,65 C45,100 15,115 0,125 Z" fill="#16A34A" />
        <path d="M0,0 L260,0 C190,45 120,20 65,65 C30,92 10,100 0,105 Z" fill="#14532D" />
      </svg>

      {/* Center Logo & Tagline */}
      <div className="relative z-10 flex flex-col items-center">
        <img src={`${import.meta.env.BASE_URL}logo.png`} alt="SR CARDS" className="h-20 w-auto object-contain" />
        <p className="mt-4 text-sm font-semibold text-[#1E293B] leading-relaxed">
          Create • Customize • Print
          <br />
          ID Cards
        </p>
      </div>

      {/* Bottom Layered Green Waves */}
      <svg
        viewBox="0 0 400 180"
        className="absolute bottom-0 left-0 w-full pointer-events-none"
        preserveAspectRatio="none"
      >
        <path d="M0,180 L400,180 L400,35 C340,55 290,115 210,100 C130,85 65,120 0,140 Z" fill="#BEF264" opacity="0.75" />
        <path d="M0,180 L400,180 L400,60 C330,85 260,140 175,120 C100,102 45,135 0,155 Z" fill="#16A34A" />
        <path d="M120,180 L400,180 L400,90 C340,120 270,165 185,155 C155,152 135,165 120,180 Z" fill="#14532D" />
      </svg>
    </div>
  );
}
