import React from "react";
import { Link } from "react-router-dom";

const CURRENT_YEAR = new Date().getFullYear();

const Footer = () => {
  const currentYear = CURRENT_YEAR;

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "My Celebration", path: "/celebration" },
    { name: "Memories Timeline", path: "/memories" },
    { name: "Photo Gallery", path: "/gallery" },
    { name: "About Me", path: "/about" },
  ];

  const socialLinks = [
    {
      name: "Instagram",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      ),
      href: "https://instagram.com",
    },
    {
      name: "Facebook",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.667 5H18V0h-3.808C10.595 0 9 1.583 9 4.615V8z"/>
        </svg>
      ),
      href: "https://facebook.com",
    },
    {
      name: "Twitter / X",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      ),
      href: "https://twitter.com",
    },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-black via-zinc-950 to-[#03060f] border-t border-amber-500/20 text-gray-300 pt-16 pb-12 overflow-hidden">
      {/* Decorative Golden Top Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_20px_#f59e0b]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 pb-12 border-b border-amber-500/15">
          {/* Brand Info */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-tr from-amber-600 via-yellow-500 to-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.5)]">
                <span className="text-lg">🪔</span>
              </span>
              <span className="text-2xl font-serif font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 drop-shadow-[0_2px_8px_rgba(245,158,11,0.4)]">
                DIWALI 2026
              </span>
            </Link>
            <p className="text-yellow-400 font-serif text-sm font-semibold tracking-wide">
              "Celebrating Lights, Love & Memories."
            </p>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
              A personal digital visual scrapbook archiving the warmth of family, radiant diyas, vibrant rangolis, and memorable festivities of Diwali 2026.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:pl-8">
            <h3 className="text-sm font-bold tracking-widest text-yellow-400 uppercase font-serif mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" /> Showcase Sections
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-gray-400 hover:text-yellow-400 transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="text-xs text-amber-500 transition-transform duration-200 group-hover:translate-x-1">→</span>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Personal Note & Social Links */}
          <div>
            <h3 className="text-sm font-bold tracking-widest text-yellow-400 uppercase font-serif mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" /> Personal Memory
            </h3>
            <p className="text-xs text-gray-400 mb-4 leading-relaxed">
              Diwali is an emotion that lives in laughter around the dining table and the quiet glow of evening diyas. Thank you for visiting my personal memory archive!
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="w-9 h-9 rounded-full bg-zinc-900 border border-amber-500/30 flex items-center justify-center text-gray-300 hover:text-black hover:bg-gradient-to-r hover:from-amber-400 hover:to-yellow-400 hover:border-amber-300 hover:shadow-[0_0_15px_rgba(245,158,11,0.6)] transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p className="text-center md:text-left">
            © {currentYear} <span className="text-yellow-400 font-semibold">DIWALI 2026.</span> All rights reserved. My Personal Celebration Scrapbook.
          </p>
          <div className="flex items-center gap-2 text-yellow-400/90 font-medium">
            <span>✨</span>
            <span>Cherishing the light within and around us. Shubh Deepawali!</span>
            <span>🪔</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
