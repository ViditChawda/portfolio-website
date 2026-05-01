"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const funkyFonts = [
  'Impact, fantasy',
  '"Comic Sans MS", cursive',
  '"Brush Script MT", cursive',
  'Papyrus, fantasy',
  'Copperplate, fantasy',
  '"Courier New", monospace',
  'Rockwell, serif',
  'Blippo, fantasy',
  'Stencil Std, fantasy',
  'Marker Felt, fantasy',
  'Trattatello, fantasy'
];

const AntiGravityLetter = ({ children }: { children: string }) => {
  const letterRef = useRef<HTMLSpanElement>(null);
  const cloneRef = useRef<HTMLSpanElement | null>(null);

  const handleMouseEnter = () => {
    if (children === " ") return;

    const letter = letterRef.current;
    if (!letter) return;

    const rect = letter.getBoundingClientRect();
    
    // Create clone
    const clone = document.createElement('span');
    clone.innerText = children;
    clone.style.position = 'fixed';
    clone.style.left = `${rect.left}px`;
    clone.style.top = `${rect.top}px`;
    clone.style.fontSize = window.getComputedStyle(letter).fontSize;
    clone.style.fontWeight = window.getComputedStyle(letter).fontWeight;
    clone.style.lineHeight = window.getComputedStyle(letter).lineHeight;
    // Don't set a random color, it will inherit/default to white as needed, or we explicitly copy original color
    clone.style.color = window.getComputedStyle(letter).color;
    clone.style.pointerEvents = 'none';
    clone.style.zIndex = '100';
    clone.style.display = 'inline-block';
    clone.style.fontFamily = funkyFonts[Math.floor(Math.random() * funkyFonts.length)];
    
    // Add a slight pop effect
    clone.style.transform = `scale(1.15) rotate(${(Math.random() - 0.5) * 15}deg)`;
    clone.style.transition = "all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
    clone.style.transformOrigin = "center center";

    document.body.appendChild(clone);
    cloneRef.current = clone;

    // Hide original letter
    letter.style.opacity = '0';
  };

  const handleMouseLeave = () => {
    const letter = letterRef.current;
    const clone = cloneRef.current;
    
    if (clone) {
      // Small exit animation before removing
      clone.style.transform = "scale(1) rotate(0deg)";
      clone.style.opacity = "0";
      setTimeout(() => {
        clone.remove();
      }, 200);
      cloneRef.current = null;
    }
    if (letter) {
      letter.style.opacity = '1';
    }
  };

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (cloneRef.current) cloneRef.current.remove();
    };
  }, []);

  return (
    <span 
      ref={letterRef} 
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="inline-block cursor-crosshair transition-opacity duration-200"
    >
      {children}
    </span>
  );
};

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const splashRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Set initial states for static content
      tl.set([nameRef.current, subtextRef.current], { opacity: 0 });

      // Splash screen blob moves from bottom center and settles at top center as a navbar glow
      tl.fromTo(splashRef.current, {
        top: "120%",
        left: "50%",
        xPercent: -50,
        yPercent: -50,
        scale: 2.5,
        opacity: 1,
      }, {
        top: "0%",
        left: "50%",
        xPercent: -50,
        yPercent: -50,
        scale: 1,
        opacity: 0.15,
        duration: 2.5,
        ease: "power3.inOut",
      }, 0);

      // Fade in all static content smoothly
      tl.to([nameRef.current, subtextRef.current], {
        opacity: 1,
        duration: 1.5,
        ease: "power2.out",
      }, 0.8);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const nameText = "VIDIT CHAWDA";

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Splash Screen Blob */}
      <div
        ref={splashRef}
        className="absolute z-40 pointer-events-none rounded-full"
        style={{
          width: "1200px",
          height: "1200px",
          background: "radial-gradient(circle at center, #ffffff 0%, #888888 25%, transparent 60%)",
          opacity: 0,
          top: "120%",
          left: "50%",
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full flex flex-col justify-end min-h-[100svh] pt-32 sm:pt-[15vh] pb-24 sm:pb-12">
        
        {/* Top Left Content */}
        <div className="w-full flex justify-start mb-4 sm:mb-12 px-6 sm:px-12 lg:px-20">
          <div className="flex flex-col items-start max-w-[280px] sm:max-w-[460px]">
            <p
              ref={subtextRef}
              className="text-[1.1rem] sm:text-2xl leading-relaxed sm:leading-relaxed text-left"
              style={{ color: "#a3a3a3", fontWeight: 400 }}
            >
              Software Engineer specializing in building scalable architectures and premium digital experiences.
            </p>
          </div>
        </div>

        {/* Bottom Massive Heading */}
        <div className="flex flex-col items-start w-full relative px-6 sm:px-0 pb-2 sm:pb-6">
          <h1
            ref={nameRef}
            className="font-medium leading-none select-none text-left sm:whitespace-nowrap sm:w-full sm:text-center"
            style={{
              fontSize: "clamp(5rem, 14.5vw, 30rem)",
              color: "#FFFFFF",
              letterSpacing: "-0.02em",
              marginLeft: "-0.02em" 
            }}
          >
            <span className="block sm:inline">
              {"Vidit".split("").map((l, i) => <AntiGravityLetter key={`v-${i}`}>{l}</AntiGravityLetter>)}
            </span>
            <span className="hidden sm:inline"> </span>
            <span className="block sm:inline">
              {"Chawda".split("").map((l, i) => <AntiGravityLetter key={`c-${i}`}>{l}</AntiGravityLetter>)}
            </span>
          </h1>

          {/* Squiggly line below (Mobile Only) */}
          <div className="mt-4 sm:mt-8 w-[200px] block sm:hidden">
            <svg viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto text-white opacity-90">
              <path d="M5 25 C 40 50, 70 5, 100 25 T 200 15 T 300 30 T 390 10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>


    </section>
  );
}
