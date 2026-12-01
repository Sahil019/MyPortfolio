"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Code2,
  Database,
  Cpu,
  Layers,
  Globe,
  Radio,
  Server,
  FileCode,
  Terminal,
  Sparkles,
} from "lucide-react";

interface SolarNode {
  id: string;
  name: string;
  category: "frontend" | "backend" | "database" | "tools";
  color: string;
  icon: React.ElementType;
  focus: string;
}

interface MeteoroidNode {
  id: string;
  name: string;
  src: string;
  size: number; // in pixels
}

// Inner Orbit (Radius 165px, 45s slow rotation)
const INNER_NODES: (SolarNode | MeteoroidNode)[] = [
  {
    id: "react",
    name: "React",
    category: "frontend",
    color: "#00f0ff",
    icon: Globe,
    focus: "Component Architecture, Virtual DOM & Custom Hooks",
  },
  {
    id: "meteoroid-inner-1",
    name: "Crystal Moonlet",
    src: "/images/meteoroid-4.png",
    size: 24,
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "frontend",
    color: "#60a5fa",
    icon: Code2,
    focus: "Strict Type Inference, Interfaces & Scalable Schemas",
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "frontend",
    color: "#ffffff",
    icon: Globe,
    focus: "App Router, Server Components & Static Optimization",
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "frontend",
    color: "#facc15",
    icon: FileCode,
    focus: "ES6+, Async Event Loop, Closures & Modern APIs",
  },
];

// Middle Orbit (Radius 265px, 65s slow rotation)
const MIDDLE_NODES: (SolarNode | MeteoroidNode)[] = [
  {
    id: "node",
    name: "Node.js",
    category: "backend",
    color: "#22c55e",
    icon: Cpu,
    focus: "Event-driven runtime & high-throughput asynchronous logic",
  },
  {
    id: "meteoroid-mid-1",
    name: "Amber Star Pebble",
    src: "/images/meteoroid-6.png",
    size: 26,
  },
  {
    id: "python",
    name: "Python",
    category: "backend",
    color: "#38bdf8",
    icon: Terminal,
    focus: "Automation scripts, data pipelines & ML experimentation",
  },
  {
    id: "rest-apis",
    name: "REST APIs",
    category: "backend",
    color: "#00f0ff",
    icon: Server,
    focus: "Stateless HTTP contracts, validation & response schemas",
  },
  {
    id: "meteoroid-mid-2",
    name: "Starlight Moonlet",
    src: "/images/meteoroid-7.png",
    size: 22,
  },
  {
    id: "express",
    name: "Express.js",
    category: "backend",
    color: "#94a3b8",
    icon: Layers,
    focus: "Middleware chaining, route guards & error boundaries",
  },
];

// Outer Orbit (Radius 365px, 85s slow rotation)
const OUTER_NODES: (SolarNode | MeteoroidNode)[] = [
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "database",
    color: "#38bdf8",
    icon: Server,
    focus: "Relational integrity, complex joins & ACID compliance",
  },
  {
    id: "meteoroid-out-1",
    name: "Void Shard Asteroid",
    src: "/images/meteoroid-5.png",
    size: 28,
  },
  {
    id: "mongodb",
    name: "MongoDB",
    category: "database",
    color: "#10b981",
    icon: Database,
    focus: "NoSQL document collections, aggregation pipelines & indexing",
  },
  {
    id: "socket-io",
    name: "Socket.io",
    category: "backend",
    color: "#d946ef",
    icon: Radio,
    focus: "Real-time bidirectional WebSockets & live telemetry sync",
  },
  {
    id: "mysql",
    name: "MySQL",
    category: "database",
    color: "#f59e0b",
    icon: Database,
    focus: "Relational schema design, normalization & query optimization",
  },
  {
    id: "git",
    name: "Git & GitHub",
    category: "tools",
    color: "#f97316",
    icon: Code2,
    focus: "Branching strategies, CI/CD integrations & code reviews",
  },
];

export const SkillsSolarSystem: React.FC = () => {
  const [activeSkill, setActiveSkill] = useState<SolarNode | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
      }}
      className={`relative w-full h-[520px] sm:h-[600px] lg:h-[680px] xl:h-[720px] flex items-center justify-center overflow-hidden select-none ${
        isPaused ? "orbit-paused" : ""
      }`}
    >
      {/* 1. DEEP SPACE AMBIENT RADIAL LIGHT */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10">
        <div className="w-[500px] sm:w-[680px] h-[500px] sm:h-[680px] rounded-full bg-gradient-to-tr from-amber-500/10 via-fuchsia-600/10 to-cyan-500/10 blur-3xl opacity-75" />
      </div>

      {/* 2. SATURN-LIKE TILTED ELLIPTICAL RINGS & ORBITS CONTAINER */}
      <div className="relative w-full h-full flex items-center justify-center">
        
        {/* ========================================================
            INNER ORBIT (Radius: 165px, Speed: 45s)
        ======================================================== */}
        {/* Ring Track visual */}
        <div className="absolute w-[330px] h-[330px] rounded-full border border-cyan-500/20 shadow-[0_0_15px_rgba(0,240,255,0.08)] pointer-events-none" />
        
        {/* Orbit Rotating Container */}
        <div
          style={{ "--orbit-speed": "45s" } as React.CSSProperties}
          className="absolute w-[330px] h-[330px] rounded-full animate-solar-orbit pointer-events-none"
        >
          {INNER_NODES.map((item, idx) => {
            const angle = (idx / INNER_NODES.length) * 360;
            const isMeteoroid = "src" in item;

            return (
              <div
                key={item.id}
                style={{
                  transform: `rotate(${angle}deg) translate(165px) rotate(-${angle}deg)`,
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
              >
                {/* Counter-rotation to keep badges upright & readable */}
                <div
                  style={{ "--orbit-speed": "45s" } as React.CSSProperties}
                  className="animate-solar-counter"
                >
                  {isMeteoroid ? (
                    <div
                      className="transition-transform hover:scale-125 cursor-default"
                      title={item.name}
                    >
                      <Image
                        src={item.src}
                        alt={item.name}
                        width={item.size}
                        height={item.size}
                        unoptimized
                        className="object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)] pointer-events-none"
                      />
                    </div>
                  ) : (
                    <button
                      onClick={() => setActiveSkill(item)}
                      onMouseEnter={() => setActiveSkill(item)}
                      className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-full cursor-pointer transition-all duration-300 shadow-md ${
                        activeSkill?.id === item.id
                          ? "bg-[#0b0f19] border-2 scale-110 shadow-[0_0_20px_rgba(0,240,255,0.4)] z-40"
                          : "bg-[#0b0f19]/90 border border-white/20 hover:border-cyan-400 hover:scale-105"
                      }`}
                      style={{
                        borderColor:
                          activeSkill?.id === item.id ? item.color : undefined,
                      }}
                    >
                      <div
                        className="w-4 h-4 flex items-center justify-center shrink-0"
                        style={{ color: item.color }}
                      >
                        <item.icon className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-white whitespace-nowrap">
                        {item.name}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* ========================================================
            MIDDLE ORBIT (Radius: 265px, Speed: 65s)
        ======================================================== */}
        {/* Ring Track Visual (Dashed golden amber Saturn ring) */}
        <div className="absolute w-[530px] h-[530px] rounded-full border border-dashed border-amber-400/20 shadow-[0_0_20px_rgba(245,158,11,0.06)] pointer-events-none" />
        
        {/* Orbit Rotating Container */}
        <div
          style={{ "--orbit-speed": "65s" } as React.CSSProperties}
          className="absolute w-[530px] h-[530px] rounded-full animate-solar-orbit pointer-events-none"
        >
          {MIDDLE_NODES.map((item, idx) => {
            const angle = (idx / MIDDLE_NODES.length) * 360;
            const isMeteoroid = "src" in item;

            return (
              <div
                key={item.id}
                style={{
                  transform: `rotate(${angle}deg) translate(265px) rotate(-${angle}deg)`,
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
              >
                <div
                  style={{ "--orbit-speed": "65s" } as React.CSSProperties}
                  className="animate-solar-counter"
                >
                  {isMeteoroid ? (
                    <div
                      className="transition-transform hover:scale-125 cursor-default"
                      title={item.name}
                    >
                      <Image
                        src={item.src}
                        alt={item.name}
                        width={item.size}
                        height={item.size}
                        unoptimized
                        className="object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)] pointer-events-none"
                      />
                    </div>
                  ) : (
                    <button
                      onClick={() => setActiveSkill(item)}
                      onMouseEnter={() => setActiveSkill(item)}
                      className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-full cursor-pointer transition-all duration-300 shadow-md ${
                        activeSkill?.id === item.id
                          ? "bg-[#0b0f19] border-2 scale-110 shadow-[0_0_20px_rgba(245,158,11,0.4)] z-40"
                          : "bg-[#0b0f19]/90 border border-white/20 hover:border-amber-400 hover:scale-105"
                      }`}
                      style={{
                        borderColor:
                          activeSkill?.id === item.id ? item.color : undefined,
                      }}
                    >
                      <div
                        className="w-4 h-4 flex items-center justify-center shrink-0"
                        style={{ color: item.color }}
                      >
                        <item.icon className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-white whitespace-nowrap">
                        {item.name}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* ========================================================
            OUTER ORBIT (Radius: 365px, Speed: 85s)
        ======================================================== */}
        {/* Ring Track Visual */}
        <div className="absolute w-[730px] h-[730px] rounded-full border border-fuchsia-500/20 shadow-[0_0_20px_rgba(217,70,239,0.06)] pointer-events-none" />
        
        {/* Orbit Rotating Container */}
        <div
          style={{ "--orbit-speed": "85s" } as React.CSSProperties}
          className="absolute w-[730px] h-[730px] rounded-full animate-solar-orbit pointer-events-none"
        >
          {OUTER_NODES.map((item, idx) => {
            const angle = (idx / OUTER_NODES.length) * 360;
            const isMeteoroid = "src" in item;

            return (
              <div
                key={item.id}
                style={{
                  transform: `rotate(${angle}deg) translate(365px) rotate(-${angle}deg)`,
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
              >
                <div
                  style={{ "--orbit-speed": "85s" } as React.CSSProperties}
                  className="animate-solar-counter"
                >
                  {isMeteoroid ? (
                    <div
                      className="transition-transform hover:scale-125 cursor-default"
                      title={item.name}
                    >
                      <Image
                        src={item.src}
                        alt={item.name}
                        width={item.size}
                        height={item.size}
                        unoptimized
                        className="object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)] pointer-events-none"
                      />
                    </div>
                  ) : (
                    <button
                      onClick={() => setActiveSkill(item)}
                      onMouseEnter={() => setActiveSkill(item)}
                      className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-full cursor-pointer transition-all duration-300 shadow-md ${
                        activeSkill?.id === item.id
                          ? "bg-[#0b0f19] border-2 scale-110 shadow-[0_0_20px_rgba(217,70,239,0.4)] z-40"
                          : "bg-[#0b0f19]/90 border border-white/20 hover:border-fuchsia-400 hover:scale-105"
                      }`}
                      style={{
                        borderColor:
                          activeSkill?.id === item.id ? item.color : undefined,
                      }}
                    >
                      <div
                        className="w-4 h-4 flex items-center justify-center shrink-0"
                        style={{ color: item.color }}
                      >
                        <item.icon className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-white whitespace-nowrap">
                        {item.name}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* ========================================================
            3. CENTRAL CELESTIAL SUN (The Generated Radiant Solar Core)
        ======================================================== */}
        <div className="relative z-30 flex flex-col items-center justify-center pointer-events-none">
          {/* Coronal Breathing Aura */}
          <div className="absolute w-[180px] sm:w-[220px] h-[180px] sm:h-[220px] rounded-full bg-gradient-to-tr from-amber-500/35 via-orange-500/25 to-cyan-400/20 blur-xl animate-pulse pointer-events-none" />

          {/* Generated High-Resolution Radiant Solar Core Image */}
          <div className="relative w-28 h-28 sm:w-36 sm:h-36 lg:w-44 lg:h-44 flex items-center justify-center select-none pointer-events-auto">
            <Image
              src="/images/celestial-solar-core.webp"
              alt="Celestial Solar Core Anchor"
              width={512}
              height={512}
              priority
              className="w-full h-full object-contain drop-shadow-[0_0_35px_rgba(245,158,11,0.65)] pointer-events-none animate-spin-slow"
              style={{ animationDuration: "120s" }}
            />

            {/* Central High-Tech Monogram Badge */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="px-2.5 py-1 rounded-full bg-black/85 border border-amber-400/60 shadow-[0_0_15px_rgba(245,158,11,0.7)] backdrop-blur-sm">
                <span className="font-mono font-extrabold text-[10px] sm:text-xs text-amber-300 tracking-wider">
                  SOLAR HUB
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* 4. ACTIVE SKILL DETAIL CARD (Floats elegantly at bottom on hover / click) */}
      {activeSkill && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-2xl bg-[#080d1e]/95 border border-cyan-400/40 shadow-[0_10px_30px_rgba(0,0,0,0.85)] flex items-center gap-3 backdrop-blur-md max-w-[90%] sm:max-w-md animate-fade-in pointer-events-none">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border border-white/20"
            style={{
              backgroundColor: `${activeSkill.color}20`,
              color: activeSkill.color,
            }}
          >
            <activeSkill.icon className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-sm text-white">
                {activeSkill.name}
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/10 text-cyan-300 uppercase tracking-wider">
                {activeSkill.category}
              </span>
            </div>
            <p className="text-xs text-gray-300 font-sans line-clamp-1">
              {activeSkill.focus}
            </p>
          </div>
        </div>
      )}

      {/* 5. FOOTER SOLAR SYSTEM HINT */}
      <div className="absolute bottom-2 left-6 pointer-events-none hidden sm:flex items-center gap-2 text-[10px] font-mono text-gray-400">
        <Sparkles className="w-3 h-3 text-amber-400 animate-pulse" />
        <span>Solar Tech Constellation &bull; Hover to Pause &amp; Inspect</span>
      </div>
    </div>
  );
};

export default SkillsSolarSystem;
