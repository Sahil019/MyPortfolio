"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { FloatingWorkspaceGraphic } from "@/components/common/FloatingWorkspaceGraphic";
import { FallingMeteors } from "@/components/common/FallingMeteors";
import {
  Rocket,
  Play,
  ArrowRight,
  Briefcase,
  Layers,
  Code2,
  Smartphone,
  Droplets,
  UtensilsCrossed,
  Waves,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface FeaturedProjectData {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  icon: React.ElementType;
}

const FEATURED_PROJECTS: FeaturedProjectData[] = [
  {
    id: "jalsaathi",
    name: "JalSaathi",
    subtitle: "Smart Water Delivery Ecosystem",
    description:
      "Live fleet tracking, multi-role platform (Admin, Driver, Customer), with demand forecasting & dynamic delivery scheduling.",
    icon: Droplets,
  },
  {
    id: "messmate",
    name: "Messmate",
    subtitle: "Campus Dining & Meal Validation",
    description:
      "Real-time QR attendance validation, subscription management, automated billing and operations analytics for universities.",
    icon: UtensilsCrossed,
  },
  {
    id: "deccan",
    name: "Deccan Water Treatment",
    subtitle: "Industrial IoT Telemetry Platform",
    description:
      "Automated sensor monitoring, dynamic filtration cycles, threshold anomaly alerts and client maintenance management.",
    icon: Waves,
  },
];

export const HeroSection: React.FC = () => {
  const [activeProject, setActiveProject] = useState<string>("jalsaathi");
  const currentProject =
    FEATURED_PROJECTS.find((p) => p.id === activeProject) || FEATURED_PROJECTS[0];

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden pt-24 pb-12 lg:pt-28 lg:pb-16"
    >
      {/* Background Cosmic Mountain Layer: Cosmic Mountains Beneath a Rising Planet */}
      {/* Kept at high opacity (95%) with no heavy obscuring dark gradients so landscape details remain vivid */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
        <Image
          src="/images/cosmic-mountains-rising-planet.webp"
          alt="Cosmic Mountains Beneath a Rising Planet"
          fill
          priority
          sizes="100vw"
          className="object-cover object-top opacity-95"
        />
        {/* Subtle, soft contrast gradient only on far-left to ensure text readability without dimming the landscape */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#030712]/50 via-transparent to-transparent" />
        {/* Soft bottom blend to transition smoothly into the About section */}
        <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#030712] to-transparent" />
        {/* Dynamic Falling Meteoroids & Shooting Stars */}
        <FallingMeteors />
      </div>

      {/* Left Pagination Dots (matching reference design) */}
      <div className="hidden 2xl:flex absolute left-8 top-1/2 -translate-y-1/2 flex-col items-center gap-3.5 z-20 pointer-events-none">
        <div className="w-4 h-4 rounded-full border-2 border-fuchsia-500 flex items-center justify-center shadow-[0_0_12px_rgba(217,70,239,0.8)]">
          <div className="w-1.5 h-1.5 rounded-full bg-fuchsia-400" />
        </div>
        <div className="w-2 h-2 rounded-full border border-gray-500/60" />
        <div className="w-2 h-2 rounded-full border border-gray-500/60" />
      </div>

      {/* Upper Content Area: Headline, Statistics & Floating Workspace */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14 mb-8 lg:mb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          
          {/* LEFT SIDE: Text, Tech Badges, Action Buttons & 4 Horizontal Statistics */}
          <div className="lg:col-span-5 xl:col-span-5 2xl:col-span-5 space-y-5 text-left">
            {/* Terminal Greeting Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#080d1e]/80 border border-fuchsia-500/40 text-xs font-mono shadow-[0_0_18px_rgba(217,70,239,0.2)] backdrop-blur-md">
              <span className="text-[#00ff88] font-bold">&gt; Sahil@dev:~$</span>
              <span className="text-gray-100 font-medium">Hello, I&apos;m</span>
            </div>

            {/* Headline: Sahil Sharma */}
            <div className="space-y-1">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-[1.08]">
                Sahil{" "}
                <span className="bg-gradient-to-r from-[#f472b6] via-[#d946ef] to-[#c084fc] bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(217,70,239,0.6)]">
                  Sharma
                </span>
              </h1>

              {/* Subtitle with Glowing Cursor */}
              <div className="flex items-center gap-2 text-xl sm:text-2xl md:text-3xl font-semibold text-gray-200 font-sans tracking-wide">
                <span>Full Stack Developer</span>
                <span className="inline-block w-[3px] h-6 sm:h-7 bg-fuchsia-400 animate-pulse rounded-full shadow-[0_0_10px_rgba(217,70,239,0.8)]" />
              </div>
            </div>

            {/* Introduction Paragraph */}
            <p className="text-sm sm:text-base text-gray-200/95 max-w-xl leading-relaxed font-normal">
              Building scalable web &amp; mobile applications with modern technologies, clean architecture and real-world impact.
            </p>

            {/* Technology Icon Row (Authentic 6-Squircle Layout Matching Reference) */}
            <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
              {/* React */}
              <div
                title="React"
                className="w-10 h-10 rounded-2xl bg-[#0b1224]/80 border border-cyan-500/40 flex items-center justify-center hover:border-cyan-400 hover:shadow-[0_0_18px_rgba(0,240,255,0.5)] transition-all cursor-default group backdrop-blur-md"
              >
                <svg
                  viewBox="-11.5 -10.23174 23 20.46348"
                  className="w-5 h-5 text-[#00f0ff] fill-none stroke-current stroke-[1.2] group-hover:scale-110 transition-transform"
                >
                  <circle cx="0" cy="0" r="2.05" fill="#00f0ff" stroke="none" />
                  <ellipse rx="11" ry="4.2" />
                  <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                  <ellipse rx="11" ry="4.2" transform="rotate(120)" />
                </svg>
              </div>

              {/* Node.js */}
              <div
                title="Node.js"
                className="w-10 h-10 rounded-2xl bg-[#0b1224]/80 border border-green-500/40 flex items-center justify-center hover:border-green-400 hover:shadow-[0_0_18px_rgba(34,197,94,0.5)] transition-all cursor-default group backdrop-blur-md"
              >
                <svg viewBox="0 0 32 32" className="w-5 h-5 fill-[#22c55e] group-hover:scale-110 transition-transform">
                  <path d="M16 2.3l12 6.9v13.8l-12 6.9-12-6.9V9.2L16 2.3m0 2.3L6 9.8v10.4l10 5.8 10-5.8V9.8L16 4.6z" />
                  <path d="M15 11h2v10h-2z" />
                </svg>
              </div>

              {/* React Native */}
              <div
                title="React Native"
                className="w-10 h-10 rounded-2xl bg-[#0b1224]/80 border border-sky-500/40 flex items-center justify-center hover:border-sky-400 hover:shadow-[0_0_18px_rgba(56,189,248,0.5)] transition-all cursor-default group backdrop-blur-md"
              >
                <div className="relative flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Smartphone className="w-4 h-4 text-[#38bdf8]" />
                </div>
              </div>

              {/* TypeScript */}
              <div
                title="TypeScript"
                className="w-10 h-10 rounded-2xl bg-[#0b1224]/80 border border-blue-500/40 flex items-center justify-center hover:border-blue-400 hover:shadow-[0_0_18px_rgba(59,130,246,0.5)] transition-all cursor-default group backdrop-blur-md"
              >
                <div className="w-5 h-5 rounded bg-[#3178c6] flex items-center justify-center text-[10px] font-mono font-bold text-white group-hover:scale-110 transition-transform shadow-sm">
                  TS
                </div>
              </div>

              {/* MongoDB */}
              <div
                title="MongoDB"
                className="w-10 h-10 rounded-2xl bg-[#0b1224]/80 border border-emerald-500/40 flex items-center justify-center hover:border-emerald-400 hover:shadow-[0_0_18px_rgba(16,185,129,0.5)] transition-all cursor-default group backdrop-blur-md"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#10b981] group-hover:scale-110 transition-transform">
                  <path d="M12 2C12 2 6.5 7.8 6.5 13.5C6.5 17.5 9 20.8 12 22C15 20.8 17.5 17.5 17.5 13.5C17.5 7.8 12 2 12 2ZM11.2 19.8V4.8C9 7.2 8 10.5 8 13.5C8 16.5 9.4 18.9 11.2 19.8Z" />
                </svg>
              </div>

              {/* PostgreSQL */}
              <div
                title="PostgreSQL"
                className="w-10 h-10 rounded-2xl bg-[#0b1224]/80 border border-indigo-500/40 flex items-center justify-center hover:border-indigo-400 hover:shadow-[0_0_18px_rgba(99,102,241,0.5)] transition-all cursor-default group backdrop-blur-md"
              >
                <svg viewBox="0 0 32 32" className="w-5 h-5 fill-[#818cf8] group-hover:scale-110 transition-transform">
                  <path d="M16 2C9.4 2 4 6.7 4 12.5C4 16.2 6.3 19.5 9.8 21.2C9.4 22.3 8.7 23.5 7.8 24.5C9.8 24.3 12 23.3 13.6 22C14.4 22.2 15.2 22.3 16 22.3C22.6 22.3 28 17.6 28 11.8C28 6 22.6 2 16 2Z" />
                </svg>
              </div>
            </div>

            {/* Action Buttons: Explore My Work & Watch Intro */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gradient-to-r from-[#9333ea] via-[#a855f7] to-[#d946ef] text-white font-medium text-xs sm:text-sm font-mono tracking-wider shadow-[0_0_25px_rgba(168,85,247,0.6)] hover:shadow-[0_0_35px_rgba(168,85,247,0.9)] hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <Rocket className="w-4 h-4 text-white group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#0b1224]/80 border border-white/20 text-white font-medium text-xs sm:text-sm font-mono tracking-wider hover:bg-white/10 hover:border-white/40 backdrop-blur-md active:scale-[0.98] transition-all shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
              >
                <div className="w-5 h-5 rounded-full border border-white/50 flex items-center justify-center group-hover:border-white group-hover:scale-105 transition-all">
                  <Play className="w-2.5 h-2.5 text-white fill-white ml-0.5" />
                </div>
                <span>Watch Intro</span>
              </a>
            </div>

            {/* Professional Statistics: 4 Sleek Horizontal Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5 pt-2">
              {/* 1.9+ Years Experience */}
              <div className="flex items-center gap-2.5 p-2.5 sm:p-3 rounded-2xl bg-[#080d1e]/75 border border-white/10 backdrop-blur-md hover:border-purple-400/50 transition-colors shadow-sm">
                <div className="w-8 h-8 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center shrink-0 text-purple-300">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-base sm:text-lg font-bold text-white font-mono leading-tight">1.9+</div>
                  <div className="text-[10px] text-gray-300 leading-tight">Years Experience</div>
                </div>
              </div>

              {/* 3+ Major Projects */}
              <div className="flex items-center gap-2.5 p-2.5 sm:p-3 rounded-2xl bg-[#080d1e]/75 border border-white/10 backdrop-blur-md hover:border-cyan-400/50 transition-colors shadow-sm">
                <div className="w-8 h-8 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center shrink-0 text-cyan-300">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-base sm:text-lg font-bold text-white font-mono leading-tight">3+</div>
                  <div className="text-[10px] text-gray-300 leading-tight">Major Projects</div>
                </div>
              </div>

              {/* 10+ Modules Built */}
              <div className="flex items-center gap-2.5 p-2.5 sm:p-3 rounded-2xl bg-[#080d1e]/75 border border-white/10 backdrop-blur-md hover:border-purple-400/50 transition-colors shadow-sm">
                <div className="w-8 h-8 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center shrink-0 text-purple-300">
                  <Code2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-base sm:text-lg font-bold text-white font-mono leading-tight">10+</div>
                  <div className="text-[10px] text-gray-300 leading-tight">Modules Built</div>
                </div>
              </div>

              {/* 3 Platforms */}
              <div className="flex items-center gap-2.5 p-2.5 sm:p-3 rounded-2xl bg-[#080d1e]/75 border border-white/10 backdrop-blur-md hover:border-cyan-400/50 transition-colors shadow-sm">
                <div className="w-8 h-8 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center shrink-0 text-cyan-300">
                  <Smartphone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-base sm:text-lg font-bold text-white font-mono leading-tight">3</div>
                  <div className="text-[10px] text-gray-300 leading-tight">Platforms (Web, Android, iOS)</div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Floating Workspace Cutout (Large & Prominent Matching Reference) */}
          <div className="lg:col-span-7 xl:col-span-7 2xl:col-span-7 relative w-full flex items-center justify-center lg:justify-end lg:-mr-6 xl:-mr-10 2xl:-mr-14">
            <FloatingWorkspaceGraphic />
          </div>

        </div>
      </div>

      {/* BOTTOM FEATURED PROJECT SHOWCASE (Exact Match to Reference Mockup) */}
      <Container size="xl" className="relative z-10 w-full">
        <div className="w-full rounded-3xl bg-[#080e22]/80 border border-white/15 backdrop-blur-xl p-5 sm:p-6 shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            {/* Left Column: Project Badge, Title, Subtitle, Description & Action */}
            <div className="lg:col-span-5 space-y-2 text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/50 text-[11px] font-mono text-purple-300 font-semibold shadow-[0_0_12px_rgba(168,85,247,0.3)]">
                <span>✦</span>
                <span>Featured Project</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {currentProject.name}
              </h3>

              <div className="text-xs sm:text-sm font-semibold text-gray-200">
                {currentProject.subtitle}
              </div>

              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-md pt-1">
                {currentProject.description}
              </p>

              <div className="pt-2">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-purple-400/60 text-white text-xs font-mono font-medium hover:bg-purple-600/25 hover:border-purple-300 transition-all shadow-[0_0_15px_rgba(168,85,247,0.25)]"
                >
                  <span>View Project</span>
                  <ArrowRight className="w-3.5 h-3.5 text-purple-300" />
                </a>
              </div>
            </div>

            {/* Center Column: 3D Perspective JalSaathi Dashboard & Mobile Mockup with Glowing Ring */}
            <div className="lg:col-span-4 flex items-center justify-center py-2 lg:py-0">
              <div className="relative w-full max-w-[360px] aspect-[568/254] flex items-center justify-center">
                <Image
                  src="/images/jalsaathi-hero-mockup-hd.png"
                  alt={`${currentProject.name} 3D Preview`}
                  fill
                  sizes="360px"
                  className="object-contain drop-shadow-[0_15px_35px_rgba(0,0,0,0.85)] drop-shadow-[0_0_25px_rgba(168,85,247,0.4)]"
                />
              </div>
            </div>

            {/* Right Column: 3 Vertical Switchable Project Tabs */}
            <div className="lg:col-span-3 flex flex-col gap-2.5 justify-center">
              {FEATURED_PROJECTS.map((project) => {
                const isSelected = activeProject === project.id;
                const IconComponent = project.icon;

                return (
                  <button
                    key={project.id}
                    onClick={() => setActiveProject(project.id)}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-left transition-all text-xs font-mono select-none",
                      isSelected
                        ? "bg-purple-600/30 border border-purple-400/80 text-white shadow-[0_0_20px_rgba(168,85,247,0.4)] font-bold"
                        : "bg-white/[0.03] border border-white/10 text-gray-300 hover:text-white hover:bg-white/[0.07] hover:border-white/20"
                    )}
                  >
                    <div
                      className={cn(
                        "w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors",
                        isSelected
                          ? "bg-purple-500/30 text-purple-200"
                          : "bg-white/5 text-gray-400"
                      )}
                    >
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <span className="truncate text-xs sm:text-sm font-medium">
                      {project.name}
                    </span>
                  </button>
                );
              })}
            </div>

          </div>
        </div>
      </Container>
    </section>
  );
};

export default HeroSection;
