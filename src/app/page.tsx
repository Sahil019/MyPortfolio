"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowDown } from "lucide-react";
import { AboutSection } from "@/components/sections/AboutSection";
import { InteractiveTechStack } from "@/components/sections/InteractiveTechStack";
import { WorkSection } from "@/components/sections/WorkSection";
import { JalSaathiProject } from "@/components/sections/JalSaathiProject";
import { DeccanWaterProject } from "@/components/sections/DeccanWaterProject";
import { MessmateProject } from "@/components/sections/MessmateProject";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ApproachSection } from "@/components/sections/ApproachSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const items = heroEl.querySelectorAll(".hero-stagger");
      gsap.fromTo(
        items,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
        }
      );
    }, heroRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div className="relative w-full bg-[var(--bg-primary)] text-[var(--text-primary)] overflow-x-hidden transition-colors duration-300 selection:bg-[var(--accent-lime)]/30 selection:text-[var(--text-primary)]">
      {/* =========================================================================
          FIXED RIGHT NAVIGATION INDICATOR (01-05)
      ========================================================================== */}
      <div className="hidden 2xl:flex fixed right-8 top-1/2 -translate-y-1/2 flex-col items-end gap-5 z-40 text-xs font-sans select-none">
        <Link
          href="#hero"
          className="flex items-center gap-2 text-[var(--accent-lime)] font-medium group"
        >
          <span>01</span>
          <span className="w-5 h-[1px] bg-[var(--accent-lime)]" />
        </Link>
        <Link
          href="#about"
          className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
        >
          02
        </Link>
        <Link
          href="#skills"
          className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
        >
          03
        </Link>
        <Link
          href="#work"
          className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
        >
          04
        </Link>
        <Link
          href="#contact"
          className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
        >
          05
        </Link>
      </div>

      {/* =========================================================================
          01 / HERO SECTION
      ========================================================================== */}
      <section
        id="hero"
        ref={heroRef}
        className="relative min-h-[640px] lg:min-h-[720px] w-full flex flex-col justify-between pt-24 pb-12 overflow-hidden bg-[var(--bg-primary)] transition-colors duration-300"
      >
        {/* Background Video */}
        <div className="absolute top-0 right-0 w-full lg:w-[75%] h-full pointer-events-none select-none z-0 overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster="/images/hero-bg.jpg"
            className="w-full h-full object-cover object-right-top opacity-90 contrast-110 brightness-90 [.light_&]:opacity-30 [.light_&]:grayscale-[35%] transition-opacity duration-300"
          >
            <source src="/videos/hero-vid.mp4" type="video/mp4" />
            <source src="/vid.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-y-0 left-0 w-64 bg-gradient-to-r from-[var(--bg-primary)] via-[var(--bg-primary)]/85 to-transparent pointer-events-none" />
          <div className="absolute bottom-0 left-0 right-0 h-36 bg-gradient-to-t from-[var(--bg-primary)] via-[var(--bg-primary)]/75 to-transparent pointer-events-none" />
        </div>

        {/* Smooth Atmospheric Seam Blend into About Section */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none z-[5] backdrop-blur-[3px] bg-gradient-to-b from-transparent to-[var(--bg-primary)]"
          style={{
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 100%)",
            maskImage: "linear-gradient(to bottom, transparent 0%, black 100%)",
          }}
        />

        <div className="relative z-10 max-w-[1240px] w-full mx-auto px-6 my-auto">
          {/* Eyebrow */}
          <div className="hero-stagger text-[10px] font-sans tracking-[0.22em] text-[var(--text-secondary)] uppercase font-medium">
            FULL STACK DEVELOPER
          </div>

          {/* Monumental Editorial Headline */}
          <h1 className="hero-stagger hero-name">
            <span className="hero-name-line hero-name-line--top">
              <span>Sahil</span>
              <span className="hero-name-rule" aria-hidden="true" />
            </span>
            <span className="hero-name-line">Sharma</span>
          </h1>

          {/* Subtitle / Lead */}
          <p className="hero-stagger mt-7 text-[var(--text-secondary)] text-[15px] sm:text-[16px] max-w-[440px] leading-[1.45] font-sans font-normal">
            I build web and mobile applications that solve
            <br className="hidden sm:inline" /> real-world problems — end to end.
          </p>

          {/* Tech Badges / Pills */}
          <div className="hero-stagger mt-7 flex flex-wrap items-center gap-3">
            {["React Native", "Next.js", "Node.js"].map((tech) => (
              <span
                key={tech}
                className="px-4 py-1.5 rounded-full border border-[var(--border-medium)] bg-[var(--bg-primary)]/40 text-[12px] font-sans font-normal text-[var(--text-primary)] tracking-wide"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Bottom-left Scroll Cue */}
          <div className="hero-stagger mt-12 lg:mt-16 flex items-center gap-3.5 text-[var(--text-secondary)]">
            <Link
              href="#about"
              className="w-10 h-10 rounded-full border border-[var(--border-medium)] bg-transparent flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] transition-colors duration-[250ms]"
              aria-label="Scroll down to explore"
            >
              <ArrowDown size={14} strokeWidth={1.5} />
            </Link>
            <div className="text-[9px] font-sans tracking-[0.2em] leading-[1.35] uppercase text-[var(--text-secondary)]">
              SCROLL
              <br />
              TO EXPLORE
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          02 / ABOUT SECTION
      ========================================================================== */}
      <AboutSection />

      {/* =========================================================================
          03 / TECH STACK SECTION (Dodge-the-Cursor Physics Sandbox)
      ========================================================================== */}
      <InteractiveTechStack />

      {/* =========================================================================
          04 / SELECTED WORK SECTION
      ========================================================================== */}
      <WorkSection>
        <JalSaathiProject />
        <DeccanWaterProject />
        <MessmateProject />
      </WorkSection>

      {/* =========================================================================
          05 / EXPERIENCE SECTION
      ========================================================================== */}
      <ExperienceSection />

      {/* =========================================================================
          06 / APPROACH SECTION
      ========================================================================== */}
      <ApproachSection />

      {/* =========================================================================
          07 / CONTACT SECTION
      ========================================================================== */}
      <ContactSection />
    </div>
  );
}
