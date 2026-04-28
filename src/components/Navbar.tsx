"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const CubeLink = ({ href, children }: { href: string; children: React.ReactNode }) => {
  return (
    <Link href={href} className="group relative block [perspective:400px]">
      <div className="relative flex flex-col items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] [transform-style:preserve-3d] group-hover:[transform:rotateX(90deg)]">
        <span className="block text-xs sm:text-sm font-medium text-[#a3a3a3] tracking-widest uppercase [transform:translateZ(10px)]">
          {children}
        </span>
        <span className="absolute inset-0 block text-xs sm:text-sm font-medium text-white tracking-widest uppercase [transform:rotateX(-90deg)_translateZ(10px)]">
          {children}
        </span>
      </div>
    </Link>
  );
};

export default function Navbar() {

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
        className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] transition-all duration-500 ease-out px-2 bg-[#222222]/60 backdrop-blur-xl border border-white/10 shadow-2xl py-2 sm:py-3 rounded-full"
      >
        <nav className="flex items-center justify-center gap-3 sm:gap-8 px-4 sm:px-8">
          <Link
            href="#hero"
            className="text-[10px] sm:text-base font-bold text-white tracking-widest uppercase whitespace-nowrap"
          >
            Design by Vidit
          </Link>
          <div className="w-px h-4 bg-white/20" />
          <CubeLink href="#work">Work</CubeLink>
          <CubeLink href="#about">About</CubeLink>
          <CubeLink href="#contact">Contact</CubeLink>
        </nav>
      </header>
    </>
  );
}
