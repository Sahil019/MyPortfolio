"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import {
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface TechItem {
  id: string;
  name: string;
  category: string;
  borderColor: string;
  glowColor: string;
  highlightText: string;
  renderIcon: () => React.ReactNode;
}

const TECH_STACK: TechItem[] = [
  {
    id: "react",
    name: "React",
    category: "Frontend",
    borderColor: "border-cyan-400/40 hover:border-cyan-400",
    glowColor: "hover:shadow-[0_0_22px_rgba(0,240,255,0.45)]",
    highlightText: "Frontend Architecture • Virtual DOM • Reusable Component Ecosystems",
    renderIcon: () => (
      <svg
        viewBox="-11.5 -10.23174 23 20.46348"
        className="w-6 h-6 text-[#00f0ff] fill-none stroke-current stroke-[1.2] drop-shadow-[0_0_6px_rgba(0,240,255,0.6)]"
      >
        <circle cx="0" cy="0" r="2.05" fill="#00f0ff" stroke="none" />
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </svg>
    ),
  },
  {
    id: "react-native",
    name: "React Native",
    category: "Mobile",
    borderColor: "border-cyan-500/40 hover:border-cyan-500",
    glowColor: "hover:shadow-[0_0_22px_rgba(6,182,212,0.45)]",
    highlightText: "Cross-Platform Android & iOS • Native Bridges • Production App Store Delivery",
    renderIcon: () => (
      <div className="flex flex-col items-center justify-center relative">
        <svg
          viewBox="-11.5 -10.23174 23 20.46348"
          className="w-5 h-5 text-[#38bdf8] fill-none stroke-current stroke-[1.2] drop-shadow-[0_0_6px_rgba(56,189,248,0.6)]"
        >
          <circle cx="0" cy="0" r="2.05" fill="#38bdf8" stroke="none" />
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </svg>
        <span className="text-[7px] font-mono text-[#38bdf8] font-bold tracking-tighter leading-none mt-0.5">
          Native
        </span>
      </div>
    ),
  },
  {
    id: "nodejs",
    name: "Node.js",
    category: "Backend",
    borderColor: "border-green-500/40 hover:border-green-500",
    glowColor: "hover:shadow-[0_0_22px_rgba(34,197,94,0.45)]",
    highlightText: "REST APIs • Asynchronous Event Loops • Express Microservices",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-6 h-6 drop-shadow-[0_0_6px_rgba(34,197,94,0.5)]">
        <path
          d="M16 2.5l12.5 7.2v14.6L16 31.5 3.5 24.3V9.7L16 2.5zm0 2.5L5.7 10.9v12.2L16 29l10.3-5.9V10.9L16 5z"
          fill="#22c55e"
        />
        <text
          x="16"
          y="20"
          textAnchor="middle"
          fontSize="9.5"
          fill="#22c55e"
          fontFamily="monospace"
          fontWeight="bold"
        >
          JS
        </text>
      </svg>
    ),
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "Languages",
    borderColor: "border-blue-500/40 hover:border-blue-500",
    glowColor: "hover:shadow-[0_0_22px_rgba(59,130,246,0.45)]",
    highlightText: "Strict Type Safety • Enterprise Scale • Modern ESNext Paradigms",
    renderIcon: () => (
      <div className="w-6 h-6 rounded bg-[#3178c6] flex items-center justify-center text-white font-mono font-bold text-xs shadow-[0_0_8px_rgba(49,120,198,0.6)]">
        TS
      </div>
    ),
  },
  {
    id: "mongodb",
    name: "MongoDB",
    category: "Databases",
    borderColor: "border-emerald-500/40 hover:border-emerald-500",
    glowColor: "hover:shadow-[0_0_22px_rgba(16,185,129,0.45)]",
    highlightText: "Document Data Modeling • Aggregation Pipelines • Atlas Cloud Scalability",
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="w-6 h-6 drop-shadow-[0_0_6px_rgba(16,185,129,0.5)]">
        <path d="M12 1.5C12 1.5 5 7.5 5 14c0 4.4 3.1 8 7 8.5V1.5z" fill="#10b981" opacity="0.9" />
        <path d="M12 1.5C12 1.5 19 7.5 19 14c0 4.4-3.1 8-7 8.5V1.5z" fill="#059669" />
        <path
          d="M12 22.5c-.4 0-.8-.2-1-.5-.4-.5-.4-1.2 0-1.7l1-1.3c.4-.5 1.1-.6 1.6-.2.5.4.6 1.1.2 1.6l-1 1.3c-.2.4-.5.8-.8.8z"
          fill="#047857"
        />
      </svg>
    ),
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "Databases",
    borderColor: "border-sky-500/40 hover:border-sky-500",
    glowColor: "hover:shadow-[0_0_22px_rgba(56,189,248,0.45)]",
    highlightText: "Relational Schema Design • ACID Transactions • Indexed SQL Queries",
    renderIcon: () => (
      <svg
        viewBox="0 0 24 24"
        className="w-6 h-6 text-[#38bdf8] fill-none stroke-current stroke-2 stroke-linecap-round stroke-linejoin-round drop-shadow-[0_0_6px_rgba(56,189,248,0.5)]"
      >
        <path d="M12 2a8 8 0 0 0-8 8c0 3.5 2.2 6.5 5.3 7.6L9 22l4-2 3 2v-4.4c2.5-1.1 4-3.7 4-6.6a8 8 0 0 0-8-9z" />
        <circle cx="9" cy="9" r="1" fill="#38bdf8" />
        <circle cx="15" cy="9" r="1" fill="#38bdf8" />
        <path d="M9 13c1.5 1 4.5 1 6 0" />
      </svg>
    ),
  },
  {
    id: "python",
    name: "Python",
    category: "Languages & ML",
    borderColor: "border-yellow-500/40 hover:border-yellow-500",
    glowColor: "hover:shadow-[0_0_22px_rgba(234,179,8,0.45)]",
    highlightText: "Data Analysis • Predictive Decision Trees • Automation & Backend Scripts",
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="w-6 h-6 drop-shadow-[0_0_6px_rgba(250,204,21,0.5)]">
        <path
          d="M11.9 2c-3.1 0-2.9 1.3-2.9 1.3l.03 1.4h2.9v.4H6.2S3.8 5 3.8 8.4s2.1 3.2 2.1 3.2h1.2v-1.6s-.1-1.9 1.9-1.9h3.3s1.8.03 1.8-1.8V4.3S14.3 2 11.9 2zm-1.6 1c.4 0 .7.3.7.7s-.3.7-.7.7-.7-.3-.7-.7.3-.7.7-.7z"
          fill="#38bdf8"
        />
        <path
          d="M12.1 22c3.1 0 2.9-1.3 2.9-1.3l-.03-1.4h-2.9v-.4h5.7s2.4.1 2.4-3.3-2.1-3.2-2.1-3.2h-1.2v1.6s.1 1.9-1.9 1.9h-3.3s-1.8-.03-1.8 1.8v3.4s-.2 2.3 2.2 2.3zm1.6-1c-.4 0-.7-.3-.7-.7s.3-.7.7-.7.7.3.7.7-.3.7-.7.7z"
          fill="#facc15"
        />
      </svg>
    ),
  },
  {
    id: "cpp",
    name: "C++",
    category: "Core Foundations",
    borderColor: "border-blue-400/40 hover:border-blue-400",
    glowColor: "hover:shadow-[0_0_22px_rgba(96,165,250,0.45)]",
    highlightText: "Object-Oriented Architecture • Low-Level Memory Performance • Algorithmic Logic",
    renderIcon: () => (
      <div className="w-6 h-6 rounded-md bg-[#00599c] flex items-center justify-center text-white font-mono font-bold text-[10px] shadow-[0_0_8px_rgba(0,89,156,0.6)]">
        C++
      </div>
    ),
  },
  {
    id: "git",
    name: "Git",
    category: "Version Control",
    borderColor: "border-orange-500/40 hover:border-orange-500",
    glowColor: "hover:shadow-[0_0_22px_rgba(249,115,22,0.45)]",
    highlightText: "Collaborative Git Workflows • Branching Strategies • CI/CD Deployment Pipelines",
    renderIcon: () => (
      <svg
        viewBox="0 0 24 24"
        className="w-6 h-6 text-[#f97316] fill-none stroke-current stroke-2 stroke-linecap-round stroke-linejoin-round drop-shadow-[0_0_6px_rgba(249,115,22,0.6)]"
      >
        <line x1="6" y1="3" x2="6" y2="15" />
        <circle cx="18" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <path d="M18 9a9 9 0 0 1-9 9" />
      </svg>
    ),
  },
  {
    id: "vscode",
    name: "VS Code",
    category: "IDE & Tooling",
    borderColor: "border-sky-400/40 hover:border-sky-400",
    glowColor: "hover:shadow-[0_0_22px_rgba(56,189,248,0.45)]",
    highlightText: "Full-Stack Development Workflow • Debugging & Extensions • Linting & Formatting",
    renderIcon: () => (
      <svg
        viewBox="0 0 24 24"
        className="w-6 h-6 text-[#007acc] fill-current drop-shadow-[0_0_6px_rgba(0,122,204,0.6)]"
      >
        <path d="M17.5 2.5l-9.3 8.6L4.7 8 2 9.5l4.3 3.6L2 16.7l2.7 1.5 3.5-3.1 9.3 8.6 4.5-2.2V4.7L17.5 2.5zm0 5.4v9.9l-6.2-4.9 6.2-5z" />
      </svg>
    ),
  },
];

interface AchievementItem {
  id: string;
  title: string;
  metric: string;
  borderColor: string;
  iconBg: string;
  glow: string;
  renderIcon: () => React.ReactNode;
}

const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "seo",
    title: "SEO Optimization",
    metric: "1st Rank on Keyword",
    borderColor: "border-amber-500/20 hover:border-amber-400/50",
    iconBg: "bg-amber-500/15 border-amber-500/30",
    glow: "hover:shadow-[0_0_25px_rgba(245,158,11,0.25)]",
    renderIcon: () => (
      <svg
        viewBox="0 0 24 24"
        className="w-5 h-5 text-amber-400 fill-none stroke-current stroke-2 stroke-linecap-round stroke-linejoin-round"
      >
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
        <path d="M4 22h16" />
        <path d="M10 14.66V17c0 .55-.45 1-1 1H7" />
        <path d="M14 14.66V17c0 .55.45 1 1 1h2" />
        <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
      </svg>
    ),
  },
  {
    id: "playstore",
    title: "AapliShala App",
    metric: "100+ Users on Play Store",
    borderColor: "border-emerald-500/20 hover:border-emerald-400/50",
    iconBg: "bg-emerald-500/15 border-emerald-500/30",
    glow: "hover:shadow-[0_0_25px_rgba(16,185,129,0.25)]",
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-emerald-400 fill-current">
        <path d="M17.52 15.34c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-11.04 0c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m11.4-6.02 2-3.46a.37.37 0 0 0-.13-.5.37.37 0 0 0-.5.13l-2.03 3.51C15.66 8.35 13.89 8 12 8s-3.66.35-5.21 1.01L4.76 5.5a.37.37 0 0 0-.5-.13.37.37 0 0 0-.14.5l2 3.46C2.67 11 .3 14.54.3 18.7h23.4c0-4.16-2.37-7.7-5.82-9.38" />
      </svg>
    ),
  },
  {
    id: "schools",
    title: "School Offers",
    metric: "12 Schools Onboarded",
    borderColor: "border-purple-500/20 hover:border-purple-400/50",
    iconBg: "bg-purple-500/15 border-purple-500/30",
    glow: "hover:shadow-[0_0_25px_rgba(168,85,247,0.25)]",
    renderIcon: () => (
      <svg
        viewBox="0 0 24 24"
        className="w-5 h-5 text-purple-400 fill-none stroke-current stroke-2 stroke-linecap-round stroke-linejoin-round"
      >
        <path d="M4 10h16v11H4z" />
        <path d="M12 2 2 7l10 5 10-5-10-5Z" />
        <path d="M6 10v7" />
        <path d="M10 10v7" />
        <path d="M14 10v7" />
        <path d="M18 10v7" />
        <path d="M2 21h20" />
      </svg>
    ),
  },
  {
    id: "client-delivery",
    title: "Client Delivery",
    metric: "End-to-End Web Solution",
    borderColor: "border-fuchsia-500/20 hover:border-fuchsia-400/50",
    iconBg: "bg-fuchsia-500/15 border-fuchsia-500/30",
    glow: "hover:shadow-[0_0_25px_rgba(217,70,239,0.25)]",
    renderIcon: () => (
      <svg
        viewBox="0 0 24 24"
        className="w-5 h-5 text-fuchsia-400 fill-none stroke-current stroke-2 stroke-linecap-round stroke-linejoin-round"
      >
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
      </svg>
    ),
  },
];

export const SkillsSection: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeTech, setActiveTech] = useState<TechItem | null>(null);

  const handleScroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === "left" ? -220 : 220;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section
      id="skills"
      className="relative w-full py-16 sm:py-20 lg:py-24 overflow-hidden bg-[#030712] border-t border-white/5"
    >
      {/* Background Scenic Landscape: 8K Ultra HD Cosmic Mountain Crystals & Nebula */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
        <Image
          src="/images/skills-cosmic-backdrop-8k.webp"
          alt="Cosmic Mountain Landscape with Glowing Neon Crystals and Starlit Sky in 8K Ultra HD"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-80"
        />

        {/* Soft atmospheric gradient overlay for crisp text & dock contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#030712]/75 via-[#030712]/45 to-[#030712]/85" />

        {/* Soft top blend from Selected Work / Projects section */}
        <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-[#030712] via-[#030712]/70 to-transparent" />

        {/* Soft bottom blend to transition smoothly into the Campsite / Contact section */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#030712] via-[#030712]/70 to-transparent" />
      </div>

      {/* Screen Edge Left & Right Ambient Arrow Indicators (matching reference design) */}
      <button
        type="button"
        onClick={() => handleScroll("left")}
        aria-label="Scroll dock left"
        className="hidden 2xl:flex absolute left-6 top-[28%] -translate-y-1/2 w-9 h-9 rounded-full bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-fuchsia-500/40 items-center justify-center text-gray-400 hover:text-white transition-all z-20 backdrop-blur-md cursor-pointer"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={() => handleScroll("right")}
        aria-label="Scroll dock right"
        className="hidden 2xl:flex absolute right-6 top-[28%] -translate-y-1/2 w-9 h-9 rounded-full bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-fuchsia-500/40 items-center justify-center text-gray-400 hover:text-white transition-all z-20 backdrop-blur-md cursor-pointer"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      <Container size="xl" className="relative z-10 space-y-12 sm:space-y-16">
        {/* ================= 1. SKILLS & TOOLS (Side-by-Side on Desktop matching reference design) ================= */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-8">
          
          {/* Left Side: Header & Subtitle */}
          <div className="space-y-2 lg:max-w-md shrink-0 text-left">
            {/* Badge: ✦ Tech Stack */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#080d1e]/80 border border-fuchsia-500/40 text-xs font-mono shadow-[0_0_18px_rgba(217,70,239,0.2)] backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-fuchsia-400" />
              <span className="text-gray-200 font-medium">Tech Stack</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Skills &amp; Tools
            </h2>

            <p className="text-xs sm:text-sm text-gray-400 font-normal leading-relaxed">
              Technologies I use to build scalable and reliable products.
            </p>
          </div>

          {/* Right Side: Horizontal Tech Dock flanked by Left and Right Arrow Buttons */}
          <div className="relative flex items-center gap-2 sm:gap-2.5 flex-1 min-w-0 max-w-full lg:max-w-3xl">
            {/* Left Scroll Arrow */}
            <button
              onClick={() => handleScroll("left")}
              aria-label="Scroll skills left"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#080d1e]/90 hover:bg-[#111827] border border-white/10 hover:border-fuchsia-500/50 flex items-center justify-center text-gray-300 hover:text-white transition-all shadow-[0_4px_20px_rgba(0,0,0,0.5)] shrink-0 z-10 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Horizontal Dock Bar */}
            <div
              ref={scrollContainerRef}
              className="flex-1 flex items-center gap-2 sm:gap-2.5 overflow-x-auto scrollbar-none py-2 px-2.5 sm:px-3 rounded-2xl bg-[#080d1e]/90 border border-white/10 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.5)] scroll-smooth min-w-0"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {TECH_STACK.map((tech) => {
                const isSelected = activeTech?.id === tech.id;
                return (
                  <button
                    key={tech.id}
                    onClick={() => setActiveTech(isSelected ? null : tech)}
                    title={`${tech.name} (${tech.category})`}
                    className={`group relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#0b1224]/90 border ${
                      isSelected
                        ? "border-fuchsia-400 ring-2 ring-fuchsia-400/40 scale-105"
                        : tech.borderColor
                    } ${tech.glowColor} transition-all duration-300 shrink-0 cursor-pointer backdrop-blur-md hover:-translate-y-1 hover:scale-105 active:scale-95`}
                  >
                    {tech.renderIcon()}

                    {/* Tooltip on Hover */}
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity bg-black/95 border border-white/10 px-2 py-0.5 rounded text-[10px] font-mono text-gray-200 whitespace-nowrap z-30 shadow-lg">
                      {tech.name}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Scroll Arrow */}
            <button
              onClick={() => handleScroll("right")}
              aria-label="Scroll skills right"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#080d1e]/90 hover:bg-[#111827] border border-white/10 hover:border-fuchsia-500/50 flex items-center justify-center text-gray-300 hover:text-white transition-all shadow-[0_4px_20px_rgba(0,0,0,0.5)] shrink-0 z-10 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Dynamic Detail Pill when a tech item is clicked */}
        {activeTech && (
          <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#0c1429]/90 border border-fuchsia-500/30 text-xs sm:text-sm text-gray-200 animate-in fade-in slide-in-from-top-2 duration-200 shadow-[0_0_20px_rgba(217,70,239,0.15)]">
            <div className="flex items-center gap-2.5">
              <span className="font-bold text-white font-mono">{activeTech.name}:</span>
              <span className="text-gray-300">{activeTech.highlightText}</span>
            </div>
            <button
              onClick={() => setActiveTech(null)}
              className="text-gray-400 hover:text-white font-mono text-xs px-1.5 py-0.5 rounded hover:bg-white/10"
            >
              ✕
            </button>
          </div>
        )}

        {/* ================= 2. ACHIEVEMENTS ================= */}
        <div className="space-y-5 text-left">
          {/* Badge: ✦ Achievements */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#080d1e]/80 border border-fuchsia-500/40 text-xs font-mono shadow-[0_0_18px_rgba(217,70,239,0.2)] backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-fuchsia-400" />
            <span className="text-gray-200 font-medium">Achievements</span>
          </div>

          {/* 4 Horizontal Glass Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.id}
                className={`group relative flex items-center gap-3.5 p-4 rounded-2xl bg-[#080d1e]/85 border ${item.borderColor} ${item.glow} transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.4)] hover:-translate-y-1`}
              >
                {/* Icon Container */}
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${item.iconBg}`}
                >
                  {item.renderIcon()}
                </div>

                {/* Texts */}
                <div className="space-y-0.5 min-w-0">
                  <h3 className="text-sm font-bold text-white tracking-tight truncate group-hover:text-fuchsia-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-400 font-mono font-medium truncate">
                    {item.metric}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default SkillsSection;
