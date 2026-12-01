"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ProjectImage } from "@/components/sections/work/ProjectImage";
import { ProjectMeta } from "@/components/sections/work/ProjectMeta";
import { ProjectTechTags } from "@/components/sections/work/ProjectTechTags";
import { ProjectLinks } from "@/components/sections/work/ProjectLinks";

interface DeccanWaterProjectProps {
  projectUrl?: string;
  liveUrl?: string;
}

const DECCAN_TAGS = ["Astro.js", "Next.js", "Vercel", "SEO"] as const;

/**
 * Section 04 — Project 03: Deccan Water Treatment
 * Left/center corporate laptop showcase with bottom-to-top clipped reveal,
 * staggered editorial details, and subtle pointer parallax.
 */
export const DeccanWaterProject: React.FC<DeccanWaterProjectProps> = ({
  projectUrl = "https://github.com/Sahil019",
  liveUrl = "https://github.com/Sahil019",
}) => {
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
          y: 22,
          scale: 0.96,
          clipPath: "inset(35% 0% 0% 0%)",
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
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
      rotTo(normX * 0.5);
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
    <div ref={bandRef} className="work-deccan-band">
      {/* Left/Center Laptop Visual */}
      <ProjectImage
        src="/images/deccan-laptop.jpg"
        alt="Deccan Water Treatment Pvt. Ltd. corporate website and admin panel"
        sizes="(max-width: 767px) 100vw, 455px"
        wrapClassName="work-deccan-visual-wrap"
        revealClassName="work-deccan-visual-reveal"
        parallaxClassName="work-deccan-visual-parallax"
        imgClassName="work-deccan-img"
        revealRef={visualRevealRef}
        parallaxRef={visualParallaxRef}
      />

      {/* Right Project Details */}
      <div className="work-deccan-info">
        <ProjectMeta
          title="Deccan Water Treatment"
          subtitle="Client Website & Admin Panel"
          description="A professional corporate website featuring product pages, content management and an admin panel for managing website content and customer enquiries."
          titleRef={titleRef}
          subtitleRef={subtitleRef}
          descRef={descRef}
          className="work-deccan-meta work-deccan-desc-override"
        />

        <ProjectTechTags
          tags={DECCAN_TAGS}
          tagsRef={tagsRef}
          className="work-deccan-tags"
        />

        <ProjectLinks
          projectUrl={projectUrl}
          githubUrl={liveUrl}
          secondaryLabel="Live Site"
          linksRef={linksRef}
          className="work-deccan-links"
        />
      </div>
    </div>
  );
};

export default DeccanWaterProject;
