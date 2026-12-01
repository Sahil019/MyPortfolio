"use client";

import { useEffect } from "react";
import type { TechCardPersonality } from "@/constants/techStackConfig";
import type { SandboxPointerState } from "@/hooks/useCursorRepulsion";

interface CardBodyState {
  originX: number; // resting center X inside sandbox
  originY: number; // resting center Y inside sandbox
  width: number;
  height: number;
  dx: number; // displacement from resting X
  dy: number; // displacement from resting Y
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  scale: number;
  vScale: number;
  proximity: number;
}

interface UseCardPhysicsOptions {
  sandboxRef: React.RefObject<HTMLDivElement | null>;
  slotRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
  cardRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
  pointerRef: React.MutableRefObject<SandboxPointerState>;
  configs: readonly TechCardPersonality[];
}

const clamp = (val: number, min: number, max: number) =>
  Math.max(min, Math.min(max, val));

/**
 * Single coordinated 60fps physics loop for the Tech Stack dodge-the-cursor sandbox.
 * Combines cursor repulsion, inertia, damping, spring return-to-origin,
 * pairwise soft collision avoidance, and sandbox boundary clamping.
 */
export function useCardPhysics({
  sandboxRef,
  slotRefs,
  cardRefs,
  pointerRef,
  configs,
}: UseCardPhysicsOptions) {
  useEffect(() => {
    const sandboxEl = sandboxRef.current;
    if (!sandboxEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const bodies: CardBodyState[] = configs.map((cfg) => ({
      originX: 0,
      originY: 0,
      width: 76,
      height: 82,
      dx: 0,
      dy: 0,
      vx: 0,
      vy: 0,
      rot: cfg.baseRotate,
      vRot: 0,
      scale: 1,
      vScale: 0,
      proximity: 0,
    }));

    const measureOrigins = () => {
      const sRect = sandboxEl.getBoundingClientRect();
      const isMobile = window.innerWidth < 768;

      configs.forEach((cfg, i) => {
        const slot = slotRefs.current[i];
        const card = cardRefs.current[i];
        if (!slot || !card) return;

        const r = slot.getBoundingClientRect();
        bodies[i].originX = r.left - sRect.left + r.width / 2;
        bodies[i].originY =
          r.top - sRect.top + r.height / 2 + (isMobile ? 0 : cfg.baseY);
        bodies[i].width = r.width || 76;
        bodies[i].height = r.height || 82;

        if (prefersReducedMotion) {
          const restY = isMobile ? 0 : cfg.baseY;
          const restRot = isMobile ? 0 : cfg.baseRotate;
          card.style.transform = `translate3d(0px, ${restY}px, 0px) rotate(${restRot}deg)`;
        }
      });
    };

    measureOrigins();

    if (prefersReducedMotion) {
      const roStatic = new ResizeObserver(measureOrigins);
      roStatic.observe(sandboxEl);
      return () => roStatic.disconnect();
    }

    let inView = true;
    let rafId: number | null = null;
    let startTime = performance.now();

    const ro = new ResizeObserver(() => {
      measureOrigins();
    });
    ro.observe(sandboxEl);

    const step = (now: number) => {
      if (!inView) {
        rafId = null;
        return;
      }

      const elapsedSec = (now - startTime) / 1000;
      const pointer = pointerRef.current;
      const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
      const isMobile = window.innerWidth < 768;
      const radiusScale = isTablet ? 0.8 : isMobile ? 0.65 : 1;
      const forceScale = pointer.isTouch ? 0.45 : isTablet ? 0.72 : 1;

      const sW = pointer.sandboxWidth || sandboxEl.clientWidth;
      const sH = pointer.sandboxHeight || sandboxEl.clientHeight;
      const pad = 10;

      // 1. Cursor Repulsion + Spring Return + Idle Float
      for (let i = 0; i < configs.length; i++) {
        const cfg = configs[i];
        const b = bodies[i];

        const restYOffset = isMobile ? 0 : cfg.baseY;
        const restRot = isMobile ? 0 : cfg.baseRotate;

        // Subtle idle float when resting
        const omega = (Math.PI * 2) / cfg.idlePeriod;
        const idleY = Math.sin(elapsedSec * omega + cfg.idlePhase) * 2.0;
        const idleRot =
          Math.cos(elapsedSec * omega * 0.85 + cfg.idlePhase) * 0.4;

        const curX = b.originX + b.dx;
        const curY = b.originY + b.dy;

        let fx = 0;
        let fy = 0;
        let targetProx = 0;

        if (pointer.active) {
          const rx = curX - pointer.x;
          const ry = curY - pointer.y;
          const dist = Math.hypot(rx, ry);
          const detectR = cfg.detectionRadius * radiusScale;

          if (dist < detectR) {
            const normDist = dist / detectR;
            // Smooth quadratic falloff: stronger as cursor gets closer
            const intensity = Math.pow(1 - normDist, 1.65);
            targetProx = 1 - normDist;

            // Safe direction away from cursor (with deterministic tangential fallback if dead-center)
            const dirX =
              dist > 2 ? rx / dist : Math.cos(cfg.idlePhase + 0.4);
            const dirY =
              dist > 2 ? ry / dist : Math.sin(cfg.idlePhase + 0.4);

            // Slight tangential dodge swirl based on card personality
            const tangX = -dirY * (cfg.lateralBiasX - 1) * 0.45;
            const tangY = dirX * (cfg.lateralBiasY - 1) * 0.45;

            const push =
              intensity * 8.5 * cfg.repulsionStrength * forceScale;
            fx += (dirX * cfg.lateralBiasX + tangX) * push;
            fy += (dirY * cfg.lateralBiasY + tangY) * push;
          }
        }

        b.proximity += (targetProx - b.proximity) * 0.16;

        // Spring pull back toward resting (0, 0) displacement
        const springK = cfg.springStiffness;
        fx += -b.dx * springK;
        fy += -b.dy * springK;

        // Apply forces divided by mass
        b.vx = (b.vx + fx / cfg.mass) * cfg.damping;
        b.vy = (b.vy + fy / cfg.mass) * cfg.damping;

        // Cap max velocity so cards never teleport
        b.vx = clamp(b.vx, -18, 18);
        b.vy = clamp(b.vy, -18, 18);

        b.dx += b.vx;
        b.dy += b.vy;

        // Target rotation responds to horizontal velocity + proximity
        const velRot = clamp(
          b.vx * 1.15,
          -cfg.maxRotationDelta,
          cfg.maxRotationDelta
        );
        const targetRot = restRot + idleRot + velRot;
        b.vRot = (b.vRot + (targetRot - b.rot) * 0.12) * 0.78;
        b.rot += b.vRot;

        // Subtle scale pop when cursor approaches
        const targetScale = 1 + b.proximity * 0.06;
        b.vScale = (b.vScale + (targetScale - b.scale) * 0.14) * 0.78;
        b.scale += b.vScale;

        // Keep resting Y offset separate in final transform
        void restYOffset;
        void idleY;
      }

      // 2. Soft Pairwise Collision Avoidance (prevent cards stacking on top of each other)
      const minSep = isMobile ? 54 : isTablet ? 64 : 78;
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const a = bodies[i];
          const b = bodies[j];
          const ax = a.originX + a.dx;
          const ay = a.originY + a.dy;
          const bx = b.originX + b.dx;
          const by = b.originY + b.dy;

          const sepX = ax - bx;
          const sepY = ay - by;
          const dist = Math.hypot(sepX, sepY);

          if (dist > 0.1 && dist < minSep) {
            const overlap = (minSep - dist) / minSep;
            const push = overlap * 1.45;
            const nx = sepX / dist;
            const ny = sepY / dist;

            a.vx += nx * push;
            a.vy += ny * push;
            b.vx -= nx * push;
            b.vy -= ny * push;
          }
        }
      }

      // 3. Sandbox Boundary Containment + DOM Transform Commit
      for (let i = 0; i < configs.length; i++) {
        const cfg = configs[i];
        const b = bodies[i];
        const card = cardRefs.current[i];
        if (!card) continue;

        const halfW = b.width / 2 + pad;
        const halfH = b.height / 2 + pad;

        if (sW > halfW * 2 && sH > halfH * 2) {
          const minDx = halfW - b.originX;
          const maxDx = sW - halfW - b.originX;
          const minDy = halfH - b.originY;
          const maxDy = sH - halfH - b.originY;

          if (b.dx < minDx) {
            b.dx = minDx;
            b.vx = Math.abs(b.vx) * 0.35;
          } else if (b.dx > maxDx) {
            b.dx = maxDx;
            b.vx = -Math.abs(b.vx) * 0.35;
          }

          if (b.dy < minDy) {
            b.dy = minDy;
            b.vy = Math.abs(b.vy) * 0.35;
          } else if (b.dy > maxDy) {
            b.dy = maxDy;
            b.vy = -Math.abs(b.vy) * 0.35;
          }
        }

        const isMob = window.innerWidth < 768;
        const restYOffset = isMob ? 0 : cfg.baseY;
        const omega = (Math.PI * 2) / cfg.idlePeriod;
        const idleY = Math.sin(elapsedSec * omega + cfg.idlePhase) * 2.0;

        const finalX = b.dx;
        const finalY = restYOffset + b.dy + idleY;

        card.style.transform = `translate3d(${finalX.toFixed(
          2
        )}px, ${finalY.toFixed(2)}px, ${(b.proximity * 16).toFixed(
          2
        )}px) rotate(${b.rot.toFixed(2)}deg) scale(${b.scale.toFixed(4)})`;

        card.style.setProperty("--card-prox", b.proximity.toFixed(3));
      }

      rafId = requestAnimationFrame(step);
    };

    const startLoop = () => {
      if (rafId === null && inView) {
        startTime = performance.now();
        rafId = requestAnimationFrame(step);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        inView = entry.isIntersecting;
        if (inView) {
          measureOrigins();
          startLoop();
        } else if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(sandboxEl);
    startLoop();

    return () => {
      observer.disconnect();
      ro.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [sandboxRef, slotRefs, cardRefs, pointerRef, configs]);
}
