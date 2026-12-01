"use client";

import React from "react";
import Image from "next/image";

interface ProjectImageProps {
  src: string;
  alt: string;
  sizes: string;
  wrapClassName?: string;
  revealClassName?: string;
  parallaxClassName?: string;
  imgClassName?: string;
  revealRef?: React.RefObject<HTMLDivElement | null>;
  parallaxRef?: React.RefObject<HTMLDivElement | null>;
}

/**
 * Reusable project visual container with separate reveal (clip-path/entrance)
 * and parallax layers so GSAP transforms compose without conflict.
 */
export const ProjectImage: React.FC<ProjectImageProps> = ({
  src,
  alt,
  sizes,
  wrapClassName = "work-geotrack-visual-wrap",
  revealClassName = "work-geotrack-visual-reveal",
  parallaxClassName = "work-geotrack-visual-parallax",
  imgClassName = "work-geotrack-img",
  revealRef,
  parallaxRef,
}) => {
  return (
    <div className={wrapClassName}>
      <div ref={revealRef} className={revealClassName}>
        <div ref={parallaxRef} className={parallaxClassName}>
          <Image
            src={src}
            alt={alt}
            fill
            loading="eager"
            sizes={sizes}
            className={imgClassName}
          />
        </div>
      </div>
    </div>
  );
};
