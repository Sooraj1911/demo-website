"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { STORYTELLING_STAGES } from "@/data/products";
import {
  CameraPreset,
  Product3DViewer,
} from "@/components/animations/Product3DViewer";
import { useSlideDeck } from "@/components/animations/SlideDeck";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const STAGE_CAMERA_PRESETS: CameraPreset[] = [
  "front",
  "three-quarter",
  "top-detail",
];

export function ProductStorytelling() {
  const [activeStage, setActiveStage] = useState(0);
  const activeStageRef = useRef(0);
  const contentCardRef = useRef<HTMLDivElement>(null);
  const stepLockRef = useRef(false);
  const { registerStepHandler } = useSlideDeck();
  const prefersReducedMotion = usePrefersReducedMotion();

  const transitionToStage = (nextIndex: number) => {
    if (nextIndex === activeStageRef.current) return;
    activeStageRef.current = nextIndex;
    setActiveStage(nextIndex);

    if (!prefersReducedMotion && contentCardRef.current) {
      gsap.fromTo(
        contentCardRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
      );
    }
  };

  useEffect(() => {
    return registerStepHandler("storytelling", {
      onNext: () => {
        if (stepLockRef.current) return true;
        if (activeStageRef.current < STORYTELLING_STAGES.length - 1) {
          stepLockRef.current = true;
          transitionToStage(activeStageRef.current + 1);
          window.setTimeout(() => {
            stepLockRef.current = false;
          }, 520);
          return true;
        }
        return false;
      },
      onPrev: () => {
        if (stepLockRef.current) return true;
        if (activeStageRef.current > 0) {
          stepLockRef.current = true;
          transitionToStage(activeStageRef.current - 1);
          window.setTimeout(() => {
            stepLockRef.current = false;
          }, 520);
          return true;
        }
        return false;
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [registerStepHandler, prefersReducedMotion]);

  const current = STORYTELLING_STAGES[activeStage];
  const cameraPreset = STAGE_CAMERA_PRESETS[activeStage] ?? "three-quarter";

  return (
    <section className="relative flex min-h-dvh w-full items-center bg-[#FFFFFF] py-16 text-[#1D1D1F] md:py-20">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-6">
        {/* Centered Apple Section Header */}
        <div
          data-slide-reveal
          className="mb-6 flex flex-col items-start justify-between gap-4 md:mb-12 md:flex-row md:items-end"
        >
          <div>
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#6E6E73] sm:text-xs">
              Inside KOVA ONE
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:mt-2 sm:text-5xl">
              Engineered down to the micron.
            </h2>
          </div>

          {/* Apple Segmented Pill Control */}
          <div className="inline-flex rounded-full bg-[#F5F5F7] p-1">
            {STORYTELLING_STAGES.map((stage, idx) => (
              <button
                key={stage.number}
                type="button"
                onClick={() => transitionToStage(idx)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer sm:px-4 ${
                  activeStage === idx
                    ? "bg-[#1D1D1F] text-white shadow-xs"
                    : "text-[#6E6E73] hover:text-[#1D1D1F]"
                }`}
              >
                {stage.number}
              </button>
            ))}
          </div>
        </div>

        {/* Split Stage: Sliding Content Card + Single Persistent Rotating 3D Model */}
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-12">
          {/* Left on Desktop, Below 3D on Mobile: Apple Rounded Bento Content Card */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div
              ref={contentCardRef}
              className="rounded-3xl bg-[#F5F5F7] p-6 sm:p-8 md:p-10"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#0071E3] sm:text-xs">
                  {current.number} · {current.subtitle}
                </span>
                <span className="text-xs font-medium text-[#6E6E73]">
                  {activeStage + 1} of {STORYTELLING_STAGES.length}
                </span>
              </div>

              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-[#1D1D1F] sm:mt-4 sm:text-3xl">
                {current.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#6E6E73] sm:mt-4 sm:text-base">
                {current.description}
              </p>

              <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-medium text-[#1D1D1F] sm:mt-8 sm:px-4 sm:py-2 sm:text-xs">
                <span className="h-2 w-2 rounded-full bg-[#B49B72]" />
                <span>{current.metric}</span>
              </div>
            </div>

            {/* Apple Dot Progress Indicator */}
            <div className="mt-4 flex items-center gap-2.5 px-2 sm:mt-5">
              {STORYTELLING_STAGES.map((stage, idx) => (
                <button
                  key={stage.number}
                  type="button"
                  onClick={() => transitionToStage(idx)}
                  aria-label={`Stage ${stage.number}: ${stage.title}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    activeStage === idx
                      ? "w-7 bg-[#1D1D1F]"
                      : "w-2 bg-[#1D1D1F]/20 hover:bg-[#1D1D1F]/40"
                  }`}
                />
              ))}
              <span className="ml-auto text-[11px] text-[#6E6E73] sm:text-xs">
                Scroll to rotate & continue
              </span>
            </div>
          </div>

          {/* Right on Desktop, Top on Mobile: Single Persistent 3D Model */}
          <div data-slide-reveal className="order-1 lg:order-2 lg:col-span-7">
            <Product3DViewer
              productId="kova-one"
              finishHex="#151515"
              cameraPreset={cameraPreset}
              alt={current.title}
              className="mx-auto aspect-[5/4] max-h-[32vh] w-full bg-transparent sm:aspect-[4/3] sm:max-h-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
