import React, { useEffect, useRef } from "react";
import { ArrowDownRight } from "lucide-react";
import { BRAND_STORY_COPY } from "@/data/perfumes";
import { HeroAnimation } from "@/components/hero/HeroAnimation";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { scrollToTarget } from "@/components/animations/SmoothScroll";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function VideoHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isMobile = useMediaQuery("(max-width: 767px)");
  const prefersReducedMotion = usePrefersReducedMotion();

  // Pause background video when far offscreen, resume when visible
  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video || prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  const videoSrc = isMobile
    ? BRAND_STORY_COPY.introVideo
    : BRAND_STORY_COPY.introVideo;

  return (
    <HeroAnimation>
      {({
        videoWrapRef,
        contentRef,
        headingRef,
        taglineRef,
        ctaRef,
        scrollHintRef,
      }) => (
        <section
          id="hero"
          ref={sectionRef}
          className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#0B0B0D] text-[#F5F0E8]"
        >
          {/* Continuous Loop Edge-to-Edge Video */}
          <div
            ref={videoWrapRef}
            className="pointer-events-none absolute inset-0 h-full w-full will-change-transform"
          >
            <img
              src={BRAND_STORY_COPY.heroPoster}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            <video
              ref={videoRef}
              autoPlay={!prefersReducedMotion}
              muted
              loop
              playsInline
              preload="auto"
              poster={BRAND_STORY_COPY.heroPoster}
              className="relative h-full w-full object-cover"
            >
              <source src={videoSrc} type="video/mp4" />
            </video>
            {/* Subtle dark overlay for crisp text legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/85 via-[#0B0B0D]/45 to-[#0B0B0D]/60" />
          </div>

          {/* Hero Editorial Content */}
          <div
            ref={contentRef}
            className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pt-24 pb-20 md:px-12"
          >
            <div className="max-w-3xl">
              <p className="mb-5 text-[11px] font-medium tracking-[0.3em] uppercase text-[#C6A675]">
                MAISON KOVA · EXTRAIT DE PARFUM
              </p>

              <h1
                ref={headingRef}
                className="text-display-xl font-light text-[#F5F0E8]"
              >
                More Than a Fragrance.
              </h1>

              <p
                ref={taglineRef}
                className="mt-6 max-w-lg text-base font-light leading-relaxed text-[#E2D5C3]/90 md:text-lg"
              >
                An invisible signature. An unforgettable presence.
              </p>

              <div
                ref={ctaRef}
                className="mt-10 flex flex-wrap items-center gap-4"
              >
                <MagneticButton
                  variant="gold"
                  onClick={() => scrollToTarget("#interactive-spray")}
                >
                  <span>Discover Fragrance</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </MagneticButton>

                <MagneticButton
                  variant="outline-light"
                  onClick={() => scrollToTarget("#collection")}
                >
                  <span>Shop Collection</span>
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* Animated Scroll Indicator */}
          <button
            ref={scrollHintRef}
            type="button"
            onClick={() => scrollToTarget("#interactive-spray")}
            className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] tracking-[0.26em] uppercase text-[#E2D5C3]/80 transition-colors hover:text-[#C6A675] cursor-pointer"
            aria-label="Scroll to interactive spray experience"
          >
            <span>Scroll to Discover</span>
            <span className="h-7 w-[1px] bg-gradient-to-b from-[#C6A675] to-transparent" />
          </button>
        </section>
      )}
    </HeroAnimation>
  );
}
