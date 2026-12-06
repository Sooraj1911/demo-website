"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Pause, Play, ChevronRight } from "lucide-react";
import { BRAND_CONFIG } from "@/data/brand";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { scrollToSection } from "@/components/animations/SmoothScroll";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function VideoHero() {
  const contentRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const content = contentRef.current;
    if (!content || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const items = content.querySelectorAll("[data-hero-reveal]");
      gsap.fromTo(
        items,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          delay: 0.08,
        }
      );
    }, contentRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video || videoFailed) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section className="relative flex min-h-dvh w-full flex-col justify-end overflow-hidden bg-[#FFFFFF] text-[#1D1D1F]">
      {/* Full-Screen Edge-to-Edge Hero Video + Poster Fallback */}
      <div className="absolute inset-0 h-full w-full">
        <img
          src={BRAND_CONFIG.hero.posterSrc}
          alt="KOVA studio film"
          className={`absolute inset-0 h-full w-full object-cover ${
            videoFailed || !isPlaying ? "animate-hero-ambient" : ""
          }`}
        />
        {!videoFailed && (
          <video
            ref={videoRef}
            autoPlay={!prefersReducedMotion}
            muted
            loop
            playsInline
            preload="metadata"
            poster={BRAND_CONFIG.hero.posterSrc}
            onError={() => setVideoFailed(true)}
            className="relative h-full w-full object-cover"
          >
            <source src={BRAND_CONFIG.hero.videoSrc} type="video/mp4" />
          </video>
        )}

        {/* Apple-style clean white top & bottom legibility fades */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/85 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%] bg-gradient-to-t from-white via-white/80 to-transparent" />
      </div>

      {/* Centered Apple-style Keynote Hero Copy */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto w-full max-w-[980px] px-5 pb-14 text-center sm:px-6 md:pb-20"
      >
        <p
          data-hero-reveal
          className="mb-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6E6E73] sm:mb-3 sm:text-xs"
        >
          {BRAND_CONFIG.name} Series 01
        </p>

        <h1
          data-hero-reveal
          className="text-4xl font-semibold tracking-[-0.035em] text-[#1D1D1F] sm:text-7xl lg:text-[5.5rem] lg:leading-[1.02]"
        >
          {BRAND_CONFIG.hero.headline}
        </h1>

        <p
          data-hero-reveal
          className="mx-auto mt-3 max-w-xl text-base font-normal leading-snug text-[#6E6E73] sm:mt-4 sm:text-2xl"
        >
          {BRAND_CONFIG.hero.subheadline}
        </p>

        <div
          data-hero-reveal
          className="mt-7 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row sm:gap-4"
        >
          <MagneticButton>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => scrollToSection("#flagship")}
            >
              {BRAND_CONFIG.hero.ctaLabel}
            </Button>
          </MagneticButton>

          <button
            type="button"
            onClick={() => scrollToSection("#collection")}
            className="inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-[#0071E3] transition-colors hover:underline cursor-pointer sm:py-3"
          >
            View Collection
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Apple-style Circular Video Pause/Play Button */}
      {!videoFailed && (
        <button
          type="button"
          onClick={togglePlayback}
          className="absolute top-16 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#1D1D1F]/15 bg-white/85 text-[#1D1D1F] backdrop-blur-md transition-all hover:scale-105 hover:bg-white cursor-pointer md:top-auto md:right-10 md:bottom-8 md:h-10 md:w-10"
          aria-label={isPlaying ? "Pause background video" : "Play background video"}
        >
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5 md:h-4 md:w-4" />
          ) : (
            <Play className="h-3.5 w-3.5 ml-0.5 md:h-4 md:w-4" />
          )}
        </button>
      )}
    </section>
  );
}
