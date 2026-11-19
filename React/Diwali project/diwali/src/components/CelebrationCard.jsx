import React, { useState } from "react";

const CelebrationCard = ({ title, description, image, icon, ritual, fallbackColor = "from-amber-900 to-black" }) => {
  const [imgError, setImgError] = useState(false);
  const [showDetail, setShowDetail] = useState(false);

  return (
    <div className="group relative flex flex-col rounded-3xl bg-gradient-to-b from-zinc-900/90 via-zinc-950/95 to-black border border-amber-500/25 hover:border-amber-400 p-4 sm:p-5 shadow-[0_10px_30px_rgba(0,0,0,0.8)] hover:shadow-[0_0_35px_rgba(245,158,11,0.3)] transition-all duration-500 hover:-translate-y-2">
      {/* Golden Corner Accents */}
      <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-amber-400/50 rounded-tl-sm pointer-events-none group-hover:border-amber-300" />
      <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-amber-400/50 rounded-tr-sm pointer-events-none group-hover:border-amber-300" />
      <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-amber-400/50 rounded-bl-sm pointer-events-none group-hover:border-amber-300" />
      <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-amber-400/50 rounded-br-sm pointer-events-none group-hover:border-amber-300" />

      {/* Image Container with Hover Zoom & Glow */}
      <div className="relative w-full h-56 sm:h-64 rounded-2xl overflow-hidden bg-zinc-900 border border-amber-500/20">
        {!imgError ? (
          <img
            src={image}
            alt={title}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            loading="lazy"
          />
        ) : (
          <div className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br ${fallbackColor} p-6 text-center`}>
            <span className="text-5xl mb-2">{icon || "🪔"}</span>
            <span className="text-amber-200 font-serif font-bold text-lg">{title}</span>
          </div>
        )}

        {/* Ambient Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />

        {/* Floating Top Badge */}
        <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-amber-500/40 text-yellow-300 text-xs font-semibold flex items-center gap-1.5 shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
          <span>{icon || "✨"}</span>
          <span>Sacred Custom</span>
        </div>
      </div>

      {/* Card Content */}
      <div className="flex-1 flex flex-col justify-between mt-5 space-y-4">
        <div>
          <h3 className="text-xl sm:text-2xl font-bold font-serif text-white group-hover:text-yellow-400 transition-colors duration-300 flex items-center gap-2">
            <span>{title}</span>
          </h3>
          <p className="mt-2 text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
            {description}
          </p>

          {/* Expanded Ritual Insight */}
          {showDetail && ritual && (
            <div className="mt-3 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 leading-relaxed animate-fadeIn">
              <strong className="text-yellow-400 block mb-1">🌿 Spiritual Significance:</strong>
              {ritual}
            </div>
          )}
        </div>

        {/* Action Toggle */}
        <div className="pt-3 border-t border-amber-500/15 flex items-center justify-between">
          <button
            onClick={() => setShowDetail(!showDetail)}
            type="button"
            className="text-xs font-bold text-yellow-400 hover:text-yellow-300 transition-colors duration-200 flex items-center gap-1.5 focus:outline-none"
          >
            <span>{showDetail ? "Hide Details" : "Read Significance"}</span>
            <span className="text-sm font-semibold transition-transform duration-300" style={{ transform: showDetail ? "rotate(180deg)" : "rotate(0deg)" }}>
              ↓
            </span>
          </button>

          <span className="text-xs text-gray-500 group-hover:text-amber-400/80 transition-colors duration-300 flex items-center gap-1">
            <span>✨</span> Diwali Ritual
          </span>
        </div>
      </div>
    </div>
  );
};

export default CelebrationCard;
