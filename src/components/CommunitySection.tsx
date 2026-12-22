"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DURATION, EASE, onEnter, revealHeading, withMotion } from "@/lib/motion";

const talks = [
  {
    id: 1,
    title: "Closing Keynote",
    event: "DevFest 2025",
    org: "Google Developer Group Nagpur",
    description:
      "Concluded the massive DevFest 2025 event with a closing keynote on the future of web technologies, empowering developers, and the importance of building strong open-source communities.",
    date: "2025",
    image: "/images/community/talk-1.png",
  },
  {
    id: 2,
    title: "Opening Keynote",
    event: "Build with AI",
    org: "Google Developers Nagpur",
    description:
      "Delivered the opening keynote setting the stage for an immersive experience into the world of Artificial Intelligence. Discussed the impact of generative AI on developer workflows and the exciting possibilities ahead.",
    date: "2024",
    image: "/images/community/talk-2.png",
  },
  {
    id: 3,
    title: "Vibe Coding with Antigravity",
    event: "Special Session",
    org: "Google Developer Group Nagpur",
    description:
      "An entire deep-dive session demonstrating 'Vibe Coding' with Antigravity. Showcased next-generation AI-assisted development workflows and how to ship production-grade apps faster than ever.",
    date: "2025",
    image: "/images/community/talk-3.png",
  },
  {
    id: 4,
    title: "OOPS in CPP",
    event: "College Event",
    org: "G.H. Raisoni College of Engineering (GHRCE)",
    description:
      "Conducted an interactive session on Object-Oriented Programming (OOP) in C++. Taught core concepts including constructors, types of constructors, and destructors to the junior students.",
    date: "2026",
    image: "/images/community/talk-4.jpg",
  },
];

export default function CommunitySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const contentBlockRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const previousIndex = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Scroll Logic: Track which text block is in the center
      contentBlockRefs.current.forEach((block, index) => {
        if (!block) return;
        ScrollTrigger.create({
          trigger: block,
          start: "top center",
          end: "bottom center",
          // Fill this talk's segment of the progress bar
          onUpdate: (self) => {
            gsap.set(progressRefs.current[index], { scaleX: self.progress });
          },
          onToggle: (self) => {
            if (self.isActive) {
              setActiveIndex(index);
            }
          },
        });
      });
    }, sectionRef);

    const stopMotion = withMotion(sectionRef.current, () => {
      revealHeading(titleRef.current);

      // Small screens: each photo wipes open as it scrolls in
      gsap.utils.toArray<HTMLElement>(".talk-photo").forEach((photo) => {
        gsap
          .timeline({
            defaults: { ease: EASE, duration: DURATION + 0.2 },
            scrollTrigger: onEnter(photo.parentElement),
          })
          .fromTo(
            photo,
            { clipPath: "inset(100% 0% 0% 0% round 16px)" },
            { clipPath: "inset(0% 0% 0% 0% round 16px)" }
          )
          .fromTo(photo.querySelector("img"), { scale: 1.15 }, { scale: 1 }, 0);
      });
    });

    return () => {
      stopMotion();
      ctx.revert();
    };
  }, []);

  // The new photo wipes over the old one, following the scroll direction
  useEffect(() => {
    const previous = previousIndex.current;
    previousIndex.current = activeIndex;
    const incoming = imageRefs.current[activeIndex];
    const outgoing = imageRefs.current[previous];
    if (!incoming) return;

    const photos = imageRefs.current.map((frame) => frame?.querySelector("img") ?? null);
    gsap.killTweensOf([...imageRefs.current, ...photos]);
    gsap.set(imageRefs.current, { autoAlpha: 0, zIndex: 0, clipPath: "inset(0% 0% 0% 0%)" });
    gsap.set(photos, { scale: 1, yPercent: 0 });
    gsap.set(incoming, { autoAlpha: 1, zIndex: 2 });

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !outgoing || previous === activeIndex) return;

    const down = activeIndex > previous;
    const timing = { duration: 0.9, ease: "power3.inOut" };
    gsap.set(outgoing, { autoAlpha: 1, zIndex: 1 });
    gsap.fromTo(
      incoming,
      { clipPath: down ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", ...timing }
    );
    gsap.fromTo(photos[activeIndex], { scale: 1.2 }, { scale: 1, ...timing, duration: 1.2 });
    gsap.to(photos[previous], { yPercent: down ? -12 : 12, ...timing });
  }, [activeIndex]);

  return (
    <section id="community" ref={sectionRef} className="relative w-full">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-16 lg:px-32 xl:px-48">
        
        {/* Section Header */}
        <div ref={titleRef} className="pt-32 pb-10 flex flex-col items-center text-center">
          <p className="text-xs sm:text-sm tracking-[0.4em] uppercase mb-4 text-[#7B7B7B]">Community Work</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white">Talks & Keynotes</h2>
          <div className="w-10 h-px mt-6 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
        </div>

        <div className="relative flex flex-col lg:flex-row lg:items-start">
          {/* Left Column: Scrolling Content */}
          <div className="flex-1 relative lg:pr-20">
            {talks.map((talk, index) => (
              <div
                key={talk.id}
                ref={(el) => { contentBlockRefs.current[index] = el; }}
                className="relative  flex flex-col items-center justify-center py-8 lg:pt-28 border-b"
              >
                {/* Mobile Image */}
                <div className="lg:hidden mb-10">
                  <div className="talk-photo rounded-2xl overflow-hidden border border-white/10 bg-[#1a1a1a] aspect-[16/10]">
                    <img src={talk.image} alt={talk.title} className="w-full h-full object-cover" />
                  </div>
                </div>

                {/* Text Block */}
                <div
                  data-active={activeIndex === index}
                  className="talk-text w-full pt-8"
                >
                  <span className="text-xs tracking-[0.3em] uppercase text-[#7B7B7B] block mb-5">{talk.date} — {talk.org}</span>
                  <h3 className="text-3xl lg:text-4xl font-semibold text-white mb-4">{talk.title}</h3>
                  <p className="text-xl text-[#7B7B7B] mb-6">{talk.event}</p>
                  <p className="text-[#a3a3a3] text-lg leading-relaxed max-w-xl mb-8">{talk.description}</p>
                  <div className="inline-flex items-center gap-2.5 text-xs font-medium tracking-widest uppercase text-[#7B7B7B] border border-white/10 rounded-full px-5 py-2.5">
                    Speaker
                  </div>
                </div>
              </div>
            ))}
            <div className="h-[27vh] hidden lg:block" />
          </div>

          {/* Right Column: Simple Fixed/Sticky Image Container */}
          <div className="hidden lg:flex w-[560px] h-screen flex-col items-end flex-shrink-0 sticky top-0 pt-28">
            <div className="relative w-[500px] h-[400px] overflow-hidden border border-white/10 bg-[#1a1a1a] rounded-xl">
              {talks.map((talk, index) => (
                <div
                  key={talk.id}
                  ref={(el) => { imageRefs.current[index] = el; }}
                  className="absolute inset-0 opacity-0"
                >
                  <img src={talk.image} alt={talk.title} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>

            {/* Progress through the talks */}
            <div aria-hidden className="mt-5 flex w-[500px] gap-2">
              {talks.map((talk, index) => (
                <span key={talk.id} className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/10">
                  <span
                    ref={(el) => { progressRefs.current[index] = el; }}
                    className="block h-full origin-left bg-white/60"
                    style={{ transform: "scaleX(0)" }}
                  />
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
