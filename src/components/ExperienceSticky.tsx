"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { DURATION, EASE, onEnter, revealHeading, withMotion } from "@/lib/motion";

const experiences = [
  {
    id: "flexxited-engineer",
    role: "Software Engineer",
    company: "Flexxited",
    period: "Jul 2024 – Present",
    location: "Bengaluru / Remote",
    points: [
      "Owned 20+ client products end to end: requirements gathering, system design, database data modelling, serverless architecture and final production delivery.",
      "Managed Firebase backend operations (Firestore, Firebase Auth, Cloud Functions, Cloud Storage), enforcing strict role-based access control (RBAC) and security rules.",
      "Integrated Stripe and Razorpay payment gateways handling recurring subscription billing models and webhook-driven order lifecycle management.",
      "Configured Redis caching layers for high-frequency database read operations to reduce server load and improve API response times.",
      "Integrated Algolia and Typesense search with real-time filtering, multi-attribute sorting and paginated API responses for large product catalogues.",
      "Engineered a real-time chat application with group messaging, lazy-loaded message history and custom shadcn/ui components.",
      "Built multi-channel notification systems: PWA push pipelines with Firebase Cloud Messaging (FCM) plus automated email and SMS delivery via SendGrid, Twilio and Resend.",
      "Automated CI/CD deployment workflows with GitHub Actions across AWS and Firebase App Hosting, with media asset delivery via Cloudinary CDN.",
      "Developed responsive web apps with Next.js, React, TypeScript and Tailwind CSS, using React Query and Zustand for client-side state management.",
    ],
  },
  {
    id: "flexxited-intern",
    role: "Software Engineer Intern",
    company: "Flexxited",
    period: "Sep 2023 – Jun 2024",
    location: "Bengaluru / Remote",
    points: [
      "Developed full-stack features using React, Next.js, TypeScript and Node.js/Express across client projects.",
      "Modelled data with PostgreSQL/Prisma and Firestore; implemented Firebase Authentication.",
      "Improved SEO through metadata optimisation, sitemap generation and semantic HTML; built responsive UIs with Tailwind CSS, Zustand and Redux Toolkit.",
    ],
  },
  {
    id: "dinnch",
    role: "Freelance Software Engineer",
    company: "Dinnch",
    period: "May 2023 – Sep 2023",
    location: "Pune / Remote",
    points: [
      "Designed and deployed a serverless architecture (200+ users) on Next.js, TypeScript and Firebase App Hosting, using Cloud Functions and scheduled cron jobs for background logic and automated workflows.",
      "Architected a Firestore schema powering a custom meal engine letting subscribers select and customise next-day dishes by subscription tier.",
      "Implemented Firebase Authentication with SMS/phone OTP verification; integrated Razorpay multi-tier subscriptions and marketplace orders with webhook-driven access lockouts on plan expiry.",
      "Built transactional email pipelines with Resend, an admin/operations dashboard and a dispatch interface for delivery staff.",
    ],
  },
  {
    id: "kreator",
    role: "Freelance Software Engineer",
    company: "Kreator.ai",
    period: "Jan 2023 – May 2023",
    location: "Remote",
    points: [
      "Built responsive, mobile-first interfaces with Next.js and Tailwind CSS integrated with RESTful APIs (async state, client-side error handling).",
      "Optimised Core Web Vitals via lazy loading, dynamic imports and next/image; added GSAP/Framer Motion micro-interactions and accessibility (semantic HTML, keyboard navigation).",
    ],
  },
];

export default function ExperienceSticky() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const blocksRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    return withMotion(sectionRef.current, () => {
      revealHeading(headingRef.current);

      // Timeline line draws itself as you scroll through the roles
      gsap.fromTo(
        ".timeline-progress",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: timelineRef.current,
            start: "top 70%",
            end: "bottom 70%",
            scrub: 0.5,
          },
        }
      );

      // Each role: the dot pops as the line reaches it, then the details slide in
      blocksRef.current.forEach((block) => {
        if (!block) return;
        gsap
          .timeline({
            defaults: { ease: EASE, duration: DURATION },
            scrollTrigger: onEnter(block, "top 70%"),
          })
          .fromTo(
            block.querySelector(".timeline-dot"),
            { scale: 0 },
            { scale: 1, duration: 0.5, ease: "back.out(2)" }
          )
          .fromTo(
            block.querySelectorAll(".timeline-header, li"),
            { x: 20, opacity: 0 },
            { x: 0, opacity: 1, stagger: 0.05 },
            0.1
          );
      });
    });
  }, []);

  return (
    <section ref={sectionRef} id="experience" className="py-24 px-6 sm:px-16 lg:px-32 xl:px-48 relative border-t border-white/5">
      <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-16 lg:gap-32">
        
        {/* Left Column (Sticky) */}
        <div ref={headingRef} className="lg:w-[30%] flex flex-col items-start h-fit lg:sticky lg:top-32 z-10">
          <p className="text-xs tracking-[0.4em] uppercase mb-4 text-[#7B7B7B]">Career</p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white mb-6">Experience</h2>
          <div className="w-10 h-px bg-white/20" />
        </div>

        {/* Right Column (Scrolls) */}
        <div ref={timelineRef} className="lg:w-[70%] flex flex-col gap-20 border-l border-white/5 pl-8 lg:pl-16 relative">
          <div aria-hidden className="timeline-progress absolute -left-px top-0 h-full w-px bg-white/30 origin-top" />
          {experiences.map((exp, index) => (
            <div 
              key={exp.id} 
              ref={(el) => { blocksRef.current[index] = el }}
              className="relative"
            >
              {/* Timeline dot */}
              <div className="timeline-dot absolute -left-[37px] lg:-left-[69px] top-2 w-3 h-3 bg-[#222] border-2 border-white/30 rounded-full" />
              
              <div className="timeline-header flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-semibold text-white mb-1 tracking-tight">{exp.role}</h3>
                  <p className="text-lg text-[#7B7B7B] font-medium">{exp.company}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium tracking-widest uppercase text-white mb-1">{exp.period}</p>
                  <p className="text-xs font-medium tracking-widest uppercase text-[#7B7B7B]">{exp.location}</p>
                </div>
              </div>

              <ul className="flex flex-col gap-4">
                {exp.points.map((point, i) => (
                  <li key={i} className="text-[#a3a3a3] text-base leading-relaxed pl-5 relative before:content-[''] before:absolute before:left-0 before:top-2.5 before:w-1.5 before:h-1.5 before:bg-white/20 before:rounded-full">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
