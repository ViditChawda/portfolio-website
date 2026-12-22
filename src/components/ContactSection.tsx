"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { DURATION, EASE, onEnter, revealHeading, withMotion } from "@/lib/motion";

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  useEffect(() => {
    return withMotion(sectionRef.current, () => {
      revealHeading(headingRef.current);

      // Fields unfold left to right, one after another
      gsap.fromTo(
        ".contact-element",
        { clipPath: "inset(0% 100% 0% 0%)", opacity: 0 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          duration: DURATION,
          ease: EASE,
          stagger: 0.1,
          clearProps: "clipPath",
          scrollTrigger: onEnter(formRef.current),
        }
      );
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus("idle");

    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      
      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setStatus("idle"), 3000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="relative z-10 w-full px-6 sm:px-16 lg:px-32 xl:px-48 py-24 sm:py-32" style={{ backgroundColor: "var(--background)" }}>
      <div className="max-w-[800px] mx-auto">
        <div ref={headingRef} className="flex flex-col items-center text-center mb-16">
          <p className="text-xs sm:text-sm tracking-[0.4em] uppercase mb-4" style={{ color: "#7B7B7B", fontFamily: "var(--font-sans)" }}>
            Get In Touch
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6">
            Let&apos;s build something.
          </h2>
          <div className="w-10 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(248,248,248,0.3), transparent)" }} />
        </div>

        <form ref={formRef} onSubmit={handleSubmit} className="w-full flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row gap-6">
            <input
              type="text"
              required
              placeholder="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="contact-element w-full bg-[#2a2a2a] border border-white/10 text-white px-6 py-4 focus:outline-none focus:border-white/40 transition-colors rounded-none placeholder:text-[#555]"
            />
            <input
              type="email"
              required
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="contact-element w-full bg-[#2a2a2a] border border-white/10 text-white px-6 py-4 focus:outline-none focus:border-white/40 transition-colors rounded-none placeholder:text-[#555]"
            />
          </div>
          <input
            type="text"
            required
            placeholder="Subject"
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            className="contact-element w-full bg-[#2a2a2a] border border-white/10 text-white px-6 py-4 focus:outline-none focus:border-white/40 transition-colors rounded-none placeholder:text-[#555]"
          />
          <textarea
            required
            placeholder="Message"
            rows={6}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="contact-element w-full bg-[#2a2a2a] border border-white/10 text-white px-6 py-4 focus:outline-none focus:border-white/40 transition-colors resize-none rounded-none placeholder:text-[#555]"
          ></textarea>

          <button
            type="submit"
            disabled={isSubmitting}
            className="contact-element w-full sm:w-auto self-center sm:self-start mt-4 px-12 py-5 bg-white text-black text-sm font-semibold tracking-widest uppercase hover:bg-neutral-200 transition-colors rounded-none disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Sending..." : status === "success" ? "Message Sent!" : "Send Message"}
          </button>
          
          {status === "error" && (
            <p className="text-red-500 text-sm mt-2 text-center sm:text-left">
              Something went wrong. Please try again.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
