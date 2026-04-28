"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    
    // Check on initial load
    handleScroll();
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top Edge Glassmorphism Blur Mask */}
      <div 
        className="fixed top-0 left-0 w-full h-24 sm:h-32 z-40 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, rgba(34,34,34,1) 0%, rgba(34,34,34,0) 100%)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          maskImage: "linear-gradient(to bottom, black 0%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 0%, transparent 100%)",
        }}
      />

      <header
        className={`fixed top-6 left-1/2 -translate-x-1/2 z-[100] transition-all duration-500 ease-out px-2 ${
          scrolled
            ? "bg-[#222222]/60 backdrop-blur-xl border border-white/10 shadow-2xl py-2 sm:py-3 rounded-full"
            : "bg-transparent border border-transparent py-2 sm:py-3 rounded-full"
        }`}
      >
        <nav className="flex items-center justify-center gap-6 sm:gap-12 px-6 sm:px-8">
          <Link
            href="#work"
            className="text-xs sm:text-sm font-medium text-[#a3a3a3] hover:text-white transition-colors tracking-widest uppercase"
          >
            Work
          </Link>
          <Link
            href="#about"
            className="text-xs sm:text-sm font-medium text-[#a3a3a3] hover:text-white transition-colors tracking-widest uppercase"
          >
            About
          </Link>
          <Link
            href="#contact"
            className="text-xs sm:text-sm font-medium text-[#a3a3a3] hover:text-white transition-colors tracking-widest uppercase"
          >
            Contact
          </Link>
        </nav>
      </header>
    </>
  );
}
