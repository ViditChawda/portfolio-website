"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    id: "flexxited-dev",
    role: "Software Developer",
    company: "Flexxited",
    period: "Jun 2024 – Present",
    location: "Bengaluru, India / Remote",
    points: [
      "Integrated payment gateways (Razorpay and Stripe) across multiple client projects, including recurring subscription billing with webhook-based order lifecycle management.",
      "Built and maintained transactional email and notification pipelines using SendGrid, Twilio, and Resend for production applications.",
      "Implemented Algolia-powered search with filtering, sorting, and pagination for client-facing applications with large product catalogues.",
      "Managed cloud media delivery via Cloudinary CDN and deployed applications on AWS infrastructure.",
      "Set up CI/CD pipelines using GitHub Actions for automated testing and deployment across client projects."
    ]
  },
  {
    id: "flexxited-intern",
    role: "Software Developer Intern",
    company: "Flexxited",
    period: "Oct 2023 – Jun 2024",
    location: "Bengaluru, India / Remote",
    points: [
      "Developed full-stack features across client projects using React, Next.js, TypeScript, and Node.js with Express.js backends.",
      "Handled relational data modelling with PostgreSQL via Prisma ORM and real-time data with Firestore; implemented Firebase Authentication (email/password) for user management.",
      "Contributed to SEO improvements including metadata optimisation, sitemap generation, and semantic HTML structure (H1/H2 hierarchy) across client websites.",
      "Designed responsive UIs with Tailwind CSS; managed client-side state using Zustand and Redux Toolkit."
    ]
  },
  {
    id: "dinnch",
    role: "Freelance Full-Stack Developer",
    company: "Dinnch",
    period: "2024 (6 Sprints)",
    location: "Nagpur, India / Remote",
    points: [
      "Co-designed and led development of Dinnch, a food delivery web app, as the primary developer in a 2-person team — from architecture to production launch.",
      "Implemented real-time search, filtering, sorting, and pagination using Algolia, significantly improving product discovery for end users.",
      "Integrated Razorpay for payment processing including a subscription model for recurring orders; handled webhook events for order lifecycle management.",
      "Built authentication and user management using Firebase Authentication; used Firestore as the primary real-time database for orders and menus.",
      "Delivered the full product across 6 agile sprints, managing scope, sprint planning, and cross-functional collaboration with the co-developer."
    ]
  },
  {
    id: "foodiebee",
    role: "Front-End Developer Intern",
    company: "The Foodie Bee",
    period: "Jun 2023 – Aug 2023",
    location: "Nagpur, India",
    points: [
      "Developed the frontend of a Restaurant Management System using React.js with four distinct portals: Customer, Kitchen, Staff, and Admin.",
      "Used Zustand and React Query for efficient state management, ensuring seamless data flow and user experience across portals.",
      "Collaborated with the backend team to integrate frontend components, conducted testing and debugging, and improved overall UX."
    ]
  }
];

export default function ExperienceAccordion() {
  const [activeId, setActiveId] = useState<string>("flexxited-dev");
  const sectionRef = useRef<HTMLElement>(null);
  const contentRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  useEffect(() => {
    // Scroll animation for title
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".acc-title",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    // Animate accordions open/close
    experiences.forEach((exp) => {
      const el = contentRefs.current[exp.id];
      if (!el) return;

      if (activeId === exp.id) {
        gsap.to(el, { height: "auto", opacity: 1, duration: 0.5, ease: "power2.out", marginTop: 16 });
      } else {
        gsap.to(el, { height: 0, opacity: 0, duration: 0.4, ease: "power2.inOut", marginTop: 0 });
      }
    });
  }, [activeId]);

  return (
    <section ref={sectionRef} className="py-24 px-6 sm:px-16 lg:px-32 xl:px-48 bg-[#111111] border-y border-white/5">
      <div className="max-w-[1200px] mx-auto">
        <div className="acc-title mb-16 text-center">
          <p className="text-xs tracking-[0.4em] uppercase mb-4 text-[#7B7B7B]">Option 1</p>
          <h2 className="text-4xl font-semibold tracking-tight text-white">Experience (Accordion)</h2>
        </div>

        <div className="flex flex-col border-t border-white/10">
          {experiences.map((exp) => {
            const isActive = activeId === exp.id;
            return (
              <div 
                key={exp.id} 
                className="border-b border-white/10 py-6 cursor-pointer group"
                onClick={() => setActiveId(isActive ? "" : exp.id)}
              >
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                  <h3 className={`text-xl sm:text-2xl font-medium transition-colors duration-300 ${isActive ? "text-white" : "text-[#7B7B7B] group-hover:text-[#a3a3a3]"}`}>
                    {exp.role} <span className="font-light mx-2 opacity-50">at</span> {exp.company}
                  </h3>
                  <div className="flex items-center gap-4 text-sm font-medium tracking-widest uppercase text-[#7B7B7B]">
                    <span>{exp.period}</span>
                    <svg
                      width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                      className={`transition-transform duration-500 ${isActive ? "rotate-180 text-white" : ""}`}
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </div>
                </div>

                {/* Expanding Content */}
                <div 
                  ref={(el) => { contentRefs.current[exp.id] = el }}
                  className="h-0 overflow-hidden opacity-0"
                >
                  <p className="text-sm font-medium text-[#7B7B7B] mb-6 uppercase tracking-widest">{exp.location}</p>
                  <ul className="flex flex-col gap-3">
                    {exp.points.map((point, i) => (
                      <li key={i} className="text-[#a3a3a3] text-base leading-relaxed pl-4 relative before:content-[''] before:absolute before:left-0 before:top-2.5 before:w-1.5 before:h-1.5 before:bg-white/20 before:rounded-full">
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
