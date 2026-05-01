"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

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
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Title Animation
      gsap.fromTo(titleRef.current, 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1,
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          }
        }
      );

      // 2. Scroll Logic: Track which text block is in the center
      contentBlockRefs.current.forEach((block, index) => {
        if (!block) return;
        ScrollTrigger.create({
          trigger: block,
          start: "top center",
          end: "bottom center",
          onToggle: (self) => {
            if (self.isActive) {
              setActiveIndex(index);
            }
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // 3. Smooth Cross-Fade Animation
  useEffect(() => {
    imageRefs.current.forEach((img, index) => {
      if (!img) return;
      const isActive = index === activeIndex;

      gsap.to(img, {
        opacity: isActive ? 1 : 0,
        scale: isActive ? 1 : 0.95,
        filter: isActive ? "grayscale(0)" : "grayscale(1)",
        duration: 0.8,
        ease: "power2.inOut",
        overwrite: true
      });
    });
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
                  <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#1a1a1a] aspect-[16/10]">
                    <img src={talk.image} alt={talk.title} className="w-full h-full object-cover" />
                  </div>
                </div>

                {/* Text Block */}
                <div 
                  className="transition-all duration-700 pt-8" 
                  style={{ 
                    opacity: activeIndex === index ? 1 : 0.15,
                    transform: `translateX(${activeIndex === index ? '0' : '-10px'})`
                  }}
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
          <div className="hidden lg:flex w-[560px] h-screen items-start justify-end flex-shrink-0 sticky top-0 pt-28">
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
          </div>

        </div>
      </div>
    </section>
  );
}
