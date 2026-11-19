import React from "react";
import { Link } from "react-router-dom";

const AboutMe = () => {
  // EDITABLE PLACEHOLDER DATA: Replace with your personal preferences & memories
  const favoriteTraditions = [
    {
      id: 1,
      title: "Hand-Crafted Rangoli at Dawn",
      icon: "🌸",
      desc: "Sitting on the veranda floor in the quiet morning hours with family, filling geometric chalk outlines with vibrant colors and fresh marigold petals.",
      tag: "Creative Ritual",
    },
    {
      id: 2,
      title: "Lighting 51 Earthen Diyas",
      icon: "🪔",
      desc: "Soaking terracotta lamps in oil and watching the dusk give way to hundreds of tiny golden flames dancing across our balconies and windows.",
      tag: "Sacred Light",
    },
    {
      id: 3,
      title: "Family Lakshmi-Ganesha Aarti",
      icon: "🙏",
      desc: "Singing the evening hymns together dressed in traditional silks, ringing brass bells, and receiving elder blessings with folded hands.",
      tag: "Family Harmony",
    },
    {
      id: 4,
      title: "Sharing Homemade Sweets",
      icon: "🍬",
      desc: "Packaging boxes of homemade cashew Kaju Katli and motichoor ladoos to personally deliver to neighbors, cousins, and friends.",
      tag: "Sharing Joy",
    },
  ];

  const favoriteMoments = [
    {
      id: 1,
      time: "Twilight Hour",
      title: "The Moment the First Diya is Lit",
      icon: "✨",
      desc: "That brief silence right as twilight falls and the first earthen lamp is placed on our doorstep. The warm reflection in the dark always brings a deep sense of peace.",
    },
    {
      id: 2,
      time: "Afternoon Feast",
      title: "Laughter Over Hot Festive Delicacies",
      icon: "🍛",
      desc: "Sitting together around the dining table stealing hot fresh puris and gulab jamuns straight from the kitchen pot, telling funny stories of Diwalis past.",
    },
    {
      id: 3,
      time: "Midnight Terrace",
      title: "Twirling Sparklers Under the Starlit Sky",
      icon: "🎆",
      desc: "Standing on the rooftop holding glowing sparklers with friends and siblings, our faces illuminated by gentle golden sparks under the November night sky.",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-gray-100 py-12 md:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-20 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-40 left-10 w-96 h-96 bg-yellow-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-16 sm:space-y-20 relative z-10">
        {/* HEADER & PERSONAL INTRO */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold tracking-widest uppercase">
            <span>🪔</span> Personal Profile & Reflections
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black font-serif text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-amber-300 to-yellow-500">
            About My Diwali
          </h1>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed font-sans">
            "Diwali is more than a festival to me. It is a celebration of happiness, togetherness, traditions and unforgettable memories."
          </p>
        </div>

        {/* PERSONAL PROFILE CARD / PHOTO PLACEHOLDER */}
        <div className="relative rounded-3xl p-6 sm:p-10 bg-gradient-to-b from-zinc-950 via-zinc-900 to-black border-2 border-amber-500/30 shadow-[0_0_50px_rgba(245,158,11,0.2)]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Personal Photo Placeholder */}
            <div className="md:col-span-5 flex justify-center">
              <div className="relative group">
                <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-3xl overflow-hidden border-2 border-amber-400/60 shadow-[0_0_30px_rgba(245,158,11,0.4)] group-hover:scale-105 transition-transform duration-300 bg-zinc-900 flex flex-col items-center justify-center p-4 text-center">
                  {/* Photo Image or Placeholder Avatar */}
                  <img
                    src="https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80"
                    alt="My Diwali Celebration Portrait"
                    className="w-full h-full object-cover rounded-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/10 rounded-2xl pointer-events-none" />
                  <div className="absolute bottom-3 inset-x-3 p-2 rounded-xl bg-black/80 backdrop-blur-md text-[11px] text-yellow-300 font-semibold border border-amber-500/30">
                    📸 Personal Photo Placeholder
                  </div>
                </div>

                {/* Decorative Diya Accent Badge */}
                <div className="absolute -bottom-3 -right-3 w-12 h-12 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-300 text-black flex items-center justify-center text-xl shadow-[0_0_20px_#f59e0b]">
                  🪔
                </div>
              </div>
            </div>

            {/* Profile Intro & Story */}
            <div className="md:col-span-7 space-y-4 text-left">
              <span className="text-xs uppercase tracking-widest text-amber-400 font-bold block">
                Welcome to My Festival Journal
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-white">
                Why Diwali Means The World To Me
              </h2>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                Ever since I was little, Diwali has always been the season I eagerly await all year. For me, it isn't just about the fireworks or the new festive clothes—it's about the feeling of our home glowing from within, the laughter shared across generations, and the warmth of lighting lamps together in the quiet evening.
              </p>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed italic bg-zinc-900/60 p-3.5 rounded-xl border border-amber-500/20">
                "Every diya placed along the courtyard is a silent prayer of gratitude for another year of family, good health, and joyful moments."
              </p>

              {/* Quick Persona Badges */}
              <div className="pt-2 flex flex-wrap gap-2 text-xs">
                <span className="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300">
                  ✨ Festive Decorator
                </span>
                <span className="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300">
                  🌸 Rangoli Enthusiast
                </span>
                <span className="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300">
                  🍬 Sweet Lover
                </span>
                <span className="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300">
                  📸 Memory Keeper
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 1: MY FAVOURITE DIWALI TRADITIONS */}
        <div className="space-y-8">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">
              Cherished Customs
            </span>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white font-serif">
              My Favourite Diwali Traditions
            </h3>
            <p className="text-sm text-gray-400">
              The rituals and customs that make my Diwali truly meaningful and unforgettable every single year.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {favoriteTraditions.map((item) => (
              <div
                key={item.id}
                className="group p-6 sm:p-7 rounded-3xl bg-gradient-to-b from-zinc-900/90 to-black border border-amber-500/25 hover:border-amber-400 shadow-[0_8px_25px_rgba(0,0,0,0.8)] hover:shadow-[0_0_30px_rgba(245,158,11,0.25)] transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
                      {item.tag}
                    </span>
                    <span className="text-3xl group-hover:scale-125 transition-transform duration-300">
                      {item.icon}
                    </span>
                  </div>
                  <h4 className="text-xl font-bold font-serif text-white group-hover:text-yellow-400 transition-colors">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm text-gray-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-amber-500/15 text-[11px] text-gray-500 flex items-center justify-between">
                  <span>✦ Personal Custom</span>
                  <span className="text-amber-400 font-semibold">Annual Favorite</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 2: MY FAVOURITE DIWALI MOMENTS */}
        <div className="space-y-8">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">
              Golden Snapshots
            </span>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white font-serif">
              My Favourite Moments of 2026
            </h3>
            <p className="text-sm text-gray-400">
              The intimate, spontaneous instances of joy that made this year's festival especially memorable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {favoriteMoments.map((m) => (
              <div
                key={m.id}
                className="p-6 rounded-3xl bg-zinc-950 border border-amber-500/25 hover:border-amber-400/80 shadow-[0_8px_25px_rgba(0,0,0,0.8)] hover:shadow-[0_0_30px_rgba(245,158,11,0.2)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-amber-400/90 font-bold">
                      {m.time}
                    </span>
                    <span className="text-2xl">{m.icon}</span>
                  </div>
                  <h4 className="text-lg font-bold font-serif text-white mb-2">
                    {m.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {m.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-amber-500/15 text-[11px] text-amber-300/80">
                  ✨ Highlight from Diwali 2026
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* BOTTOM CALL TO ACTION */}
        <div className="text-center pt-4">
          <Link
            to="/celebration"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-sm text-black bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 shadow-[0_0_25px_rgba(245,158,11,0.4)] hover:scale-105 transition-all duration-300"
          >
            <span>Explore All 7 Celebration Stories</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
