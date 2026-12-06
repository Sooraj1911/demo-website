"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { BRAND_CONFIG } from "@/data/brand";
import { scrollToSection } from "@/components/animations/SmoothScroll";

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
      <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3v6Z" />
    </svg>
  );
}

export function Footer() {
  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      scrollToSection(href);
    }
  };

  const socialIcons = [
    { label: "Instagram", Icon: InstagramIcon, href: "#philosophy" },
    { label: "X / Twitter", Icon: XIcon, href: "#philosophy" },
    { label: "YouTube", Icon: YouTubeIcon, href: "#philosophy" },
  ];

  return (
    <footer
      id="footer"
      className="border-t border-[#1D1D1F]/10 bg-[#F5F5F7] py-14 text-[#1D1D1F]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-[#1D1D1F]" />
              <span className="text-sm font-semibold tracking-[0.2em] uppercase">
                {BRAND_CONFIG.name}
              </span>
            </div>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#6E6E73]">
              {BRAND_CONFIG.description}
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              {socialIcons.map(({ label, Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  onClick={(e) => handleLinkClick(e, href)}
                  aria-label={label}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#1D1D1F]/15 text-[#1D1D1F]/70 transition-colors hover:border-[#1D1D1F] hover:text-[#1D1D1F]"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Product Navigation */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-[#1D1D1F]">
              Instruments
            </p>
            <ul className="mt-3 space-y-2">
              {BRAND_CONFIG.footer.links.products.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-xs text-[#6E6E73] transition-colors hover:text-[#1D1D1F]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* About & Contact */}
          <div className="md:col-span-2">
            <p className="text-xs font-semibold text-[#1D1D1F]">Studio</p>
            <ul className="mt-3 space-y-2">
              {BRAND_CONFIG.footer.links.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-xs text-[#6E6E73] transition-colors hover:text-[#1D1D1F]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Back to Top */}
          <div className="flex items-start md:col-span-2 md:justify-end">
            <button
              type="button"
              onClick={() => scrollToSection("#top")}
              className="group inline-flex items-center gap-2 rounded-full border border-[#1D1D1F]/15 bg-white px-4 py-2 text-xs font-medium text-[#1D1D1F] transition-colors hover:border-[#1D1D1F] cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[#1D1D1F]/10 pt-6 text-xs text-[#6E6E73] sm:flex-row sm:items-center">
          <p>{BRAND_CONFIG.footer.copyright}</p>
          <p>Bengaluru · Zurich</p>
        </div>
      </div>
    </footer>
  );
}
