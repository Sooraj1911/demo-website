import React, { useCallback, useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP, GSAP_EASE } from "@/utils/gsapConfig";
import { SIGNATURE_PERFUME } from "@/data/perfumes";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface SeededDroplet {
  angle: number;
  speed: number;
  size: number;
  baseAlpha: number;
  driftY: number;
  wobble: number;
}

// Deterministic particle pool so scroll-scrub & reverse scrolling stay consistent
function createDropletPool(count: number): SeededDroplet[] {
  const pool: SeededDroplet[] = [];
  for (let i = 0; i < count; i++) {
    // Deterministic pseudo-random sequence
    const s1 = Math.sin(i * 12.9898) * 43758.5453;
    const r1 = s1 - Math.floor(s1);
    const s2 = Math.sin(i * 78.233) * 24634.6345;
    const r2 = s2 - Math.floor(s2);
    const s3 = Math.sin(i * 39.425) * 19384.1234;
    const r3 = s3 - Math.floor(s3);

    pool.push({
      // Cone-shaped natural emission aimed upward-right from the atomizer
      angle: -Math.PI * 0.14 + (r1 - 0.5) * 0.72,
      speed: 0.25 + r2 * 0.95,
      size: 1.2 + r3 * 6.5,
      baseAlpha: 0.14 + r2 * 0.45,
      driftY: (r1 - 0.65) * 38,
      wobble: (r3 - 0.5) * 26,
    });
  }
  return pool;
}

export function PerfumeSprayCanvas() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bottleRef = useRef<HTMLDivElement>(null);
  const nozzleRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  const [activeStage, setActiveStage] = useState(0);
  const scrollMistRef = useRef(0); // 0..1 driven by ScrollTrigger
  const burstMistRef = useRef(0); // 0..1 driven by interactive Spray button
  const prefersReducedMotion = usePrefersReducedMotion();

  const drawMist = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      width: number,
      height: number,
      pool: SeededDroplet[],
      progress: number
    ) => {
      ctx.clearRect(0, 0, width, height);
      if (progress <= 0.01) return;

      const nozzleX = width < 768 ? width * 0.5 : width * 0.34;
      const nozzleY = width < 768 ? height * 0.32 : height * 0.38;
      const maxReach = Math.min(width, height) * 0.78;

      for (let i = 0; i < pool.length; i++) {
        const d = pool[i];
        const travel = progress * d.speed * maxReach;
        const spread = 1 + progress * 1.4;
        const x = nozzleX + Math.cos(d.angle) * travel;
        const y =
          nozzleY +
          Math.sin(d.angle) * travel +
          d.driftY * progress +
          Math.sin(progress * 6 + i) * d.wobble * 0.15;

        const fadeIn = Math.min(1, progress * 3.5);
        const fadeOut = progress > 0.72 ? Math.max(0, 1 - (progress - 0.72) / 0.28) : 1;
        const alpha = d.baseAlpha * fadeIn * fadeOut;

        if (alpha <= 0.01) continue;

        const radius = d.size * spread;
        const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
        grad.addColorStop(0, `rgba(245, 240, 232, ${alpha})`);
        grad.addColorStop(0.5, `rgba(198, 166, 117, ${alpha * 0.7})`);
        grad.addColorStop(1, "rgba(198, 166, 117, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    },
    []
  );

  // Canvas lifecycle & resize + DPR cap
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const pool = createDropletPool(isMobile ? 280 : 850);
    let rafId = 0;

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
        const combined = Math.max(scrollMistRef.current, burstMistRef.current);
        drawMist(ctx, parent.clientWidth, parent.clientHeight, pool, combined);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, [drawMist]);

  // GSAP ScrollTrigger 5-stage pinned sequence on desktop, simplified on mobile
  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || prefersReducedMotion) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=210%",
            pin: true,
            scrub: 0.8,
            onUpdate: (self) => {
              const p = self.progress;
              // Stage 2 (20%) through Stage 5 (100%) drives deterministic mist
              const mistProgress =
                p < 0.18 ? 0 : Math.min(1, (p - 0.18) / 0.78);
              scrollMistRef.current = mistProgress;

              if (p < 0.25) setActiveStage(0);
              else if (p < 0.5) setActiveStage(1);
              else if (p < 0.75) setActiveStage(2);
              else setActiveStage(3);
            },
          },
        });

        // Stage 1: Zoom toward atomizer + spotlight
        tl.to(
          bottleRef.current,
          { scale: 1.08, duration: 0.2 },
          0
        )
          .to(
            spotlightRef.current,
            { opacity: 0.8, scale: 1.15, duration: 0.2 },
            0
          )
          // Stage 2: Nozzle depresses downward
          .to(
            nozzleRef.current,
            { y: 8, duration: 0.12, ease: GSAP_EASE.button },
            0.2
          )
          .to(
            nozzleRef.current,
            { y: 0, duration: 0.15, ease: GSAP_EASE.ui },
            0.35
          )
          // Stage 4: Warmer amber atmosphere
          .to(
            spotlightRef.current,
            { backgroundColor: "rgba(139, 84, 47, 0.35)", duration: 0.3 },
            0.6
          );
      });

      mm.add("(max-width: 1023px)", () => {
        ScrollTrigger.create({
          trigger: section,
          start: "top 65%",
          end: "bottom 35%",
          onUpdate: (self) => {
            scrollMistRef.current = Math.sin(self.progress * Math.PI);
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] }
  );

  // Independent Spray Demonstration Button
  const triggerSprayDemo = () => {
    if (prefersReducedMotion) return;
    const proxy = { val: 0 };
    gsap.killTweensOf(proxy);

    if (nozzleRef.current) {
      gsap.fromTo(
        nozzleRef.current,
        { y: 0 },
        { y: 8, duration: 0.14, yoyo: true, repeat: 1, ease: GSAP_EASE.button }
      );
    }

    gsap.to(proxy, {
      val: 1,
      duration: 2.2,
      ease: "power2.out",
      onUpdate: () => {
        burstMistRef.current = proxy.val;
      },
      onComplete: () => {
        burstMistRef.current = 0;
      },
    });
  };

  const stages = [
    {
      label: "01 · THE ATOMIZER",
      title: "Experience the Essence.",
      copy: "Scroll or press Spray to depress the French brass nozzle and release a 18-micron cloud of NOIR ABSOLU.",
      pills: ["Cold-Pressed", "32% Extrait"],
    },
    {
      label: "02 · TOP NOTES",
      title: SIGNATURE_PERFUME.notes.top.subtitle,
      copy: SIGNATURE_PERFUME.notes.top.description,
      pills: SIGNATURE_PERFUME.notes.top.ingredients,
    },
    {
      label: "03 · HEART NOTES",
      title: SIGNATURE_PERFUME.notes.heart.subtitle,
      copy: SIGNATURE_PERFUME.notes.heart.description,
      pills: SIGNATURE_PERFUME.notes.heart.ingredients,
    },
    {
      label: "04 · BASE NOTES",
      title: SIGNATURE_PERFUME.notes.base.subtitle,
      copy: SIGNATURE_PERFUME.notes.base.description,
      pills: SIGNATURE_PERFUME.notes.base.ingredients,
    },
  ];

  const currentStage = stages[activeStage];

  return (
    <section
      id="spray-experience"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#0B0B0D] py-20 text-[#F5F0E8]"
    >
      {/* Spotlight */}
      <div
        ref={spotlightRef}
        className="pointer-events-none absolute top-1/2 left-[34%] h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C6A675]/20 opacity-45 blur-[130px] transition-colors duration-700"
      />

      {/* Atomizer Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 md:px-12 lg:grid-cols-12">
        {/* Left: Bottle Close-Up + Animated Nozzle */}
        <div className="lg:col-span-5">
          <div
            ref={bottleRef}
            className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden border border-[#F5F0E8]/12 bg-[#171719]"
          >
            {/* Simulated Depressing Brass Nozzle Indicator */}
            <div
              ref={nozzleRef}
              className="absolute top-5 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center"
            >
              <span className="h-3 w-8 border border-[#C6A675]/60 bg-[#C6A675]/25 backdrop-blur-sm" />
            </div>

            <img
              src="/assets/products/noir-absolu-detail.jpg"
              alt="NOIR ABSOLU Atomizer Close-up"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/80 via-transparent to-[#0B0B0D]/30" />
          </div>
        </div>

        {/* Right: Emerging Ingredients & Interactive Controls */}
        <div className="lg:col-span-7">
          <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#C6A675]">
            {currentStage.label}
          </p>

          <h2 className="mt-4 text-display-lg font-light text-[#F5F0E8]">
            {currentStage.title}
          </h2>

          <p className="mt-5 max-w-xl text-base font-light leading-relaxed text-[#E2D5C3]/85 md:text-lg">
            {currentStage.copy}
          </p>

          {/* Ingredient Pills emerging from mist */}
          <div className="mt-8 flex flex-wrap gap-3">
            {currentStage.pills.map((pill) => (
              <span
                key={pill}
                className="border border-[#C6A675]/35 bg-[#171719]/90 px-4 py-2 text-xs tracking-[0.16em] uppercase text-[#F5F0E8]"
              >
                {pill}
              </span>
            ))}
          </div>

          {/* Interactive Spray Button + Manual Stage Tabs */}
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <MagneticButton variant="gold" onClick={triggerSprayDemo}>
              <Sparkles className="h-4 w-4" />
              <span>Spray Essence</span>
            </MagneticButton>

            <div className="flex items-center gap-2">
              {stages.map((st, idx) => (
                <button
                  key={st.label}
                  type="button"
                  onClick={() => {
                    setActiveStage(idx);
                    triggerSprayDemo();
                  }}
                  className={`px-3 py-2 text-[11px] tracking-[0.18em] uppercase transition-colors cursor-pointer ${
                    activeStage === idx
                      ? "border-b border-[#C6A675] text-[#C6A675]"
                      : "text-[#9A9389] hover:text-[#F5F0E8]"
                  }`}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
