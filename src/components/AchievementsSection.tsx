"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { DURATION, EASE, onEnter, revealHeading, withMotion } from "@/lib/motion";

const certificates = [
  {
    title: "Smart India Hackathon 2022",
    result: "Winner, August 2022",
    description:
      "Won the Senior Software Edition grand finale of the Government of India's national hackathon. Led frontend development of the winning AICTE website redesign, competing against teams from across the country.",
    image: "/images/achievements/sih-2022-winner.png",
    alt: "Smart India Hackathon 2022 winner certificate awarded to Vidit Chawda",
    width: 751,
    height: 520,
  },
  {
    title: "Android Study Jams",
    result: "Educator, October 2021 – January 2022",
    description:
      "Led Android Study Jams as an educator at G.H. Raisoni College of Engineering, Nagpur, with Google Developer Student Clubs. Received a Certificate of Appreciation from Google Developers.",
    image: "/images/achievements/android-study-jams-educator.png",
    alt: "Google Developers Certificate of Appreciation presented to Vidit Chawda for leading Android Study Jams as Educator",
    width: 800,
    height: 618,
  },
];

const otherAchievements: {
  title: string;
  result: string;
  description: string;
  badge?: string;
}[] = [
  {
    title: "Smart India Hackathon 2023",
    result: "Finalist",
    description:
      "Built a full-stack platform connecting citizens with legal service providers across India using Next.js, Node.js, and MongoDB, with provider verification, ML-based client matching, escrow payments, and case tracking.",
  },
  {
    title: "Google Developer Student Clubs, GHRCE",
    result: "Chapter Lead, 2022–2023",
    description:
      "Elected as chapter lead; organised hackathons, workshops, and events on Google technologies for 500+ students.",
    badge: "/images/achievements/gdsc-lead-badge.png",
  },
];

export default function AchievementsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const certificateRefs = useRef<(HTMLDivElement | null)[]>([]);
  const itemsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return withMotion(sectionRef.current, () => {
      revealHeading(headingRef.current);

      // Each certificate settles flat from a slight backward tilt
      certificateRefs.current.forEach((row) => {
        if (!row) return;
        gsap
          .timeline({
            defaults: { ease: EASE, duration: DURATION },
            scrollTrigger: onEnter(row, "top 75%"),
          })
          .fromTo(
            row.querySelector(".certificate"),
            { rotateX: 18, scale: 0.94, opacity: 0, transformPerspective: 900 },
            { rotateX: 0, scale: 1, opacity: 1, duration: 1.1 }
          )
          .fromTo(
            row.querySelectorAll(".certificate-text > *"),
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.1 },
            0.3
          );
      });

      gsap.fromTo(
        ".achievement-item",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: DURATION,
          ease: EASE,
          stagger: 0.15,
          scrollTrigger: onEnter(itemsRef.current, "top 85%"),
        }
      );
    });
  }, []);

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="relative w-full pt-32 px-6 sm:px-16 lg:px-32 xl:px-48"
    >
      <div className="max-w-[1600px] mx-auto">
        <div ref={headingRef} className="mb-14 flex flex-col items-center text-center">
          <p className="text-xs sm:text-sm tracking-[0.4em] uppercase mb-4 text-[#7B7B7B]">
            Honors & Awards
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white">
            Achievements
          </h2>
          <div className="w-10 h-px mt-6 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
        </div>

        {/* Certificates, alternating sides on large screens */}
        {certificates.map((item, index) => (
          <div
            key={item.title}
            ref={(el) => {
              certificateRefs.current[index] = el;
            }}
            className={`flex flex-col gap-10 lg:gap-16 lg:items-center py-10 border-t border-white/5 ${
              index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
            }`}
          >
            <a
              href={item.image}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open the ${item.title} certificate`}
              className="certificate block w-full lg:w-[55%] flex-shrink-0 rounded-2xl overflow-hidden border border-white/10 hover:border-white/30 transition-colors"
            >
              <Image
                src={item.image}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="w-full h-auto"
              />
            </a>

            <div className="certificate-text flex-1">
              <p className="text-sm font-medium text-[#a3a3a3] mb-3">{item.result}</p>
              <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-4 tracking-tight">
                {item.title}
              </h3>
              <p className="text-[#a3a3a3] text-base leading-relaxed max-w-xl">
                {item.description}
              </p>
            </div>
          </div>
        ))}

        <div ref={itemsRef} className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 py-10 border-y border-white/5">
          {otherAchievements.map((item) => (
            <div key={item.title} className="achievement-item flex items-start gap-5">
              {item.badge && (
                <Image
                  src={item.badge}
                  alt={`${item.result} badge`}
                  width={103}
                  height={103}
                  className="w-20 h-20 rounded-full flex-shrink-0"
                />
              )}
              <div>
                <p className="text-sm font-medium text-[#a3a3a3] mb-3">{item.result}</p>
                <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-[#a3a3a3] text-base leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
