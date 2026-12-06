"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import gsap from "gsap";
import { Observer } from "gsap/Observer";
import { useStore } from "@/context/StoreContext";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";

gsap.registerPlugin(Observer);

export interface SlideMeta {
  id: string;
  label: string;
}

interface StepHandler {
  onNext: () => boolean;
  onPrev: () => boolean;
}

interface SlideDeckContextValue {
  activeSlide: number;
  totalSlides: number;
  isSlideMode: boolean;
  goToSlide: (index: number) => void;
  nextSlide: () => void;
  prevSlide: () => void;
  registerStepHandler: (slideId: string, handler: StepHandler) => () => void;
}

const SlideDeckContext = createContext<SlideDeckContextValue>({
  activeSlide: 0,
  totalSlides: 0,
  isSlideMode: false,
  goToSlide: () => {},
  nextSlide: () => {},
  prevSlide: () => {},
  registerStepHandler: () => () => {},
});

export function useSlideDeck() {
  return useContext(SlideDeckContext);
}

interface SlideDeckProps {
  slides: SlideMeta[];
  children: React.ReactNode[];
}

export function SlideDeck({ slides, children }: SlideDeckProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const currentRef = useRef(0);
  const isAnimatingRef = useRef(false);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stepHandlersRef = useRef<Map<string, StepHandler>>(new Map());
  const prefersReducedMotion = usePrefersReducedMotion();
  const isDesktopSlideViewport = useMediaQuery(
    "(min-width: 1024px) and (min-height: 700px)"
  );
  const { isCartOpen, isCheckoutOpen, quickViewProduct } = useStore();

  const isOverlayOpen = Boolean(
    isCartOpen || isCheckoutOpen || quickViewProduct
  );
  const overlayRef = useRef(isOverlayOpen);

  useEffect(() => {
    overlayRef.current = isOverlayOpen;
  }, [isOverlayOpen]);

  const totalSlides = slides.length;

  const registerStepHandler = useCallback(
    (slideId: string, handler: StepHandler) => {
      stepHandlersRef.current.set(slideId, handler);
      return () => {
        stepHandlersRef.current.delete(slideId);
      };
    },
    []
  );

  const goToSlide = useCallback(
    (targetIndex: number) => {
      if (!isDesktopSlideViewport) {
        const id = slides[targetIndex]?.id;
        if (id) {
          const el = document.getElementById(id);
          el?.scrollIntoView({ behavior: "smooth" });
        }
        return;
      }

      const clamped = Math.max(0, Math.min(totalSlides - 1, targetIndex));
      const fromIndex = currentRef.current;

      if (clamped === fromIndex || isAnimatingRef.current) return;

      const outgoing = slideRefs.current[fromIndex];
      const incoming = slideRefs.current[clamped];
      if (!outgoing || !incoming) return;

      isAnimatingRef.current = true;
      currentRef.current = clamped;
      setActiveSlide(clamped);

      const direction = clamped > fromIndex ? 1 : -1;

      if (prefersReducedMotion) {
        gsap.set(outgoing, { autoAlpha: 0, zIndex: 0 });
        gsap.set(incoming, { autoAlpha: 1, yPercent: 0, scale: 1, zIndex: 2 });
        isAnimatingRef.current = false;
        return;
      }

      incoming.scrollTop = 0;

      gsap.set(incoming, {
        yPercent: direction * 100,
        scale: 1,
        autoAlpha: 1,
        zIndex: 3,
      });
      gsap.set(outgoing, { zIndex: 2 });

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(outgoing, {
            autoAlpha: 0,
            zIndex: 0,
            scale: 1,
            yPercent: 0,
          });
          gsap.set(incoming, { zIndex: 2 });
          isAnimatingRef.current = false;
        },
      });

      tl.to(
        outgoing,
        {
          yPercent: -direction * 22,
          scale: 0.94,
          autoAlpha: 0.35,
          duration: 0.9,
          ease: "power3.inOut",
        },
        0
      ).to(
        incoming,
        {
          yPercent: 0,
          duration: 0.9,
          ease: "power3.inOut",
        },
        0
      );

      const revealEls = incoming.querySelectorAll("[data-slide-reveal]");
      if (revealEls.length > 0) {
        tl.fromTo(
          revealEls,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
          },
          0.36
        );
      }
    },
    [isDesktopSlideViewport, totalSlides, prefersReducedMotion, slides]
  );

  const nextSlide = useCallback(() => {
    const activeId = slides[currentRef.current]?.id;
    const handler = activeId ? stepHandlersRef.current.get(activeId) : undefined;
    if (handler && handler.onNext()) {
      return;
    }
    goToSlide(currentRef.current + 1);
  }, [goToSlide, slides]);

  const prevSlide = useCallback(() => {
    const activeId = slides[currentRef.current]?.id;
    const handler = activeId ? stepHandlersRef.current.get(activeId) : undefined;
    if (handler && handler.onPrev()) {
      return;
    }
    goToSlide(currentRef.current - 1);
  }, [goToSlide, slides]);

  useEffect(() => {
    window.__goToSlideIndex = goToSlide;
    window.__goToSlideById = (id: string) => {
      const idx = slides.findIndex((s) => s.id === id);
      if (idx !== -1) {
        goToSlide(idx);
      }
    };
    return () => {
      delete window.__goToSlideIndex;
      delete window.__goToSlideById;
    };
  }, [goToSlide, slides]);

  // Reset inline GSAP transforms when switching between desktop slide mode & mobile vertical flow
  useEffect(() => {
    if (!isDesktopSlideViewport) {
      slideRefs.current.forEach((el) => {
        if (!el) return;
        gsap.set(el, { clearProps: "all" });
      });
      return;
    }

    slideRefs.current.forEach((el, idx) => {
      if (!el) return;
      if (idx === currentRef.current) {
        gsap.set(el, { autoAlpha: 1, yPercent: 0, scale: 1, zIndex: 2 });
      } else {
        gsap.set(el, { autoAlpha: 0, yPercent: 0, scale: 1, zIndex: 0 });
      }
    });
  }, [isDesktopSlideViewport]);

  // Desktop Slide Observer (wheel / touch / keyboard)
  useEffect(() => {
    if (!isDesktopSlideViewport) return;

    const canLeaveSlide = (dir: 1 | -1): boolean => {
      const currentEl = slideRefs.current[currentRef.current];
      if (!currentEl) return true;
      const { scrollTop, scrollHeight, clientHeight } = currentEl;
      const isScrollable = scrollHeight > clientHeight + 4;
      if (!isScrollable) return true;
      if (dir === 1) {
        return scrollTop + clientHeight >= scrollHeight - 6;
      }
      return scrollTop <= 6;
    };

    const obs = Observer.create({
      type: "wheel,touch",
      wheelSpeed: -1,
      tolerance: 36,
      preventDefault: false,
      onUp: () => {
        if (overlayRef.current || isAnimatingRef.current) return;
        if (canLeaveSlide(1)) {
          nextSlide();
        }
      },
      onDown: () => {
        if (overlayRef.current || isAnimatingRef.current) return;
        if (canLeaveSlide(-1)) {
          prevSlide();
        }
      },
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (overlayRef.current || isAnimatingRef.current) return;
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        if (canLeaveSlide(1)) {
          e.preventDefault();
          nextSlide();
        }
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        if (canLeaveSlide(-1)) {
          e.preventDefault();
          prevSlide();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      obs.kill();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isDesktopSlideViewport, nextSlide, prevSlide]);

  return (
    <SlideDeckContext.Provider
      value={{
        activeSlide,
        totalSlides,
        isSlideMode: isDesktopSlideViewport,
        goToSlide,
        nextSlide,
        prevSlide,
        registerStepHandler,
      }}
    >
      <div
        className={
          isDesktopSlideViewport
            ? "relative h-dvh w-screen overflow-hidden bg-white"
            : "relative w-full bg-white"
        }
      >
        {children.map((child, idx) => (
          <div
            key={slides[idx]?.id ?? idx}
            id={slides[idx]?.id}
            ref={(el) => {
              slideRefs.current[idx] = el;
            }}
            className={
              isDesktopSlideViewport
                ? "absolute inset-0 h-dvh w-full overflow-y-auto overflow-x-hidden will-change-transform"
                : "relative w-full overflow-x-hidden"
            }
            aria-hidden={isDesktopSlideViewport ? activeSlide !== idx : false}
          >
            {child}
          </div>
        ))}

        {/* Apple-Style Right-Edge Pill Slide Indicator (Desktop Slide Mode) */}
        {isDesktopSlideViewport && (
          <nav
            aria-label="Slide navigation"
            className="fixed right-6 top-1/2 z-30 flex -translate-y-1/2 flex-col items-end gap-2.5 rounded-full border border-[#1D1D1F]/8 bg-white/75 px-2.5 py-3 backdrop-blur-md"
          >
            {slides.map((slide, idx) => {
              const isActive = activeSlide === idx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}: ${slide.label}`}
                  title={slide.label}
                  className="group flex items-center gap-2 cursor-pointer"
                >
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      isActive
                        ? "h-5 w-2 bg-[#1D1D1F]"
                        : "h-2 w-2 bg-[#1D1D1F]/25 group-hover:bg-[#1D1D1F]/60"
                    }`}
                  />
                </button>
              );
            })}
          </nav>
        )}

        {/* Bottom-Left Slide Counter (Desktop Slide Mode) */}
        {isDesktopSlideViewport && (
          <div className="pointer-events-none fixed bottom-6 left-12 z-30 flex items-center gap-2.5 font-mono text-[11px] tracking-[0.22em] text-[#1D1D1F]/60">
            <span className="font-medium text-[#1D1D1F]">
              0{activeSlide + 1}
            </span>
            <span className="h-[1px] w-4 bg-[#1D1D1F]/25" />
            <span>0{totalSlides}</span>
          </div>
        )}
      </div>
    </SlideDeckContext.Provider>
  );
}
