import { useEffect, useRef } from "react";
import { BRAND_STORY_COPY } from "@/data/perfumes";
import { HeroAnimation } from "@/components/hero/HeroAnimation";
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
      {({ videoWrapRef, scrollHintRef }) => (
        <section
          id="hero"
          ref={sectionRef}
          className="relative flex min-h-[100svh] w-full items-end justify-center overflow-hidden bg-[#0B0B0D] text-[#F5F0E8]"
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
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/70 via-transparent to-[#0B0B0D]/45" />
          </div>

          {/* Animated Scroll Indicator */}
          <button
            ref={scrollHintRef}
            type="button"
            onClick={() => scrollToTarget("#interactive-spray")}
            className="relative z-10 mb-7 flex flex-col items-center gap-2 text-[10px] tracking-[0.26em] uppercase text-[#E2D5C3]/85 transition-colors hover:text-[#C6A675] cursor-pointer"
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
