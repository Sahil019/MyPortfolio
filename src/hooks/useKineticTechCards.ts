"use client";

import { useEffect, useRef } from "react";

export interface KineticCardConfig {
  baseRotate: number;
  baseY: number;
  mass: number;
  responseMultiplier: number;
  idlePhase: number;
  idlePeriod: number;
}

interface CardPhysicsState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotZ: number;
  vRotZ: number;
  rotX: number;
  vRotX: number;
  rotY: number;
  vRotY: number;
  scale: number;
  vScale: number;
  z: number;
  vz: number;
  proximity: number;
}

interface UseKineticTechCardsOptions {
  sectionRef: React.RefObject<HTMLElement | null>;
  cardRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
  configs: readonly KineticCardConfig[];
  stiffness?: number;
  damping?: number;
}

const clamp = (val: number, min: number, max: number) =>
  Math.max(min, Math.min(max, val));

/**
 * Shared cursor interaction and spring-physics controller for Section 03 Tech Stack cards.
 * Mutates card transforms directly via refs in a requestAnimationFrame loop (60 FPS, zero React re-renders).
 */
export function useKineticTechCards({
  sectionRef,
  cardRefs,
  configs,
  stiffness = 0.08,
  damping = 0.82,
}: UseKineticTechCardsOptions) {
  const pointerRef = useRef({
    active: false,
    clientX: 0,
    clientY: 0,
    normX: 0,
    normY: 0,
  });

  const inViewRef = useRef(true);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    const states: CardPhysicsState[] = configs.map((cfg) => ({
      x: 0,
      y: cfg.baseY,
      vx: 0,
      vy: 0,
      rotZ: cfg.baseRotate,
      vRotZ: 0,
      rotX: 0,
      vRotX: 0,
      rotY: 0,
      vRotY: 0,
      scale: 1,
      vScale: 0,
      z: 0,
      vz: 0,
      proximity: 0,
    }));

    // Set initial resting transforms immediately
    configs.forEach((cfg, i) => {
      const el = cardRefs.current[i];
      if (!el) return;
      el.style.transform = `translate3d(0px, ${cfg.baseY}px, 0px) rotate(${cfg.baseRotate}deg)`;
    });

    if (prefersReducedMotion) {
      return;
    }

    let rafId: number | null = null;
    let startTime = performance.now();

    const step = (now: number) => {
      if (!inViewRef.current) {
        rafId = null;
        return;
      }

      const elapsedSec = (now - startTime) / 1000;
      const pointer = pointerRef.current;
      const sectionRect = sectionEl.getBoundingClientRect();

      let maxProximity = 0;
      const cardProximities = new Array<number>(configs.length).fill(0);

      if (pointer.active && isFinePointer) {
        for (let i = 0; i < configs.length; i++) {
          const el = cardRefs.current[i];
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dx = pointer.clientX - cx;
          const dy = pointer.clientY - cy;
          const dist = Math.hypot(dx, dy);
          const radius = Math.max(130, sectionRect.width * 0.16);
          const prox = clamp(1 - dist / radius, 0, 1);
          cardProximities[i] = prox;
          if (prox > maxProximity) maxProximity = prox;
        }
      }

      for (let i = 0; i < configs.length; i++) {
        const el = cardRefs.current[i];
        const cfg = configs[i];
        const st = states[i];
        if (!el) continue;

        // Subtle idle sine-wave floating when not actively hovered
        const idleStrength = pointer.active ? 0.25 : 1;
        const omega = (Math.PI * 2) / cfg.idlePeriod;
        const idleY =
          Math.sin(elapsedSec * omega + cfg.idlePhase) * 2.4 * idleStrength;
        const idleRot =
          Math.cos(elapsedSec * omega * 0.85 + cfg.idlePhase) *
          0.45 *
          idleStrength;

        let targetX = 0;
        let targetY = cfg.baseY + idleY;
        let targetRotZ = cfg.baseRotate + idleRot;
        let targetRotX = 0;
        let targetRotY = 0;
        let targetScale = 1;
        let targetZ = 0;

        const prox = cardProximities[i];
        st.proximity += (prox - st.proximity) * 0.15;

        if (pointer.active && isFinePointer) {
          const rect = el.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const localDx = clamp((pointer.clientX - cx) / 140, -1, 1);
          const localDy = clamp((pointer.clientY - cy) / 90, -1, 1);

          const influence =
            (0.35 + 0.65 * prox) * cfg.responseMultiplier;

          targetX = clamp(pointer.normX * 8 * influence, -8, 8);
          targetY =
            cfg.baseY +
            idleY +
            clamp(pointer.normY * 10 * influence, -10, 10);

          targetRotZ =
            cfg.baseRotate +
            idleRot +
            clamp(
              (pointer.normX * 2.2 + localDx * 0.8) * influence,
              -3,
              3
            );

          targetRotX = clamp(-localDy * 8 * (0.3 + 0.7 * prox), -8, 8);
          targetRotY = clamp(localDx * 9 * (0.3 + 0.7 * prox), -9, 9);
          targetScale = 1 + 0.085 * prox;
          targetZ = 28 * prox;
        }

        const k = stiffness / cfg.mass;

        st.vx = (st.vx + (targetX - st.x) * k) * damping;
        st.vy = (st.vy + (targetY - st.y) * k) * damping;
        st.vRotZ = (st.vRotZ + (targetRotZ - st.rotZ) * k) * damping;
        st.vRotX = (st.vRotX + (targetRotX - st.rotX) * k) * damping;
        st.vRotY = (st.vRotY + (targetRotY - st.rotY) * k) * damping;
        st.vScale = (st.vScale + (targetScale - st.scale) * k) * damping;
        st.vz = (st.vz + (targetZ - st.z) * k) * damping;

        st.x += st.vx;
        st.y += st.vy;
        st.rotZ += st.vRotZ;
        st.rotX += st.vRotX;
        st.rotY += st.vRotY;
        st.scale += st.vScale;
        st.z += st.vz;

        el.style.transform = `translate3d(${st.x.toFixed(2)}px, ${st.y.toFixed(
          2
        )}px, ${st.z.toFixed(2)}px) rotateX(${st.rotX.toFixed(
          2
        )}deg) rotateY(${st.rotY.toFixed(2)}deg) rotateZ(${st.rotZ.toFixed(
          2
        )}deg) scale(${st.scale.toFixed(4)})`;

        // Pointer proximity prominence & neighbor dimming
        if (pointer.active && isFinePointer && maxProximity > 0.15) {
          const neighborDim = 1 - (maxProximity - st.proximity) * 0.18;
          const brightness = 1 + st.proximity * 0.16;
          el.style.opacity = clamp(neighborDim, 0.78, 1).toFixed(3);
          el.style.filter = `brightness(${brightness.toFixed(3)})`;
          el.style.setProperty("--card-prox", st.proximity.toFixed(3));
        } else {
          el.style.opacity = "1";
          el.style.filter = "brightness(1)";
          el.style.setProperty("--card-prox", "0");
        }
      }

      rafId = requestAnimationFrame(step);
    };

    const startLoop = () => {
      if (rafId === null && inViewRef.current) {
        startTime = performance.now();
        rafId = requestAnimationFrame(step);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        inViewRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          startLoop();
        } else if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(sectionEl);

    const handlePointerMove = (e: PointerEvent) => {
      if (!isFinePointer || e.pointerType !== "mouse") return;
      const rect = sectionEl.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      pointerRef.current.active = true;
      pointerRef.current.clientX = e.clientX;
      pointerRef.current.clientY = e.clientY;
      pointerRef.current.normX = clamp(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -1,
        1
      );
      pointerRef.current.normY = clamp(
        ((e.clientY - rect.top) / rect.height) * 2 - 1,
        -1,
        1
      );
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
      pointerRef.current.normX = 0;
      pointerRef.current.normY = 0;
    };

    if (isFinePointer) {
      sectionEl.addEventListener("pointermove", handlePointerMove, {
        passive: true,
      });
      sectionEl.addEventListener("pointerleave", handlePointerLeave, {
        passive: true,
      });
    }

    startLoop();

    return () => {
      observer.disconnect();
      if (isFinePointer) {
        sectionEl.removeEventListener("pointermove", handlePointerMove);
        sectionEl.removeEventListener("pointerleave", handlePointerLeave);
      }
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [sectionRef, cardRefs, configs, stiffness, damping]);
}
