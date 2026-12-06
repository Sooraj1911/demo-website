import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShoppingBag, Menu, X } from "lucide-react";
import { gsap, useGSAP, GSAP_EASE } from "@/utils/gsapConfig";
import { useCartStore } from "@/store/useCartStore";
import { scrollToTarget } from "@/components/animations/SmoothScroll";

const NAV_LINKS = [
  { label: "Home", target: "#hero" },
  { label: "Collection", target: "#collection" },
  { label: "Our Story", target: "#brand-story" },
  { label: "Contact", target: "#footer" },
];

export function LuxuryHeader() {
  const { items, openBag } = useCartStore();
  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const bagBadgeRef = useRef<HTMLSpanElement>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Staggered GSAP link reveal on mount
  useGSAP(
    () => {
      const links = headerRef.current?.querySelectorAll("[data-nav-item]");
      if (!links || links.length === 0) return;
      gsap.from(links, {
        y: -12,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: GSAP_EASE.ui,
        delay: 0.1,
      });
    },
    { scope: headerRef }
  );

  // Animate bag counter when item count changes
  useEffect(() => {
    if (!bagBadgeRef.current || totalCount === 0) return;
    gsap.fromTo(
      bagBadgeRef.current,
      { scale: 1.45 },
      { scale: 1, duration: 0.35, ease: "back.out(2)" }
    );
  }, [totalCount]);

  // Lock background scroll while fullscreen mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      window.__lenis?.stop();
    } else {
      document.body.style.overflow = "";
      window.__lenis?.start();
    }
    return () => {
      document.body.style.overflow = "";
      window.__lenis?.start();
    };
  }, [mobileOpen]);

  // Animate fullscreen mobile drawer
  useEffect(() => {
    const drawer = mobileDrawerRef.current;
    if (!drawer) return;

    if (mobileOpen) {
      gsap.set(drawer, { display: "flex" });
      const items = drawer.querySelectorAll("[data-mobile-link]");
      gsap
        .timeline()
        .fromTo(
          drawer,
          { clipPath: "inset(0% 0% 100% 0%)", opacity: 0 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 0.5,
            ease: GSAP_EASE.cinematic,
          }
        )
        .fromTo(
          items,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.07,
            ease: GSAP_EASE.ui,
          },
          0.2
        );
    } else {
      gsap.to(drawer, {
        clipPath: "inset(0% 0% 100% 0%)",
        opacity: 0,
        duration: 0.38,
        ease: GSAP_EASE.cinematic,
        onComplete: () => {
          gsap.set(drawer, { display: "none" });
        },
      });
    }
  }, [mobileOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => scrollToTarget(target), 120);
    } else {
      scrollToTarget(target);
    }
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-40 pt-[env(safe-area-inset-top)] transition-all duration-400 ${
          scrolled
            ? "border-b border-[#F5F0E8]/12 bg-[#0B0B0D]/92 py-3.5 backdrop-blur-md"
            : "bg-gradient-to-b from-[#0B0B0D]/70 to-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 md:px-12">
          {/* Brand Logo */}
          <Link
            to="/"
            data-nav-item
            className="flex items-center gap-3 text-[#F5F0E8]"
          >
            <span className="h-2 w-2 rounded-full bg-[#C6A675]" />
            <span className="text-xs font-medium tracking-[0.3em] uppercase">
              MAISON KOVA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-10 md:flex"
            aria-label="Main Navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.target}
                data-nav-item
                onClick={(e) => handleNavClick(e, link.target)}
                className="group relative py-1 text-xs font-normal tracking-[0.18em] uppercase text-[#F5F0E8]/80 transition-colors hover:text-[#F5F0E8]"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 h-[1px] w-full origin-left scale-x-0 bg-[#C6A675] transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          {/* Bag & Mobile Trigger (44x44px minimum touch targets) */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              type="button"
              data-nav-item
              onClick={openBag}
              className="group flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 px-2 text-xs tracking-[0.18em] uppercase text-[#F5F0E8] transition-colors hover:text-[#C6A675] cursor-pointer"
              aria-label={`Open shopping bag (${totalCount} items)`}
            >
              <ShoppingBag className="h-[18px] w-[18px] stroke-[1.5]" />
              <span
                ref={bagBadgeRef}
                className="inline-block font-mono text-xs text-[#C6A675]"
              >
                ({totalCount})
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="flex min-h-[44px] min-w-[44px] items-center justify-center text-[#F5F0E8] md:hidden cursor-pointer"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5 stroke-[1.5]" />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation */}
      <div
        ref={mobileDrawerRef}
        style={{ display: "none" }}
        className="fixed inset-0 z-50 flex-col justify-between bg-[#0B0B0D] px-6 pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] text-[#F5F0E8] md:hidden"
        aria-label="Mobile Navigation"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#C6A675]" />
            <span className="text-xs font-medium tracking-[0.3em] uppercase">
              MAISON KOVA
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center text-[#F5F0E8]/90 hover:text-[#F5F0E8] cursor-pointer"
            aria-label="Close navigation menu"
          >
            <X className="h-6 w-6 stroke-[1.5]" />
          </button>
        </div>

        <nav className="flex flex-col gap-6">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.label}
              href={link.target}
              data-mobile-link
              onClick={(e) => handleNavClick(e, link.target)}
              className="border-b border-[#F5F0E8]/10 pb-4 font-editorial text-4xl font-light text-[#F5F0E8]"
            >
              <span className="mr-4 font-sans text-xs tracking-widest text-[#C6A675]">
                0{idx + 1}
              </span>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-between border-t border-[#F5F0E8]/10 pt-6 text-xs text-[#9A9389]">
          <span>Haute Parfumerie</span>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openBag();
            }}
            className="tracking-[0.2em] uppercase text-[#C6A675]"
          >
            Bag ({totalCount})
          </button>
        </div>
      </div>
    </>
  );
}
