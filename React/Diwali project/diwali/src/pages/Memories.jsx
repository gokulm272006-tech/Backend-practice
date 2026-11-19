import React from "react";
import { Link } from "react-router-dom";

const Memories = () => {
  const timelineMemories = [
    {
      id: "morning",
      time: "06:30 AM — 11:00 AM",
      phase: "Morning Memories",
      icon: "🌅",
      title: "Dawn Prayers, Cleaning & Fresh Floral Garlands",
      image: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=900&auto=format&fit=crop&q=80",
      description:
        "The day began with sacred morning rituals. We performed the Abhyanga Snan, thoroughly swept and purified each room, hung fresh mango leaf and marigold torans across the main threshold, and set out sweet camphor in the prayer sanctum.",
      highlights: [
        "Traditional Abhyanga oil bath before sunrise",
        "Stringing fresh yellow & saffron marigold garlands",
        "Setting up the prayer altar with pure sandalwood paste",
      ],
      quote: "The serene morning calm with temple bells echoing in the distance was pure bliss.",
    },
    {
      id: "afternoon",
      time: "12:30 PM — 04:30 PM",
      phase: "Afternoon Celebrations",
      icon: "🌸",
      image: "https://images.unsplash.com/photo-1605379399642-870262d3d051?w=900&auto=format&fit=crop&q=80",
      title: "Rangoli Creation, Sweet-Making & Neighborly Visits",
      description:
        "Our living hall smelled like toasted cardamom and pistachios! We prepared boxes of fresh Kaju Katli and ladoos, and spent nearly three hours sitting together creating an ornate floral rangoli in our doorway to welcome Goddess Lakshmi.",
      highlights: [
        "Crafting a vibrant peacock & lotus mandala rangoli",
        "Cooking fresh saffron Motichoor Ladoos and namkeen",
        "Greeting visiting neighbors with boxes of warm treats",
      ],
      quote: "My fingers were stained with rangoli colors, but looking down at our completed art made it worth every minute.",
    },
    {
      id: "evening",
      time: "06:00 PM — 08:30 PM",
      phase: "Evening Diya Lighting",
      icon: "🪔",
      image: "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=900&auto=format&fit=crop&q=80",
      title: "Lighting 51 Earthen Diyas & Lakshmi-Ganesha Aarti",
      description:
        "As the sun dipped behind the horizon, we lit earthen diyas soaked in sesame oil and lined them on balconies, stairs, and boundary walls. We then gathered in traditional silk attire for the auspicious family Lakshmi-Ganesha pooja.",
      highlights: [
        "Kindling rows of 51 clay diyas along every hallway",
        "Family aarti chanted in unison with ringing brass bells",
        "Offering lotus blooms and seeking elder blessings",
      ],
      quote: "Standing in a house bathed entirely in soft golden flame light with family is an unforgettable spiritual feeling.",
    },
    {
      id: "night",
      time: "09:00 PM — 11:30 PM",
      phase: "Night Fireworks",
      icon: "🎆",
      image: "https://images.unsplash.com/photo-1531306728370-e2ebd9d7bb99?w=900&auto=format&fit=crop&q=80",
      title: "Sparklers, Rooftop Laughs & Midnight Feasting",
      description:
        "We went up to the rooftop and courtyard with boxes of eco-friendly sparklers, spinning ground chakris, and flowerpots. The night concluded with endless laughter, capturing candid portraits, and enjoying a rich festive family dinner.",
      highlights: [
        "Lighting golden sparklers (Phuljhadi) under the starlit sky",
        "Childhood laughter and joyful festive portraits",
        "Late-night feast of puries, paneer delicacies, and gulab jamuns",
      ],
      quote: "Watching golden sparks dance against the midnight dark while smiling with family closed our Diwali with perfection.",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-gray-100 py-12 md:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-10 w-96 h-96 bg-yellow-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-16 relative z-10">
        {/* Page Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold tracking-widest uppercase">
            <span>🕰️</span> Hour-By-Hour Timeline
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black font-serif text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-amber-300 to-yellow-500">
            Diwali 2026 Memories
          </h1>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
            A chronological memory journal documenting the beautiful moments of Diwali day from sunrise blessings to midnight sparklers.
          </p>
        </div>

        {/* TIMELINE CONTAINER */}
        <div className="relative">
          {/* Central Vertical Golden Line (Desktop) */}
          <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-0.5 bg-gradient-to-b from-amber-400 via-yellow-500 to-amber-600 shadow-[0_0_12px_#f59e0b]" />

          {/* Timeline Items */}
          <div className="space-y-16 md:space-y-24">
            {timelineMemories.map((item, index) => {
              const isEven = index % 2 === 1;
              return (
                <div
                  key={item.id}
                  className="relative flex flex-col md:flex-row items-center gap-8 md:gap-0"
                >
                  {/* Central Node Badge (Desktop) */}
                  <div className="hidden md:flex absolute top-8 left-1/2 -translate-x-1/2 z-20 w-12 h-12 rounded-full bg-black border-2 border-amber-400 shadow-[0_0_20px_#f59e0b] items-center justify-center text-xl text-yellow-300 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>

                  {/* Left Column Content (or Image) */}
                  <div
                    className={`w-full md:w-1/2 ${
                      isEven ? "md:pl-12 md:order-2" : "md:pr-12 md:order-1"
                    }`}
                  >
                    <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-zinc-950 via-zinc-900 to-black border border-amber-500/30 hover:border-amber-400 shadow-[0_10px_30px_rgba(0,0,0,0.8)] hover:shadow-[0_0_35px_rgba(245,158,11,0.25)] transition-all duration-300 space-y-4">
                      {/* Phase Badge & Time */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-500/20 pb-3">
                        <span className="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-yellow-300 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                          <span>{item.icon}</span>
                          <span>{item.phase}</span>
                        </span>
                        <span className="text-xs font-mono text-amber-400/90 font-bold">
                          {item.time}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl sm:text-2xl font-bold font-serif text-white hover:text-yellow-400 transition-colors">
                        {item.title}
                      </h3>

                      {/* Description */}
                      <p className="text-sm text-gray-300 leading-relaxed">
                        {item.description}
                      </p>

                      {/* Highlights checklist */}
                      <div className="space-y-1.5 pt-1">
                        <span className="text-xs uppercase tracking-wider text-amber-400 font-bold block">
                          Key Moments:
                        </span>
                        {item.highlights.map((h, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-gray-400">
                            <span className="text-amber-500">✦</span>
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>

                      {/* Personal Quote */}
                      <div className="p-3.5 rounded-xl bg-amber-500/10 border-l-2 border-amber-400 text-xs italic text-amber-200">
                        "{item.quote}"
                      </div>
                    </div>
                  </div>

                  {/* Right Column Image (or Image) */}
                  <div
                    className={`w-full md:w-1/2 ${
                      isEven ? "md:pr-12 md:order-1" : "md:pl-12 md:order-2"
                    }`}
                  >
                    <div className="relative rounded-3xl overflow-hidden bg-zinc-950 border border-amber-500/30 hover:border-amber-400 shadow-[0_10px_30px_rgba(0,0,0,0.8)] hover:shadow-[0_0_35px_rgba(245,158,11,0.3)] transition-all duration-500 group">
                      <div className="w-full h-64 sm:h-80 overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                      <div className="absolute bottom-3 left-4 right-4 p-3 rounded-xl bg-black/80 backdrop-blur-md border border-amber-500/30 flex items-center justify-between text-xs">
                        <span className="text-yellow-300 font-semibold">{item.phase}</span>
                        <span className="text-gray-400 font-mono">{item.time}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="text-center pt-8">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-sm text-black bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 shadow-[0_0_25px_rgba(245,158,11,0.4)] hover:scale-105 transition-all duration-300"
          >
            <span>See All Photos in Gallery</span>
            <span>📸</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Memories;
