"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Project {
  title: string;
  description: string;
  tags: string[];
  image: string;
  link: string;
}

const projects: Project[] = [
  {
    title: "Medione.io",
    description:
      "A comprehensive e-commerce health platform covering hair fall, weight loss, and skincare. Engineered with four distinct role-based modules (Customer, Admin, Doctor, Pharmacist) and a dedicated landing page. Features include a full product catalogue, Stripe payment integration, real-time admin dashboards, and strict Firebase Security Rules for fine-grained data access.",
    tags: ["TypeScript", "Typesense", "Firestore", "Firebase Auth", "Stripe", "SendGrid"],
    image: "/images/medione.png",
    link: "https://medione.io",
  },
  {
    title: "Premkaksh.in",
    description:
      "A premium couples date-booking platform offering customisable occasion packages and real-time slot availability managed via Firestore. Built with fluid GSAP UI animations, highly optimized media delivery via Cloudinary, and secure payment processing through Razorpay.",
    tags: ["Firestore", "Tailwind CSS", "GSAP", "Cloudinary", "Razorpay"],
    image: "/images/premkaksh.png",
    link: "https://premkaksh.in",
  },
  {
    title: "Sportqo.com",
    description:
      "A robust sports events platform built for the Slovakian market, featuring dedicated modules for Partners, Customers, and comprehensive Admin oversight. Engineered the 'QO Pass'—a Stripe-powered subscription system with automated webhook handling and Firebase Cloud Functions to grant members exclusive access and automated discounts.",
    tags: ["TypeScript", "React.js", "Firebase", "Stripe", "Firestore"],
    image: "/images/sportqo.png",
    link: "https://sportqo.com",
  },
  {
    title: "TheRecipeGenie.com",
    description:
      "An AI-powered culinary application that generates custom recipes and companion AI images based on users' on-hand ingredients. Features a highly polished, accessible UI built with shadcn/ui and a multi-tier Stripe subscription model (monthly/yearly) for premium access.",
    tags: ["TypeScript", "Tailwind CSS", "shadcn/ui", "Stripe", "AI Generation"],
    image: "/images/recipe-genie.png",
    link: "https://therecipegenie.com",
  },
];

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const projectRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Scroll-triggered colorization for each project image
      projectRefs.current.forEach((ref) => {
        if (!ref) return;
        const imageElement = ref.querySelector(".project-image");
        if (imageElement) {
          ScrollTrigger.create({
            trigger: ref,
            start: "top 65%", // Image becomes colored when container hits 65% of viewport
            end: "bottom 35%", // Becomes grayscale again when bottom hits 35%
            onEnter: () => imageElement.classList.remove("grayscale"),
            onLeave: () => imageElement.classList.add("grayscale"),
            onEnterBack: () => imageElement.classList.remove("grayscale"),
            onLeaveBack: () => imageElement.classList.add("grayscale"),
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative w-full px-6 sm:px-16 lg:px-32 xl:px-48"
    >
      <div className="max-w-[1600px] mx-auto">
        {/* Title */}
        <div ref={titleRef} className="mb-14 flex flex-col items-center text-center">
          <p
            className="text-xs sm:text-sm tracking-[0.4em] uppercase mb-4"
            style={{ color: "#7B7B7B", fontFamily: "var(--font-sans)" }}
          >
            Selected Works
          </p>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight"
            style={{ color: "#FFFFFF", fontFamily: "var(--font-sans)" }}
          >
            Featured Projects
          </h2>
          <div
            className="w-10 h-px mt-6"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(248,248,248,0.3), transparent)",
            }}
          />
        </div>

        {/* Projects List */}
        <div className="flex flex-col w-full mt-10">
          {projects.map((project, index) => (
            <div
              key={project.title}
              ref={(el) => {
                projectRefs.current[index] = el;
              }}
              className="py-10 border-t border-white/5 last:border-b flex flex-col lg:flex-row items-start lg:items-stretch justify-between group"
            >
              {/* Left Side: Details & Tags */}
              <div className="flex-1 lg:pr-16 flex flex-col items-start text-left w-full justify-between py-2">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-4 tracking-tight">
                    {project.title}
                  </h3>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-medium px-3 py-1.5 rounded-full border border-white/10 bg-[#2a2a2a]/30 text-[#a3a3a3]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="text-[#a3a3a3] text-base leading-relaxed mb-8 max-w-2xl">
                    {project.description}
                  </p>
                </div>

                <a
                  href={project.link}
                  className="inline-flex items-center gap-2 text-sm font-semibold tracking-widest uppercase text-white hover:text-[#a3a3a3] transition-colors mt-auto"
                >
                  View Project
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  >
                    <path d="M5 12h14"></path>
                    <path d="M12 5l7 7-7 7"></path>
                  </svg>
                </a>
              </div>

              {/* Right Side: Image */}
              <div className="relative rounded-2xl w-full lg:w-[420px] xl:w-[520px] aspect-[16/10] lg:aspect-[4/3] overflow-hidden border border-white/5 bg-[#1a1a1a] flex-shrink-0 mt-10 lg:mt-0">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="project-image object-cover grayscale hover:grayscale-0 transition-all duration-[800ms] ease-in-out cursor-pointer hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
