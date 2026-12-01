import React from "react";
import { cn } from "@/lib/utils";

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  glow?: "none" | "cyan" | "purple";
  gradient?: boolean;
}

export const Heading: React.FC<HeadingProps> = ({
  level = 2,
  glow = "none",
  gradient = false,
  className,
  children,
  ...props
}) => {
  const Tag = `h${level}` as const;

  const levelClasses = {
    1: "text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight",
    2: "text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight",
    3: "text-2xl sm:text-3xl md:text-4xl font-bold",
    4: "text-xl sm:text-2xl font-semibold",
    5: "text-lg sm:text-xl font-semibold",
    6: "text-base sm:text-lg font-medium",
  };

  const glowClasses = {
    none: "",
    cyan: "text-glow-cyan",
    purple: "text-glow-purple",
  };

  return (
    <Tag
      className={cn(
        levelClasses[level],
        glowClasses[glow],
        gradient && "text-gradient-cyan-purple",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
};

interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  variant?: "body" | "muted" | "lead" | "caption" | "code";
}

export const Text: React.FC<TextProps> = ({
  variant = "body",
  className,
  children,
  ...props
}) => {
  const variantClasses = {
    body: "text-sm sm:text-base text-gray-300 leading-relaxed",
    muted: "text-xs sm:text-sm text-gray-400",
    lead: "text-base sm:text-lg md:text-xl text-gray-200 leading-relaxed",
    caption: "text-xs tracking-wider uppercase text-gray-400 font-mono",
    code: "font-mono text-xs sm:text-sm text-neon-cyan bg-white/5 px-2 py-0.5 rounded border border-white/10",
  };

  return (
    <p className={cn(variantClasses[variant], className)} {...props}>
      {children}
    </p>
  );
};

