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
  Sparkles,
} from "lucide-react";

interface TechNodeData {
  id: string;
  name: string;
  tagline: string;
  color: string;
  orbitRadius: number;
  orbitSpeed: number;
  orbitInclination: number; // angle in radians
  initialPhase: number;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
}

const CONSTELLATION_NODES: TechNodeData[] = [
  {
    id: "react",
    name: "React",
    tagline: "Component Architecture & Hooks",
    color: "#61dafb",
    orbitRadius: 2.1,
    orbitSpeed: 0.45,
    orbitInclination: 0.2,
    initialPhase: 0,
    icon: Globe,
  },
  {
    id: "react-native",
    name: "React Native",
    tagline: "Cross-Platform Mobile Apps",
    color: "#00d8ff",
    orbitRadius: 2.6,
    orbitSpeed: 0.35,
    orbitInclination: -0.35,
    initialPhase: (Math.PI * 2) / 6,
    icon: Smartphone,
  },
  {
    id: "node",
    name: "Node.js",
    tagline: "High-Throughput REST & WebSockets",
    color: "#68a063",
    orbitRadius: 2.2,
    orbitSpeed: 0.4,
    orbitInclination: 0.4,
    initialPhase: (Math.PI * 4) / 6,
    icon: Cpu,
  },
  {
    id: "typescript",
    name: "TypeScript",
    tagline: "Strict Typing & Scalability",
    color: "#3178c6",
    orbitRadius: 2.8,
    orbitSpeed: 0.28,
    orbitInclination: -0.2,
    initialPhase: (Math.PI * 6) / 6,
    icon: Code2,
  },
  {
    id: "mongodb",
    name: "MongoDB",
    tagline: "NoSQL & Document Modeling",
    color: "#47a248",
    orbitRadius: 2.4,
    orbitSpeed: 0.38,
    orbitInclination: 0.5,
    initialPhase: (Math.PI * 8) / 6,
    icon: Database,
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    tagline: "Relational DB & Complex Queries",
    color: "#336791",
    orbitRadius: 2.9,
    orbitSpeed: 0.25,
    orbitInclination: -0.45,
    initialPhase: (Math.PI * 10) / 6,
    icon: Layers,
  },
];

/**
 * Central glowing "S." Identity Core
 */
function IdentityCore({ isHovered }: { isHovered: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowMeshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.4;
      meshRef.current.rotation.x = Math.sin(t * 0.3) * 0.2;
    }
    if (glowMeshRef.current) {
      glowMeshRef.current.rotation.y = -t * 0.3;
      const baseScale = isHovered ? 1.1 : 1;
      const scale = baseScale * (1 + Math.sin(t * 2) * 0.05);
      glowMeshRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <group>
      {/* Central Gem / Polyhedron */}
      <mesh ref={meshRef}>
        <octahedronGeometry args={[0.7, 0]} />
        <meshStandardMaterial
          color="#9333ea"
          emissive="#d946ef"
          emissiveIntensity={isHovered ? 1.5 : 0.8}
          roughness={0.15}
          metalness={0.85}
          wireframe={false}
        />
      </mesh>

      {/* Wireframe Hologram Casing */}
      <mesh ref={glowMeshRef}>
        <icosahedronGeometry args={[0.95, 1]} />
        <meshBasicMaterial
          color="#00f0ff"
          wireframe
          transparent
          opacity={isHovered ? 0.6 : 0.35}
        />
      </mesh>

      {/* 3D HTML Monogram Centered in Core */}
      <Html center position={[0, 0, 0]} distanceFactor={6} pointerEvents="none">
        <div className="select-none flex items-center justify-center w-10 h-10 rounded-full bg-black/85 border border-neon-purple shadow-[0_0_15px_rgba(217,70,239,0.8)]">
          <span className="font-mono font-bold text-white text-base tracking-tighter text-glow-purple">
            S.
          </span>
        </div>
      </Html>
    </group>
  );
}

/**
 * Orbit Track Line
 */
function OrbitTrack({ radius, inclination }: { radius: number; inclination: number }) {
  const lineObject = useMemo(() => {
    const pts = [];
    const segments = 64;
    for (let i = 0; i <= segments; i++) {
      const theta = (i / segments) * Math.PI * 2;
      const x = Math.cos(theta) * radius;
      const z = Math.sin(theta) * radius;
      pts.push(new THREE.Vector3(x, 0, z));
    }
    const geometry = new THREE.BufferGeometry().setFromPoints(pts);
    const material = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.12,
    });
    return new THREE.Line(geometry, material);
  }, [radius]);

  return (
    <group rotation={[inclination, 0, inclination * 0.5]}>
      <primitive object={lineObject} />
    </group>
  );
}

/**
 * Orbiting Technology Node with actual Icon & Hover Label
 */
function OrbitingNode({
  data,
  onHover,
  activeId,
}: {
  data: TechNodeData;
  onHover: (id: string | null) => void;
  activeId: string | null;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const IconComponent = data.icon;

  const isCurrent = activeId === data.id || hovered;

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      // Calculate position along orbit
      const angle = data.initialPhase + t * data.orbitSpeed;
      const x = Math.cos(angle) * data.orbitRadius;
      const z = Math.sin(angle) * data.orbitRadius;
      const y = Math.sin(angle * 1.5) * (data.orbitInclination * 0.8);

      groupRef.current.position.set(x, y, z);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Glowing Sphere Center */}
      <mesh
        onPointerOver={() => {
          setHovered(true);
          onHover(data.id);
        }}
        onPointerOut={() => {
          setHovered(false);
          onHover(null);
        }}
      >
        <sphereGeometry args={[0.16, 16, 16]} />
        <meshStandardMaterial
          color={data.color}
          emissive={data.color}
          emissiveIntensity={isCurrent ? 1.5 : 0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Orbiting HTML Badge with Icon & Hover Label */}
      <Html
        center
        distanceFactor={6}
        className="pointer-events-auto"
        style={{ transition: "all 0.2s ease" }}
      >
        <div
          onMouseEnter={() => {
            setHovered(true);
            onHover(data.id);
          }}
          onMouseLeave={() => {
            setHovered(false);
            onHover(null);
          }}
          className={`group flex items-center gap-1.5 px-2.5 py-1.5 rounded-full cursor-pointer transition-all duration-300 ${
            isCurrent
              ? "bg-[#0b0f19] border-2 scale-110 shadow-[0_0_20px_rgba(0,240,255,0.4)] z-50"
              : "bg-[#0b0f19]/90 border border-white/20 hover:border-white/40 scale-100"
          }`}
          style={{ borderColor: isCurrent ? data.color : undefined }}
        >
          <div
            className="w-4 h-4 flex items-center justify-center shrink-0"
            style={{ color: data.color }}
          >
            <IconComponent className="w-3.5 h-3.5" />
          </div>
          <span className="font-mono text-[11px] font-semibold text-white whitespace-nowrap">
            {data.name}
          </span>

          {/* Interactive Hover Detail Card */}
          {isCurrent && (
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1.5 rounded-lg bg-surface/95 border border-white/15 shadow-xl text-center pointer-events-none z-50 whitespace-nowrap animate-fade-in">
              <span className="text-[10px] font-mono text-gray-300 block">
                {data.tagline}
              </span>
            </div>
          )}
        </div>
      </Html>
    </group>
  );
}

/**
 * Subtle Ambient Star & Dust Particles
 */
function ConstellationParticles({ count = 60 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cyan = new THREE.Color("#00f0ff");
    const purple = new THREE.Color("#d946ef");
    const gray = new THREE.Color("#94a3b8");

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6;

      const r = Math.random();
      const c = r < 0.4 ? cyan : r < 0.7 ? purple : gray;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return [pos, col];
  }, [count]);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} vertexColors transparent opacity={0.6} />
    </points>
  );
}

/**
 * Interactive Parallax Scene Rig
 */
function ConstellationRig({
  activeId,
  setActiveId,
}: {
  activeId: string | null;
  setActiveId: (id: string | null) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const targetRot = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    if (!groupRef.current) return;
    const px = state.pointer.x;
    const py = state.pointer.y;

    targetRot.current.y = THREE.MathUtils.lerp(targetRot.current.y, px * 0.25, 0.05);
    targetRot.current.x = THREE.MathUtils.lerp(targetRot.current.x, -py * 0.2, 0.05);

    groupRef.current.rotation.y = targetRot.current.y;
    groupRef.current.rotation.x = targetRot.current.x;
  });

  return (
    <group ref={groupRef}>
      {/* Central S. Core */}
      <IdentityCore isHovered={activeId !== null} />

      {/* Orbit Tracks */}
      {CONSTELLATION_NODES.map((node) => (
        <OrbitTrack
          key={`track-${node.id}`}
          radius={node.orbitRadius}
          inclination={node.orbitInclination}
        />
      ))}

      {/* Orbiting Nodes */}
      {CONSTELLATION_NODES.map((node) => (
        <OrbitingNode
          key={node.id}
          data={node}
          activeId={activeId}
          onHover={setActiveId}
        />
      ))}

      {/* Ambient Particles */}
      <ConstellationParticles count={50} />
    </group>
  );
}

export function TechConstellationScene() {
  const [activeId, setActiveId] = useState<string | null>(null);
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
      className="relative w-full h-[400px] sm:h-[460px] lg:h-[500px] select-none"
    >
      {/* Background Soft Nebula Glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[300px] sm:w-[380px] h-[300px] sm:h-[380px] rounded-full bg-gradient-to-tr from-neon-purple/15 via-neon-cyan/15 to-transparent blur-3xl opacity-70" />
      </div>

      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 48 }}
        dpr={[1, 1.5]}
        frameloop={inView ? "always" : "never"}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.8} />
        <pointLight position={[3, 4, 3]} intensity={1.5} color="#00f0ff" />
        <pointLight position={[-3, -3, 2]} intensity={1.2} color="#d946ef" />
        <ConstellationRig activeId={activeId} setActiveId={setActiveId} />
      </Canvas>

      {/* Constellation Hint Footer */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 pointer-events-none text-center">
        <span className="text-[10px] font-mono tracking-widest text-gray-500 uppercase flex items-center gap-1.5 justify-center">
          <Sparkles className="w-2.5 h-2.5 text-neon-cyan" />
          Interactive 3D Tech Orbit &bull; Hover to Inspect
        </span>
      </div>
    </div>
  );
}

export default TechConstellationScene;

