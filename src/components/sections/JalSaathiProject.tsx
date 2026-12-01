"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ProjectImage } from "@/components/sections/work/ProjectImage";
import { ProjectMeta } from "@/components/sections/work/ProjectMeta";
import { ProjectTechTags } from "@/components/sections/work/ProjectTechTags";
import { ProjectLinks } from "@/components/sections/work/ProjectLinks";

interface JalSaathiProjectProps {
  projectUrl?: string;
  githubUrl?: string;
}

const JALSAATHI_TAGS = [
  "React Native",
  "Node.js",
  "MongoDB",
  "Socket.io",
] as const;

/**
 * Section 04 — Project 02: JalSaathi
 * Alternating editorial composition (text left, smartphone visual right-center)
 * with clipped ScrollTrigger entrance and subtle pointer parallax.
 */
export const JalSaathiProject: React.FC<JalSaathiProjectProps> = ({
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

      tl.from(
        [titleRef.current, subtitleRef.current, descRef.current, ...tagEls, linksRef.current],
        {
          opacity: 0.15,
          y: 10,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "opacity,transform",
        },
        0
      ).fromTo(
        visualRevealRef.current,
        {
          opacity: 0.15,
          y: 22,
          scale: 0.94,
          rotation: -3,
          clipPath: "inset(35% 0% 0% 0%)",
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotation: 0,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.0,
          ease: "power3.out",
        },
        0.06
      );
    }, bandRef);

    // Subtle cursor-based kinetic motion on fine-pointer (non-touch) devices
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
    const rotYTo = gsap.quickTo(parallaxEl, "rotationY", {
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
      rotTo(normX * 1.0);
      rotYTo(normX * 2.0);
    };

    const handlePointerLeave = () => {
      xTo(0);
      yTo(0);
      rotTo(0);
      rotYTo(0);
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
    <div ref={bandRef} className="work-jalsaathi-band">
      {/* Left Project Information */}
      <div className="work-jalsaathi-info">
        <ProjectMeta
          title="JalSaathi"
          subtitle="Fleet Tracking Application"
          description="Cross-platform fleet tracking solution with mobile app and web dashboard, role-based access and real-time location updates."
          titleRef={titleRef}
          subtitleRef={subtitleRef}
          descRef={descRef}
          className="work-jalsaathi-meta work-jalsaathi-desc-override"
        />

        <ProjectTechTags
          tags={JALSAATHI_TAGS}
          tagsRef={tagsRef}
          className="work-jalsaathi-tags"
        />

        <ProjectLinks
          projectUrl={projectUrl}
          githubUrl={githubUrl}
          linksRef={linksRef}
          className="work-jalsaathi-links"
        />
      </div>

      {/* Right-Center Smartphone Image */}
      <ProjectImage
        src="/images/jalsaathi-phone.jpg"
        alt="JalSaathi Fleet Tracking mobile application"
        sizes="(max-width: 767px) 100vw, 268px"
        wrapClassName="work-jalsaathi-visual-wrap"
        revealClassName="work-jalsaathi-visual-reveal"
        parallaxClassName="work-jalsaathi-visual-parallax"
        imgClassName="work-jalsaathi-img"
        revealRef={visualRevealRef}
        parallaxRef={visualParallaxRef}
      />
    </div>
  );
};

export default JalSaathiProject;
