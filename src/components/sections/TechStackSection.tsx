"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  useKineticTechCards,
  type KineticCardConfig,
} from "@/hooks/useKineticTechCards";

interface TechItem {
  id: string;
  name: string;
  limeTint?: boolean;
  overlap?: boolean;
  physics: KineticCardConfig;
  logo: React.ReactNode;
}

const TECH_ITEMS: TechItem[] = [
  {
    id: "react",
    name: "React",
    physics: {
      baseRotate: -14,
      baseY: -5,
      mass: 1.0,
      responseMultiplier: 0.95,
      idlePhase: 0.0,
      idlePeriod: 5.2,
    },
    logo: (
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
  },
  {
    id: "nextjs",
    name: "Next.js",
    physics: {
      baseRotate: 8,
      baseY: 3,
      mass: 1.08,
      responseMultiplier: 1.0,
      idlePhase: 0.7,
      idlePeriod: 5.8,
    },
    logo: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M6.5 18V6h2.1l8.2 11.4V6h2v12h-2.1L8.5 6.6V18h-2z"
          fill="#E9E8E1"
        />
      </svg>
    ),
  },
  {
    id: "react-native",
    name: "React Native",
    overlap: true,
    physics: {
      baseRotate: 13,
      baseY: 9,
      mass: 0.95,
      responseMultiplier: 1.08,
      idlePhase: 1.4,
      idlePeriod: 4.7,
    },
    logo: (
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
  },
  {
    id: "javascript",
    name: "JavaScript",
    limeTint: true,
    physics: {
      baseRotate: -7,
      baseY: -2,
      mass: 1.02,
      responseMultiplier: 1.05,
      idlePhase: 2.1,
      idlePeriod: 5.5,
    },
    logo: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="2.5" fill="#E2C078" />
        <path
          d="M10.4 16.9c0 1.4-.8 2.2-2.1 2.2-.9 0-1.6-.4-2-1.1l1.2-.8c.2.4.5.6.8.6.4 0 .6-.2.6-.8v-4.6h1.5v4.5zm6.5-.2c0 1.5-1.1 2.4-2.8 2.4-1.4 0-2.4-.6-2.9-1.6l1.3-.8c.3.6.8 1 1.6 1 .7 0 1.2-.3 1.2-.8 0-.5-.4-.8-1.4-1.2l-.5-.2c-1.3-.5-2.1-1.2-2.1-2.5 0-1.3 1-2.2 2.5-2.2 1.1 0 2 .4 2.5 1.3l-1.3.8c-.3-.5-.7-.7-1.2-.7-.5 0-.9.3-.9.7 0 .5.3.7 1.2 1.1l.5.2c1.5.6 2.3 1.2 2.3 2.6z"
          fill="#0B100C"
        />
      </svg>
    ),
  },
  {
    id: "typescript",
    name: "TypeScript",
    physics: {
      baseRotate: 5,
      baseY: 6,
      mass: 1.1,
      responseMultiplier: 0.92,
      idlePhase: 2.8,
      idlePeriod: 6.1,
    },
    logo: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="2.5" fill="#E4E4DC" />
        <path
          d="M11.6 12.1H9.5v6.4H7.9v-6.4H5.8v-1.4h5.8v1.4zm6.7 4.4c0 1.3-1 2.1-2.6 2.1-1.2 0-2.2-.4-2.7-1.1l1-1c.5.5 1 .8 1.7.8.7 0 1.1-.3 1.1-.7 0-.5-.3-.7-1.2-1l-.5-.2c-1.2-.4-1.9-1-1.9-2.2 0-1.2 1-2 2.4-2 1 0 1.8.3 2.3.9l-.9 1c-.4-.4-.8-.6-1.4-.6-.6 0-.9.2-.9.6 0 .4.3.6 1.1.9l.5.2c1.4.5 2 1.1 2 2.3z"
          fill="#0B100C"
        />
      </svg>
    ),
  },
  {
    id: "nodejs",
    name: "Node.js",
    limeTint: true,
    physics: {
      baseRotate: -11,
      baseY: -4,
      mass: 0.98,
      responseMultiplier: 1.06,
      idlePhase: 3.5,
      idlePeriod: 4.9,
    },
    logo: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 2.2l8.5 4.9v9.8L12 21.8l-8.5-4.9V7.1L12 2.2z"
          stroke="#E2C078"
          strokeWidth="1.4"
        />
        <text
          x="12"
          y="14.2"
          textAnchor="middle"
          fill="#E2C078"
          fontSize="7.2"
          fontWeight="700"
          fontFamily="Inter, sans-serif"
        >
          JS
        </text>
      </svg>
    ),
  },
  {
    id: "mongodb",
    name: "MongoDB",
    physics: {
      baseRotate: 9,
      baseY: 3,
      mass: 1.05,
      responseMultiplier: 0.98,
      idlePhase: 4.2,
      idlePeriod: 5.7,
    },
    logo: (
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
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    physics: {
      baseRotate: -5,
      baseY: -1,
      mass: 1.12,
      responseMultiplier: 0.9,
      idlePhase: 4.9,
      idlePeriod: 6.4,
    },
    logo: (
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
  },
  {
    id: "docker",
    name: "Docker",
    physics: {
      baseRotate: 13,
      baseY: 8,
      mass: 0.96,
      responseMultiplier: 1.04,
      idlePhase: 5.5,
      idlePeriod: 5.0,
    },
    logo: (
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
  },
  {
    id: "astro",
    name: "Astro",
    physics: {
      baseRotate: -12,
      baseY: -5,
      mass: 1.0,
      responseMultiplier: 1.02,
      idlePhase: 6.1,
      idlePeriod: 5.4,
    },
    logo: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M9.4 4.2h5.2l4.1 12.2-3.1-1.3-1.4-4.2H9.8l-1.4 4.2-3.1 1.3L9.4 4.2z"
          fill="#E9E8E1"
        />
        <path
          d="M9.7 17.1c.6 1.7 1.5 2.6 2.3 2.6.9 0 1.7-.9 2.3-2.6-.7.5-1.5.7-2.3.7s-1.6-.2-2.3-.7z"
          fill="#E2C078"
        />
      </svg>
    ),
  },
];

const CURVE_PATH =
  "M -20 96 C 140 102, 240 88, 360 64 C 480 40, 620 72, 760 44 C 860 24, 950 18, 1044 12";

const CARD_CONFIGS = TECH_ITEMS.map((item) => item.physics);

/**
 * Section 03 — TECH STACK
 * Curved arrangement of 10 smoked-glass technology cards with SVG energy line,
 * ScrollTrigger entrance, and 60fps spring-physics cursor interaction.
 */
export const TechStackSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const curvePathRef = useRef<SVGPathElement>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const logoRefs = useRef<(HTMLDivElement | null)[]>([]);
  const captionRef = useRef<HTMLParagraphElement>(null);

  useKineticTechCards({
    sectionRef,
    cardRefs,
    configs: CARD_CONFIGS,
    stiffness: 0.08,
    damping: 0.82,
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
      const logos = logoRefs.current.filter(Boolean) as HTMLDivElement[];

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 80%",
          once: true,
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
            duration: 1.5,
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
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
        },
        0.1
      )
        .fromTo(
          logos,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.4,
            stagger: 0.08,
            ease: "power3.out",
          },
          0.3
        )
        .fromTo(
          captionRef.current,
          { opacity: 0, y: 6 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
          },
          0.65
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
      {/* Subtle Lime-Green Curved SVG Path Behind Cards */}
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

        {/* 10 Independent Curved Glass Technology Cards */}
        <div className="techstack-cards-stage" role="list">
          {TECH_ITEMS.map((item, idx) => (
            <div
              key={item.id}
              ref={(el) => {
                slotRefs.current[idx] = el;
              }}
              role="listitem"
              aria-label={item.name}
              title={item.name}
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
                  {item.logo}
                </div>
              </div>
            </div>
          ))}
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

export default TechStackSection;
