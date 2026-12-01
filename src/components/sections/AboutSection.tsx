"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const STATS = [
  { value: "1y 11m+", label: "Experience" },
  { value: "4+", label: "Projects Delivered" },
  { value: "Web + Mobile", label: "Product Experience" },
] as const;

/**
 * Section 02 — ABOUT
 * Editorial split composition with serif display heading, bio copy,
 * three-column statistics row, and monochrome mountain photography
 * with ScrollTrigger entrance and subtle pointer-based parallax.
 */
export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const headingLine1Ref = useRef<HTMLSpanElement>(null);
  const headingLine2Ref = useRef<HTMLSpanElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const photoStageRef = useRef<HTMLDivElement>(null);
  const photoFrameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      const statItems = statsRef.current
        ? Array.from(statsRef.current.querySelectorAll(".about-stat-item"))
        : [];

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 92%",
          once: true,
          fastScrollEnd: true,
        },
      });

      tl.fromTo(
        labelRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6, ease: "power3.out" },
        0
      )
        .fromTo(
          [headingLine1Ref.current, headingLine2Ref.current],
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.08,
            ease: "power3.out",
          },
          0
        )
        .fromTo(
          paragraphRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.7, ease: "power3.out" },
          0.15
        )
        .fromTo(
          statItems,
          { opacity: 0, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: "power3.out",
          },
          0.25
        )
        .fromTo(
          photoStageRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 1.1, ease: "power3.out" },
          0.05
        );
    }, sectionRef);

    // Subtle pointer-based parallax on fine-pointer (non-touch) devices
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const frameEl = photoFrameRef.current;

    if (!isFinePointer || prefersReducedMotion || !frameEl) {
      return () => {
        ctx.revert();
      };
    }

    const xTo = gsap.quickTo(frameEl, "x", { duration: 0.65, ease: "power3.out" });
    const yTo = gsap.quickTo(frameEl, "y", { duration: 0.65, ease: "power3.out" });
    const rotTo = gsap.quickTo(frameEl, "rotation", {
      duration: 0.65,
      ease: "power3.out",
    });

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = sectionEl.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const normX = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
      const normY = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));

      xTo(normX * 5);
      yTo(normY * 5);
      rotTo(normX * 0.5);
    };

    const handlePointerLeave = () => {
      xTo(0);
      yTo(0);
      rotTo(0);
    };

    sectionEl.addEventListener("pointermove", handlePointerMove);
    sectionEl.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      sectionEl.removeEventListener("pointermove", handlePointerMove);
      sectionEl.removeEventListener("pointerleave", handlePointerLeave);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="about-section"
    >
      <div className="about-inner">
        {/* Section Label */}
        <div ref={labelRef} className="about-label">
          <span className="about-label-num">02</span>
          <span className="about-label-slash">/</span>
          <span className="about-label-text">ABOUT</span>
        </div>

        {/* Main Editorial Heading */}
        <div className="about-heading-wrap">
          <h2 id="about-heading" className="about-heading">
            <span className="about-heading-mask">
              <span ref={headingLine1Ref} className="block">
                Beyond
              </span>
            </span>
            <span className="about-heading-mask">
              <span ref={headingLine2Ref} className="block">
                the <em className="about-heading-italic">code.</em>
              </span>
            </span>
          </h2>
        </div>

        {/* Description + Statistics */}
        <div className="about-content-col">
          <p ref={paragraphRef} className="about-description">
            A Full Stack Developer &amp; React Native Developer with ~2 years of
            experience building production-ready web and mobile applications. I
            enjoy turning complex requirements into simple, scalable and
            reliable products.
          </p>

          <div ref={statsRef} className="about-stats">
            {STATS.map((stat, idx) => (
              <React.Fragment key={stat.label}>
                {idx > 0 && (
                  <span className="about-stat-divider" aria-hidden="true" />
                )}
                <div className="about-stat-item">
                  <span className="about-stat-value">{stat.value}</span>
                  <span className="about-stat-label">{stat.label}</span>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Right-Side Mountain Photograph */}
        <div ref={photoStageRef} className="about-photo-stage">
          <div ref={photoFrameRef} className="about-photo-frame">
            <Image
              src="/images/about-photo.jpg"
              alt="Monochrome mountain ridge under an overcast sky"
              fill
              loading="eager"
              sizes="(max-width: 767px) 220px, 240px"
              className="about-photo-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
