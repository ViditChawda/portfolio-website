"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DURATION, EASE, onEnter, revealHeading, withMotion } from "@/lib/motion";

interface Project {
  title: string;
  description: string;
  tags: string[];
  image: string;
  width: number;
  height: number;
  color: string; // card background, a dark tint of the project's own brand colour
  link?: string;
}

const projects: Project[] = [
  {
    title: "DocChat",
    description:
      "A RAG application for chatting with PDFs, Word, and text files. Every answer is built only from the user's own documents, with numbered citations that open the exact passage and highlight it on the original PDF page. Combines pgvector semantic search with keyword search, streams answers from an LLM on Groq, and declines to answer when nothing relevant is found. Containerised with Docker and deployed on AWS EC2.",
    tags: ["RAG", "LLM", "Next.js", "TypeScript", "Express", "PostgreSQL", "pgvector", "Prisma", "Docker", "AWS EC2", "DevOps"],
    image: "/images/chat-with-documents.png",
    width: 1600,
    height: 900,
    color: "#25324D",
    link: "https://184-197-46-203.sslip.io",
  },
  {
    title: "Ops-Update (Jet ICU)",
    description:
      "An aviation operations platform for air ambulance and charter workflows, covering trips, aircraft, crew schedules, leave, leads, alerts, tasks, and in-app messaging. Features role-based access that gates modules and actions by permission, a month/week/day trips calendar with inline status updates, med-crew availability rules, printable PDF reports, and push notifications.",
    tags: ["Next.js", "TypeScript", "Firebase", "Firebase Auth", "Firestore", "Typesense"],
    image: "/images/ops-update.svg",
    width: 1024,
    height: 580,
    color: "#17364D",
    link: "https://ops-update.com",
  },
  {
    title: "TrackMyCare.com",
    description:
      "A secure healthcare platform that centralises all medical reports from various clinics and hospitals in one place. Patients can manage, store, and share specific reports with doctors in just a few clicks — with Algolia powering instant search across records, Cloudinary for medical image delivery, SendGrid for email notifications, and Firebase Authentication for industry-standard security.",
    tags: ["Next.js", "React", "TypeScript", "Firebase", "Firebase Auth", "Stripe", "Cloudinary", "Algolia", "SendGrid", "Tailwind CSS"],
    image: "/images/trackmycare.png",
    width: 1024,
    height: 470,
    color: "#0C4442",
    link: "https://trackmycare.com",
  },
  {
    title: "Medione.io",
    description:
      "A comprehensive e-commerce health platform covering hair fall, weight loss, and skincare. Engineered with four distinct role-based modules (Customer, Admin, Doctor, Pharmacist) and a dedicated landing page. Features include a full product catalogue, Stripe payment integration, real-time admin dashboards, a prescription reader that extracts text from uploads using Vertex AI (Gemini), and strict Firebase Security Rules for fine-grained data access.",
    tags: ["TypeScript", "Typesense", "Firestore", "Firebase Auth", "Stripe", "SendGrid", "Cloudinary", "LLM", "Vertex AI"],
    image: "/images/medione.png",
    width: 1024,
    height: 470,
    color: "#3D1F4F",
    link: "https://medione.io",
  },
  {
    title: "Sportqo.com",
    description:
      "A robust sports events platform built for the Slovakian market, featuring dedicated modules for Partners, Customers, and comprehensive Admin oversight. Engineered the 'QO Pass'—a Stripe-powered subscription system with automated webhook handling and Firebase Cloud Functions to grant members exclusive access and automated discounts.",
    tags: ["TypeScript", "React", "Firebase", "Stripe", "Firestore"],
    image: "/images/sportqo.png",
    width: 1024,
    height: 663,
    color: "#2C3F31",
    link: "https://sportqo.com",
  },
  {
    title: "Premkaksh.in",
    description:
      "A premium couples date-booking platform offering customisable occasion packages and real-time slot availability managed via Firestore. Built with fluid GSAP UI animations, highly optimized media delivery via Cloudinary, and secure payment processing through Razorpay.",
    tags: ["React", "Firestore", "Tailwind CSS", "GSAP", "Cloudinary", "Razorpay", "Resend"],
    image: "/images/premkaksh.png",
    width: 1024,
    height: 468,
    color: "#4C1C22",
    link: "https://premkaksh.in",
  },
  {
    title: "TheRecipeGenie.com",
    description:
      "An AI-powered culinary application that generates custom recipes and companion AI images based on users' on-hand ingredients. Features a highly polished, accessible UI built with shadcn/ui and a multi-tier Stripe subscription model (monthly/yearly) for premium access.",
    tags: ["TypeScript", "Tailwind CSS", "shadcn/ui", "Stripe", "LLM", "AI Generation"],
    image: "/images/recipe-genie.png",
    width: 1024,
    height: 663,
    color: "#2E2F66",
    link: "https://therecipegenie.com",
  },
  {
    title: "GDGNagpur.in",
    description:
      "The official event platform for Google Developers Group Nagpur — a community-driven initiative launched in 2019. Built to showcase and manage all events conducted by GDG Nagpur, with a dynamic content pipeline powered by Firebase and optimized media delivery via Cloudinary CDN.",
    tags: ["Next.js", "Firebase", "Firestore", "Cloudinary", "TypeScript"],
    image: "/images/gdgnagpur.png",
    width: 1024,
    height: 472,
    color: "#4A3C27",
    link: "https://gdgnagpur.in",
  },
  {
    title: "HackNagpur 2.0",
    description:
      "Landing page and registration platform for HackNagpur 2.0 — Central India's largest community-led hackathon, bringing together 200+ curated developers for 24 hours of innovation. Features a live countdown timer, registration flow, sponsor showcase, and prize details, all backed by Firebase and served with Cloudinary CDN.",
    tags: ["Next.js", "Tailwind CSS", "Firebase", "Cloudinary"],
    image: "/images/hacknagpur.png",
    width: 1024,
    height: 474,
    color: "#143F2F",
  },
  {
    title: "URL Shortener",
    description:
      "A personal practice project exploring backend systems and cloud infrastructure. Built a production-grade URL shortener with AWS RDS (PostgreSQL) as the primary database, Redis for high-performance caching of frequently accessed short links, and deployed on an AWS EC2 instance — demonstrating real-world knowledge of distributed systems and caching strategies.",
    tags: ["AWS EC2", "AWS RDS", "Redis", "PostgreSQL", "DevOps", "Vercel"],
    image: "/images/url-shortener.png",
    width: 1024,
    height: 466,
    color: "#333B47",
    link: "https://url-shortner-blond-nine.vercel.app/",
  },
];

const FEATURED_COUNT = 4;

// Tags sorted by how many projects use them; the filter bar starts with the main ones
const tagCounts = projects
  .flatMap((p) => p.tags)
  .reduce((counts, tag) => counts.set(tag, (counts.get(tag) ?? 0) + 1), new Map<string, number>());
const HIGHLIGHTED_TAGS = ["RAG", "LLM", "DevOps"];
const allTags = [...tagCounts.keys()].sort(
  (a, b) => tagCounts.get(b)! - tagCounts.get(a)! || a.localeCompare(b)
);
const mainTags = [
  ...HIGHLIGHTED_TAGS,
  ...allTags.filter((tag) => !HIGHLIGHTED_TAGS.includes(tag)).slice(0, 7),
];
const otherTags = allTags.filter((tag) => !mainTags.includes(tag));

// Cards pin and stack only where a whole card fits on screen
const STACK_QUERY =
  "(min-width: 1024px) and (min-height: 720px) and (prefers-reduced-motion: no-preference)";

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const projectRefs = useRef<(HTMLDivElement | null)[]>([]);
  const returnToTop = useRef(false); // scroll back to the section once a shorter list has rendered
  const [showAll, setShowAll] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [showAllTags, setShowAllTags] = useState(false);

  const filterTags = [
    "All",
    ...mainTags,
    ...(showAllTags
      ? otherTags
      : otherTags.filter((tag) => tag === activeFilter)),
  ];

  const selectFilter = (tag: string) => {
    setActiveFilter(tag);
    setShowAll(false);
  };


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

  // Rebuild card animations whenever the visible projects change
  useEffect(() => {
    const cards = projectRefs.current.filter((card) => card !== null);

    const stopMotion = withMotion(sectionRef.current, () => {
      cards.forEach((card) => {
        gsap
          .timeline({
            defaults: { ease: EASE, duration: DURATION },
            scrollTrigger: onEnter(card, "top 75%"),
          })
          .fromTo(
            card.querySelector(".project-frame"),
            { x: 80, rotate: 4, opacity: 0 },
            { x: 0, rotate: 0, opacity: 1, duration: 1.1 }
          )
          .fromTo(
            card.querySelectorAll(".project-details > *"),
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.08 },
            0.1
          );
      });
    });

    // Stacked deck: a pinned card shrinks and dims as the next one slides over it
    const stack = gsap.matchMedia();
    stack.add(STACK_QUERY, () => {
      cards.slice(0, -1).forEach((card, index) => {
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: cards[index + 1],
              // the moment the next card touches the bottom of this pinned one
              start: () => `top ${parseFloat(getComputedStyle(card).top) + card.offsetHeight}px`,
              end: "top 120px",
              scrub: true,
            },
          })
          .to(card.querySelector(".project-card"), { scale: 0.93 }, 0)
          .to(card.querySelector(".project-shade"), { opacity: 0.6 }, 0);
      });
    });

    // Screenshot tilts gently towards the pointer
    const tilt = gsap.matchMedia();
    tilt.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const cleanups = cards.map((card) => {
        const shot = card.querySelector(".project-shot");
        gsap.set(shot, { transformPerspective: 1000 });
        const rotateX = gsap.quickTo(shot, "rotationX", { duration: 0.6, ease: EASE });
        const rotateY = gsap.quickTo(shot, "rotationY", { duration: 0.6, ease: EASE });
        const move = (event: PointerEvent) => {
          const box = card.getBoundingClientRect();
          rotateY(((event.clientX - box.left) / box.width - 0.5) * 10);
          rotateX((0.5 - (event.clientY - box.top) / box.height) * 8);
        };
        const leave = () => {
          rotateX(0);
          rotateY(0);
        };
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerleave", leave);
        return () => {
          card.removeEventListener("pointermove", move);
          card.removeEventListener("pointerleave", leave);
        };
      });
      return () => cleanups.forEach((cleanup) => cleanup());
    });

    // The page height changed, so sections below need their positions measured again
    const timeout = setTimeout(() => {
      ScrollTrigger.refresh();
      if (returnToTop.current) {
        returnToTop.current = false;
        sectionRef.current?.scrollIntoView();
      }
    }, 50);

    return () => {
      clearTimeout(timeout);
      tilt.revert();
      stack.revert();
      stopMotion();
    };
  }, [visibleProjects]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative w-full px-4 sm:px-10 lg:px-16 xl:px-28"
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
        <div className="flex flex-wrap justify-center gap-2 mb-14 max-w-4xl mx-auto">
          {filterTags.map((tag) => (
            <button
              key={tag}
              type="button"
              aria-pressed={activeFilter === tag}
              onClick={() => selectFilter(tag)}
              className={`text-xs font-medium px-4 py-2 rounded-full border transition-colors duration-300 cursor-pointer ${
                activeFilter === tag
                  ? "border-white bg-white text-[#222222]"
                  : "border-white/10 text-[#a3a3a3] hover:border-white/30 hover:text-white"
              }`}
            >
              {tag}
            </button>
          ))}
          <button
            type="button"
            aria-expanded={showAllTags}
            onClick={() => setShowAllTags((prev) => !prev)}
            className="text-xs font-medium px-4 py-2 text-[#a3a3a3] hover:text-white underline underline-offset-4 decoration-white/20 transition-colors cursor-pointer"
          >
            {showAllTags ? "Fewer skills" : "More skills"}
          </button>
        </div>

        {/* Project deck */}
        <div className="flex flex-col gap-6 lg:gap-10">
          {visibleProjects.map((project, index) => (
            <div
              key={project.title}
              ref={(el) => {
                projectRefs.current[index] = el;
              }}
              className="project-stack"
              style={{ "--stack-offset": `${Math.min(index, 4) * 10}px` } as React.CSSProperties}
            >
              <article
                className="project-card group relative overflow-hidden rounded-3xl border border-white/10 origin-top flex flex-col-reverse lg:flex-row lg:items-center lg:min-h-[540px]"
                style={{ backgroundColor: project.color }}
              >
                {/* Details */}
                <div className="project-details w-full lg:w-[46%] p-6 sm:p-10 lg:pr-6 flex flex-col items-start">
                  <h3 className="text-3xl sm:text-4xl xl:text-5xl font-semibold text-white mb-5 tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-white/75 text-[15px] leading-relaxed mb-6">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-8">
                    {project.tags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => {
                          returnToTop.current = tag !== activeFilter;
                          selectFilter(tag);
                        }}
                        className="text-xs font-medium px-3 py-1.5 rounded-full bg-white/10 text-white/85 hover:bg-white hover:text-[#222222] transition-colors cursor-pointer"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title}`}
                      className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#222222] hover:bg-white/85 transition-colors"
                    >
                      View project
                      <svg
                        aria-hidden
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      >
                        <path d="M5 12h14"></path>
                        <path d="M12 5l7 7-7 7"></path>
                      </svg>
                    </a>
                  )}
                </div>

                {/* Screenshot, running off the edge of the card */}
                <div className="project-frame w-full lg:w-[60%] pt-6 pl-6 sm:pt-10 sm:pl-10 lg:p-0 lg:-mr-[6%] flex-shrink-0">
                  <div className="project-shot overflow-hidden rounded-l-xl lg:rounded-xl shadow-2xl shadow-black/40">
                    <Image
                      src={project.image}
                      alt={`${project.title} preview`}
                      width={project.width}
                      height={project.height}
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="w-full h-auto"
                    />
                  </div>
                </div>

                {/* Dims the card while the next one covers it */}
                <div aria-hidden className="project-shade absolute inset-0 bg-[#222222] opacity-0 pointer-events-none" />
              </article>
            </div>
          ))}
        </div>

        {/* View More / View Less Button */}
        {hasMore && (
          <div className="flex justify-center mt-12 mb-4">
            <button
              type="button"
              onClick={() => {
                returnToTop.current = showAll;
                setShowAll(!showAll);
              }}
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
