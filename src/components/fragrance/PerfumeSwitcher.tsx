import React from "react";
import { Perfume } from "@/types/perfume";

interface PerfumeSwitcherProps {
  perfumes: Perfume[];
  activeId: string;
  onSelect: (perfume: Perfume) => void;
  disabled?: boolean;
}

export function PerfumeSwitcher({
  perfumes,
  activeId,
  onSelect,
  disabled = false,
}: PerfumeSwitcherProps) {
  return (
    <div
      role="tablist"
      aria-label="Select perfume to experience"
      className="flex flex-wrap items-center justify-center gap-2"
    >
      {perfumes.map((p) => {
        const active = p.id === activeId;
        return (
          <button
            key={p.id}
            role="tab"
            aria-selected={active}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(p)}
            className={`border px-3.5 py-1.5 text-[10px] font-medium tracking-[0.18em] uppercase transition-all cursor-pointer disabled:opacity-50 ${
              active
                ? "border-[#0B0B0D] bg-[#0B0B0D] text-[#F5F0E8]"
                : "border-[#0B0B0D]/15 bg-white/60 text-[#0B0B0D]/75 hover:border-[#0B0B0D]"
            }`}
          >
            {p.name}
          </button>
        );
      })}
    </div>
  );
}
