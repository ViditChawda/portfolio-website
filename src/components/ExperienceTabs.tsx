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

export default function ExperienceTabs() {
  const [activeId, setActiveId] = useState<string>("flexxited-dev");
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  
  const activeExp = experiences.find(e => e.id === activeId) || experiences[0];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".tab-title",
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 80%" } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    // Fade in content on tab switch
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }
      );
    }
  }, [activeId]);

  return (
    <section ref={sectionRef} className="py-24 px-6 sm:px-16 lg:px-32 xl:px-48 bg-[#111111] border-y border-white/5">
      <div className="max-w-[1200px] mx-auto flex flex-col items-center">
        
        <div className="tab-title mb-16 text-center">
          <p className="text-xs tracking-[0.4em] uppercase mb-4 text-[#7B7B7B]">Option 3</p>
          <h2 className="text-4xl font-semibold tracking-tight text-white">Experience (Tabs)</h2>
        </div>

        <div className="flex flex-col md:flex-row w-full gap-8 lg:gap-16">
          
          {/* Tabs Sidebar */}
          <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-4 md:pb-0 min-w-[240px] border-b md:border-b-0 md:border-l border-white/10 no-scrollbar">
            {experiences.map((exp) => {
              const isActive = activeId === exp.id;
              return (
                <button
                  key={exp.id}
                  onClick={() => setActiveId(exp.id)}
                  className={`text-left px-6 py-4 text-sm font-medium tracking-widest uppercase transition-all duration-300 whitespace-nowrap relative ${
                    isActive ? "text-white bg-white/5" : "text-[#7B7B7B] hover:text-[#a3a3a3] hover:bg-white/5"
                  }`}
                >
                  {/* Active Indicator Line */}
                  <div className={`absolute bottom-0 md:bottom-auto md:left-0 md:top-0 h-[2px] md:h-full w-full md:w-[2px] bg-white transition-transform duration-300 origin-left md:origin-top ${isActive ? "scale-x-100 md:scale-y-100" : "scale-x-0 md:scale-y-0"}`} />
                  {exp.company}
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div ref={contentRef} className="flex-1">
            <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-2 tracking-tight">
              {activeExp.role} <span className="text-[#7B7B7B]">@ {activeExp.company}</span>
            </h3>
            <p className="text-sm font-medium tracking-widest uppercase text-[#a3a3a3] mb-8">
              {activeExp.period} <span className="mx-2">•</span> {activeExp.location}
            </p>

            <ul className="flex flex-col gap-4">
              {activeExp.points.map((point, i) => (
                <li key={i} className="text-[#a3a3a3] text-base leading-relaxed pl-5 relative before:content-[''] before:absolute before:left-0 before:top-2.5 before:w-1.5 before:h-1.5 before:bg-white/20 before:rounded-full">
                  {point}
                </li>
              ))}
            </ul>
          </div>
          
        </div>
      </div>
    </section>
  );
}
