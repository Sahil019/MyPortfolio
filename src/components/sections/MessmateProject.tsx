"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ProjectImage } from "@/components/sections/work/ProjectImage";
import { ProjectMeta } from "@/components/sections/work/ProjectMeta";
import { ProjectTechTags } from "@/components/sections/work/ProjectTechTags";
import { ProjectLinks } from "@/components/sections/work/ProjectLinks";

interface MessmateProjectProps {
  projectUrl?: string;
  githubUrl?: string;
}

const MESSMATE_TAGS = [
  "React.js",
  "Node.js",
  "PostgreSQL",
  "REST APIs",
] as const;

/**
 * Section 04 — Project 04: Messmate
 * Left-aligned editorial details paired with right/center laptop showcase,
 * bottom-to-top clipped ScrollTrigger entrance, and subtle pointer parallax.
 */
export const MessmateProject: React.FC<MessmateProjectProps> = ({
  projectUrl = "https://github.com/Sahil019",
  githubUrl = "https://github.com/Sahil019",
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

      // Left-side text sequence
      tl.from(
        [titleRef.current, subtitleRef.current, descRef.current, ...tagEls, linksRef.current],
        {
          opacity: 0.15,
          y: 12,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "opacity,transform",
        },
        0
      )
        // Right/center laptop bottom-to-top clipped reveal
        .fromTo(
          visualRevealRef.current,
          {
            opacity: 0.15,
            y: 24,
            scale: 0.96,
            filter: "brightness(0.78)",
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
          0.06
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

      xTo(normX * 6);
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
    <div ref={bandRef} className="work-messmate-band">
      {/* Left Project Information */}
      <div className="work-messmate-info">
        <ProjectMeta
          title="Messmate"
          subtitle="Full-Stack Web Application"
          description="A business management platform for handling attendance, billing, leave and operations."
          titleRef={titleRef}
          subtitleRef={subtitleRef}
          descRef={descRef}
          className="work-messmate-meta"
        />

        <ProjectTechTags
          tags={MESSMATE_TAGS}
          tagsRef={tagsRef}
          className="work-messmate-tags"
        />

        <ProjectLinks
          projectUrl={projectUrl}
          githubUrl={githubUrl}
          linksRef={linksRef}
          className="work-messmate-links"
        />
      </div>

      {/* Right/Center Messmate Laptop Visual */}
      <ProjectImage
        src="/images/messmate-laptop.png"
        alt="Messmate Full-Stack Web Application business management dashboard"
        sizes="(max-width: 767px) 100vw, 720px"
        wrapClassName="work-messmate-visual-wrap"
        revealClassName="work-messmate-visual-reveal"
        parallaxClassName="work-messmate-visual-parallax"
        imgClassName="work-messmate-img"
        revealRef={visualRevealRef}
        parallaxRef={visualParallaxRef}
      />
    </div>
  );
};

export default MessmateProject;
