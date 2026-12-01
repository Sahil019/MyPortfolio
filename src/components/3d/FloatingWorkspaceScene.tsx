"use client";

import React, { useRef, useMemo, Suspense, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

// Aspect ratio of Floating_Neon_Developer_Workspace-removebg-preview.png: 666 / 375 = ~1.776
const IMAGE_ASPECT = 666 / 375;
const PLANE_HEIGHT = 3.45;
const PLANE_WIDTH = PLANE_HEIGHT * IMAGE_ASPECT;

/**
 * Transparent artwork plane for the developer workspace
 */
function TransparentWorkspacePlane() {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useTexture("/images/floating-workspace-transparent.png");

  // Ensure texture has correct color space and filtering
  useMemo(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = false;
  }, [texture]);

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[PLANE_WIDTH, PLANE_HEIGHT]} />
      <meshBasicMaterial
        map={texture}
        transparent={true}
        alphaTest={0.02}
        side={THREE.DoubleSide}
        toneMapped={false}
      />
    </mesh>
  );
}

/**
 * Orbit Rings surrounding the floating workspace
 */
function OrbitRings() {
  const ring1Ref = useRef<THREE.Group>(null);
  const ring2Ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.12;
      ring1Ref.current.rotation.x = Math.PI / 3.2 + Math.sin(t * 0.2) * 0.04;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.1;
      ring2Ref.current.rotation.y = Math.PI / 4 + Math.cos(t * 0.22) * 0.04;
    }
  });

  return (
    <>
      <group ref={ring1Ref}>
        <mesh rotation={[Math.PI / 3.2, 0, 0]}>
          <torusGeometry args={[2.85, 0.012, 16, 100]} />
          <meshBasicMaterial color="#00f0ff" transparent opacity={0.4} />
        </mesh>
      </group>
      <group ref={ring2Ref}>
        <mesh rotation={[-Math.PI / 3.8, 0.25, 0]}>
          <torusGeometry args={[3.25, 0.009, 16, 100]} />
          <meshBasicMaterial color="#d946ef" transparent opacity={0.35} />
        </mesh>
      </group>
    </>
  );
}

/**
 * 3D Ambient Dust Particles
 */
function FloatingParticles({ count = 75 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const cyan = new THREE.Color("#00f0ff");
    const purple = new THREE.Color("#d946ef");
    const white = new THREE.Color("#ffffff");

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 8.5;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 5.5;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4;

      const choice = Math.random();
      const color = choice < 0.4 ? cyan : choice < 0.8 ? purple : white;
      col[i * 3] = color.r;
      col[i * 3 + 1] = color.g;
      col[i * 3 + 2] = color.b;
    }

    return [pos, col];
  }, [count]);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.025;
      pointsRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.02) * 0.04;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        vertexColors
        transparent
        opacity={0.65}
        sizeAttenuation
      />
    </points>
  );
}

/**
 * Interactive 3D Rig with floating motion, slight rotation and pointer parallax
 */
function SceneRig({ isMobile }: { isMobile: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const targetPos = useRef({ x: 0, y: 0 });
  const targetRot = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    // Gentle floating
    const floatY = Math.sin(t * 1.1) * (isMobile ? 0.06 : 0.12);

    // Pointer parallax (damped)
    const px = state.pointer.x;
    const py = state.pointer.y;

    if (!isMobile) {
      targetPos.current.x = THREE.MathUtils.lerp(targetPos.current.x, px * 0.35, 0.05);
      targetPos.current.y = THREE.MathUtils.lerp(targetPos.current.y, py * 0.25, 0.05);

      targetRot.current.y = THREE.MathUtils.lerp(targetRot.current.y, px * 0.1, 0.05);
      targetRot.current.x = THREE.MathUtils.lerp(targetRot.current.x, -py * 0.07, 0.05);
    }

    groupRef.current.position.y = floatY + targetPos.current.y;
    groupRef.current.position.x = targetPos.current.x;

    groupRef.current.rotation.y = targetRot.current.y;
    groupRef.current.rotation.x = targetRot.current.x;
  });

  return (
    <group ref={groupRef}>
      <TransparentWorkspacePlane />
      <OrbitRings />
      <FloatingParticles count={isMobile ? 30 : 75} />
    </group>
  );
}

export function FloatingWorkspaceScene() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <div className="relative w-full h-[360px] sm:h-[450px] md:h-[520px] lg:h-[580px] xl:h-[640px] select-none pointer-events-auto">
      {/* Ambient Radial Aura Behind Artwork */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[300px] sm:w-[420px] md:w-[500px] lg:w-[560px] h-[300px] sm:h-[420px] md:h-[500px] lg:h-[560px] rounded-full bg-gradient-to-tr from-purple-600/30 via-cyan-500/20 to-transparent blur-3xl opacity-80" />
      </div>

      <Canvas
        camera={{ position: [0, 0, 4.3], fov: 48 }}
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={1.0} />
          <pointLight position={[3, 3, 3]} intensity={1.8} color="#00f0ff" />
          <pointLight position={[-3, -2, 2]} intensity={1.5} color="#d946ef" />
          <SceneRig isMobile={isMobile} />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default FloatingWorkspaceScene;
