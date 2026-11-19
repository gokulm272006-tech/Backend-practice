import React, { useState } from "react";

const GalleryCard = ({ item, onSelect }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      onClick={() => onSelect(item)}
      className="group relative cursor-pointer rounded-2xl overflow-hidden bg-zinc-950 border border-amber-500/25 hover:border-amber-400 p-2 shadow-[0_8px_25px_rgba(0,0,0,0.8)] hover:shadow-[0_0_30px_rgba(245,158,11,0.35)] transition-all duration-500 hover:-translate-y-1.5"
    >
      {/* Image Wrapper */}
      <div className="relative w-full h-64 sm:h-72 rounded-xl overflow-hidden bg-zinc-900">
        {!imgError ? (
          <img
            src={item.image}
            alt={item.title}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-amber-950 via-zinc-900 to-black p-4 text-center">
            <span className="text-4xl mb-2">{item.icon || "🪔"}</span>
            <span className="text-yellow-300 font-serif font-bold text-sm">{item.title}</span>
          </div>
        )}

        {/* Hover Dark Vignette & Shine */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

        {/* Category Pill */}
        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-amber-500/40 text-[11px] font-semibold text-yellow-300 uppercase tracking-wider shadow-sm">
          {item.category}
        </div>

        {/* Zoom Hint Icon in Center on Hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
          <div className="w-12 h-12 rounded-full bg-amber-500/80 backdrop-blur-md text-black flex items-center justify-center text-xl shadow-[0_0_20px_#f59e0b] transform scale-75 group-hover:scale-100 transition-transform duration-300">
            🔍
          </div>
        </div>

        {/* Bottom Caption Information */}
        <div className="absolute bottom-0 inset-x-0 p-4 transform translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
          <h4 className="text-base sm:text-lg font-bold font-serif text-white group-hover:text-yellow-300 transition-colors drop-shadow-md">
            {item.title}
          </h4>
          <p className="text-xs text-gray-300 line-clamp-1 mt-0.5 opacity-90 group-hover:opacity-100">
            {item.description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default GalleryCard;
