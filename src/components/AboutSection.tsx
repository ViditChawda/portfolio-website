"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DURATION, EASE, onEnter, revealHeading, withMotion } from "@/lib/motion";

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Trigger image color when in the center of the viewport (all devices)
      ScrollTrigger.create({
        trigger: imageRef.current,
        start: "top 70%", // Becomes colored when the top of the image hits 70% of viewport
        end: "bottom 30%", // Becomes grayscale again when bottom hits 30% of viewport
        onEnter: () => imageRef.current?.classList.remove("grayscale"),
        onLeave: () => imageRef.current?.classList.add("grayscale"),
        onEnterBack: () => imageRef.current?.classList.remove("grayscale"),
        onLeaveBack: () => imageRef.current?.classList.add("grayscale"),
      });
    }, sectionRef);

    const stopMotion = withMotion(sectionRef.current, () => {
      revealHeading(headingRef.current);

      // Photo wipes open from the bottom while the paragraphs step in
      gsap
        .timeline({
          defaults: { ease: EASE, duration: DURATION },
          scrollTrigger: onEnter(contentRef.current, "top 75%"),
        })
        .fromTo(
          ".about-photo",
          { clipPath: "inset(100% 0% 0% 0% round 16px)" },
          { clipPath: "inset(0% 0% 0% 0% round 16px)", duration: 1.1 }
        )
        .fromTo(
          ".about-text > p",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.15 },
          0.2
        );
    });

    return () => {
      stopMotion();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full pt-24 pb-12 sm:pt-32 sm:pb-16 px-8 sm:px-16 lg:px-32 xl:px-48"
    >
      <div className="max-w-[1600px] mx-auto">
        {/* Title */}
        <div ref={headingRef} className="mb-16 flex flex-col items-center text-center">
          <p
            className="text-xs sm:text-sm tracking-[0.4em] uppercase mb-4"
            style={{ color: "#7B7B7B" }}
          >
            Get to Know Me
          </p>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight"
            style={{ color: "#FFFFFF" }}
          >
            About Me
          </h2>
          <div
            className="w-10 h-px mt-6"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(248,248,248,0.3), transparent)",
            }}
          />
        </div>

        <div ref={contentRef} className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Left Side: Details */}
          <div className="about-text order-2 md:order-1 flex flex-col gap-6 text-base sm:text-lg lg:text-xl leading-relaxed text-[#a3a3a3]">
            <p>
              Hello! I&apos;m Vidit Chawda, a passionate software developer dedicated to building exceptional digital experiences. I specialize in bridging the gap between elegant design and robust engineering, ensuring every product is both beautiful and functional.
            </p>
            <p>
              My journey in tech is driven by an endless curiosity. Whether I&apos;m exploring new design trends or optimizing performance bottlenecks, I believe in writing code that not only works flawlessly but also tells a compelling story.
            </p>
          </div>

          {/* Right Side: Image */}
          <div className="order-1 md:order-2 relative w-full max-w-[260px] sm:max-w-xs mx-auto md:ml-auto md:mr-0 group">
            <div className="about-photo relative overflow-hidden rounded-2xl border border-white/5 aspect-[4/5] sm:aspect-[3/4]">
              <Image
                ref={imageRef}
                src="/images/profile.jpeg"
                alt="Vidit Chawda"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-[800ms] ease-in-out cursor-pointer hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority={false}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
