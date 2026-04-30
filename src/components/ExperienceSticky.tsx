"use client";

import { useEffect, useRef } from "react";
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

export default function ExperienceSticky() {
  const sectionRef = useRef<HTMLElement>(null);
  const blocksRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade up each block as it scrolls into view
      blocksRef.current.forEach((block) => {
        if (!block) return;
        gsap.fromTo(
          block,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: block,
              start: "top 80%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="experience" className="py-24 px-6 sm:px-16 lg:px-32 xl:px-48 relative border-t border-white/5">
      <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-16 lg:gap-32">
        
        {/* Left Column (Sticky) */}
        <div className="lg:w-[30%] flex flex-col items-start h-fit lg:sticky lg:top-32 z-10">
          <p className="text-xs tracking-[0.4em] uppercase mb-4 text-[#7B7B7B]">Career</p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white mb-6">Experience</h2>
          <div className="w-10 h-px bg-white/20" />
        </div>

        {/* Right Column (Scrolls) */}
        <div className="lg:w-[70%] flex flex-col gap-20 border-l border-white/5 pl-8 lg:pl-16 relative">
          {experiences.map((exp, index) => (
            <div 
              key={exp.id} 
              ref={(el) => { blocksRef.current[index] = el }}
              className="relative"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[37px] lg:-left-[69px] top-2 w-3 h-3 bg-[#222] border-2 border-white/30 rounded-full" />
              
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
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
