"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Terminal, UserCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface DeveloperCharacterProps {
  className?: string;
}

export const DeveloperCharacter: React.FC<DeveloperCharacterProps> = ({
  className,
}) => {
  const [usePhoto, setUsePhoto] = useState(false);

  return (
    <div
      className={cn(
        "relative w-full max-w-[340px] mx-auto flex flex-col items-center select-none",
        className
      )}
    >
      {/* Outer Glow Halo */}
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-neon-purple/20 via-neon-cyan/20 to-transparent blur-2xl opacity-60 pointer-events-none" />

      {/* Main Illustration Framing */}
      <div className="relative w-full aspect-[4/5] rounded-2xl bg-gradient-to-b from-[#0f172a] via-[#090d16] to-[#030712] border border-white/10 p-4 flex flex-col items-center justify-between overflow-hidden shadow-2xl group hover:border-neon-cyan/40 transition-all duration-300">
        {/* Holographic Header Bar */}
        <div className="w-full flex items-center justify-between border-b border-white/10 pb-2.5 z-10">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-neon-cyan/80 animate-pulse" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-gray-300 font-semibold">
              Dev ID // 019
            </span>
          </div>
          <button
            onClick={() => setUsePhoto(!usePhoto)}
            className="flex items-center gap-1 text-[10px] font-mono text-neon-cyan hover:text-white bg-white/5 hover:bg-white/10 px-2 py-0.5 rounded border border-white/10 transition-colors"
            title="Toggle between Stylized Character and Real Photo"
          >
            <UserCheck className="w-3 h-3" />
            <span>{usePhoto ? "Show Avatar" : "Show Photo"}</span>
          </button>
        </div>

        {/* Central Character Visual */}
        <div className="relative w-full flex-1 flex items-center justify-center my-2">
          {usePhoto ? (
            /* Real Cutout Profile Photo */
            <div className="relative w-52 h-52 sm:w-56 sm:h-56 rounded-full overflow-hidden border-2 border-neon-cyan/50 shadow-neon-cyan bg-black/40">
              <Image
                src="/images/developer-photo.png"
                alt="Sahil Sharma Cutout Photo"
                fill
                sizes="(max-width: 768px) 240px, 280px"
                className="object-cover object-top"
              />
            </div>
          ) : (
            /* Carefully Styled Cyberpunk Developer Placeholder Illustration */
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Concentric Neon Rings */}
              <div className="absolute w-48 h-48 rounded-full border border-neon-purple/30 animate-pulse-slow" />
              <div className="absolute w-56 h-56 rounded-full border border-dashed border-neon-cyan/20 animate-spin" style={{ animationDuration: "25s" }} />

              {/* Vector SVG Character Avatar */}
              <svg
                viewBox="0 0 200 220"
                className="w-44 h-48 drop-shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-transform duration-300 group-hover:scale-105"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Developer Head Silhouette */}
                <circle cx="100" cy="70" r="38" fill="#1e293b" stroke="#00f0ff" strokeWidth="2.5" />
                
                {/* Cyberpunk VR Goggles / Visor */}
                <rect x="74" y="60" width="52" height="18" rx="6" fill="#00f0ff" fillOpacity="0.85" />
                <rect x="78" y="64" width="44" height="10" rx="3" fill="#ffffff" fillOpacity="0.75" />
                <path d="M 68 68 L 74 68" stroke="#00f0ff" strokeWidth="3" />
                <path d="M 126 68 L 132 68" stroke="#00f0ff" strokeWidth="3" />

                {/* Cyber Headphones */}
                <rect x="58" y="55" width="8" height="28" rx="4" fill="#d946ef" />
                <rect x="134" y="55" width="8" height="28" rx="4" fill="#d946ef" />
                <path d="M 62 55 C 62 30, 138 30, 138 55" stroke="#d946ef" strokeWidth="3.5" fill="none" />

                {/* Torso & Hoodie with Neon Accents */}
                <path
                  d="M 52 170 C 52 120, 78 112, 100 112 C 122 112, 148 120, 148 170 L 148 210 L 52 210 Z"
                  fill="#0f172a"
                  stroke="#334155"
                  strokeWidth="2"
                />
                {/* Neon Hoodie Seams */}
                <path d="M 85 116 L 96 165 L 100 190" stroke="#00f0ff" strokeWidth="2" strokeDasharray="3 3" />
                <path d="M 115 116 L 104 165 L 100 190" stroke="#d946ef" strokeWidth="2" strokeDasharray="3 3" />
                
                {/* Center Core Badge */}
                <circle cx="100" cy="145" r="9" fill="#030712" stroke="#00f0ff" strokeWidth="2" />
                <circle cx="100" cy="145" r="4" fill="#00f0ff" className="animate-ping" />

                {/* Laptop / Floating Cyber Terminal */}
                <rect x="65" y="180" width="70" height="30" rx="4" fill="#1e293b" stroke="#00f0ff" strokeWidth="1.5" />
                <line x1="72" y1="190" x2="105" y2="190" stroke="#00f0ff" strokeWidth="2" strokeLinecap="round" />
                <line x1="72" y1="197" x2="128" y2="197" stroke="#d946ef" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
          )}
        </div>

        {/* Character Footer Status */}
        <div className="w-full pt-2.5 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-gray-400">
          <div className="flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-neon-cyan" />
            <span>Full-Stack Mode</span>
          </div>
          <span className="text-neon-cyan font-semibold">Active</span>
        </div>
      </div>

      {/* Caption Note */}
      <div className="mt-2 text-center">
        <span className="text-[10px] font-mono text-gray-500 tracking-wider uppercase">
          Developer Avatar Asset
        </span>
      </div>
    </div>
  );
};

export default DeveloperCharacter;
