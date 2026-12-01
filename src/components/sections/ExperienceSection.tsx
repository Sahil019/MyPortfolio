"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const EXPERIENCE_ENTRIES = [
  {
    role: "React Native Developer",
    company: "Rena Soft Tech, Pune",
    dates: "Mar 2026 – Present",
    description:
      "Integrate REST APIs, manage state with Redux Toolkit, and improve app stability and user experience.",
    active: true,
  },
  {
    role: "Software Engineer",
    company: "Glistara Software Solution, Bhilai",
    dates: "Jan 2025 – Feb 2026",
    description:
      "Built a food inventory and restaurant management application end-to-end, including REST APIs, JWT authentication and frontend-backend integration.",
    active: false,
  },
  {
    role: "IT & Manufacturing Intern",
    company: "Bharat Aluminium Company Ltd. (BALCO)",
    dates: "Jun 2023 – Jul 2023",
    description:
      "Trained a Decision Tree Regression model using Python, Pandas and Scikit-learn on manufacturing data to predict equipment malfunctions.",
    active: false,
  },
] as const;

/**
 * Section 05 — EXPERIENCE
 * Editorial heading paired with a vertical lime-green timeline that draws
 * on scroll and reveals each experience entry sequentially.
 */
export const ExperienceSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const entriesRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      const entries = entriesRef.current.filter(Boolean) as HTMLDivElement[];

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 96%",
          once: true,
          fastScrollEnd: true,
        },
      });

      tl.from(
        lineRef.current,
        { scaleY: 0.2, transformOrigin: "top center", duration: 0.8, ease: "power3.out" },
        0
      ).from(
        entries,
        {
          opacity: 0.15,
          y: 12,
          duration: 0.55,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "opacity,transform",
        },
        0.08
      );
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-labelledby="experience-heading"
      className="relative w-full py-12 bg-[var(--bg-primary)] transition-colors duration-300"
    >
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="text-[11px] font-sans tracking-[0.25em] uppercase mb-6 flex items-center gap-2 font-medium select-none">
          <span className="text-[var(--accent-gold)]">05</span>
          <span className="text-[var(--text-muted)]">/</span>
          <span className="text-[var(--text-secondary)]">EXPERIENCE</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Editorial Heading */}
          <div className="lg:col-span-4">
            <h2
              id="experience-heading"
              className="font-serif font-normal text-5xl sm:text-6xl lg:text-[62px] tracking-[-0.025em] leading-[0.88] text-[var(--text-primary)]"
            >
              Professional
              <br />
              Journey.
            </h2>
          </div>

          {/* Right Vertical Gold Timeline */}
          <div className="lg:col-span-8 relative pl-7 space-y-10">
            <div
              ref={lineRef}
              aria-hidden="true"
              className="absolute left-0 top-1.5 bottom-2 w-px bg-[var(--accent-gold)]/65"
            />

            {EXPERIENCE_ENTRIES.map((item, idx) => (
              <div
                key={item.company}
                ref={(el) => {
                  entriesRef.current[idx] = el;
                }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[31.5px] top-1.5 w-2.5 h-2.5 rounded-full ring-4 ring-[var(--bg-primary)] ${
                    item.active
                      ? "bg-[var(--accent-lime)] shadow-[0_0_10px_rgba(195,232,106,0.65)]"
                      : "bg-[var(--accent-lime)]/65"
                  }`}
                />

                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5">
                  <h3 className="font-sans text-[16px] sm:text-[17px] font-semibold text-[var(--text-primary)] tracking-[-0.01em]">
                    {item.role}{" "}
                    <span className="font-normal text-[var(--text-secondary)]">
                      — {item.company}
                    </span>
                  </h3>
                  <span className="text-[11px] font-sans font-medium text-[var(--accent-lime)] whitespace-nowrap tabular-nums">
                    {item.dates}
                  </span>
                </div>

                <p className="mt-2 text-[var(--text-secondary)] text-[13.5px] leading-[1.6] max-w-2xl font-sans">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
