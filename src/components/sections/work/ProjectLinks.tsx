"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

interface ProjectLinksProps {
  projectUrl?: string;
  githubUrl?: string;
  secondaryLabel?: string;
  linksRef?: React.RefObject<HTMLDivElement | null>;
  className?: string;
}

/**
 * Reusable minimal project action links (View Project + GitHub / Live Site).
 */
export const ProjectLinks: React.FC<ProjectLinksProps> = ({
  projectUrl = "https://github.com/Sahil019",
  githubUrl = "https://github.com/Sahil019",
  secondaryLabel = "GitHub",
  linksRef,
  className = "",
}) => {
  return (
    <div ref={linksRef} className={`work-geotrack-links ${className}`.trim()}>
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
        <span>{secondaryLabel}</span>
        <ArrowUpRight size={11} strokeWidth={1.75} />
      </a>
    </div>
  );
};
