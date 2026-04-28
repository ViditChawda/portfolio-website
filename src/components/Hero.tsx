"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";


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
      style={{ background: "#222222" }}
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
      <div className="relative z-10 w-full flex flex-col justify-end min-h-[100svh] pt-32 sm:pt-[15vh] pb-8 sm:pb-12">
        
        {/* Top Left Content */}
        <div className="w-full flex justify-start mb-4 sm:mb-12 px-6 sm:px-12 lg:px-12">
          <div className="flex flex-col items-start max-w-[280px] sm:max-w-[440px]">
            <p
              ref={subtextRef}
              className="text-[1.1rem] sm:text-2xl leading-relaxed sm:leading-relaxed text-left"
              style={{ color: "#a3a3a3", fontFamily: "'Google Sans', 'Product Sans', sans-serif", fontWeight: 400 }}
            >
              Howdy! Meet your trusted development partner, crafting clean and intuitive digital experiences.
            </p>
          </div>
        </div>

        {/* Bottom Massive Heading */}
        <div className="flex flex-col items-start w-full relative px-6 sm:px-0 overflow-hidden">
          <h1
            ref={nameRef}
            className="font-medium leading-[0.85] sm:leading-[0.8] select-none text-left sm:whitespace-nowrap sm:w-full sm:text-center"
            style={{
              fontFamily: "'Google Sans', 'Product Sans', sans-serif",
              fontSize: "clamp(5rem, 16vw, 30rem)",
              color: "#FFFFFF",
              letterSpacing: "-0.01em",
              marginLeft: "-0.01em" 
            }}
          >
            <span className="block sm:inline">Vidit</span>
            <span className="hidden sm:inline"> </span>
            <span className="block sm:inline">Chawda</span>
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
