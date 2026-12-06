import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { BRAND_STORY_COPY } from "@/data/perfumes";
import { HeroAnimation } from "@/components/hero/HeroAnimation";
import { scrollToTarget } from "@/components/animations/SmoothScroll";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function VideoHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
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
        if (entry.isIntersecting && isPlaying) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [prefersReducedMotion, isPlaying]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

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
              alt="Maison KOVA hero campaign backdrop"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <video
              ref={videoRef}
              autoPlay={!prefersReducedMotion}
              muted
              loop
              playsInline
              preload="auto"
              poster={BRAND_STORY_COPY.heroPoster}
              className="relative h-full w-full object-cover object-center"
            >
              <source src={videoSrc} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/75 via-transparent to-[#0B0B0D]/55" />
          </div>

          {/* Animated Scroll Indicator */}
          <button
            ref={scrollHintRef}
            type="button"
            onClick={() => scrollToTarget("#interactive-spray")}
            className="relative z-10 mb-6 flex min-h-[44px] flex-col items-center justify-center gap-2 px-4 text-[11px] font-medium tracking-[0.24em] uppercase text-[#F5F0E8] transition-colors hover:text-[#C6A675] cursor-pointer sm:mb-8"
            aria-label="Scroll to interactive spray experience"
          >
            <span>Scroll to Discover</span>
            <span className="h-6 w-[1px] bg-gradient-to-b from-[#C6A675] to-transparent" />
          </button>

          {/* Accessible Video Pause/Play Control */}
          <button
            type="button"
            onClick={togglePlayback}
            className="absolute right-4 bottom-6 z-20 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#F5F0E8]/25 bg-[#0B0B0D]/65 text-[#F5F0E8] backdrop-blur-md transition-colors hover:border-[#C6A675] hover:text-[#C6A675] cursor-pointer sm:right-8 sm:bottom-8"
            aria-label={isPlaying ? "Pause background video" : "Play background video"}
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" />
            ) : (
              <Play className="h-4 w-4 ml-0.5" />
            )}
          </button>
        </section>
      )}
    </HeroAnimation>
  );
}
