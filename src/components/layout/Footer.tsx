import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUp, ArrowRight, Check } from "lucide-react";
import { gsap, useGSAP, GSAP_EASE } from "@/utils/gsapConfig";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { scrollToTarget } from "@/components/animations/SmoothScroll";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (prefersReducedMotion || !footerRef.current) return;
      const items = footerRef.current.querySelectorAll("[data-footer-reveal]");
      gsap.from(items, {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: GSAP_EASE.ui,
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: footerRef, dependencies: [prefersReducedMotion] }
  );

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      id="footer"
      ref={footerRef}
      className="relative overflow-hidden border-t border-[#F5F0E8]/10 bg-[#0B0B0D] text-[#F5F0E8]"
    >
      {/* Ambient Closing Statement */}
      <div className="relative border-b border-[#F5F0E8]/10 py-24 text-center md:py-32">
        <div className="pointer-events-none absolute top-1/2 left-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C6A675]/14 blur-[110px]" />

        <div className="relative z-10 mx-auto max-w-3xl px-6">
          <p
            data-footer-reveal
            className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#C6A675]"
          >
            MAISON KOVA
          </p>
          <h2
            data-footer-reveal
            className="mt-4 text-display-lg font-light text-[#F5F0E8]"
          >
            Find Your Invisible Signature.
          </h2>
          <div data-footer-reveal className="mt-9">
            <MagneticButton
              variant="gold"
              onClick={() => scrollToTarget("#collection")}
            >
              <span>Explore the Collection</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Footer Navigation & Newsletter */}
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div data-footer-reveal className="md:col-span-4">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#C6A675]" />
              <span className="text-xs font-medium tracking-[0.3em] uppercase">
                MAISON KOVA
              </span>
            </div>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#9A9389]">
              Haute Parfumerie demonstration storefront. Small-batch extraits
              crafted for presence and memory.
            </p>
            <p className="mt-4 text-xs text-[#E2D5C3]/70">
              concierge@maisonkova.demo
            </p>
          </div>

          <div data-footer-reveal className="md:col-span-2">
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#C6A675]">
              Fragrances
            </p>
            <ul className="mt-4 space-y-2.5 text-xs text-[#9A9389]">
              <li>
                <Link to="/product/noir-absolu" className="hover:text-[#F5F0E8]">
                  Noir Absolu
                </Link>
              </li>
              <li>
                <Link to="/product/oud-imperial" className="hover:text-[#F5F0E8]">
                  Oud Impérial
                </Link>
              </li>
              <li>
                <Link to="/product/velvet-rose" className="hover:text-[#F5F0E8]">
                  Velvet Rose
                </Link>
              </li>
              <li>
                <Link to="/product/amber-mystique" className="hover:text-[#F5F0E8]">
                  Amber Mystique
                </Link>
              </li>
              <li>
                <Link to="/product/citrus-eclat" className="hover:text-[#F5F0E8]">
                  Citrus Éclat
                </Link>
              </li>
            </ul>
          </div>

          <div data-footer-reveal className="md:col-span-2">
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#C6A675]">
              Client Care
            </p>
            <ul className="mt-4 space-y-2.5 text-xs text-[#9A9389]">
              <li>
                <a href="#footer" className="hover:text-[#F5F0E8]">
                  Shipping & Returns
                </a>
              </li>
              <li>
                <a href="#footer" className="hover:text-[#F5F0E8]">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#footer" className="hover:text-[#F5F0E8]">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#F5F0E8]"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div data-footer-reveal className="md:col-span-4">
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#C6A675]">
              Private Dispatch
            </p>
            <p className="mt-3 text-xs text-[#9A9389]">
              Receive early invitations to seasonal extrait releases.
            </p>
            {subscribed ? (
              <div className="mt-4 flex items-center gap-2 border border-[#C6A675]/40 px-4 py-3 text-xs text-[#C6A675]">
                <Check className="h-4 w-4" />
                <span>Subscribed to Maison KOVA dispatches (demo).</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 flex">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full border border-[#F5F0E8]/20 bg-[#171719] px-4 py-3 text-xs text-[#F5F0E8] placeholder:text-[#9A9389] focus:border-[#C6A675] focus:outline-none"
                />
                <button
                  type="submit"
                  className="border border-l-0 border-[#C6A675] bg-[#C6A675] px-5 text-[11px] font-medium tracking-[0.18em] uppercase text-[#0B0B0D] transition-colors hover:bg-[#D9BF94] cursor-pointer"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#F5F0E8]/10 pt-8 text-xs text-[#9A9389] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Maison KOVA. Demonstration prototype only.
          </p>
          <button
            type="button"
            onClick={() => scrollToTarget("#top")}
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#F5F0E8]/75 hover:text-[#C6A675] cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
