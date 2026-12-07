
import { useEffect } from "react";

export default function Index() {
  useEffect(() => {
    document.title = "Weyron Studios | Under Maintenance";
  }, []);

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#080808] text-white">

      {/* Subtle background atmosphere */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.035)_0%,transparent_65%)]" />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center">

        {/* Brand Logo */}
        <img
          src="/logo.png"
          alt="Weyron Studios"
          className="w-44 sm:w-52 md:w-60 h-auto object-contain"
        />

        {/* Maintenance Message */}
        <p className="mt-10 font-['Cinzel'] text-[11px] sm:text-sm md:text-base tracking-[0.28em] text-[#b8b8b8] uppercase">
          Website Under Maintenance
        </p>

      </div>
    </main>
  );
}
