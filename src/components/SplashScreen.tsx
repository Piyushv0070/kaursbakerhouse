import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { BAKERY_CONFIG } from '../config/bakery';

interface SplashScreenProps {
  onFinish: () => void;
}

export function SplashScreen({ onFinish }: SplashScreenProps) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => setExiting(true), 1450);
    const doneTimer = setTimeout(() => onFinish(), 1950);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [onFinish]);

  const handleSkip = () => {
    setExiting(true);
    setTimeout(onFinish, 320);
  };

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-b from-[#FAF3EA] via-[#FBF7F2] to-[#F1E4D5] px-6 transition-all duration-500 ${
        exiting ? 'pointer-events-none scale-105 opacity-0' : 'opacity-100'
      }`}
      role="status"
      aria-label="Loading Kaur's BakerHouse"
    >
      {/* Ambient Radial Glow */}
      <div className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#E8C5BD]/35 blur-3xl" />

      <div className="relative flex flex-col items-center text-center">
        {/* Rotating Gold Halo around Official Logo */}
        <div className="relative flex h-32 w-32 items-center justify-center sm:h-36 sm:w-36">
          <div className="animate-spin-slow absolute inset-0 rounded-full border-2 border-dashed border-[#C89B54]/65" />
          <div className="h-28 w-28 overflow-hidden rounded-full border-2 border-[#D4B483] bg-[#FAF4ED] shadow-2xl sm:h-32 sm:w-32">
            <img
              src={BAKERY_CONFIG.logoUrl}
              alt={`${BAKERY_CONFIG.brandName} Logo`}
              className="h-full w-full scale-[1.04] object-cover"
            />
          </div>
        </div>

        <div className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-[#DFCBB8] bg-white/80 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#B56357] uppercase">
          <Sparkles className="h-3 w-3 text-[#C89B54]" />
          Melbourne West · 100% Eggless Specialist
        </div>

        <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight text-[#2A1D17] sm:text-5xl">
          {BAKERY_CONFIG.brandName}
        </h1>
        <p className="mt-1.5 text-xs font-medium tracking-[0.22em] text-[#7A6256] uppercase">
          {BAKERY_CONFIG.tagline}
        </p>

        {/* Animated Shimmer Loader Bar */}
        <div className="mt-7 h-1 w-48 overflow-hidden rounded-full bg-[#E5D6C7]">
          <div className="animate-shimmer h-full w-1/2 rounded-full bg-gradient-to-r from-[#C89B54] via-[#B56357] to-[#C89B54]" />
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="mt-6 text-[11px] font-semibold tracking-wider text-[#8C7062] uppercase underline-offset-4 hover:text-[#2A1D17] hover:underline"
        >
          Enter Studio →
        </button>
      </div>
    </div>
  );
}
