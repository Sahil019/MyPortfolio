"use client";

import React from "react";

interface MeteorConfig {
  id: number;
  top: string;
  left: string;
  delay: string;
  duration: string;
  size: string;
  tailLength: string;
  color: "cyan" | "purple" | "white";
}

const METEORS: MeteorConfig[] = [
  {
    id: 1,
    top: "-5%",
    left: "75%",
    delay: "0s",
    duration: "2.8s",
    size: "w-2 h-2",
    tailLength: "w-44 sm:w-64",
    color: "cyan",
  },
  {
    id: 2,
    top: "5%",
    left: "92%",
    delay: "4.2s",
    duration: "3.2s",
    size: "w-1.5 h-1.5",
    tailLength: "w-36 sm:w-52",
    color: "purple",
  },
  {
    id: 3,
    top: "-8%",
    left: "48%",
    delay: "8.5s",
    duration: "2.5s",
    size: "w-2.5 h-2.5",
    tailLength: "w-48 sm:w-72",
    color: "white",
  },
  {
    id: 4,
    top: "12%",
    left: "82%",
    delay: "12.8s",
    duration: "3.5s",
    size: "w-1.5 h-1.5",
    tailLength: "w-32 sm:w-48",
    color: "cyan",
  },
  {
    id: 5,
    top: "-2%",
    left: "62%",
    delay: "17.2s",
    duration: "2.9s",
    size: "w-2 h-2",
    tailLength: "w-40 sm:w-60",
    color: "purple",
  },
];

export const FallingMeteors: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none select-none overflow-hidden z-5">
      {METEORS.map((m) => {
        const glowColor =
          m.color === "cyan"
            ? "shadow-[0_0_10px_#00f0ff]"
            : m.color === "purple"
            ? "shadow-[0_0_10px_#d946ef]"
            : "shadow-[0_0_10px_#ffffff]";

        const tailGradient =
          m.color === "cyan"
            ? "bg-gradient-to-l from-[#00f0ff] via-[#38bdf8]/50 to-transparent"
            : m.color === "purple"
            ? "bg-gradient-to-l from-[#d946ef] via-[#c084fc]/50 to-transparent"
            : "bg-gradient-to-l from-white via-cyan-200/50 to-transparent";

        return (
          <div
            key={m.id}
            style={{
              top: m.top,
              left: m.left,
              animationDelay: m.delay,
              animationDuration: m.duration,
            }}
            className="absolute animate-meteor flex items-center opacity-0 will-change-transform"
          >
            {/* Fiery Streak Tail */}
            <div className={`h-[1.5px] sm:h-[2px] ${m.tailLength} ${tailGradient}`} />

            {/* Glowing Meteor Head */}
            <div
              className={`rounded-full bg-white shrink-0 ${m.size} ${glowColor}`}
            />
          </div>
        );
      })}
    </div>
  );
};

export default FallingMeteors;

