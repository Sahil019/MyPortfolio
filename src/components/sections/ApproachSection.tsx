"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Code2, Infinity as InfinityIcon, Rocket } from "lucide-react";

const APPROACH_STEPS = [
  {
    title: "Think",
    description: "Understand, plan and architect.",
    Icon: InfinityIcon,
  },
  {
    title: "Build",
    description: "Develop, integrate and test.",
    Icon: Code2,
  },
  {
    title: "Ship",
    description: "Deploy, monitor and iterate.",
    Icon: Rocket,
  },
] as const;

/**
 * Section 06 — APPROACH
 * Three-step horizontal engineering workflow with circular lime outlined icons.
 */
export const ApproachSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      const steps = stepRefs.current.filter(Boolean) as HTMLDivElement[];

      gsap.from(steps, {
        opacity: 0.15,
        y: 12,
        duration: 0.55,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "opacity,transform",
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 96%",
          once: true,
          fastScrollEnd: true,
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="approach"
      ref={sectionRef}
      aria-labelledby="approach-heading"
      className="relative w-full py-12 bg-[var(--bg-primary)] transition-colors duration-300"
    >
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="text-[11px] font-sans tracking-[0.25em] uppercase mb-6 flex items-center gap-2 font-medium select-none">
          <span className="text-[var(--accent-gold)]">06</span>
          <span className="text-[var(--text-muted)]">/</span>
          <span className="text-[var(--text-secondary)]">APPROACH</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Editorial Heading */}
          <div className="lg:col-span-4">
            <h2
              id="approach-heading"
              className="font-serif font-normal text-5xl sm:text-6xl lg:text-[60px] tracking-[-0.025em] leading-[0.86] text-[var(--text-primary)]"
            >
              Think.
              <br />
              Build. <em className="italic text-[var(--accent-gold)]">Ship.</em>
            </h2>
          </div>

          {/* Right Three-Column Process */}
          <div className="lg:col-span-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 md:gap-4">
            {APPROACH_STEPS.map(({ title, description, Icon }, idx) => (
              <React.Fragment key={title}>
                {idx > 0 && (
                  <div
                    aria-hidden="true"
                    className="hidden md:flex items-center text-[var(--text-muted)]"
                  >
                    <ArrowRight size={16} strokeWidth={1.5} />
                  </div>
                )}
                <div
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  className="flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-full border border-[var(--accent-lime)] bg-transparent flex items-center justify-center text-[var(--accent-lime)] shrink-0">
                    <Icon size={20} strokeWidth={1.6} />
                  </div>
                  <div>
                    <div className="font-sans text-[18px] font-semibold text-[var(--text-primary)] tracking-[-0.01em]">
                      {title}
                    </div>
                    <div className="text-[12.5px] leading-[1.45] text-[var(--text-secondary)] mt-0.5 font-sans">
                      {description}
                    </div>
                  </div>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ApproachSection;
