"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TECH_STACK_CONFIG } from "@/constants/techStackConfig";
import { useCursorRepulsion } from "@/hooks/useCursorRepulsion";
import { useCardPhysics } from "@/hooks/useCardPhysics";

const TECH_LOGOS: Record<string, React.ReactNode> = {
  react: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="2.1" fill="#E9E8E1" />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4.2"
        stroke="#E9E8E1"
        strokeWidth="1.2"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4.2"
        stroke="#E9E8E1"
        strokeWidth="1.2"
        transform="rotate(60 12 12)"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4.2"
        stroke="#E9E8E1"
        strokeWidth="1.2"
        transform="rotate(120 12 12)"
      />
    </svg>
  ),
  nextjs: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.5 18V6h2.1l8.2 11.4V6h2v12h-2.1L8.5 6.6V18h-2z"
        fill="#E9E8E1"
      />
    </svg>
  ),
  "react-native": (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="6.5"
        y="2.5"
        width="11"
        height="19"
        rx="2.2"
        stroke="#D6D7D0"
        strokeWidth="1.4"
      />
      <line
        x1="10.2"
        y1="5.2"
        x2="13.8"
        y2="5.2"
        stroke="#D6D7D0"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <circle cx="12" cy="18.3" r="0.9" fill="#D6D7D0" />
    </svg>
  ),
  javascript: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="2.5" fill="#C3E86A" />
      <path
        d="M10.4 16.9c0 1.4-.8 2.2-2.1 2.2-.9 0-1.6-.4-2-1.1l1.2-.8c.2.4.5.6.8.6.4 0 .6-.2.6-.8v-4.6h1.5v4.5zm6.5-.2c0 1.5-1.1 2.4-2.8 2.4-1.4 0-2.4-.6-2.9-1.6l1.3-.8c.3.6.8 1 1.6 1 .7 0 1.2-.3 1.2-.8 0-.5-.4-.8-1.4-1.2l-.5-.2c-1.3-.5-2.1-1.2-2.1-2.5 0-1.3 1-2.2 2.5-2.2 1.1 0 2 .4 2.5 1.3l-1.3.8c-.3-.5-.7-.7-1.2-.7-.5 0-.9.3-.9.7 0 .5.3.7 1.2 1.1l.5.2c1.5.6 2.3 1.2 2.3 2.6z"
        fill="#0B100C"
      />
    </svg>
  ),
  typescript: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="2.5" fill="#E4E4DC" />
      <path
        d="M11.6 12.1H9.5v6.4H7.9v-6.4H5.8v-1.4h5.8v1.4zm6.7 4.4c0 1.3-1 2.1-2.6 2.1-1.2 0-2.2-.4-2.7-1.1l1-1c.5.5 1 .8 1.7.8.7 0 1.1-.3 1.1-.7 0-.5-.3-.7-1.2-1l-.5-.2c-1.2-.4-1.9-1-1.9-2.2 0-1.2 1-2 2.4-2 1 0 1.8.3 2.3.9l-.9 1c-.4-.4-.8-.6-1.4-.6-.6 0-.9.2-.9.6 0 .4.3.6 1.1.9l.5.2c1.4.5 2 1.1 2 2.3z"
        fill="#0B100C"
      />
    </svg>
  ),
  nodejs: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.2l8.5 4.9v9.8L12 21.8l-8.5-4.9V7.1L12 2.2z"
        stroke="#C3E86A"
        strokeWidth="1.4"
      />
      <text
        x="12"
        y="14.2"
        textAnchor="middle"
        fill="#C3E86A"
        fontSize="7.2"
        fontWeight="700"
        fontFamily="Inter, sans-serif"
      >
        JS
      </text>
    </svg>
  ),
  mongodb: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12.2 2.4c-.3.8-.9 1.6-1.6 2.3-2.5 2.4-3.7 5-3.7 8.1 0 3.2 1.7 5.7 4.4 7.1l.4 1.7h.8l.4-1.7c2.7-1.4 4.4-3.9 4.4-7.1 0-3.1-1.2-5.7-3.7-8.1-.7-.7-1.2-1.5-1.4-2.3z"
        fill="#8CC84B"
        fillOpacity="0.88"
      />
      <path
        d="M12 5.2v14.6"
        stroke="#080B09"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  ),
  postgresql: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M16.8 6.4c-1.1-.8-2.6-.9-3.9-.4-.5-.4-1.2-.6-1.9-.6-1.8 0-3.3 1.1-4.1 2.6-.7 1.3-.7 3-.1 4.4.4.9.9 1.9 1.1 3 .2 1 .2 2.2.8 3 .5.6 1.3.7 1.9.3.5-.3.8-.9.9-1.5.1-.5.1-1 .3-1.4.4.1.9.2 1.4.1.4.7.6 1.6.9 2.3.3.7.9 1.2 1.6 1.1.8-.1 1.4-.9 1.5-1.7.2-1.4-.2-2.8.1-4.2.3-1.2 1-2.2 1.1-3.5.1-1.4-.5-2.7-1.6-3.5z"
        stroke="#D2D2CB"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <circle cx="10.2" cy="9.6" r="0.85" fill="#D2D2CB" />
      <circle cx="14.5" cy="9.6" r="0.85" fill="#D2D2CB" />
    </svg>
  ),
  docker: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4.5" y="9.5" width="2.7" height="2.4" rx="0.3" fill="#E9E8E1" />
      <rect x="7.8" y="9.5" width="2.7" height="2.4" rx="0.3" fill="#E9E8E1" />
      <rect x="11.1" y="9.5" width="2.7" height="2.4" rx="0.3" fill="#E9E8E1" />
      <rect x="7.8" y="6.5" width="2.7" height="2.4" rx="0.3" fill="#E9E8E1" />
      <rect x="11.1" y="6.5" width="2.7" height="2.4" rx="0.3" fill="#E9E8E1" />
      <path
        d="M2.5 13.2h14.8c1.1 0 2-.5 2.6-1.3.4.5.7 1.3.5 2.1-.3 1.2-1.4 1.8-2.3 2-.9 2-3.2 3.3-6.5 3.3-4.7 0-8.6-2.5-9.1-6.1z"
        fill="#E9E8E1"
      />
    </svg>
  ),
  astro: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9.4 4.2h5.2l4.1 12.2-3.1-1.3-1.4-4.2H9.8l-1.4 4.2-3.1 1.3L9.4 4.2z"
        fill="#E9E8E1"
      />
      <path
        d="M9.7 17.1c.6 1.7 1.5 2.6 2.3 2.6.9 0 1.7-.9 2.3-2.6-.7.5-1.5.7-2.3.7s-1.6-.2-2.3-.7z"
        fill="#C3E86A"
      />
    </svg>
  ),
};

const CURVE_PATH =
  "M -20 96 C 140 102, 240 88, 360 64 C 480 40, 620 72, 760 44 C 860 24, 950 18, 1044 12";

/**
 * Section 03 — INTERACTIVE TECH STACK
 * Confined dodge-the-cursor physics sandbox where 10 ice-cube glass technology cards
 * intelligently evade the pointer, avoid collisions, and spring back to their curved rest positions.
 */
export const InteractiveTechStack: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const sandboxRef = useRef<HTMLDivElement>(null);
  const curvePathRef = useRef<SVGPathElement>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const logoRefs = useRef<(HTMLDivElement | null)[]>([]);
  const captionRef = useRef<HTMLParagraphElement>(null);

  const pointerRef = useCursorRepulsion(sandboxRef);

  useCardPhysics({
    sandboxRef,
    slotRefs,
    cardRefs,
    pointerRef,
    configs: TECH_STACK_CONFIG,
  });

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      const pathEl = curvePathRef.current;
      const slots = slotRefs.current.filter(Boolean) as HTMLDivElement[];

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 92%",
          once: true,
          fastScrollEnd: true,
        },
      });

      if (pathEl) {
        const len = pathEl.getTotalLength();
        gsap.set(pathEl, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
        tl.to(
          pathEl,
          {
            strokeDashoffset: 0,
            duration: 1.3,
            ease: "power3.out",
          },
          0
        );
      }

      tl.fromTo(
        slots,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.06,
          ease: "power3.out",
        },
        0.05
      ).fromTo(
        captionRef.current,
        { opacity: 0, y: 6 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
        },
        0.45
      );
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-label="Tech Stack"
      className="techstack-section"
    >
      {/* Subtle Curved SVG Path Behind Cards */}
      <div className="techstack-curve-bg" aria-hidden="true">
        <svg
          className="techstack-curve-svg"
          viewBox="0 0 1024 108"
          preserveAspectRatio="none"
        >
          <path
            ref={curvePathRef}
            d={CURVE_PATH}
            className="techstack-curve-path"
          />
          <path d={CURVE_PATH} className="techstack-curve-pulse" />
        </svg>
      </div>

      <div className="techstack-inner">
        {/* Section Label */}
        <div className="techstack-label">
          <span className="techstack-label-num">03</span>
          <span className="techstack-label-text">/</span>
          <span className="techstack-label-text">TECH STACK</span>
        </div>

        {/* Confined Dodge-the-Cursor Interactive Sandbox */}
        <div ref={sandboxRef} className="techstack-sandbox">
          <div className="techstack-cards-stage" role="list">
            {TECH_STACK_CONFIG.map((item, idx) => (
              <div
                key={item.id}
                ref={(el) => {
                  slotRefs.current[idx] = el;
                }}
                role="listitem"
                aria-label={item.roleLabel}
                className={`techstack-card-slot${
                  item.overlap ? " techstack-card-slot--overlap" : ""
                }`}
              >
                <div
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={`techstack-card${
                    item.limeTint ? " techstack-card--lime" : ""
                  }`}
                >
                  <div
                    ref={(el) => {
                      logoRefs.current[idx] = el;
                    }}
                    className="techstack-logo"
                  >
                    {TECH_LOGOS[item.id]}
                  </div>

                  {/* Subtle Hover Tooltip if user catches a card */}
                  <span className="techstack-tooltip" role="tooltip">
                    <span className="techstack-tooltip-accent">{item.name}</span>
                    {item.roleLabel.replace(item.name, "")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right-Side Description */}
        <p ref={captionRef} className="techstack-caption">
          The tools I use to
          <br />
          build, scale and ship products.
        </p>
      </div>
    </section>
  );
};

export default InteractiveTechStack;
