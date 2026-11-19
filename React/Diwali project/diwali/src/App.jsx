import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import MyCelebration from "./pages/MyCelebration";
import Memories from "./pages/Memories";
import Gallery from "./pages/Gallery";
import AboutMe from "./pages/AboutMe";

// Automatically scrolls window to top on route navigation
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [pathname]);

  return null;
};

const App = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#030712] text-gray-100 selection:bg-amber-500 selection:text-black">
      <ScrollToTop />
      {/* Sticky Premium Navbar */}
      <Navbar />

      {/* Main Page Content Routed */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/celebration" element={<MyCelebration />} />
          <Route path="/my-celebration" element={<MyCelebration />} />
          <Route path="/memories" element={<Memories />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<AboutMe />} />
          <Route path="/about-me" element={<AboutMe />} />
          {/* Catch-all fallback */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      {/* Festive Golden Footer */}
      <Footer />
    </div>
  );
};

export default App;
