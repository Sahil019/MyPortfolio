"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import {
  Droplets,
  UtensilsCrossed,
  Waves,
  ArrowRight,
  X,
  Sparkles,
  CheckCircle2,
  Terminal,
} from "lucide-react";

interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  deviceLabel: string;
  icon: React.ElementType;
  iconColor: string;
  badgeBg: string;
  cardBorderHover: string;
  mockupSrc: string;
  tags: string[];
  shortDescription: string;
  fullDescription: string;
  features: string[];
  architecture: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: "jalsaathi",
    number: "01",
    title: "JalSaathi",
    category: "Smart Water Delivery Ecosystem",
    deviceLabel: "jalsaathi.app / mobile-fleet",
    icon: Droplets,
    iconColor: "text-cyan-400",
    badgeBg: "bg-cyan-500/10 border-cyan-500/30",
    cardBorderHover: "hover:border-cyan-400/50 hover:shadow-[0_0_35px_rgba(0,240,255,0.2)]",
    mockupSrc: "/images/project-preview-jalsaathi.webp",
    tags: ["React Native", "Node.js", "MongoDB"],
    shortDescription:
      "Smart water delivery platform with multi-role functionality, delivery tracking, and dynamic scheduling.",
    fullDescription:
      "A comprehensive, real-time water logistics and tanker delivery orchestration ecosystem. Built for residential societies, municipal zones, and industrial water consumers to streamline order tracking, route efficiency, and billing transparency.",
    features: [
      "Multi-role user authentication (Admin Dispatcher, Fleet Driver, Resident Customer)",
      "Real-time driver location plotting & interactive GPS route tracking",
      "Automated push & SMS notifications for order dispatch and delivery milestones",
      "Dynamic scheduling algorithms to optimize water distribution logistics",
    ],
    architecture:
      "Cross-platform React Native client powered by Node.js and Express RESTful microservices, MongoDB for document storage, and WebSocket streaming for live telemetry.",
  },
  {
    id: "messmate",
    number: "02",
    title: "Messmate",
    category: "Mess Attendance & Management",
    deviceLabel: "messmate.internal / portal",
    icon: UtensilsCrossed,
    iconColor: "text-amber-400",
    badgeBg: "bg-amber-500/10 border-amber-500/30",
    cardBorderHover: "hover:border-amber-400/50 hover:shadow-[0_0_35px_rgba(245,158,11,0.2)]",
    mockupSrc: "/images/project-preview-messmate.webp",
    tags: ["React.js", "Express.js", "PostgreSQL"],
    shortDescription:
      "Digital mess management solution designed to simplify attendance tracking and operational management.",
    fullDescription:
      "A digital operational dashboard for university student hostels and corporate dining facilities. Automates meal attendance validation via QR codes, monthly subscription accounting, and dietary headcount analytics.",
    features: [
      "Sub-second QR code scan & attendance validation workflow",
      "Dynamic monthly billing calculator with holiday leave credit offsets",
      "Dietary headcount analytics to minimize kitchen food wastage",
      "Role-Based Access Control (RBAC) for dining supervisors, finance, and students",
    ],
    architecture:
      "React.js single-page application communicating with Express.js APIs, utilizing PostgreSQL for ACID-compliant subscription ledger transactions and secure JWT sessions.",
  },
  {
    id: "deccan",
    number: "03",
    title: "Deccan Water Treatment",
    category: "Client Website & Admin Panel",
    deviceLabel: "deccanwatertreatment.com / live",
    icon: Waves,
    iconColor: "text-fuchsia-400",
    badgeBg: "bg-fuchsia-500/10 border-fuchsia-500/30",
    cardBorderHover: "hover:border-fuchsia-400/50 hover:shadow-[0_0_35px_rgba(217,70,239,0.2)]",
    mockupSrc: "/images/project-preview-deccan.webp",
    tags: ["Next.js", "SEO", "Vercel"],
    shortDescription:
      "Enterprise-focused website and product management experience for a water treatment solutions company.",
    fullDescription:
      "A fast, modern corporate web presence and secure administration portal for industrial water filtration and wastewater recycling solutions. Built for search engine dominance and qualified lead capture.",
    features: [
      "Ranked #1 for target regional industrial water treatment search keywords",
      "Sub-second page load speeds powered by Next.js Server Components and SSR",
      "Interactive industrial filtration catalog with dynamic inquiry routing",
      "Secured administrative panel for customer quotes & service request dispatch",
    ],
    architecture:
      "Next.js App Router deployed on the Vercel Edge Network, Tailwind CSS for ultra-fast styling, and automated Schema.org structured data for maximum SEO indexing.",
  },
];

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  // Handle Escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative w-full py-20 sm:py-24 lg:py-32 overflow-hidden bg-[#030712] border-t border-white/5"
    >
      {/* Background Subtle Cosmic Mist */}
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-600/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-cyan-600/10 blur-[150px] rounded-full" />
        <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-[#030712] to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#030712] to-transparent" />
      </div>

      {/* Left Vertical Pagination Indicator (preserves portfolio visual identity on 2XL displays) */}
      <div className="hidden 2xl:flex absolute left-8 top-1/2 -translate-y-1/2 flex-col items-center gap-3.5 z-20 pointer-events-none">
        <div className="w-4 h-4 rounded-full border-2 border-fuchsia-500 flex items-center justify-center shadow-[0_0_12px_rgba(217,70,239,0.8)]">
          <div className="w-1.5 h-1.5 rounded-full bg-fuchsia-400" />
        </div>
        <div className="w-2 h-2 rounded-full border border-gray-500/60" />
        <div className="w-2 h-2 rounded-full border border-gray-500/60" />
        <div className="w-2 h-2 rounded-full border border-gray-500/60" />
      </div>

      <Container size="xl" className="relative z-10">
        {/* Section Header */}
        <div className="space-y-3 mb-12 sm:mb-16 text-left max-w-3xl">
          {/* Eyebrow: FEATURED PROJECTS */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#080d1e]/80 border border-fuchsia-500/40 text-xs font-mono shadow-[0_0_18px_rgba(217,70,239,0.2)] backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-fuchsia-400" />
            <span className="text-gray-200 font-medium tracking-wide">FEATURED PROJECTS</span>
          </div>

          {/* Heading: Selected Work */}
          <h2
            id="projects-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white"
          >
            Selected Work
          </h2>

          {/* Subtitle / Description */}
          <p className="text-sm sm:text-base text-gray-400 font-normal leading-relaxed">
            Real-world projects solving practical problems through thoughtful design, modern technologies, and end-to-end development.
          </p>
        </div>

        {/* 3 Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {PROJECTS.map((project) => {
            const Icon = project.icon;
            return (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className={`group relative flex flex-col justify-between rounded-2xl sm:rounded-3xl bg-[#080d1e]/90 border border-white/10 ${project.cardBorderHover} transition-all duration-300 overflow-hidden shadow-[0_12px_36px_rgba(0,0,0,0.5)] cursor-pointer hover:-translate-y-1.5`}
              >
                {/* Top Section: Polished Device Frame & Authentic Project Preview */}
                <div className="relative w-full overflow-hidden bg-[#050914] border-b border-white/5">
                  {/* Device Chrome Title Bar */}
                  <div className="flex items-center justify-between px-3.5 py-2 bg-[#090e1f] border-b border-white/[0.06]">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-red-500/60" />
                      <span className="w-2 h-2 rounded-full bg-amber-500/60" />
                      <span className="w-2 h-2 rounded-full bg-emerald-500/60" />
                    </div>
                    <div className="flex items-center gap-1 text-[10px] font-mono text-gray-400 truncate max-w-[180px]">
                      <Terminal className="w-3 h-3 text-gray-400 shrink-0" />
                      <span className="truncate">{project.deviceLabel}</span>
                    </div>
                    <span className="w-2 h-2" />
                  </div>

                  {/* Screenshot Image Container with Explicit Aspect Ratio (prevents CLS) */}
                  <div className="relative w-full aspect-[16/10] bg-[#070b18] overflow-hidden">
                    <Image
                      src={project.mockupSrc}
                      alt={`${project.title} - ${project.category} interface preview`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    {/* Subtle Gradient Shadow */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080d1e] via-transparent to-transparent opacity-60 pointer-events-none" />
                  </div>
                </div>

                {/* Bottom Section: Project Information & Actions */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4 text-left">
                  <div className="space-y-2">
                    {/* Project Number & Category Eyebrow */}
                    <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
                      <span className="font-bold text-gray-400">{project.number} {"//"}</span>
                      <span className="text-gray-400 truncate">{project.category}</span>
                    </div>

                    {/* Title & Icon Header */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border ${project.badgeBg}`}
                        >
                          <Icon className={`w-4 h-4 ${project.iconColor}`} />
                        </div>
                        <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                          {project.title}
                        </h3>
                      </div>

                      {/* Action Chevron Pill */}
                      <div className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/10 group-hover:border-cyan-400/50 flex items-center justify-center text-gray-300 group-hover:text-white transition-all shadow-sm">
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </div>

                    {/* Short Professional Description */}
                    <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-normal">
                      {project.shortDescription}
                    </p>
                  </div>

                  {/* Technology Stack Tags */}
                  <div className="space-y-3 pt-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-white/[0.03] border border-white/10 text-gray-300 group-hover:border-cyan-500/30 transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Secondary Action Text */}
                    <div className="flex items-center justify-between pt-2 border-t border-white/5 text-xs font-mono text-gray-400 group-hover:text-cyan-400 transition-colors">
                      <span>Inspect Architecture</span>
                      <span>Details &rarr;</span>
                    </div>
                  </div>
                </div>

                {/* Subtle Bottom Ambient Accent Glow */}
                <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            );
          })}
        </div>
      </Container>

      {/* Interactive Project Details Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-[#080d1e] border border-cyan-500/40 rounded-3xl p-6 sm:p-8 shadow-[0_0_60px_rgba(0,240,255,0.25)] max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Close Button */}
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-gray-300 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-3 mb-4 text-left">
              <div
                className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border ${selectedProject.badgeBg}`}
              >
                {React.createElement(selectedProject.icon, {
                  className: `w-5 h-5 ${selectedProject.iconColor}`,
                })}
              </div>
              <div>
                <span className="text-xs font-mono text-gray-400 block">
                  {selectedProject.number} {"//"} {selectedProject.category}
                </span>
                <h3 id="modal-title" className="text-2xl font-bold text-white tracking-tight">
                  {selectedProject.title}
                </h3>
              </div>
            </div>

            {/* Device Preview in Modal */}
            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-[#050914] border border-white/10 my-4">
              <Image
                src={selectedProject.mockupSrc}
                alt={`${selectedProject.title} full interface preview`}
                fill
                sizes="(max-width: 768px) 100vw, 640px"
                className="object-cover object-center"
              />
            </div>

            {/* Modal Body */}
            <div className="space-y-4 text-left">
              {/* Executive Overview */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-gray-400 mb-1.5">
                  Executive Overview
                </h4>
                <p className="text-sm text-gray-200 leading-relaxed font-normal">
                  {selectedProject.fullDescription}
                </p>
              </div>

              {/* Key Features */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-gray-400 mb-2">
                  Key Engineering Highlights
                </h4>
                <ul className="space-y-1.5">
                  {selectedProject.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technical Architecture */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-gray-400 mb-1.5">
                  System Architecture &amp; Data Pipeline
                </h4>
                <p className="text-xs text-gray-300 leading-relaxed font-mono bg-white/[0.02] p-3 rounded-xl border border-white/5">
                  {selectedProject.architecture}
                </p>
              </div>

              {/* Tech Stack Tags in Modal */}
              <div className="pt-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-gray-400 mb-2">
                  Verified Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full text-xs font-mono bg-white/[0.04] border border-white/10 text-gray-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProjectsSection;
