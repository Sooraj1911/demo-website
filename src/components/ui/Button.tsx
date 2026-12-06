"use client";

import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline-light" | "outline-dark" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[-0.01em] transition-all duration-300 ease-out cursor-pointer select-none active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]";

  const variants = {
    primary:
      "bg-[#1D1D1F] text-white hover:bg-[#333336] border border-[#1D1D1F]",
    secondary:
      "bg-[#0071E3] text-white hover:bg-[#0077ED] border border-[#0071E3]",
    "outline-light":
      "bg-transparent text-white border border-white/40 hover:bg-white hover:text-[#1D1D1F]",
    "outline-dark":
      "bg-transparent text-[#1D1D1F] border border-[#1D1D1F]/25 hover:border-[#1D1D1F] hover:bg-[#1D1D1F] hover:text-white",
    ghost:
      "bg-transparent text-[#0071E3] hover:underline border border-transparent",
  };

  const sizes = {
    sm: "text-xs px-4 py-2",
    md: "text-sm px-5 py-2.5",
    lg: "text-sm px-7 py-3.5",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
