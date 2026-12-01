"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";

interface WorkSectionProps {
  projectUrl?: string;
  githubUrl?: string;
  children?: React.ReactNode;
}

const GEOTRACK_TAGS = ["Golang", "React", "PostgreSQL", "PostGIS"] as const;

/**
 * Section 04 — SELECTED WORK (beginning with Project 01: GeoTrack)
 * Editorial header, cinematic bottom-to-top clipped GeoTrack laptop reveal,
 * staggered project details, and subtle pointer-based parallax.
 */
export const WorkSection: React.FC<WorkSectionProps> = ({
  projectUrl = "https://github.com/Sahil019",
  githubUrl = "https://github.com/Sahil019",
  children,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);
  const visualRevealRef = useRef<HTMLDivElement>(null);
  const visualParallaxRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const tagsRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bandEl = bandRef.current;
    if (!bandEl) return;

    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      const tagEls = tagsRef.current
        ? Array.from(tagsRef.current.querySelectorAll(".work-geotrack-tag"))
        : [];

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: bandEl,
          start: "top 96%",
          once: true,
          fastScrollEnd: true,
        },
      });

      tl.fromTo(
        visualRevealRef.current,
        {
          opacity: 0.15,
          y: 24,
          scale: 0.96,
          filter: "brightness(0.76)",
          clipPath: "inset(35% 0% 0% 0%)",
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "brightness(1)",
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.0,
          ease: "power3.out",
        },
        0
      ).from(
        [titleRef.current, subtitleRef.current, descRef.current, ...tagEls, linksRef.current],
        {
          opacity: 0.15,
          y: 10,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "opacity,transform",
        },
        0.12
      );
    }, bandRef);

    // Subtle pointer-based parallax on fine-pointer (non-touch) devices
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const parallaxEl = visualParallaxRef.current;

    if (!isFinePointer || prefersReducedMotion || !parallaxEl) {
      return () => {
        ctx.revert();
      };
    }

    const xTo = gsap.quickTo(parallaxEl, "x", {
      duration: 0.65,
      ease: "power3.out",
    });
    const yTo = gsap.quickTo(parallaxEl, "y", {
      duration: 0.65,
      ease: "power3.out",
    });
    const rotTo = gsap.quickTo(parallaxEl, "rotation", {
      duration: 0.65,
      ease: "power3.out",
    });

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = bandEl.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const normX = Math.max(
        -1,
        Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1)
      );
      const normY = Math.max(
        -1,
        Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1)
      );

      xTo(normX * 5);
      yTo(normY * 5);
      rotTo(normX * 0.4);
    };

    const handlePointerLeave = () => {
      xTo(0);
      yTo(0);
      rotTo(0);
    };

    bandEl.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    bandEl.addEventListener("pointerleave", handlePointerLeave, {
      passive: true,
    });

    return () => {
      bandEl.removeEventListener("pointermove", handlePointerMove);
      bandEl.removeEventListener("pointerleave", handlePointerLeave);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="work-heading"
      className="work-section"
    >
      {/* Project 01: GeoTrack Pixel-Accurate Showcase Band */}
      <div ref={bandRef} className="work-geotrack-band">
        {/* Section Label */}
        <div className="work-label">
          <span className="work-label-num">04</span>
          <span className="work-label-text">/</span>
          <span className="work-label-text">WORK</span>
        </div>

        {/* Left Editorial Header */}
        <div className="work-header-col">
          <h2 id="work-heading" className="work-heading">
            Selected
            <br />
            Work.
          </h2>
          <p className="work-supporting">
            A showcase of real projects I&apos;ve built — from mobile apps to
            full-stack platforms.
          </p>
          <span className="work-supporting-arrow" aria-hidden="true">
            <ArrowRight size={11} strokeWidth={1.75} />
          </span>
        </div>

        {/* Center GeoTrack Laptop Visual */}
        <div className="work-geotrack-visual-wrap">
          <div ref={visualRevealRef} className="work-geotrack-visual-reveal">
            <div
              ref={visualParallaxRef}
              className="work-geotrack-visual-parallax"
            >
              <Image
                src="/images/geotrack-laptop.jpg"
                alt="GeoTrack Real-Time Vehicle Tracking & Geofencing platform"
                fill
                sizes="(max-width: 767px) 100vw, 430px"
                className="work-geotrack-img"
              />
            </div>
          </div>
        </div>

        {/* Right GeoTrack Project Information */}
        <div className="work-geotrack-info">
          <h3 ref={titleRef} className="work-geotrack-title">
            GeoTrack
          </h3>
          <div ref={subtitleRef} className="work-geotrack-subtitle">
            Real-Time Vehicle Tracking &amp; Geofencing
          </div>
          <p ref={descRef} className="work-geotrack-desc">
            A full-stack platform for real-time vehicle tracking, geofence
            management and location monitoring.
          </p>

          <div ref={tagsRef} className="work-geotrack-tags">
            {GEOTRACK_TAGS.map((tag) => (
              <span key={tag} className="work-geotrack-tag">
                {tag}
              </span>
            ))}
          </div>

          <div ref={linksRef} className="work-geotrack-links">
            <a
              href={projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="work-geotrack-link work-geotrack-link--primary"
            >
              <span>View Project</span>
              <ArrowUpRight size={11} strokeWidth={1.75} />
            </a>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="work-geotrack-link work-geotrack-link--secondary"
            >
              <span>GitHub</span>
              <ArrowUpRight size={11} strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </div>

      {/* Subsequent Selected Work Projects */}
      {children}
    </section>
  );
};

export default WorkSection;
