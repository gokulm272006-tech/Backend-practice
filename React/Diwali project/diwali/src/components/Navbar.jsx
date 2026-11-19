import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "My Celebration", path: "/celebration" },
    { name: "Memories", path: "/memories" },
    { name: "Gallery", path: "/gallery" },
    { name: "About Me", path: "/about" },
  ];

  const isActive = (path) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-50 bg-black/90 backdrop-blur-md border-b border-amber-500/20 shadow-[0_4px_30px_rgba(0,0,0,0.8)] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Golden Logo */}
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="group flex items-center gap-3 text-2xl sm:text-3xl font-extrabold tracking-wider"
          >
            <span className="relative flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-tr from-amber-600 via-yellow-500 to-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.6)] group-hover:scale-110 transition-transform duration-300">
              <span className="text-xl">🪔</span>
            </span>
            <div className="flex flex-col">
              <span className="font-serif tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 drop-shadow-[0_2px_8px_rgba(245,158,11,0.4)] group-hover:drop-shadow-[0_2px_15px_rgba(251,191,36,0.8)] transition duration-300">
                DIWALI 2026
              </span>
              <span className="text-[10px] tracking-widest uppercase text-amber-300/80 font-mono -mt-1">
                Personal Showcase
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 group ${
                    active
                      ? "text-yellow-400 bg-amber-500/10 shadow-[0_0_15px_rgba(245,158,11,0.25)] border border-amber-500/40"
                      : "text-gray-300 hover:text-yellow-300 hover:bg-white/5"
                  }`}
                >
                  <span className="relative z-10">{link.name}</span>
                  {active && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-gradient-to-r from-amber-400 to-yellow-300 rounded-full shadow-[0_0_8px_#facc15]" />
                  )}
                  {!active && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-yellow-400 transition-all duration-300 group-hover:w-1/2 rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden lg:flex items-center">
            <Link
              to="/celebration"
              className="relative inline-flex items-center justify-center px-5 py-2 overflow-hidden text-xs font-bold tracking-wider text-black uppercase transition-all duration-300 rounded-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.35)] hover:shadow-[0_0_25px_rgba(250,204,21,0.7)] hover:scale-105 active:scale-95"
            >
              <span className="mr-1.5">✨</span> View Memories
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="p-2.5 rounded-lg text-yellow-400 hover:text-yellow-300 hover:bg-amber-500/10 border border-amber-500/30 transition duration-300 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="md:hidden bg-gradient-to-b from-black via-zinc-950 to-neutral-950 border-b border-amber-500/30 px-6 py-6 space-y-3 shadow-[0_15px_30px_rgba(0,0,0,0.9)] animate-fadeIn">
          {navLinks.map((link) => {
            const active = isActive(link.path);
            return (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold transition-all duration-200 ${
                  active
                    ? "text-yellow-400 bg-amber-500/15 border border-amber-500/40 shadow-[0_0_15px_rgba(245,158,11,0.2)]"
                    : "text-gray-300 hover:text-yellow-300 hover:bg-zinc-900"
                }`}
              >
                <span>{link.name}</span>
                {active && <span className="text-amber-400">🪔</span>}
              </Link>
            );
          })}

          <div className="pt-4 border-t border-amber-500/20">
            <Link
              to="/celebration"
              onClick={() => setIsOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 text-center text-sm font-bold text-black rounded-xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.4)]"
            >
              <span>✨</span> Explore My Celebration
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
