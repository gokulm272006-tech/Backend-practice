import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// Upcoming Diwali Date
const NEXT_DIWALI = new Date("2027-10-29T00:00:00");
const DIWALI_2026_DATE = new Date("2026-11-08T00:00:00");

const DiwaliCountdown = () => {
  const [showNextCountdown, setShowNextCountdown] = useState(false);
  const [hasPassed2026] = useState(() => new Date() > DIWALI_2026_DATE);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();
      const diff = NEXT_DIWALI.getTime() - now.getTime();

      if (diff > 0) {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / 1000 / 60) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        setTimeLeft({ days, hours, minutes, seconds });
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const timeUnits = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div className="relative w-full max-w-4xl mx-auto my-8 p-6 sm:p-10 rounded-3xl bg-gradient-to-b from-zinc-950 via-zinc-900/90 to-black border border-amber-500/30 shadow-[0_0_40px_rgba(245,158,11,0.15)] text-center overflow-hidden">
      {/* Decorative Golden Ambient Glows */}
      <div className="absolute -top-24 -left-24 w-60 h-60 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-60 h-60 bg-yellow-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Festive Memories Banner (Shown when Diwali 2026 has concluded) */}
      {hasPassed2026 && !showNextCountdown ? (
        <div className="relative z-10 space-y-6 animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 via-yellow-500/15 to-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold tracking-widest uppercase">
            <span>✨</span> Diwali 2026 Celebrated with Boundless Joy <span>✨</span>
          </div>

          <h3 className="text-2xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 font-serif">
            Treasured Memories of Diwali 2026
          </h3>

          <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed">
            The diyas glowed bright, the house was filled with the fragrance of marigolds, and laughter echoed with family. Every photograph in this showcase represents a treasured moment of gratitude and love.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto pt-2">
            <div className="p-4 rounded-2xl bg-zinc-900/80 border border-amber-500/25">
              <span className="text-2xl sm:text-3xl block">🪔</span>
              <span className="text-xs text-yellow-300 font-bold block mt-1">Diyas Lit</span>
              <span className="text-[11px] text-gray-400">Radiant home</span>
            </div>
            <div className="p-4 rounded-2xl bg-zinc-900/80 border border-amber-500/25">
              <span className="text-2xl sm:text-3xl block">🌸</span>
              <span className="text-xs text-yellow-300 font-bold block mt-1">Rangoli Made</span>
              <span className="text-[11px] text-gray-400">Floral patterns</span>
            </div>
            <div className="p-4 rounded-2xl bg-zinc-900/80 border border-amber-500/25">
              <span className="text-2xl sm:text-3xl block">🍬</span>
              <span className="text-xs text-yellow-300 font-bold block mt-1">Sweets Shared</span>
              <span className="text-[11px] text-gray-400">Sweet moments</span>
            </div>
            <div className="p-4 rounded-2xl bg-zinc-900/80 border border-amber-500/25">
              <span className="text-2xl sm:text-3xl block">🎆</span>
              <span className="text-xs text-yellow-300 font-bold block mt-1">Joyful Sparks</span>
              <span className="text-[11px] text-gray-400">Night laughter</span>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/memories"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold text-black bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:scale-105 shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all"
            >
              <span>Explore The Memory Timeline</span>
              <span>→</span>
            </Link>

            <button
              onClick={() => setShowNextCountdown(true)}
              type="button"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold text-amber-300 bg-zinc-900/80 hover:bg-zinc-800 border border-amber-500/30 hover:border-amber-400 transition-all"
            >
              <span>View Countdown to Next Diwali</span>
              <span>⏱️</span>
            </button>
          </div>
        </div>
      ) : (
        /* Next Diwali Countdown View */
        <div className="relative z-10 space-y-6 animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-widest uppercase">
            <span>✨</span> Next Festive Milestone
          </div>

          <h3 className="text-2xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 font-serif">
            Countdown to Diwali 2027
          </h3>

          <p className="text-sm text-gray-400 max-w-md mx-auto">
            Until we gather once again to light new diyas and create golden memories on October 29, 2027!
          </p>

          {/* Countdown Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 pt-2">
            {timeUnits.map((unit) => (
              <div
                key={unit.label}
                className="group relative p-5 sm:p-6 rounded-2xl bg-gradient-to-b from-zinc-900 to-black border border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.1)] hover:border-amber-400 hover:shadow-[0_0_25px_rgba(251,191,36,0.25)] transition-all duration-300 flex flex-col items-center justify-center"
              >
                <div className="w-8 h-1 rounded-full bg-amber-500/40 mb-3 group-hover:bg-amber-400 group-hover:w-12 transition-all duration-300" />
                <span className="text-3xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-yellow-100 via-amber-300 to-yellow-500 tracking-tight font-mono">
                  {String(unit.value).padStart(2, "0")}
                </span>
                <span className="mt-2 text-xs sm:text-sm font-bold tracking-widest text-amber-400/80 uppercase">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <button
              onClick={() => setShowNextCountdown(false)}
              type="button"
              className="text-xs font-semibold text-yellow-400 hover:text-yellow-300 underline underline-offset-4"
            >
              ← Back to Diwali 2026 Memories Celebration
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DiwaliCountdown;
