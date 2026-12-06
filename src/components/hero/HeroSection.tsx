import React, { useRef } from "react";
import { ArrowDownRight, Play } from "lucide-react";
import { gsap, useGSAP, GSAP_EASE } from "@/utils/gsapConfig";
import { SIGNATURE_PERFUME } from "@/data/perfumes";
import { AnimatedText } from "@/components/animations/AnimatedText";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { scrollToTarget } from "@/components/animations/SmoothScroll";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface HeroSectionProps {
  onReplayIntro?: () => void;
}

export function HeroSection({ onReplayIntro }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bottleWrapRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const isDesktopPointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const prefersReducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      // Bottle entrance + subtle continuous float
      if (bottleWrapRef.current) {
        gsap.fromTo(
          bottleWrapRef.current,
          { y: 48, opacity: 0, scale: 0.92 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.25,
            ease: GSAP_EASE.ui,
            delay: 0.2,
          }
        );

        gsap.to(bottleWrapRef.current, {
          y: -10,
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: GSAP_EASE.ambient,
          delay: 1.45,
        });
      }

      // Staggered CTA reveal
      if (ctaRef.current) {
        gsap.from(ctaRef.current.children, {
          y: 22,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: GSAP_EASE.ui,
          delay: 0.45,
        });
      }

      // Ambient spotlight pulse
      if (glowRef.current) {
        gsap.to(glowRef.current, {
          scale: 1.12,
          opacity: 0.55,
          duration: 5,
          repeat: -1,
          yoyo: true,
          ease: GSAP_EASE.ambient,
        });
      }

      // Differential scroll parallax
      gsap.to(bottleWrapRef.current, {
        yPercent: -10,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] }
  );

  // Lightweight cursor parallax on desktop
  useGSAP(
    () => {
      const section = sectionRef.current;
      const bottle = bottleWrapRef.current;
      if (!section || !bottle || !isDesktopPointer || prefersReducedMotion) return;

      const xTo = gsap.quickTo(bottle, "x", { duration: 0.7, ease: GSAP_EASE.ui });
      const rotTo = gsap.quickTo(bottle, "rotation", {
        duration: 0.7,
        ease: GSAP_EASE.ui,
      });

      const onMove = (e: MouseEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        xTo(nx * 24);
        rotTo(nx * 2.5);
      };

      section.addEventListener("mousemove", onMove);
      return () => section.removeEventListener("mousemove", onMove);
    },
    { scope: sectionRef, dependencies: [isDesktopPointer, prefersReducedMotion] }
  );

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#0B0B0D] pt-24 pb-16 text-[#F5F0E8]"
    >
      {/* Subtle film grain & ambient golden glow */}
      <div className="film-grain pointer-events-none absolute inset-0 opacity-70" />
      <div
        ref={glowRef}
        className="pointer-events-none absolute top-1/2 right-[16%] h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[#C6A675]/18 blur-[110px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 md:px-12 lg:grid-cols-12">
        {/* Left: Editorial SplitText Headline */}
        <div className="lg:col-span-6">
          <p className="mb-5 text-[11px] font-medium tracking-[0.3em] uppercase text-[#C6A675]">
            EXTRAIT DE PARFUM · COLLECTION 01
          </p>

          <AnimatedText
            as="h1"
            splitBy="words"
            immediate
            stagger={0.07}
            className="text-display-xl font-light text-[#F5F0E8]"
          >
            More Than a Fragrance.
          </AnimatedText>

          <AnimatedText
            as="p"
            splitBy="lines"
            immediate
            delay={0.25}
            className="mt-6 max-w-lg text-base font-light leading-relaxed text-[#E2D5C3]/80 md:text-lg"
          >
            An invisible signature. An unforgettable presence.
          </AnimatedText>

          <div
            ref={ctaRef}
            className="mt-10 flex flex-wrap items-center gap-5"
          >
            <MagneticButton
              variant="gold"
              onClick={() => scrollToTarget("#collection")}
            >
              <span>Shop Collection</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              variant="outline-light"
              onClick={() => scrollToTarget("#spray-experience")}
            >
              <span>Discover the Fragrance</span>
            </MagneticButton>

            {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#9A9389] transition-colors hover:text-[#C6A675] cursor-pointer"
              >
                <Play className="h-3 w-3" />
                <span>Replay Film</span>
              </button>
            )}
          </div>
        </div>

        {/* Right: Prominent Signature Perfume Bottle */}
        <div className="lg:col-span-6">
          <div
            ref={bottleWrapRef}
            data-cursor="media"
            className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden border border-[#F5F0E8]/12 bg-[#171719]"
          >
            <img
              src={SIGNATURE_PERFUME.images.bottle}
              alt={SIGNATURE_PERFUME.name}
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/75 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between border-t border-[#F5F0E8]/15 pt-3 text-[11px] tracking-[0.22em] uppercase text-[#E2D5C3]">
              <span>{SIGNATURE_PERFUME.name}</span>
              <span className="text-[#C6A675]">Signature Extrait</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        type="button"
        onClick={() => scrollToTarget("#spray-experience")}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] tracking-[0.26em] uppercase text-[#9A9389] transition-colors hover:text-[#C6A675] cursor-pointer"
        aria-label="Scroll to spray experience"
      >
        <span>Scroll to Experience</span>
        <span className="h-7 w-[1px] bg-gradient-to-b from-[#C6A675] to-transparent" />
      </button>
    </section>
  );
}
