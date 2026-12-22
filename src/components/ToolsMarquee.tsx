"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Tool {
  name: string;
  icon: string;
  color: string;
  borderColor: string;
  bgTint: string;
}

const tools: Tool[] = [
  {
    name: "React",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
    color: "#61DAFB",
    borderColor: "rgba(97, 218, 251, 0.45)",
    bgTint: "rgba(97, 218, 251, 0.06)",
  },
  {
    name: "Next.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
    color: "#ffffff",
    borderColor: "rgba(255, 255, 255, 0.35)",
    bgTint: "rgba(255, 255, 255, 0.05)",
  },
  {
    name: "TypeScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
    color: "#3178C6",
    borderColor: "rgba(49, 120, 198, 0.5)",
    bgTint: "rgba(49, 120, 198, 0.07)",
  },
  {
    name: "JavaScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
    color: "#F7DF1E",
    borderColor: "rgba(247, 223, 30, 0.45)",
    bgTint: "rgba(247, 223, 30, 0.06)",
  },
  {
    name: "Node.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
    color: "#339933",
    borderColor: "rgba(51, 153, 51, 0.5)",
    bgTint: "rgba(51, 153, 51, 0.07)",
  },

  {
    name: "TailwindCSS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
    color: "#06B6D4",
    borderColor: "rgba(6, 182, 212, 0.5)",
    bgTint: "rgba(6, 182, 212, 0.07)",
  },
  {
    name: "MongoDB",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",
    color: "#47A248",
    borderColor: "rgba(71, 162, 72, 0.5)",
    bgTint: "rgba(71, 162, 72, 0.07)",
  },
  {
    name: "PostgreSQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
    color: "#4169E1",
    borderColor: "rgba(65, 105, 225, 0.5)",
    bgTint: "rgba(65, 105, 225, 0.07)",
  },
  {
    name: "Docker",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
    color: "#2496ED",
    borderColor: "rgba(36, 150, 237, 0.5)",
    bgTint: "rgba(36, 150, 237, 0.07)",
  },
  {
    name: "Git",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
    color: "#F05032",
    borderColor: "rgba(240, 80, 50, 0.5)",
    bgTint: "rgba(240, 80, 50, 0.07)",
  },
  {
    name: "Firebase",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg",
    color: "#FFCA28",
    borderColor: "rgba(255, 202, 40, 0.5)",
    bgTint: "rgba(255, 202, 40, 0.06)",
  },
  {
    name: "Figma",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg",
    color: "#F24E1E",
    borderColor: "rgba(242, 78, 30, 0.5)",
    bgTint: "rgba(242, 78, 30, 0.07)",
  },
  {
    name: "Redux",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redux/redux-original.svg",
    color: "#764ABC",
    borderColor: "rgba(118, 74, 188, 0.5)",
    bgTint: "rgba(118, 74, 188, 0.07)",
  },
  {
    name: "GraphQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/graphql/graphql-plain.svg",
    color: "#E10098",
    borderColor: "rgba(225, 0, 152, 0.5)",
    bgTint: "rgba(225, 0, 152, 0.07)",
  },
  {
    name: "AWS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg",
    color: "#FF9900",
    borderColor: "rgba(255, 153, 0, 0.5)",
    bgTint: "rgba(255, 153, 0, 0.06)",
  },
  {
    name: "VSCode",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg",
    color: "#007ACC",
    borderColor: "rgba(0, 122, 204, 0.5)",
    bgTint: "rgba(0, 122, 204, 0.07)",
  },
  {
    name: "HTML5",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
    color: "#E34F26",
    borderColor: "rgba(227, 79, 38, 0.5)",
    bgTint: "rgba(227, 79, 38, 0.07)",
  },
  {
    name: "CSS3",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
    color: "#1572B6",
    borderColor: "rgba(21, 114, 182, 0.5)",
    bgTint: "rgba(21, 114, 182, 0.07)",
  },
  {
    name: "Linux",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg",
    color: "#FCC624",
    borderColor: "rgba(252, 198, 36, 0.5)",
    bgTint: "rgba(252, 198, 36, 0.06)",
  },
  {
    name: "Stripe",
    icon: "https://cdn.simpleicons.org/stripe/008CDD",
    color: "#008CDD",
    borderColor: "rgba(0, 140, 221, 0.5)",
    bgTint: "rgba(0, 140, 221, 0.07)",
  },
  {
    name: "Razorpay",
    icon: "https://cdn.simpleicons.org/razorpay/3395FF",
    color: "#3395FF",
    borderColor: "rgba(51, 149, 255, 0.5)",
    bgTint: "rgba(51, 149, 255, 0.07)",
  },
  {
    name: "Google Cloud",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg",
    color: "#4285F4",
    borderColor: "rgba(66, 133, 244, 0.5)",
    bgTint: "rgba(66, 133, 244, 0.07)",
  },
  {
    name: "Vercel",
    icon: "https://cdn.simpleicons.org/vercel/FFFFFF",
    color: "#FFFFFF",
    borderColor: "rgba(255, 255, 255, 0.35)",
    bgTint: "rgba(255, 255, 255, 0.05)",
  },
  {
    name: "LLMs",
    icon: "/icons/llm.svg",
    color: "#C4A7FF",
    borderColor: "rgba(196, 167, 255, 0.45)",
    bgTint: "rgba(196, 167, 255, 0.06)",
  },
  {
    name: "RAG",
    icon: "/icons/rag.svg",
    color: "#5EEAD4",
    borderColor: "rgba(94, 234, 212, 0.45)",
    bgTint: "rgba(94, 234, 212, 0.06)",
  },
  {
    name: "GitHub Actions",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/githubactions/githubactions-original.svg",
    color: "#2088FF",
    borderColor: "rgba(32, 136, 255, 0.45)",
    bgTint: "rgba(32, 136, 255, 0.06)",
  },
  {
    name: "Redis",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg",
    color: "#FF4438",
    borderColor: "rgba(255, 68, 56, 0.45)",
    bgTint: "rgba(255, 68, 56, 0.06)",
  },
  {
    name: "Prisma",
    icon: "https://cdn.simpleicons.org/prisma/FFFFFF",
    color: "#FFFFFF",
    borderColor: "rgba(255, 255, 255, 0.45)",
    bgTint: "rgba(255, 255, 255, 0.06)",
  },
  {
    name: "Express",
    icon: "https://cdn.simpleicons.org/express/FFFFFF",
    color: "#FFFFFF",
    borderColor: "rgba(255, 255, 255, 0.45)",
    bgTint: "rgba(255, 255, 255, 0.06)",
  },
  {
    name: "C++",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg",
    color: "#659AD2",
    borderColor: "rgba(101, 154, 210, 0.45)",
    bgTint: "rgba(101, 154, 210, 0.06)",
  },
];


function ToolCard({ tool }: { tool: Tool }) {
  const [hovered, setHovered] = useState(false);
  const [isCentered, setIsCentered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Create an observer that triggers when the element enters the middle 40% of the screen
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsCentered(entry.isIntersecting);
      },
      {
        root: null,
        // Trigger when the element is within the middle 20% vertically
        rootMargin: "-40% 0px -40% 0px",
        threshold: 0
      }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  const isActive = hovered || isCentered;

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="h-full"
      style={{
        background: isActive ? tool.bgTint : "#2a2a2a",
        border: `1px solid ${isActive ? tool.borderColor : "rgba(248,248,248,0.07)"}`,
        padding: "24px 12px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "14px",
        cursor: "pointer",
        transition: "background 0.65s cubic-bezier(0.23, 1, 0.32, 1), border-color 0.65s cubic-bezier(0.23, 1, 0.32, 1)",
      }}
    >
      <img
        src={tool.icon}
        alt={tool.name}
        style={{
          width: "36px",
          height: "36px",
          objectFit: "contain",
          filter: isActive ? "grayscale(0%) brightness(1)" : "grayscale(100%) brightness(0.5)",
          transform: isActive ? "scale(1.12)" : "scale(1)",
          transition: "filter 0.65s cubic-bezier(0.23, 1, 0.32, 1), transform 0.65s cubic-bezier(0.23, 1, 0.32, 1)",
        }}
        loading="lazy"
      />
      <span
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "0.65rem",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: isActive ? tool.color : "#7B7B7B",
          transition: "color 0.65s cubic-bezier(0.23, 1, 0.32, 1)",
          whiteSpace: "nowrap",
        }}
      >
        {tool.name}
      </span>
    </div>
  );
}

export default function ToolsMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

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

      // Grid cards stagger in
      const cards = gridRef.current?.querySelectorAll(".tool-card");
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.04,
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="tools"
      className="relative py-24 sm:py-32"
    >
      {/* Title */}
      <div ref={titleRef} className="text-center mb-14 px-4">
        <p
          className="text-xs sm:text-sm tracking-[0.4em] uppercase mb-4"
          style={{ color: "#7B7B7B", fontFamily: "var(--font-sans)" }}
        >
          What I Work With
        </p>
        <h2
          className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight"
          style={{ color: "#FFFFFF", fontFamily: "var(--font-sans)" }}
        >
          Tools &amp; Technologies
        </h2>
        <div
          className="w-10 h-px mx-auto mt-6"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(248,248,248,0.2), transparent)",
          }}
        />
      </div>

      {/* Grid */}
      <div
        ref={gridRef}
        className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5"
      >
        {tools.map((tool) => (
          <div key={tool.name} className="tool-card">
            <ToolCard tool={tool} />
          </div>
        ))}
      </div>
    </section>
  );
}
