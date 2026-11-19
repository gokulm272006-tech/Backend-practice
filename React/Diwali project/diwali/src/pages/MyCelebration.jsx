import React, { useState } from "react";
import { Link } from "react-router-dom";

const MyCelebration = () => {
  // Personal Celebration Stories (Easily editable by user)
  const celebrationStories = [
    {
      id: "morning-prep",
      step: "01",
      title: "Morning Preparations",
      badge: "Dawn Rituals & Renewal",
      icon: "🌅",
      image: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=1000&auto=format&fit=crop&q=80",
      description:
        "My Diwali morning began well before sunrise with the traditional fragrant Abhyanga Snan bath and fresh herbal oils. We cleaned every nook and cranny of our home, opened all windows to let in the crisp morning breeze, and set up our temple altar with clean brass idols, fresh yellow marigolds, and aromatic sandalwood incense.",
      personalNote:
        "Waking up at 5:30 AM to the distant sound of morning temple bells and the aroma of cardamoms simmering in the kitchen is my favorite annual sensation.",
    },
    {
      id: "traditional-decorations",
      step: "02",
      title: "Traditional Decorations",
      badge: "Home Transformation",
      icon: "🌼",
      image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=1000&auto=format&fit=crop&q=80",
      description:
        "By mid-morning, we transformed the entrance and living hall into a golden sanctum. We hung hand-threaded orange marigold torans and fresh green mango leaves along the doorways, strung warm fairy lights across the balcony railings, and positioned decorative brass urli bowls floating with fragrant rose petals and floating tea lights.",
      personalNote:
        "Stringing the marigold garlands with my family while our favorite festive instrumental music played softly in the background filled the house with joy.",
    },
    {
      id: "rangoli-designs",
      step: "03",
      title: "Rangoli Designs",
      badge: "Colors & Sacred Art",
      icon: "🌸",
      image: "https://images.unsplash.com/photo-1605379399642-870262d3d051?w=1000&auto=format&fit=crop&q=80",
      description:
        "In the early afternoon, we sat on the porch floor to craft our grand Diwali rangoli. We decided on an intricate peacock and mandala motif using vibrant crimson, turmeric yellow, teal, and pure white rice powder, accented with real marigold and rose petals around the perimeter.",
      personalNote:
        "It took us nearly two and a half hours of patient handwork to finish the mandala, but seeing our neighbors stop by to admire it was so satisfying!",
    },
    {
      id: "lighting-diyas",
      step: "04",
      title: "Lighting Diyas",
      badge: "Twilight Illumination",
      icon: "🪔",
      image: "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=1000&auto=format&fit=crop&q=80",
      description:
        "As twilight descended and the sky turned into deep indigo, we soaked 51 clay earthen diyas in oil and placed cotton wicks inside each one. One by one, we lit them and placed them along our stairs, window sills, rooftop parapet, and doorway to banish all darkness from our home.",
      personalNote:
        "There is a quiet, sacred hush right when you strike the match and the first diya catches flame. The amber glow reflecting against the walls is magical.",
    },
    {
      id: "delicious-sweets",
      step: "05",
      title: "Delicious Diwali Sweets",
      badge: "Festive Flavors & Feasting",
      icon: "🍬",
      image: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=1000&auto=format&fit=crop&q=80",
      description:
        "No Diwali is complete without indulgent treats! Our dining table was adorned with homemade diamond-cut Kaju Katli, saffron Motichoor Ladoos, warm cardamom Gulab Jamuns, and crunchy savoury namkeen mixture that we lovingly boxed to share with friends and neighbors.",
      personalNote:
        "Sneaking fresh hot Gulab Jamuns straight from the kitchen pot before the pooja is a family ritual we laugh about every single year.",
    },
    {
      id: "family-celebration",
      step: "06",
      title: "Family Celebration & Pooja",
      badge: "Togetherness & Gratitude",
      icon: "👨‍👩‍👦",
      image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=1000&auto=format&fit=crop&q=80",
      description:
        "Dressed in our finest traditional silk kurtas and sarees, the entire family gathered in the prayer room for the evening Lakshmi-Ganesha Pooja. We chanted sacred hymns, rang brass bells, performed the aarti in unison, touched our elders' feet for blessings, and exchanged thoughtful gifts.",
      personalNote:
        "Standing side by side with three generations of family, sharing folded hands and grateful hearts, is the true soul of Diwali.",
    },
    {
      id: "evening-fireworks",
      step: "07",
      title: "Evening Fireworks",
      badge: "Night Sky Splendor",
      icon: "🎆",
      image: "https://images.unsplash.com/photo-1531306728370-e2ebd9d7bb99?w=1000&auto=format&fit=crop&q=80",
      description:
        "After dinner, we gathered on the open terrace and in our driveway with green sparklers (Phuljhadi), ground spinners (Chakri), and flower pots (Anaar). Golden glittering showers illuminated our smiling faces as the night sky blossomed with bursts of sparkling amber and ruby.",
      personalNote:
        "Twirling sparklers while our childhood laughter filled the night air was the happiest, most radiant conclusion to our celebration.",
    },
  ];

  const [activeStory, setActiveStory] = useState(celebrationStories[0].id);

  return (
    <div className="min-h-screen bg-black text-gray-100 py-12 md:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-yellow-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 sm:space-y-24 relative z-10">
        {/* Page Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold tracking-widest uppercase">
            <span>🪔</span> Personal Celebration Diary
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black font-serif text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-amber-300 to-yellow-500">
            How I Celebrated Diwali 2026
          </h1>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
            Welcome to my personal Diwali showcase. Walk with me through every special chapter of my celebration—from early morning preparation rituals to midnight sparklers.
          </p>
        </div>

        {/* Quick Chapter Selector Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 py-2">
          {celebrationStories.map((story) => (
            <a
              key={story.id}
              href={`#${story.id}`}
              onClick={() => setActiveStory(story.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                activeStory === story.id
                  ? "bg-gradient-to-r from-amber-400 to-yellow-400 text-black shadow-[0_0_15px_rgba(245,158,11,0.4)] scale-105"
                  : "bg-zinc-900/90 text-gray-300 hover:text-yellow-300 border border-amber-500/25"
              }`}
            >
              <span>{story.icon}</span> {story.title}
            </a>
          ))}
        </div>

        {/* 7 Celebration Sections (Editorial Alternating Layout) */}
        <div className="space-y-20 md:space-y-28">
          {celebrationStories.map((story, index) => {
            const isEven = index % 2 === 1;
            return (
              <section
                key={story.id}
                id={story.id}
                className="scroll-mt-28 relative group"
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                    isEven ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Large Image Card */}
                  <div className={`lg:col-span-7 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                    <div className="relative rounded-3xl overflow-hidden bg-zinc-950 border-2 border-amber-500/30 group-hover:border-amber-400 shadow-[0_15px_40px_rgba(0,0,0,0.8)] group-hover:shadow-[0_0_45px_rgba(245,158,11,0.3)] transition-all duration-500">
                      {/* Image */}
                      <div className="w-full h-80 sm:h-96 md:h-[420px] overflow-hidden">
                        <img
                          src={story.image}
                          alt={story.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>

                      {/* Dark Vignette Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                      {/* Floating Step Number */}
                      <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-2xl bg-black/80 backdrop-blur-md border border-amber-500/40 text-yellow-300 font-mono text-xs font-bold flex items-center gap-2">
                        <span>Chapter {story.step}</span>
                        <span className="text-amber-500">•</span>
                        <span>{story.badge}</span>
                      </div>

                      {/* Bottom Floating Caption */}
                      <div className="absolute bottom-4 inset-x-4 p-4 rounded-2xl bg-black/80 backdrop-blur-md border border-amber-500/30 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{story.icon}</span>
                          <span className="text-sm font-serif font-bold text-yellow-300">
                            {story.title} Snapshot
                          </span>
                        </div>
                        <span className="text-xs text-amber-400 font-mono">Diwali 2026</span>
                      </div>
                    </div>
                  </div>

                  {/* Story Text Card */}
                  <div className={`lg:col-span-5 space-y-5 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
                      <span>{story.icon}</span>
                      <span>{story.badge}</span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-bold font-serif text-white group-hover:text-yellow-400 transition-colors">
                      {story.title}
                    </h2>

                    <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                      {story.description}
                    </p>

                    {/* Personal Experience Box (Clearly editable) */}
                    <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-yellow-500/15 to-transparent border-l-4 border-amber-400 text-xs sm:text-sm text-amber-100 leading-relaxed">
                      <strong className="text-yellow-300 block mb-1 font-serif text-xs uppercase tracking-wide">
                        📝 My Personal Note & Memory:
                      </strong>
                      "{story.personalNote}"
                    </div>

                    <div className="pt-2 flex items-center gap-4 text-xs text-gray-400">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-amber-400" />
                        <span>Diwali Day 2026</span>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-yellow-400" />
                        <span>Personal Experience</span>
                      </span>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* Bottom Navigation Call to Action */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-zinc-950 via-zinc-900 to-black border border-amber-500/30 text-center space-y-4 shadow-[0_0_40px_rgba(245,158,11,0.2)]">
          <h3 className="text-2xl sm:text-3xl font-extrabold font-serif text-white">
            Want to See the Hour-by-Hour Timeline?
          </h3>
          <p className="text-sm text-gray-400 max-w-lg mx-auto">
            Travel through my memory scrapbook timeline to see exact timestamps, photos, and highlights from sunrise to midnight.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/memories"
              className="px-8 py-3.5 rounded-full font-bold text-sm text-black bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:scale-105 shadow-[0_0_25px_rgba(245,158,11,0.4)] transition-all"
            >
              Explore Memories Timeline →
            </Link>
            <Link
              to="/gallery"
              className="px-8 py-3.5 rounded-full font-semibold text-sm text-amber-300 bg-zinc-900 border border-amber-500/30 hover:border-amber-400 hover:bg-zinc-800 transition-all"
            >
              View Full Photo Album
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyCelebration;
