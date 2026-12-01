"use client";

import React from "react";

interface ProjectMetaProps {
  title: string;
  subtitle: string;
  description: string;
  titleRef?: React.RefObject<HTMLHeadingElement | null>;
  subtitleRef?: React.RefObject<HTMLDivElement | null>;
  descRef?: React.RefObject<HTMLParagraphElement | null>;
  className?: string;
}

/**
 * Reusable project editorial metadata block (Title, Lime Subtitle, Description).
 */
export const ProjectMeta: React.FC<ProjectMetaProps> = ({
  title,
  subtitle,
  description,
  titleRef,
  subtitleRef,
  descRef,
  className = "",
}) => {
  return (
    <div className={className}>
      <h3 ref={titleRef} className="work-geotrack-title">
        {title}
      </h3>
      <div ref={subtitleRef} className="work-geotrack-subtitle">
        {subtitle}
      </div>
      <p ref={descRef} className="work-geotrack-desc">
        {description}
      </p>
    </div>
  );
};
