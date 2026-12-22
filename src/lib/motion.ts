import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Shared timing, so each section can move differently but still feel related
export const EASE = "power3.out";
export const DURATION = 0.8;

export const onEnter = (
  trigger: Element | null,
  start = "top 80%"
): ScrollTrigger.Vars => ({
  trigger,
  start,
  toggleActions: "play none none reverse",
});

/**
 * Runs `setup` only when the visitor has not asked for reduced motion.
 * Hidden start states must be set inside it, so content stays visible otherwise.
 * Returns the cleanup function for useEffect.
 */
export function withMotion(scope: Element | null, setup: () => void) {
  const mm = gsap.matchMedia(scope ?? undefined);
  mm.add("(prefers-reduced-motion: no-preference)", setup);
  return () => mm.revert();
}

/** Section heading: label and title rise in, then the rule below them draws out. */
export function revealHeading(heading: HTMLElement | null) {
  if (!heading) return;
  const parts = Array.from(heading.children);
  const rule = parts.pop();
  gsap
    .timeline({
      defaults: { ease: EASE, duration: DURATION },
      scrollTrigger: onEnter(heading, "top 85%"),
    })
    .fromTo(parts, { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1 })
    .fromTo(rule ?? [], { scaleX: 0 }, { scaleX: 1 }, "-=0.4");
}
