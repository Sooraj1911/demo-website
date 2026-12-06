import React, { useCallback, useEffect, useRef, useState } from "react";
import { gsap, useGSAP, GSAP_EASE } from "@/utils/gsapConfig";
import { PERFUMES } from "@/data/perfumes";
import { Perfume } from "@/types/perfume";
import { PerfumeBottle } from "@/components/fragrance/PerfumeBottle";
import {
  SprayParticleCanvas,
  SprayCanvasHandle,
} from "@/components/fragrance/SprayParticleCanvas";
import { FragranceInformation } from "@/components/fragrance/FragranceInformation";
import { PerfumeSwitcher } from "@/components/fragrance/PerfumeSwitcher";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function InteractivePerfumeSpray() {
  const [selectedPerfume, setSelectedPerfume] = useState<Perfume>(PERFUMES[0]);
  const [isActivated, setIsActivated] = useState(false);
  const [isBusy, setIsBusy] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bottleColRef = useRef<HTMLDivElement>(null);
  const bottleWrapRef = useRef<HTMLDivElement>(null);
  const capRef = useRef<HTMLDivElement>(null);
  const atomizerRef = useRef<HTMLDivElement>(null);
  const nozzleRef = useRef<HTMLSpanElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLButtonElement>(null);
  const infoPanelRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<SprayCanvasHandle>(null);

  const idleFloatRef = useRef<gsap.core.Tween | null>(null);
  const idleHintRef = useRef<gsap.core.Tween | null>(null);
  const activeTlRef = useRef<gsap.core.Timeline | null>(null);

  const isMobile = useMediaQuery("(max-width: 1023px)");
  const prefersReducedMotion = usePrefersReducedMotion();

  // Compute exact nozzle position relative to the section's SprayParticleCanvas
  const emitFromNozzle = useCallback(() => {
    const stage = stageRef.current;
    const nozzle = nozzleRef.current;
    if (!stage || !nozzle || !canvasRef.current) return;

    const stageRect = stage.getBoundingClientRect();
    const nozzleRect = nozzle.getBoundingClientRect();
    const originX = nozzleRect.left - stageRect.left + nozzleRect.width / 2;
    const originY = nozzleRect.top - stageRect.top + nozzleRect.height / 2;

    canvasRef.current.emit(originX, originY, 1);
  }, []);

  // Idle floating bottle & breathing instruction
  const startIdleMotion = useCallback(() => {
    if (prefersReducedMotion) return;

    if (bottleWrapRef.current) {
      idleFloatRef.current?.kill();
      idleFloatRef.current = gsap.to(bottleWrapRef.current, {
        y: -8,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: GSAP_EASE.ambient,
      });
    }

    if (hintRef.current) {
      idleHintRef.current?.kill();
      idleHintRef.current = gsap.to(hintRef.current, {
        opacity: 0.45,
        duration: 1.6,
        repeat: -1,
        yoyo: true,
        ease: GSAP_EASE.ambient,
      });
    }
  }, [prefersReducedMotion]);

  useGSAP(
    () => {
      if (!isActivated) {
        startIdleMotion();
      }
      return () => {
        idleFloatRef.current?.kill();
        idleHintRef.current?.kill();
        activeTlRef.current?.kill();
      };
    },
    { scope: sectionRef, dependencies: [isActivated, startIdleMotion] }
  );

  // Full 5-stage Interactive Spray Timeline
  const handleActivate = () => {
    if (isActivated || isBusy) return;
    setIsBusy(true);

    idleFloatRef.current?.kill();
    idleHintRef.current?.kill();

    if (prefersReducedMotion) {
      gsap.set(capRef.current, { y: -76, opacity: 0 });
      gsap.set(infoPanelRef.current, {
        opacity: 1,
        pointerEvents: "auto",
      });
      setIsActivated(true);
      setIsBusy(false);
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setIsActivated(true);
        setIsBusy(false);
      },
    });
    activeTlRef.current = tl;

    // Stage 1 (0 - 0.3s): Bottle activation & fade instruction
    tl.to(
      bottleWrapRef.current,
      { y: 0, scale: 1.03, duration: 0.3, ease: GSAP_EASE.ui },
      0
    )
      .to(
        hintRef.current,
        { opacity: 0, y: 6, duration: 0.25, ease: GSAP_EASE.button },
        0
      )
      .to(
        spotlightRef.current,
        { opacity: 0.9, scale: 1.15, duration: 0.35 },
        0
      )

      // Stage 2 (0.3 - 1.0s): Cap lifts vertically, rotates slightly & exits
      .to(
        capRef.current,
        {
          y: -78,
          x: -16,
          rotation: -14,
          opacity: 0,
          duration: 0.7,
          ease: GSAP_EASE.ui,
        },
        0.3
      )

      // Stage 3 (1.0 - 1.2s): Mechanical atomizer press + release
      .to(
        atomizerRef.current,
        { y: 7, duration: 0.14, ease: GSAP_EASE.button },
        1.0
      )
      .call(
        () => {
          emitFromNozzle();
        },
        undefined,
        1.14
      )
      .to(
        atomizerRef.current,
        { y: 0, duration: 0.16, ease: GSAP_EASE.ui },
        1.16
      )

      // Stage 5 (2.0 - 3.2s): Shift bottle cleanly & reveal fragrance info
      .to(
        bottleColRef.current,
        {
          x: isMobile ? 0 : "-18vw",
          y: isMobile ? -12 : 0,
          duration: 0.95,
          ease: GSAP_EASE.cinematic,
        },
        1.85
      )
      .to(
        bottleWrapRef.current,
        { scale: 1, duration: 0.95, ease: GSAP_EASE.cinematic },
        1.85
      )
      .fromTo(
        infoPanelRef.current,
        { opacity: 0, clipPath: "inset(0% 0% 10% 0%)", pointerEvents: "none" },
        {
          opacity: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          pointerEvents: "auto",
          duration: 0.8,
          ease: GSAP_EASE.ui,
        },
        2.05
      );

    const staggerItems =
      infoPanelRef.current?.querySelectorAll("[data-info-stagger]");
    if (staggerItems && staggerItems.length > 0) {
      tl.fromTo(
        staggerItems,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: GSAP_EASE.ui,
        },
        2.15
      );
    }
  };

  // Spray Again (Stage 3 + 4 without hiding panel)
  const handleSprayAgain = () => {
    if (isBusy || !isActivated) return;
    setIsBusy(true);

    if (prefersReducedMotion) {
      setIsBusy(false);
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => setIsBusy(false),
    });
    activeTlRef.current = tl;

    tl.to(atomizerRef.current, {
      y: 7,
      duration: 0.14,
      ease: GSAP_EASE.button,
    })
      .call(() => emitFromNozzle(), undefined, 0.14)
      .to(atomizerRef.current, {
        y: 0,
        duration: 0.16,
        ease: GSAP_EASE.ui,
      });

    const notes = infoPanelRef.current?.querySelectorAll("[data-info-stagger]");
    if (notes && notes.length > 0) {
      tl.fromTo(
        notes,
        { opacity: 0.65 },
        { opacity: 1, duration: 0.45, stagger: 0.04 },
        0.2
      );
    }
  };

  // Reset Experience back to centered capped bottle
  const handleReset = (nextPerfume?: Perfume) => {
    if (isBusy) return;
    setIsBusy(true);
    canvasRef.current?.clear();

    const tl = gsap.timeline({
      onComplete: () => {
        if (nextPerfume) {
          setSelectedPerfume(nextPerfume);
        }
        setIsActivated(false);
        setIsBusy(false);
        startIdleMotion();
      },
    });
    activeTlRef.current = tl;

    tl.to(infoPanelRef.current, {
      opacity: 0,
      pointerEvents: "none",
      duration: 0.35,
      ease: GSAP_EASE.ui,
    })
      .to(
        bottleColRef.current,
        { x: 0, y: 0, duration: 0.7, ease: GSAP_EASE.cinematic },
        0.1
      )
      .to(
        capRef.current,
        {
          y: 0,
          x: 0,
          rotation: 0,
          opacity: 1,
          duration: 0.55,
          ease: GSAP_EASE.ui,
        },
        0.25
      )
      .to(
        hintRef.current,
        { opacity: 1, y: 0, duration: 0.4, ease: GSAP_EASE.ui },
        0.45
      );
  };

  const handleSelectPerfume = (perfume: Perfume) => {
    if (perfume.id === selectedPerfume.id || isBusy) return;
    if (isActivated) {
      handleReset(perfume);
    } else {
      setSelectedPerfume(perfume);
    }
  };

  // Ensure resize keeps responsive bottle offset aligned
  useEffect(() => {
    if (!isActivated || !bottleColRef.current) return;
    gsap.set(bottleColRef.current, {
      x: isMobile ? 0 : "-18vw",
      y: isMobile ? -12 : 0,
    });
  }, [isMobile, isActivated]);

  return (
    <section
      id="interactive-spray"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F5F0E8] py-20 text-[#0B0B0D] md:py-28"
    >
      {/* Top Minimal Perfume Switcher */}
      <div className="relative z-30 mx-auto mb-10 max-w-[1440px] px-6 md:px-12">
        <PerfumeSwitcher
          perfumes={PERFUMES}
          activeId={selectedPerfume.id}
          onSelect={handleSelectPerfume}
          disabled={isBusy}
        />
      </div>

      {/* Main Interactive Stage */}
      <div
        ref={stageRef}
        className="relative mx-auto flex min-h-[72vh] max-w-[1440px] flex-col items-center justify-center px-6 md:px-12"
      >
        {/* Soft Studio Spotlight */}
        <div
          ref={spotlightRef}
          className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C6A675]/20 opacity-45 blur-[100px]"
        />

        {/* Canvas Mist Layer */}
        <SprayParticleCanvas ref={canvasRef} />

        {/* Centered Bottle (transitions left on desktop, stays stacked above on mobile) */}
        <div
          ref={bottleColRef}
          className="relative z-20 flex flex-col items-center justify-center will-change-transform"
        >
          <PerfumeBottle
            perfume={selectedPerfume}
            bottleWrapRef={bottleWrapRef}
            capRef={capRef}
            atomizerRef={atomizerRef}
            nozzleRef={nozzleRef}
            shadowRef={shadowRef}
            onActivate={handleActivate}
            disabled={isActivated || isBusy}
          />

          {/* Breathing Instruction / Keyboard Accessible Trigger */}
          <button
            ref={hintRef}
            type="button"
            onClick={handleActivate}
            disabled={isActivated || isBusy}
            className="mt-5 min-h-[44px] px-4 text-xs font-medium tracking-[0.2em] uppercase text-[#4A4137] transition-colors hover:text-[#0B0B0D] cursor-pointer disabled:pointer-events-none"
          >
            <span className="hidden lg:inline">
              Click to Experience the Fragrance
            </span>
            <span className="lg:hidden">Tap to Spray</span>
          </button>
        </div>

        {/* Fragrance Information Panel (Right on Desktop, Below on Mobile) */}
        <div
          className={`relative z-30 w-full lg:absolute lg:right-12 lg:top-1/2 lg:w-[46%] lg:-translate-y-1/2 ${
            isActivated ? "mt-6 lg:mt-0" : "h-0 overflow-hidden lg:h-auto"
          }`}
        >
          <FragranceInformation
            perfume={selectedPerfume}
            panelRef={infoPanelRef}
            onSprayAgain={handleSprayAgain}
            onReset={() => handleReset()}
            isBusy={isBusy}
          />
        </div>
      </div>
    </section>
  );
}
