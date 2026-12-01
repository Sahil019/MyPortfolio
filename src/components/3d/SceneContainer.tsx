"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { cn } from "@/lib/utils";

interface SceneContainerProps {
  children?: React.ReactNode;
  className?: string;
  camera?: {
    position?: [number, number, number];
    fov?: number;
  };
}

export const SceneContainer: React.FC<SceneContainerProps> = ({
  children,
  className,
  camera = { position: [0, 0, 5], fov: 60 },
}) => {
  return (
    <div className={cn("relative w-full h-full", className)}>
      <Canvas
        camera={camera}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          {children}
        </Suspense>
      </Canvas>
    </div>
  );
};

export default SceneContainer;

