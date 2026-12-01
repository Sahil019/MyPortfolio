"use client";

import React from "react";

interface ProjectTechTagsProps {
  tags: readonly string[];
  tagsRef?: React.RefObject<HTMLDivElement | null>;
  className?: string;
}

/**
 * Reusable pill-shaped muted technology tags row.
 */
export const ProjectTechTags: React.FC<ProjectTechTagsProps> = ({
  tags,
  tagsRef,
  className = "",
}) => {
  return (
    <div ref={tagsRef} className={`work-geotrack-tags ${className}`.trim()}>
      {tags.map((tag) => (
        <span key={tag} className="work-geotrack-tag">
          {tag}
        </span>
      ))}
    </div>
  );
};
