"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface FloatingMeteoroidProps {
  id: string;
  name: string;
  src: string;
  className: string;
  width: number;
  height: number;
  floatDuration?: number;
}

const FloatingMeteoroid: React.FC<FloatingMeteoroidProps> = ({
  name,
  src,
  className,
  width,
  height,
  floatDuration = 6.5,
}) => {
  return (
    <motion.div
      animate={{
        y: [-4, 4, -4],
        x: [-2, 2, -2],
        rotate: [-3, 3, -3],
      }}
      transition={{
        duration: floatDuration,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={`absolute z-20 pointer-events-none select-none will-change-transform ${className}`}
    >
      <div className="relative w-full h-full flex items-center justify-center">
        <Image
          src={src}
          alt={name}
          width={width}
          height={height}
          unoptimized
          className="w-full h-full object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)] pointer-events-none"
        />
      </div>
    </motion.div>
  );
};

export const FloatingWorkspaceGraphic: React.FC = () => {
  const tiltLayerRef = useRef<HTMLDivElement>(null);

  // High-performance hardware-accelerated 3D parallax tilt (0 React re-renders!)
  useEffect(() => {
    let rafId: number;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      targetX = (e.clientX / innerWidth - 0.5) * 10;
      targetY = (e.clientY / innerHeight - 0.5) * 8;
    };

    const updateLoop = () => {
      // Smooth lerp damping
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      if (tiltLayerRef.current) {
        tiltLayerRef.current.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0px) rotateX(${(-currentY * 0.3).toFixed(2)}deg) rotateY(${(currentX * 0.3).toFixed(2)}deg)`;
      }
      rafId = requestAnimationFrame(updateLoop);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    rafId = requestAnimationFrame(updateLoop);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      style={{ perspective: 1200 }}
      className="relative w-full max-w-[800px] lg:max-w-[920px] xl:max-w-[1050px] 2xl:max-w-[1180px] flex items-center justify-center lg:justify-end select-none"
    >
      {/* 1. SOLAR CORONA: Ambient Breathing Radial Aura (Optimized CSS Opacity Pulse) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10">
        <div className="w-[450px] sm:w-[580px] lg:w-[700px] h-[450px] sm:h-[580px] lg:h-[700px] rounded-full bg-gradient-to-tr from-purple-600/25 via-fuchsia-500/15 to-cyan-400/15 blur-2xl animate-pulse will-change-transform" />
      </div>

      {/* 2. GRAVITATIONAL WAVES: Expanding subtle pulse waves from the central star */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-5 -rotate-[12deg]">
        <div className="w-[90%] h-[48%] rounded-[50%] border border-fuchsia-500/25 animate-gravitational-wave will-change-transform" />
        <div
          className="w-[90%] h-[48%] rounded-[50%] border border-cyan-400/20 animate-gravitational-wave will-change-transform"
          style={{ animationDelay: "4s" }}
        />
      </div>

      {/* 3. CELESTIAL PLANETARY ORBIT TRACKS (Delicate Saturn-like Elliptical Rings) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-5 -rotate-[12deg]">
        <div className="w-[105%] h-[58%] rounded-[50%] border border-cyan-500/20 shadow-[0_0_15px_rgba(0,240,255,0.1)] flex items-center justify-between px-6">
          <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f0ff] animate-ping" />
          <div className="w-1.5 h-1.5 rounded-full bg-fuchsia-400 shadow-[0_0_8px_#d946ef] animate-pulse" />
        </div>
        <div className="absolute w-[92%] h-[48%] rounded-[50%] border border-dashed border-amber-400/20" />
      </div>

      {/* 4. MAIN CENTRAL CELESTIAL ANCHOR: Zero-gravity Levitation Layer */}
      <motion.div
        animate={{
          y: [-6, 6, -6],
          rotateZ: [-0.25, 0.25, -0.25],
        }}
        transition={{
          duration: 6.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative w-full aspect-[1535/1024] flex items-center justify-center will-change-transform"
      >
        {/* Layer 2: Mouse Parallax Tilt (GPU-accelerated, 0 React re-renders) */}
        <div
          ref={tiltLayerRef}
          className="relative w-full h-full flex items-center justify-center will-change-transform"
        >
          {/* Pristine Master Studio Island - High-Performance WebP Asset */}
          <div className="relative z-10 w-full h-full flex items-center justify-center">
            <Image
              src="/images/neon-developers-floating-island-workspace.webp"
              alt="Sahil Sharma Neon Developer's Floating Island Workspace"
              width={1535}
              height={1024}
              priority
              className="w-full h-auto object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)] drop-shadow-[0_0_40px_rgba(168,85,247,0.3)] pointer-events-none"
            />
          </div>

          {/* 5. SMALL NATURAL FLOATING METEOROIDS */}
          <FloatingMeteoroid
            id="cyan-moonlet"
            name="Crystal Moonlet"
            src="/images/meteoroid-4.png"
            width={310}
            height={365}
            className="top-[3%] -left-3 sm:-left-6 lg:-left-9 w-10 h-12 sm:w-12 sm:h-14"
            floatDuration={6.8}
          />
          <FloatingMeteoroid
            id="amber-pebble"
            name="Starlight Pebble"
            src="/images/meteoroid-6.png"
            width={305}
            height={365}
            className="-top-3 sm:-top-5 right-[22%] sm:right-[26%] w-8 h-9 sm:w-10 sm:h-11"
            floatDuration={5.6}
          />
          <FloatingMeteoroid
            id="violet-shard"
            name="Void Shard"
            src="/images/meteoroid-5.png"
            width={340}
            height={365}
            className="top-[36%] -right-3 sm:-right-6 lg:-right-8 w-10 h-11 sm:w-11 sm:h-13"
            floatDuration={7.4}
          />
          <FloatingMeteoroid
            id="starlight-asteroid"
            name="Starlight Asteroid"
            src="/images/meteoroid-7.png"
            width={240}
            height={365}
            className="bottom-[8%] left-[6%] sm:left-[10%] w-8 h-10 sm:w-9 sm:h-12"
            floatDuration={6.2}
          />

          {/* 6. CELESTIAL STARDUST & SPARKS */}
          <div className="absolute top-[18%] right-[14%] w-1.5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_6px_#00f0ff] animate-ping pointer-events-none z-20" />
          <div
            className="absolute bottom-[24%] right-[10%] w-1.5 h-1.5 rounded-full bg-amber-300 shadow-[0_0_6px_#f59e0b] animate-pulse pointer-events-none z-20"
            style={{ animationDelay: "1.5s" }}
          />
          <div
            className="absolute top-[42%] -left-2 w-1.5 h-1.5 rounded-full bg-fuchsia-400 shadow-[0_0_6px_#d946ef] animate-ping pointer-events-none z-20"
            style={{ animationDelay: "2.8s" }}
          />
          <div
            className="absolute bottom-[16%] left-[24%] w-1.5 h-1.5 rounded-full bg-purple-300 shadow-[0_0_6px_#a855f7] animate-pulse pointer-events-none z-20"
            style={{ animationDelay: "3.5s" }}
          />
        </div>
      </motion.div>
    </div>
  );
};

export default FloatingWorkspaceGraphic;