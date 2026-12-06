import React, { useEffect, useImperativeHandle, useRef, forwardRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export interface SprayCanvasHandle {
  emit: (originX: number, originY: number, direction?: 1 | -1) => void;
  clear: () => void;
}

interface MistParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  maxAlpha: number;
  age: number;
  life: number;
  tone: string;
}

/**
 * High-performance Canvas particle renderer for realistic atomized perfume mist.
 * Emits a narrow directional cone from the exact nozzle coordinates that expands
 * softly and dissipates naturally into air without cartoon smoke or sparkles.
 */
export const SprayParticleCanvas = forwardRef<SprayCanvasHandle>(
  function SprayParticleCanvas(_, ref) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particlesRef = useRef<MistParticle[]>([]);
    const rafRef = useRef<number>(0);
    const prefersReducedMotion = usePrefersReducedMotion();

    useImperativeHandle(ref, () => ({
      emit(originX: number, originY: number, direction: 1 | -1 = 1) {
        if (prefersReducedMotion) return;
        const isMobile = window.innerWidth < 768;
        const count = isMobile ? 160 : 340;

        for (let i = 0; i < count; i++) {
          // Narrow directional cone (~26 deg spread) angled slightly upward
          const coneSpread = (Math.random() - 0.5) * 0.44;
          const baseAngle = direction === 1 ? -0.14 : Math.PI + 0.14;
          const angle = baseAngle + coneSpread;

          // Staggered release velocities for realistic plume length
          const speed = 1.8 + Math.random() * (isMobile ? 5.2 : 7.5);
          const tones = [
            "rgba(245, 240, 232,",
            "rgba(226, 213, 195,",
            "rgba(198, 166, 117,",
          ];

          particlesRef.current.push({
            x: originX + (Math.random() - 0.5) * 3,
            y: originY + (Math.random() - 0.5) * 3,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            radius: 1.0 + Math.random() * 4.5,
            alpha: 0,
            maxAlpha: 0.08 + Math.random() * 0.24,
            age: 0,
            life: 48 + Math.random() * 58,
            tone: tones[i % tones.length],
          });
        }
      },
      clear() {
        particlesRef.current = [];
        const canvas = canvasRef.current;
        if (canvas) {
          const ctx = canvas.getContext("2d");
          ctx?.clearRect(0, 0, canvas.width, canvas.height);
        }
      },
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const handleResize = () => {
        const parent = canvas.parentElement;
        if (!parent) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = parent.clientWidth * dpr;
        canvas.height = parent.clientHeight * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      handleResize();
      window.addEventListener("resize", handleResize);

      const tick = () => {
        const parent = canvas.parentElement;
        if (parent) {
          ctx.clearRect(0, 0, parent.clientWidth, parent.clientHeight);
        }

        const pool = particlesRef.current;
        const alive: MistParticle[] = [];

        for (let i = 0; i < pool.length; i++) {
          const p = pool[i];
          p.age += 1;
          if (p.age >= p.life) continue;

          // Air resistance & gentle upward diffusion
          p.vx *= 0.962;
          p.vy = p.vy * 0.962 - 0.018;
          p.x += p.vx;
          p.y += p.vy;
          p.radius += 0.14;

          const t = p.age / p.life;
          p.alpha =
            t < 0.15
              ? p.maxAlpha * (t / 0.15)
              : p.maxAlpha * (1 - (t - 0.15) / 0.85);

          if (p.alpha > 0.005) {
            const grad = ctx.createRadialGradient(
              p.x,
              p.y,
              0,
              p.x,
              p.y,
              p.radius
            );
            grad.addColorStop(0, `${p.tone} ${p.alpha})`);
            grad.addColorStop(1, `${p.tone} 0)`);

            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
            alive.push(p);
          }
        }

        particlesRef.current = alive;
        rafRef.current = requestAnimationFrame(tick);
      };

      rafRef.current = requestAnimationFrame(tick);

      return () => {
        cancelAnimationFrame(rafRef.current);
        window.removeEventListener("resize", handleResize);
      };
    }, []);

    return (
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
        aria-hidden="true"
      />
    );
  }
);
