"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DURATION, EASE, onEnter, revealHeading, withMotion } from "@/lib/motion";

interface Project {
  title: string;
  description: string;
  tags: string[];
  image?: string;
  link?: string;
}

const projects: Project[] = [
  {
    title: "DocChat",
    description:
      "A RAG application for chatting with PDFs, Word, and text files. Every answer is built only from the user's own documents, with numbered citations that open the exact passage and highlight it on the original PDF page. Combines pgvector semantic search with keyword search, streams answers from an LLM on Groq, and declines to answer when nothing relevant is found. Containerised with Docker and deployed on AWS EC2.",
    tags: ["RAG", "LLM", "Next.js", "TypeScript", "Express", "PostgreSQL", "pgvector", "Prisma", "Docker", "AWS EC2", "DevOps"],
    image: "/images/chat-with-documents.png",
    link: "https://184-197-46-203.sslip.io",
  },
  {
    title: "Ops-Update (Jet ICU)",
    description:
      "An aviation operations platform for air ambulance and charter workflows, covering trips, aircraft, crew schedules, leave, leads, alerts, tasks, and in-app messaging. Features role-based access that gates modules and actions by permission, a month/week/day trips calendar with inline status updates, med-crew availability rules, printable PDF reports, and push notifications.",
    tags: ["Next.js", "TypeScript", "Firebase", "Firebase Auth", "Firestore", "Typesense"],
    link: "https://ops-update.com",
  },
  {
    title: "TrackMyCare.com",
    description:
      "A secure healthcare platform that centralises all medical reports from various clinics and hospitals in one place. Patients can manage, store, and share specific reports with doctors in just a few clicks — with Algolia powering instant search across records, Cloudinary for medical image delivery, SendGrid for email notifications, and Firebase Authentication for industry-standard security.",
    tags: ["Next.js", "React", "TypeScript", "Firebase", "Firebase Auth", "Stripe", "Cloudinary", "Algolia", "SendGrid", "Tailwind CSS"],
    image: "/images/trackmycare.png",
    link: "https://trackmycare.com",
  },
  {
    title: "Medione.io",
    description:
      "A comprehensive e-commerce health platform covering hair fall, weight loss, and skincare. Engineered with four distinct role-based modules (Customer, Admin, Doctor, Pharmacist) and a dedicated landing page. Features include a full product catalogue, Stripe payment integration, real-time admin dashboards, a prescription reader that extracts text from uploads using Vertex AI (Gemini), and strict Firebase Security Rules for fine-grained data access.",
    tags: ["TypeScript", "Typesense", "Firestore", "Firebase Auth", "Stripe", "SendGrid", "Cloudinary", "LLM", "Vertex AI"],
    image: "/images/medione.png",
    link: "https://medione.io",
  },
  {
    title: "Sportqo.com",
    description:
      "A robust sports events platform built for the Slovakian market, featuring dedicated modules for Partners, Customers, and comprehensive Admin oversight. Engineered the 'QO Pass'—a Stripe-powered subscription system with automated webhook handling and Firebase Cloud Functions to grant members exclusive access and automated discounts.",
    tags: ["TypeScript", "React", "Firebase", "Stripe", "Firestore"],
    image: "/images/sportqo.png",
    link: "https://sportqo.com",
  },
  {
    title: "Premkaksh.in",
    description:
      "A premium couples date-booking platform offering customisable occasion packages and real-time slot availability managed via Firestore. Built with fluid GSAP UI animations, highly optimized media delivery via Cloudinary, and secure payment processing through Razorpay.",
    tags: ["React", "Firestore", "Tailwind CSS", "GSAP", "Cloudinary", "Razorpay", "Resend"],
    image: "/images/premkaksh.png",
    link: "https://premkaksh.in",
  },
  {
    title: "TheRecipeGenie.com",
    description:
      "An AI-powered culinary application that generates custom recipes and companion AI images based on users' on-hand ingredients. Features a highly polished, accessible UI built with shadcn/ui and a multi-tier Stripe subscription model (monthly/yearly) for premium access.",
    tags: ["TypeScript", "Tailwind CSS", "shadcn/ui", "Stripe", "LLM", "AI Generation"],
    image: "/images/recipe-genie.png",
    link: "https://therecipegenie.com",
  },
  {
    title: "GDGNagpur.in",
    description:
      "The official event platform for Google Developers Group Nagpur — a community-driven initiative launched in 2019. Built to showcase and manage all events conducted by GDG Nagpur, with a dynamic content pipeline powered by Firebase and optimized media delivery via Cloudinary CDN.",
    tags: ["Next.js", "Firebase", "Firestore", "Cloudinary", "TypeScript"],
    image: "/images/gdgnagpur.png",
    link: "https://gdgnagpur.in",
  },
  {
    title: "HackNagpur 2.0",
    description:
      "Landing page and registration platform for HackNagpur 2.0 — Central India's largest community-led hackathon, bringing together 200+ curated developers for 24 hours of innovation. Features a live countdown timer, registration flow, sponsor showcase, and prize details, all backed by Firebase and served with Cloudinary CDN.",
    tags: ["Next.js", "Tailwind CSS", "Firebase", "Cloudinary"],
    image: "/images/hacknagpur.png",
  },
  {
    title: "URL Shortener",
    description:
      "A personal practice project exploring backend systems and cloud infrastructure. Built a production-grade URL shortener with AWS RDS (PostgreSQL) as the primary database, Redis for high-performance caching of frequently accessed short links, and deployed on an AWS EC2 instance — demonstrating real-world knowledge of distributed systems and caching strategies.",
    tags: ["AWS EC2", "AWS RDS", "Redis", "PostgreSQL", "DevOps", "Vercel"],
    image: "/images/url-shortener.png",
    link: "https://url-shortner-blond-nine.vercel.app/",
  },
];

const FEATURED_COUNT = 4;

// Deduplicated & sorted list of all tags across all projects
const allTags = ["All", ...Array.from(new Set(projects.flatMap((p) => p.tags))).sort()];

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const projectRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [showAll, setShowAll] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");

  // Filtered project list based on active tag
  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((p) => p.tags.includes(activeFilter));
  }, [activeFilter]);

  // Visible projects based on showAll state
  const visibleProjects = useMemo(() => {
    if (showAll || activeFilter !== "All") return filteredProjects;
    return filteredProjects.slice(0, FEATURED_COUNT);
  }, [filteredProjects, showAll, activeFilter]);

  const hasMore = activeFilter === "All" && filteredProjects.length > FEATURED_COUNT;

  useEffect(() => {
    return withMotion(sectionRef.current, () => revealHeading(titleRef.current));
  }, []);

  // Re-register scroll triggers whenever visible projects change
  useEffect(() => {
    const triggers: ScrollTrigger[] = [];

    // Screenshot wipes in from the right while the details slide in to meet it
    const stopMotion = withMotion(sectionRef.current, () => {
      projectRefs.current.forEach((row) => {
        if (!row) return;
        gsap
          .timeline({
            defaults: { ease: EASE, duration: DURATION },
            scrollTrigger: onEnter(row),
          })
          .fromTo(
            row.querySelector(".project-frame"),
            { clipPath: "inset(0% 0% 0% 100% round 16px)" },
            { clipPath: "inset(0% 0% 0% 0% round 16px)", duration: 1 }
          )
          .fromTo(
            row.querySelector(".project-details"),
            { x: -20, opacity: 0 },
            { x: 0, opacity: 1 },
            0.1
          );
      });
    });

    // Small delay to let the DOM settle before measuring positions
    const timeout = setTimeout(() => {
      projectRefs.current.forEach((ref) => {
        if (!ref) return;
        const imageElement = ref.querySelector(".project-image");
        if (imageElement) {
          const trigger = ScrollTrigger.create({
            trigger: ref,
            start: "top 65%",
            end: "bottom 35%",
            onEnter: () => imageElement.classList.remove("grayscale"),
            onLeave: () => imageElement.classList.add("grayscale"),
            onEnterBack: () => imageElement.classList.remove("grayscale"),
            onLeaveBack: () => imageElement.classList.add("grayscale"),
          });
          triggers.push(trigger);
        }
      });

      // Refresh ALL ScrollTriggers so other sections (e.g. CommunitySection)
      // recalculate their scroll positions after the page height changed
      ScrollTrigger.refresh();
    }, 50);

    return () => {
      clearTimeout(timeout);
      stopMotion();
      triggers.forEach((t) => t.kill());
    };
  }, [visibleProjects]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative w-full px-6 sm:px-16 lg:px-32 xl:px-48"
    >
      <div className="max-w-[1600px] mx-auto">
        {/* Title */}
        <div ref={titleRef} className="mb-10 flex flex-col items-center text-center">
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

        {/* Tag Filter Bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-14">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => {
                setActiveFilter(tag);
                setShowAll(false);
              }}
              className={`text-xs font-medium px-4 py-2 rounded-full border transition-all duration-300 cursor-pointer ${
                activeFilter === tag
                  ? "border-white/40 bg-white/10 text-white"
                  : "border-white/10 bg-transparent text-[#7B7B7B] hover:border-white/25 hover:text-[#a3a3a3]"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Projects List */}
        <div className="flex flex-col w-full">
          {visibleProjects.length === 0 ? (
            <p className="text-center text-[#7B7B7B] py-16">No projects match this filter.</p>
          ) : (
            visibleProjects.map((project, index) => (
              <div
                key={project.title}
                ref={(el) => {
                  projectRefs.current[index] = el;
                }}
                className="py-10 border-t border-white/5 last:border-b flex flex-col-reverse lg:flex-row gap-10 lg:gap-0 items-start lg:items-center justify-between group"
              >
                {/* Left Side: Details & Tags */}
                <div className="project-details flex-1 lg:pr-16 flex flex-col items-start text-left w-full">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-4 tracking-tight">
                      {project.title}
                    </h3>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          onClick={() => {
                            setActiveFilter(tag);
                            setShowAll(false);
                          }}
                          className={`text-xs font-medium px-3 py-1.5 rounded-full border cursor-pointer transition-all duration-200 ${
                            activeFilter === tag
                              ? "border-white/40 bg-white/10 text-white"
                              : "border-white/10 bg-[#2a2a2a]/30 text-[#a3a3a3] hover:border-white/25 hover:text-white"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <p className="text-[#a3a3a3] text-base leading-relaxed mb-8 max-w-2xl">
                      {project.description}
                    </p>
                  </div>

                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold tracking-widest uppercase text-white hover:text-[#a3a3a3] transition-colors"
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
                  )}
                </div>

                {/* Right Side: Image */}
                <div className="project-frame relative rounded-2xl w-full lg:w-[420px] xl:w-[520px] aspect-[16/10] lg:aspect-[16/9] overflow-hidden border border-white/5 bg-[#1a1a1a] flex-shrink-0">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 480px"
                      className="project-image object-cover grayscale hover:grayscale-0 transition-all duration-[800ms] ease-in-out cursor-pointer hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center p-8 text-center text-2xl sm:text-3xl font-semibold tracking-tight text-[#a3a3a3]">
                      {project.title}
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* View More / View Less Button */}
        {hasMore && (
          <div className="flex justify-center mt-12 mb-4">
            <button
              onClick={() => setShowAll((prev) => !prev)}
              className="group inline-flex items-center gap-3 text-sm font-semibold tracking-widest uppercase text-[#7B7B7B] border border-white/10 rounded-full px-8 py-3.5 hover:border-white/30 hover:text-white transition-all duration-300"
            >
              {showAll ? "View Less" : `View More (${filteredProjects.length - FEATURED_COUNT} more)`}
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`transition-transform duration-300 ${showAll ? "rotate-180" : "group-hover:translate-y-0.5"}`}
              >
                <path d="M12 5v14"></path>
                <path d="M5 12l7 7 7-7"></path>
              </svg>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
