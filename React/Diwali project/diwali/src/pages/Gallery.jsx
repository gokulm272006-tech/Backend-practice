import React, { useState, useEffect, useCallback } from "react";
import GalleryCard from "../components/GalleryCard";

// PERSONAL DIWALI 2026 PHOTO ALBUM
// Replace the image URLs and descriptions below with your real personal photos!
const INITIAL_GALLERY_PHOTOS = [
  // 1. Diyas
  {
    id: 1,
    category: "Diyas",
    title: "Terracotta Courtyard Diya",
    description: "Hand-poured mustard oil lamp placed at our front doorway to greet the evening twilight.",
    image: "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=900&auto=format&fit=crop&q=80",
    icon: "🪔",
  },
  {
    id: 2,
    category: "Diyas",
    title: "Veranda Deepak Row",
    description: "Carefully aligned rows of glowing clay diyas lighting the parapet of our balcony.",
    image: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=900&auto=format&fit=crop&q=80",
    icon: "🪔",
  },
  {
    id: 3,
    category: "Diyas",
    title: "Sacred Brass Oil Lamp",
    description: "Our heirloom brass aarti diya burning with pure ghee and camphor for the evening pooja.",
    image: "https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=900&auto=format&fit=crop&q=80",
    icon: "🪔",
  },

  // 2. Rangoli
  {
    id: 4,
    category: "Rangoli",
    title: "Floral Peacock Rangoli",
    description: "Our handcrafted peacock rangoli designed using fresh yellow marigold and pink rose petals.",
    image: "https://images.unsplash.com/photo-1605379399642-870262d3d051?w=900&auto=format&fit=crop&q=80",
    icon: "🌸",
  },
  {
    id: 5,
    category: "Rangoli",
    title: "Geometric Mandala Colors",
    description: "Traditional colored powder geometric patterns created with patience right at the doorstep.",
    image: "https://images.unsplash.com/photo-1603555501671-8f96b3fce8a6?w=900&auto=format&fit=crop&q=80",
    icon: "🌸",
  },

  // 3. Decorations
  {
    id: 6,
    category: "Decorations",
    title: "Marigold Toran Garlands",
    description: "Freshly strung golden marigolds and green mango leaves adorning our entrance.",
    image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=900&auto=format&fit=crop&q=80",
    icon: "🌼",
  },
  {
    id: 7,
    category: "Decorations",
    title: "Balcony Fairy Lights & Urli",
    description: "Warm amber fairy lights draped along our railings with a floating candle bowl.",
    image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=900&auto=format&fit=crop&q=80",
    icon: "🏮",
  },

  // 4. Sweets
  {
    id: 8,
    category: "Sweets",
    title: "Homemade Kaju Katli & Ladoos",
    description: "Our festive silver-leaf diamond cashew sweets and aromatic saffron ladoos ready to serve.",
    image: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=900&auto=format&fit=crop&q=80",
    icon: "🍬",
  },
  {
    id: 9,
    category: "Sweets",
    title: "Warm Gulab Jamuns",
    description: "Cardamom-steeped sweet dumplings garnished with sliced pistachios and almonds.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=900&auto=format&fit=crop&q=80",
    icon: "🟡",
  },

  // 5. Family Moments
  {
    id: 10,
    category: "Family Moments",
    title: "Family Lakshmi Pooja Aarti",
    description: "Gathered together in traditional silks singing the sacred aarti hymns before dinner.",
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=900&auto=format&fit=crop&q=80",
    icon: "👨‍👩‍👦",
  },
  {
    id: 11,
    category: "Family Moments",
    title: "Festive Togetherness & Laughter",
    description: "Sharing laughter, blessings, and memorable conversations over festive sweets.",
    image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=900&auto=format&fit=crop&q=80",
    icon: "👨‍👩‍👧‍👦",
  },

  // 6. Fireworks
  {
    id: 12,
    category: "Fireworks",
    title: "Midnight Sparklers (Phuljhadi)",
    description: "Golden showers of starlight sparks twirling in hand under the autumn midnight sky.",
    image: "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=900&auto=format&fit=crop&q=80",
    icon: "🎆",
  },
  {
    id: 13,
    category: "Fireworks",
    title: "Terrace Sky Fireworks",
    description: "Watching dazzling emerald and gold light blooms burst across the neighborhood skyline.",
    image: "https://images.unsplash.com/photo-1531306728370-e2ebd9d7bb99?w=900&auto=format&fit=crop&q=80",
    icon: "🎆",
  },
];

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [previewItem, setPreviewItem] = useState(null);

  const categories = [
    "All",
    "Diyas",
    "Rangoli",
    "Decorations",
    "Sweets",
    "Family Moments",
    "Fireworks",
  ];

  const filteredItems =
    selectedCategory === "All"
      ? INITIAL_GALLERY_PHOTOS
      : INITIAL_GALLERY_PHOTOS.filter((item) => item.category === selectedCategory);

  // Next and Previous navigation handlers
  const handlePrev = useCallback(() => {
    if (!previewItem) return;
    const currentIndex = filteredItems.findIndex((item) => item.id === previewItem.id);
    const prevIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    setPreviewItem(filteredItems[prevIndex]);
  }, [previewItem, filteredItems]);

  const handleNext = useCallback(() => {
    if (!previewItem) return;
    const currentIndex = filteredItems.findIndex((item) => item.id === previewItem.id);
    const nextIndex = (currentIndex + 1) % filteredItems.length;
    setPreviewItem(filteredItems[nextIndex]);
  }, [previewItem, filteredItems]);

  // Keyboard navigation (Escape to close, Left Arrow for previous, Right Arrow for next)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!previewItem) return;
      if (e.key === "Escape") setPreviewItem(null);
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewItem, handlePrev, handleNext]);

  return (
    <div className="min-h-screen bg-black text-gray-100 py-12 md:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-10 w-96 h-96 bg-yellow-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        {/* Page Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold tracking-widest uppercase">
            <span>📸</span> Personal Photo Album
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black font-serif text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-amber-300 to-yellow-500">
            Diwali 2026 Photo Gallery
          </h1>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
            A curated visual scrapbook of my Diwali memories. Browse through our handmade rangolis, hand-lit diyas, sweet preparations, and joyful family moments.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 py-2">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                type="button"
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold tracking-wide transition-all duration-300 focus:outline-none ${
                  isSelected
                    ? "bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-black shadow-[0_0_20px_rgba(245,158,11,0.5)] scale-105"
                    : "bg-zinc-900/90 text-gray-300 hover:text-yellow-300 hover:bg-zinc-800 border border-amber-500/25"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <GalleryCard
              key={item.id}
              item={item}
              onSelect={(selected) => setPreviewItem(selected)}
            />
          ))}
        </div>

        {/* LIGHTBOX MODAL WITH PREV / NEXT NAVIGATION */}
        {previewItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/95 backdrop-blur-md animate-fadeIn"
            onClick={() => setPreviewItem(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-gradient-to-b from-zinc-950 via-zinc-900 to-black border-2 border-amber-500/50 rounded-3xl overflow-hidden shadow-[0_0_60px_rgba(245,158,11,0.35)]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setPreviewItem(null)}
                type="button"
                className="absolute top-4 right-4 z-20 w-11 h-11 rounded-full bg-black/80 hover:bg-amber-500 text-yellow-300 hover:text-black border border-amber-500/40 flex items-center justify-center text-lg font-bold shadow-lg transition-all duration-200 focus:outline-none"
                aria-label="Close Preview"
              >
                ✕
              </button>

              {/* Previous Image Button */}
              <button
                onClick={handlePrev}
                type="button"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/80 hover:bg-amber-500 text-yellow-300 hover:text-black border border-amber-500/40 flex items-center justify-center text-xl font-bold shadow-lg transition-all duration-200 focus:outline-none"
                aria-label="Previous Image"
              >
                ‹
              </button>

              {/* Next Image Button */}
              <button
                onClick={handleNext}
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/80 hover:bg-amber-500 text-yellow-300 hover:text-black border border-amber-500/40 flex items-center justify-center text-xl font-bold shadow-lg transition-all duration-200 focus:outline-none"
                aria-label="Next Image"
              >
                ›
              </button>

              {/* Main Image in Lightbox */}
              <div className="relative w-full max-h-[65vh] bg-zinc-950 flex items-center justify-center overflow-hidden">
                <img
                  src={previewItem.image}
                  alt={previewItem.title}
                  className="w-full h-full max-h-[65vh] object-contain transition-all duration-300"
                />
              </div>

              {/* Footer Details Bar */}
              <div className="p-6 sm:p-8 bg-zinc-950/95 border-t border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-yellow-300 text-xs font-semibold uppercase">
                    <span>{previewItem.icon}</span>
                    <span>{previewItem.category}</span>
                    <span className="text-gray-500 font-mono text-[10px]">
                      • {filteredItems.findIndex((i) => i.id === previewItem.id) + 1} of {filteredItems.length}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold font-serif text-white">
                    {previewItem.title}
                  </h3>
                  <p className="text-sm text-gray-300 max-w-xl">
                    {previewItem.description}
                  </p>
                </div>

                {/* Navigation Buttons in Footer */}
                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <button
                    onClick={handlePrev}
                    type="button"
                    className="px-4 py-2 rounded-full text-xs font-bold uppercase text-amber-300 bg-zinc-900 border border-amber-500/30 hover:border-amber-400 transition-all"
                  >
                    ‹ Prev
                  </button>
                  <button
                    onClick={handleNext}
                    type="button"
                    className="px-4 py-2 rounded-full text-xs font-bold uppercase text-amber-300 bg-zinc-900 border border-amber-500/30 hover:border-amber-400 transition-all"
                  >
                    Next ›
                  </button>
                  <button
                    onClick={() => setPreviewItem(null)}
                    type="button"
                    className="px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-gradient-to-r from-amber-400 to-yellow-400 hover:scale-105 transition-all shadow-md ml-2"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
