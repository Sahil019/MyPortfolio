"use client";

import React, { useRef, useState, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import {
  Code2,
  Database,
  Cpu,
  Layers,
  Smartphone,
  Globe,
  Radio,
  Lock,
  Server,
  FileCode,
  Palette,
  Workflow,
} from "lucide-react";

export interface SkillNode {
  name: string;
  category: "frontend" | "backend" | "database";
  tierRadius: number;
  speed: number;
  angleOffset: number;
  color: string;
  focus: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
}

const ORBITAL_SKILLS: SkillNode[] = [
  // Database Tier (Inner Ring, Radius ~ 1.7)
  {
    name: "MongoDB",
    category: "database",
    tierRadius: 1.7,
    speed: 0.35,
    angleOffset: 0,
    color: "#10b981",
    focus: "NoSQL & Document Collections",
    icon: Database,
  },
  {
    name: "PostgreSQL",
    category: "database",
    tierRadius: 1.7,
    speed: 0.35,
    angleOffset: (Math.PI * 2) / 3,
    color: "#38bdf8",
    focus: "Relational Modeling & Schema Design",
    icon: Server,
  },
  {
    name: "MySQL",
    category: "database",
    tierRadius: 1.7,
    speed: 0.35,
    angleOffset: (Math.PI * 4) / 3,
    color: "#f59e0b",
    focus: "Relational Queries & Indexing",
    icon: Database,
  },

  // Backend Tier (Middle Ring, Radius ~ 2.65)
  {
    name: "Node.js",
    category: "backend",
    tierRadius: 2.65,
    speed: -0.25,
    angleOffset: 0,
    color: "#22c55e",
    focus: "Asynchronous Server Runtimes",
    icon: Cpu,
  },
  {
    name: "Express.js",
    category: "backend",
    tierRadius: 2.65,
    speed: -0.25,
    angleOffset: (Math.PI * 2) / 5,
    color: "#cbd5e1",
    focus: "REST Routing & Middleware Pipelines",
    icon: Layers,
  },
  {
    name: "REST APIs",
    category: "backend",
    tierRadius: 2.65,
    speed: -0.25,
    angleOffset: (Math.PI * 4) / 5,
    color: "#00f0ff",
    focus: "Stateless Endpoints & JSON Contracts",
    icon: Server,
  },
  {
    name: "Socket.io",
    category: "backend",
    tierRadius: 2.65,
    speed: -0.25,
    angleOffset: (Math.PI * 6) / 5,
    color: "#d946ef",
    focus: "Full-Duplex Real-Time Sync",
    icon: Radio,
  },
  {
    name: "JWT Auth",
    category: "backend",
    tierRadius: 2.65,
    speed: -0.25,
    angleOffset: (Math.PI * 8) / 5,
    color: "#fb7185",
    focus: "Token Verification & RBAC Security",
    icon: Lock,
  },

  // Frontend Tier (Outer Ring, Radius ~ 3.65)
  {
    name: "React.js",
    category: "frontend",
    tierRadius: 3.65,
    speed: 0.18,
    angleOffset: 0,
    color: "#00f0ff",
    focus: "Component Life-Cycle & State",
    icon: Globe,
  },
  {
    name: "React Native",
    category: "frontend",
    tierRadius: 3.65,
    speed: 0.18,
    angleOffset: (Math.PI * 2) / 6,
    color: "#38bdf8",
    focus: "Cross-Platform Android & iOS UI",
    icon: Smartphone,
  },
  {
    name: "TypeScript",
    category: "frontend",
    tierRadius: 3.65,
    speed: 0.18,
    angleOffset: (Math.PI * 4) / 6,
    color: "#60a5fa",
    focus: "Type Safety & Interfaces",
    icon: Code2,
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    tierRadius: 3.65,
    speed: 0.18,
    angleOffset: (Math.PI * 6) / 6,
    color: "#38bdf8",
    focus: "Responsive Utility-First Styling",
    icon: Palette,
  },
  {
    name: "Redux Toolkit",
    category: "frontend",
    tierRadius: 3.65,
    speed: 0.18,
    angleOffset: (Math.PI * 8) / 6,
    color: "#a855f7",
    focus: "Predictable Global State Slices",
    icon: Workflow,
  },
  {
    name: "JavaScript",
    category: "frontend",
    tierRadius: 3.65,
    speed: 0.18,
    angleOffset: (Math.PI * 10) / 6,
    color: "#facc15",
    focus: "ES6+ Modern Syntax & DOM",
    icon: FileCode,
  },
];

/**
 * Ring Track for each Category Tier
 */
function TierOrbitTrack({ radius, color, inclination = 0 }: { radius: number; color: string; inclination?: number }) {
  const lineObject = useMemo(() => {
    const pts = [];
    const segments = 80;
    for (let i = 0; i <= segments; i++) {
      const theta = (i / segments) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(theta) * radius, 0, Math.sin(theta) * radius));
    }
    const geom = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({
      color: new THREE.Color(color),
      transparent: true,
      opacity: 0.22,
    });
    return new THREE.Line(geom, mat);
  }, [radius, color]);

  return (
    <group rotation={[inclination, 0, inclination * 0.4]}>
      <primitive object={lineObject} />
    </group>
  );
}

/**
 * Central Skill Identity Object
 */
function CentralIdentityCore({ isPaused }: { isPaused: boolean }) {
  const coreRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.y = t * (isPaused ? 0.05 : 0.3);
      coreRef.current.rotation.x = Math.sin(t * 0.2) * 0.15;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = -t * (isPaused ? 0.05 : 0.2);
    }
  });

  return (
    <group>
      {/* Central Gem */}
      <mesh ref={coreRef}>
        <dodecahedronGeometry args={[0.65, 0]} />
        <meshStandardMaterial
          color="#00f0ff"
          emissive="#00f0ff"
          emissiveIntensity={0.65}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* Holographic Gyro Ring */}
      <mesh ref={outerRingRef} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[0.95, 0.015, 16, 64]} />
        <meshBasicMaterial color="#d946ef" transparent opacity={0.45} />
      </mesh>

      {/* Center Label */}
      <Html center position={[0, 0, 0]} distanceFactor={6} pointerEvents="none">
        <div className="select-none flex items-center justify-center w-9 h-9 rounded-full bg-black/85 border border-neon-cyan shadow-[0_0_15px_rgba(0,240,255,0.7)]">
          <span className="font-mono font-bold text-white text-xs tracking-tight text-glow-cyan">
            STACK
          </span>
        </div>
      </Html>
    </group>
  );
}

/**
 * Orbiting Skill Node
 */
function OrbitingSkillNode({
  skill,
  isPaused,
  onHover,
  activeSkill,
}: {
  skill: SkillNode;
  isPaused: boolean;
  onHover: (name: string | null) => void;
  activeSkill: string | null;
}) {
  const nodeRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const currentAngle = useRef(skill.angleOffset);
  const isSelected = activeSkill === skill.name || hovered;
  const Icon = skill.icon;

  useFrame((_, delta) => {
    if (!nodeRef.current) return;
    // Slow or pause when hovered
    const speedMultiplier = isPaused ? 0.1 : 1.0;
    currentAngle.current += skill.speed * delta * speedMultiplier;

    const x = Math.cos(currentAngle.current) * skill.tierRadius;
    const z = Math.sin(currentAngle.current) * skill.tierRadius;
    const y = Math.sin(currentAngle.current * 1.5) * 0.15;

    nodeRef.current.position.set(x, y, z);
  });

  return (
    <group ref={nodeRef}>
      {/* Node Sphere */}
      <mesh
        onPointerOver={() => {
          setHovered(true);
          onHover(skill.name);
        }}
        onPointerOut={() => {
          setHovered(false);
          onHover(null);
        }}
      >
        <sphereGeometry args={[0.13, 16, 16]} />
        <meshStandardMaterial
          color={skill.color}
          emissive={skill.color}
          emissiveIntensity={isSelected ? 1.6 : 0.8}
          roughness={0.2}
        />
      </mesh>

      {/* HTML Floating Badge with Hover Label */}
      <Html
        center
        distanceFactor={6.5}
        className="pointer-events-auto select-none"
        style={{ transition: "all 0.2s ease" }}
      >
        <div
          onMouseEnter={() => {
            setHovered(true);
            onHover(skill.name);
          }}
          onMouseLeave={() => {
            setHovered(false);
            onHover(null);
          }}
          className={`flex items-center gap-1.5 px-2.5 py-1.2 rounded-full cursor-pointer transition-all duration-300 ${
            isSelected
              ? "bg-[#0b0f19] border-2 scale-110 shadow-[0_0_20px_rgba(0,240,255,0.45)] z-50"
              : "bg-[#0b0f19]/90 border border-white/20 hover:border-white/40 scale-100"
          }`}
          style={{ borderColor: isSelected ? skill.color : undefined }}
        >
          <div className="w-3.5 h-3.5 flex items-center justify-center shrink-0" style={{ color: skill.color }}>
            <Icon className="w-3 h-3" />
          </div>
          <span className="font-mono text-[10px] font-semibold text-white whitespace-nowrap">
            {skill.name}
          </span>

          {/* Interactive Hover Detail Box */}
          {isSelected && (
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1.5 rounded-lg bg-surface/95 border border-white/20 shadow-xl text-center pointer-events-none z-50 whitespace-nowrap animate-fade-in">
              <span className="text-[10px] font-mono text-gray-300 block">
                {skill.focus}
              </span>
              <span className="text-[9px] font-mono uppercase tracking-wider text-gray-500 block mt-0.5">
                {skill.category} Tier
              </span>
            </div>
          )}
        </div>
      </Html>
    </group>
  );
}

/**
 * Scene Rig with Responsive Camera Tilt & Hover Control
 */
function OrbitalRig({
  activeSkill,
  setActiveSkill,
  isPaused,
  setIsPaused,
}: {
  activeSkill: string | null;
  setActiveSkill: (name: string | null) => void;
  isPaused: boolean;
  setIsPaused: (paused: boolean) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const targetRot = useRef({ x: 0.25, y: 0 });

  useFrame((state) => {
    if (!groupRef.current) return;
    const px = state.pointer.x;
    const py = state.pointer.y;

    targetRot.current.y = THREE.MathUtils.lerp(targetRot.current.y, px * 0.25, 0.05);
    targetRot.current.x = THREE.MathUtils.lerp(targetRot.current.x, 0.25 - py * 0.15, 0.05);

    groupRef.current.rotation.y = targetRot.current.y;
    groupRef.current.rotation.x = targetRot.current.x;
  });

  return (
    <group
      ref={groupRef}
      onPointerOver={() => setIsPaused(true)}
      onPointerOut={() => setIsPaused(false)}
    >
      {/* Central Core */}
      <CentralIdentityCore isPaused={isPaused} />

      {/* 3 Distinct Category Orbital Tracks */}
      <TierOrbitTrack radius={1.7} color="#10b981" inclination={0.15} />
      <TierOrbitTrack radius={2.65} color="#d946ef" inclination={-0.2} />
      <TierOrbitTrack radius={3.65} color="#00f0ff" inclination={0.1} />

      {/* Orbiting Skill Nodes */}
      {ORBITAL_SKILLS.map((skill) => (
        <OrbitingSkillNode
          key={skill.name}
          skill={skill}
          isPaused={isPaused}
          onHover={setActiveSkill}
          activeSkill={activeSkill}
        />
      ))}
    </group>
  );
}

export function SkillsOrbitalScene() {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  // Performance: only render 3D canvas when visible in viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[460px] sm:h-[520px] lg:h-[580px] select-none"
    >
      {/* Ambient Radial Haze */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[360px] sm:w-[480px] h-[360px] sm:h-[480px] rounded-full bg-gradient-to-tr from-neon-cyan/10 via-neon-purple/10 to-transparent blur-3xl opacity-70" />
      </div>

      <Canvas
        camera={{ position: [0, 2.2, 5.8], fov: 46 }}
        dpr={[1, 1.5]}
        frameloop={inView ? "always" : "never"}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.75} />
        <pointLight position={[4, 5, 4]} intensity={1.5} color="#00f0ff" />
        <pointLight position={[-4, -3, 3]} intensity={1.3} color="#d946ef" />
        <OrbitalRig
          activeSkill={activeSkill}
          setActiveSkill={setActiveSkill}
          isPaused={isPaused}
          setIsPaused={setIsPaused}
        />
      </Canvas>

      {/* Orbit Tier Legends */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 pointer-events-none flex flex-wrap items-center justify-center gap-4 text-[10px] font-mono tracking-wider uppercase text-gray-400 bg-black/40 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10">
        <span className="flex items-center gap-1.5 text-emerald-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#10b981]" />
          Databases (Inner)
        </span>
        <span className="text-gray-600">&bull;</span>
        <span className="flex items-center gap-1.5 text-neon-purple">
          <span className="w-2 h-2 rounded-full bg-neon-purple shadow-neon-purple" />
          Backend (Middle)
        </span>
        <span className="text-gray-600">&bull;</span>
        <span className="flex items-center gap-1.5 text-neon-cyan">
          <span className="w-2 h-2 rounded-full bg-neon-cyan shadow-neon-cyan" />
          Frontend (Outer)
        </span>
      </div>
    </div>
  );
}

export default SkillsOrbitalScene;
