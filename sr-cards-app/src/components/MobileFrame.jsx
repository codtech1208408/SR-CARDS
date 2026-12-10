export default function MobileFrame({ children }) {
  return (
    <div className="h-[100dvh] sm:min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#DCFCE7] via-[#F0FDF4] to-[#E2E8F0] sm:flex sm:items-center sm:justify-center sm:py-3 sm:px-4">
      {/* Desktop Phone Frame / Fullscreen Fixed Viewport on Mobile */}
      <div className="relative w-full h-[100dvh] sm:w-[360px] sm:h-[700px] sm:max-h-[92vh] sm:rounded-[40px] sm:border-[9px] sm:border-[#111827] sm:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.35)] bg-white overflow-hidden flex flex-col">
        {/* App Viewport */}
        <div className="relative flex-1 flex flex-col overflow-hidden bg-[#F8FAFC]">
          {children}
        </div>

        {/* Home Indicator Bar (Desktop Frame) */}
        <div className="hidden sm:flex justify-center py-1.5 bg-white shrink-0">
          <div className="h-1 w-28 rounded-full bg-[#CBD5E1]" />
        </div>
      </div>
    </div>
  );
}
