import React, { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, ArrowRight } from "lucide-react";
import { gsap, SplitText, useGSAP, GSAP_EASE } from "@/utils/gsapConfig";
import { BRAND_STORY_COPY } from "@/data/perfumes";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const INTRO_SESSION_KEY = "maison-kova-intro-seen";

interface CinematicIntroProps {
  onComplete: () => void;
  forceShow?: boolean;
}

export function CinematicIntro({ onComplete, forceShow = false }: CinematicIntroProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const videoMaskRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const [isMuted, setIsMuted] = useState(true);
  const [visible, setVisible] = useState(() => {
    if (forceShow) return true;
    if (typeof window === "undefined") return false;
    return !window.sessionStorage.getItem(INTRO_SESSION_KEY);
  });

  const prefersReducedMotion = usePrefersReducedMotion();

  const finishIntro = () => {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    }
    setVisible(false);
    onComplete();
  };

  useEffect(() => {
    if (!visible) {
      onComplete();
    }
  }, [visible, onComplete]);

  useGSAP(
    () => {
      if (!visible || !rootRef.current) return;

      if (prefersReducedMotion) {
        finishIntro();
        return;
      }

      const split = headlineRef.current
        ? new SplitText(headlineRef.current, { type: "words,chars" })
        : null;

      const tl = gsap.timeline({
        onComplete: () => {
          finishIntro();
        },
      });
      tlRef.current = tl;

      // 0–1s: Black screen -> Logo mask reveal
      tl.fromTo(
        logoRef.current,
        { opacity: 0, clipPath: "inset(0% 0% 100% 0%)", y: 12 },
        {
          opacity: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          y: 0,
          duration: 1.0,
          ease: GSAP_EASE.cinematic,
        }
      )
        // 1–3s: Expanding video mask + subtle scale
        .fromTo(
          videoMaskRef.current,
          { clipPath: "inset(38% 36% 38% 36%)", opacity: 0.2, scale: 1.12 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 0.75,
            scale: 1,
            duration: 2.0,
            ease: GSAP_EASE.cinematic,
          },
          0.9
        )
        // Progress bar across 12s
        .fromTo(
          progressRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 11.5, ease: "none" },
          0.5
        );

      // 3–10s: SplitText campaign headline reveal
      if (split) {
        tl.from(
          split.words,
          {
            y: 34,
            opacity: 0,
            duration: 0.9,
            stagger: 0.08,
            ease: GSAP_EASE.ui,
          },
          2.8
        );
      }

      // 10–12.5s: Dissolve introduction seamlessly into homepage
      tl.to(
        rootRef.current,
        {
          opacity: 0,
          duration: 1.4,
          ease: GSAP_EASE.cinematic,
        },
        10.6
      );

      return () => {
        split?.revert();
        tl.kill();
      };
    },
    { scope: rootRef, dependencies: [visible, prefersReducedMotion] }
  );

  const handleSkip = () => {
    tlRef.current?.kill();
    if (!rootRef.current) {
      finishIntro();
      return;
    }
    gsap.to(rootRef.current, {
      opacity: 0,
      duration: 0.45,
      ease: GSAP_EASE.ui,
      onComplete: finishIntro,
    });
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-[#0B0B0D] text-[#F5F0E8]"
      aria-label="Cinematic Brand Introduction"
    >
      {/* Expanding Video Layer */}
      <div
        ref={videoMaskRef}
        className="absolute inset-0 h-full w-full will-change-transform"
      >
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={BRAND_STORY_COPY.heroPoster}
          onError={handleSkip}
          className="h-full w-full object-cover"
        >
          <source src={BRAND_STORY_COPY.introVideo} type="video/mp4" />
        </video>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/35 to-[#0B0B0D]/75" />
      </div>

      {/* Top Controls */}
      <div className="relative z-10 flex items-center justify-between px-6 py-6 md:px-12">
        <div ref={logoRef} className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#C6A675]" />
          <span className="text-xs font-medium tracking-[0.32em] uppercase text-[#F5F0E8]">
            MAISON KOVA
          </span>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={toggleMute}
            className="flex h-9 w-9 items-center justify-center border border-[#F5F0E8]/20 text-[#F5F0E8]/80 transition-colors hover:border-[#C6A675] hover:text-[#C6A675] cursor-pointer"
            aria-label={isMuted ? "Unmute intro video" : "Mute intro video"}
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={handleSkip}
            className="inline-flex items-center gap-2 border border-[#F5F0E8]/25 bg-[#0B0B0D]/55 px-4 py-2 text-[11px] font-medium tracking-[0.2em] uppercase text-[#F5F0E8] backdrop-blur-sm transition-colors hover:border-[#C6A675] hover:text-[#C6A675] cursor-pointer"
          >
            <span>Skip Intro</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Center Editorial Campaign Headline */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <h2
          ref={headlineRef}
          className="font-editorial text-4xl font-light italic tracking-tight text-[#F5F0E8] sm:text-6xl md:text-7xl"
        >
          An Invisible Signature.
        </h2>
      </div>

      {/* Bottom Progress Bar */}
      <div className="relative z-10 px-6 pb-8 md:px-12">
        <div className="h-[1px] w-full overflow-hidden bg-[#F5F0E8]/15">
          <div
            ref={progressRef}
            className="h-full w-full origin-left bg-[#C6A675]"
          />
        </div>
      </div>
    </div>
  );
}
