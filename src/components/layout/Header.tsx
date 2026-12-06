"use client";

import React, { useState } from "react";
import { ShoppingBag, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { BRAND_CONFIG } from "@/data/brand";
import { useStore } from "@/context/StoreContext";
import { scrollToSection } from "@/components/animations/SmoothScroll";

export function Header() {
  const { totalItems, openCart } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    scrollToSection(href);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 border-b border-[#1D1D1F]/8 bg-[#FBFBFD]/80 py-3.5 backdrop-blur-xl transition-colors duration-300">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6">
          {/* Brand Wordmark */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, "#hero")}
            className="flex items-center gap-2 text-[#1D1D1F] focus-visible:outline-2 focus-visible:outline-[#0071E3]"
            aria-label={`${BRAND_CONFIG.name} Home`}
          >
            <span className="inline-block h-2 w-2 rounded-full bg-[#1D1D1F]" />
            <span className="text-sm font-semibold tracking-[0.2em] uppercase">
              {BRAND_CONFIG.name}
            </span>
          </a>

          {/* Desktop Navigation — Apple-style centered clean links */}
          <nav
            className="hidden md:flex items-center gap-9"
            aria-label="Primary Navigation"
          >
            {BRAND_CONFIG.navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-xs font-normal tracking-[-0.01em] text-[#1D1D1F]/80 transition-colors duration-200 hover:text-[#1D1D1F]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions: Bag & Mobile Menu Toggle */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={openCart}
              className="relative flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[#1D1D1F]/85 transition-colors hover:bg-[#1D1D1F]/5 hover:text-[#1D1D1F] cursor-pointer"
              aria-label={`Open shopping bag (${totalItems} items)`}
            >
              <ShoppingBag className="h-[17px] w-[17px] stroke-[1.6]" />
              {totalItems > 0 && (
                <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#1D1D1F] px-1 text-[10px] font-medium text-white">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="flex md:hidden items-center justify-center p-1.5 text-[#1D1D1F] cursor-pointer"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5 stroke-[1.6]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#FBFBFD] px-6 py-6 text-[#1D1D1F] md:hidden"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="inline-block h-2 w-2 rounded-full bg-[#1D1D1F]" />
                <span className="text-sm font-semibold tracking-[0.2em] uppercase">
                  {BRAND_CONFIG.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-[#1D1D1F]/80 hover:text-[#1D1D1F] cursor-pointer"
                aria-label="Close navigation menu"
              >
                <X className="h-6 w-6 stroke-[1.5]" />
              </button>
            </div>

            <nav className="flex flex-col gap-5" aria-label="Mobile Navigation">
              {BRAND_CONFIG.navigation.map((item, idx) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.06 + idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="border-b border-[#1D1D1F]/10 pb-4 text-3xl font-semibold tracking-tight text-[#1D1D1F]"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>

            <div className="flex items-center justify-between border-t border-[#1D1D1F]/10 pt-6 text-xs text-[#6E6E73]">
              <span>{BRAND_CONFIG.tagline}</span>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openCart();
                }}
                className="font-medium text-[#0071E3]"
              >
                Bag ({totalItems})
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
