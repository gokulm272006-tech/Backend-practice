import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import DiwaliCountdown from "../components/DiwaliCountdown";

const Home = () => {
  const canvasRef = useRef(null);
  const [diyasLit, setDiyasLit] = useState([true, true, true]);
  const [wishMessage, setWishMessage] = useState("");

  // Animated Fireworks Background Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles = [];
    const colors = ["#facc15", "#f59e0b", "#fbbf24", "#ea580c", "#fb7185", "#38bdf8", "#e0e7ff"];

    class Particle {
      constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 3 + 1;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.alpha = 1;
        this.decay = Math.random() * 0.015 + 0.008;
        this.size = Math.random() * 2.5 + 1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.03;
        this.alpha -= this.decay;
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = Math.max(0, this.alpha);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    const createFirework = (x, y) => {
      const color = colors[Math.floor(Math.random() * colors.length)];
      const count = 35 + Math.floor(Math.random() * 25);
      for (let i = 0; i < count; i++) {
        particles.push(new Particle(x, y, color));
      }
    };

    let timer = 0;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      timer++;
      if (timer % 60 === 0) {
        const x = Math.random() * canvas.width * 0.8 + canvas.width * 0.1;
        const y = Math.random() * canvas.height * 0.5 + canvas.height * 0.1;
        createFirework(x, y);
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.update();
        p.draw();
        if (p.alpha <= 0) {
          particles.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const toggleDiya = (index) => {
    const updated = [...diyasLit];
    updated[index] = !updated[index];
    setDiyasLit(updated);
    if (!updated[index]) {
      setWishMessage(`Diya #${index + 1} rested. Click again to rekindle its flame!`);
    } else {
      setWishMessage(`Diya #${index + 1} rekindled with golden blessings and happiness!`);
    }
  };

  return (
    <div className="relative min-h-screen bg-black text-gray-100 overflow-hidden">
      {/* Background Animated Fireworks Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-0 opacity-60"
      />

      {/* Ambient Radial Golden Glow Highlights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-amber-500/15 via-yellow-500/10 to-transparent rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-2/3 right-10 w-[450px] h-[450px] bg-orange-600/10 rounded-full blur-[100px] pointer-events-none" />

      {/* HERO SECTION - MY DIWALI 2026 */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 md:pt-20 md:pb-28 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
        {/* Left Hero Content */}
        <div className="flex-1 text-center lg:text-left space-y-6 md:space-y-8">
          {/* Small Heading Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 via-yellow-500/15 to-amber-500/20 border border-amber-400/40 shadow-[0_0_20px_rgba(245,158,11,0.25)]">
            <span className="text-amber-400 animate-pulse text-sm">✨</span>
            <span className="text-xs sm:text-sm font-bold tracking-[0.25em] text-yellow-300 uppercase font-sans">
              PERSONAL FESTIVAL SHOWCASE
            </span>
            <span className="text-amber-400 animate-pulse text-sm">✨</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black font-serif tracking-tight leading-tight">
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-amber-300 to-yellow-500 drop-shadow-[0_0_35px_rgba(245,158,11,0.5)]">
              My Diwali Celebration
            </span>
            <span className="block text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              2026
            </span>
          </h1>

          {/* Subtitle */}
          <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-amber-200/90 font-serif tracking-wide">
            A Festival of Lights, Love & Beautiful Memories
          </h2>

          {/* Description */}
          <p className="text-base sm:text-lg text-gray-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Every diya has a story, every light creates a memory. Explore how I celebrated this beautiful Diwali with happiness, family, decorations and unforgettable moments.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
            <Link
              to="/celebration"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-bold text-base text-black bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 shadow-[0_0_30px_rgba(245,158,11,0.5)] hover:shadow-[0_0_40px_rgba(251,191,36,0.8)] hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <span>Explore My Celebration</span>
              <span className="text-lg">✨</span>
            </Link>

            <Link
              to="/memories"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-base text-amber-300 bg-zinc-900/80 hover:bg-zinc-800 border border-amber-500/30 hover:border-amber-400 hover:shadow-[0_0_20px_rgba(245,158,11,0.25)] transition-all duration-300"
            >
              <span>View Memory Timeline</span>
              <span>→</span>
            </Link>
          </div>

          {/* Floating Personal Stats Badges */}
          <div className="pt-4 flex items-center justify-center lg:justify-start gap-6 text-xs text-gray-400">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
              <span>Diyas Lit by Hand</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 animate-pulse" />
              <span>Handcrafted Rangoli</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-400 animate-pulse" />
              <span>Family Feasts</span>
            </div>
          </div>
        </div>

        {/* Right Hero Visual: Diya Image with Glowing Effects */}
        <div className="flex-1 relative flex items-center justify-center w-full max-w-lg lg:max-w-none">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-72 sm:w-96 h-72 sm:h-96 rounded-full border border-amber-500/20 animate-spin [animation-duration:30s]" />
            <div className="absolute w-80 sm:w-[420px] h-80 sm:h-[420px] rounded-full border border-dashed border-amber-400/20 animate-spin [animation-duration:45s]" />
          </div>

          <div className="absolute w-64 h-64 sm:w-80 sm:h-80 bg-amber-500/30 rounded-full blur-[80px] pointer-events-none" />

          {/* Diya Card Frame */}
          <div className="relative z-10 p-3 sm:p-4 rounded-3xl bg-gradient-to-b from-zinc-900 via-zinc-950 to-black border-2 border-amber-500/40 shadow-[0_0_50px_rgba(245,158,11,0.35)] transition-transform duration-500 hover:scale-[1.02]">
            <div className="relative rounded-2xl overflow-hidden max-h-[460px]">
              <img
                src="https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=900&auto=format&fit=crop&q=80"
                alt="My Hand-Lit Diwali Diya"
                className="w-full h-auto object-cover rounded-2xl animate-diya"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/20" />

              <div className="absolute bottom-4 inset-x-4 p-4 rounded-xl bg-black/80 backdrop-blur-md border border-amber-500/30 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-yellow-300 font-serif">Diwali Night 2026</h4>
                  <p className="text-xs text-gray-300">Captured in our festive courtyard</p>
                </div>
                <span className="text-2xl animate-bounce">🪔</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COUNTDOWN / FESTIVE MEMORIES SECTION */}
      <section className="relative z-10 px-4 sm:px-6 lg:px-8 py-8 bg-gradient-to-b from-transparent via-zinc-950/80 to-transparent">
        <DiwaliCountdown />
      </section>

      {/* QUICK PREVIEWS OF MY CELEBRATION */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center space-y-3 mb-14">
          <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">
            Personal Showcase Highlights
          </span>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white font-serif">
            A Glimpse into My Diwali Journey
          </h3>
          <p className="text-sm text-gray-400 max-w-xl mx-auto">
            From the quiet early morning preparations to the sparkling night sky, here is how each chapter of my Diwali unfolded.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <Link
            to="/celebration"
            className="group p-8 rounded-3xl bg-gradient-to-b from-zinc-900/90 to-black border border-amber-500/25 hover:border-amber-400 shadow-[0_10px_30px_rgba(0,0,0,0.8)] hover:shadow-[0_0_30px_rgba(245,158,11,0.25)] transition-all duration-300 hover:-translate-y-2 block"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-600 to-yellow-400 flex items-center justify-center text-3xl shadow-[0_0_20px_rgba(245,158,11,0.4)] mb-6">
              🌸
            </div>
            <h4 className="text-xl font-bold font-serif text-white group-hover:text-yellow-400 transition-colors mb-2">
              My Celebration Stories
            </h4>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Explore 7 detailed stories covering our morning preparations, handmade rangoli, family prayers, and midnight fireworks.
            </p>
            <span className="text-xs font-bold text-yellow-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              Read My Story →
            </span>
          </Link>

          {/* Card 2 */}
          <Link
            to="/memories"
            className="group p-8 rounded-3xl bg-gradient-to-b from-zinc-900/90 to-black border border-amber-500/25 hover:border-amber-400 shadow-[0_10px_30px_rgba(0,0,0,0.8)] hover:shadow-[0_0_30px_rgba(245,158,11,0.25)] transition-all duration-300 hover:-translate-y-2 block"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-600 to-yellow-400 flex items-center justify-center text-3xl shadow-[0_0_20px_rgba(245,158,11,0.4)] mb-6">
              🕰️
            </div>
            <h4 className="text-xl font-bold font-serif text-white group-hover:text-yellow-400 transition-colors mb-2">
              The Day Timeline
            </h4>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Step through our day hour-by-hour from 07:00 AM dawn cleansing to 10:30 PM sparkler bursts with timestamps and candid notes.
            </p>
            <span className="text-xs font-bold text-yellow-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              View Timeline →
            </span>
          </Link>

          {/* Card 3 */}
          <Link
            to="/gallery"
            className="group p-8 rounded-3xl bg-gradient-to-b from-zinc-900/90 to-black border border-amber-500/25 hover:border-amber-400 shadow-[0_10px_30px_rgba(0,0,0,0.8)] hover:shadow-[0_0_30px_rgba(245,158,11,0.25)] transition-all duration-300 hover:-translate-y-2 block"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-600 to-yellow-400 flex items-center justify-center text-3xl shadow-[0_0_20px_rgba(245,158,11,0.4)] mb-6">
              📸
            </div>
            <h4 className="text-xl font-bold font-serif text-white group-hover:text-yellow-400 transition-colors mb-2">
              Photo Album & Lightbox
            </h4>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Browse through categorized photos of our diyas, homemade sweets, decorations, and family celebrations with next/prev preview.
            </p>
            <span className="text-xs font-bold text-yellow-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              Browse Gallery →
            </span>
          </Link>
        </div>
      </section>

      {/* INTERACTIVE "LIGHT A VIRTUAL DIYA" FEATURE */}
      <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-zinc-950 via-zinc-900 to-black border border-amber-500/30 shadow-[0_0_40px_rgba(245,158,11,0.2)] text-center space-y-6">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">
              Shared Light Offering
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-serif">
              Light a Diya on My Showcase Wall
            </h3>
            <p className="text-sm text-gray-400 max-w-lg mx-auto">
              Kindle these festive diyas to leave your mark of light and happiness on my celebration memory wall.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 pt-2">
            {diyasLit.map((isLit, index) => (
              <button
                key={index}
                type="button"
                onClick={() => toggleDiya(index)}
                className="group relative flex flex-col items-center justify-center p-6 rounded-2xl bg-zinc-900/90 hover:bg-zinc-800 border border-amber-500/30 hover:border-amber-400 transition-all duration-300 hover:scale-110 focus:outline-none"
              >
                <div className={`text-4xl sm:text-5xl transition-all duration-300 ${isLit ? "filter drop-shadow-[0_0_20px_#f59e0b] scale-110" : "grayscale opacity-40"}`}>
                  🪔
                </div>
                <span className="mt-3 text-xs font-bold uppercase tracking-wider text-amber-300">
                  {isLit ? "✨ Flame Lit" : "Click to Light"}
                </span>
                <span className="text-[11px] text-gray-500 mt-0.5">
                  Diya #{index + 1}
                </span>
              </button>
            ))}
          </div>

          {wishMessage && (
            <div className="p-3.5 rounded-2xl bg-amber-500/15 border border-amber-400/40 text-amber-200 text-xs sm:text-sm max-w-md mx-auto shadow-[0_0_20px_rgba(245,158,11,0.25)] animate-fadeIn">
              ✨ {wishMessage}
            </div>
          )}
        </div>
      </section>

      {/* FINAL CALL TO EXPLORE SCRAPBOOK */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="relative rounded-3xl bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 p-8 sm:p-12 text-black text-center shadow-[0_0_50px_rgba(245,158,11,0.4)] overflow-hidden">
          <div className="relative z-10 space-y-4 max-w-2xl mx-auto">
            <span className="text-xs font-black uppercase tracking-widest bg-black/10 px-4 py-1 rounded-full">
              ✨ My Personal Visual Scrapbook
            </span>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-black font-serif tracking-tight">
              Ready to Explore My Celebration?
            </h3>
            <p className="text-sm sm:text-base font-medium opacity-90 leading-relaxed">
              Step inside to see how my home was transformed, the sweets we made, the pooja we performed, and the memories we made together.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/celebration"
                className="px-8 py-3.5 rounded-full bg-black text-yellow-300 font-bold hover:bg-zinc-900 hover:scale-105 transition-all duration-300 shadow-lg text-sm"
              >
                Go to My Celebration →
              </Link>
              <Link
                to="/about"
                className="px-8 py-3.5 rounded-full bg-white/20 backdrop-blur-md text-black font-bold border border-black/20 hover:bg-white/30 hover:scale-105 transition-all duration-300 text-sm"
              >
                About My Diwali
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
