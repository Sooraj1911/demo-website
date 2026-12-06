import React from "react";
import { Link } from "react-router-dom";
import { Sparkles, RotateCcw, ArrowRight } from "lucide-react";
import { Perfume } from "@/types/perfume";
import { formatINR } from "@/utils/format";
import { useCartStore } from "@/store/useCartStore";
import { MagneticButton } from "@/components/animations/MagneticButton";

interface FragranceInformationProps {
  perfume: Perfume;
  panelRef: React.RefObject<HTMLDivElement | null>;
  onSprayAgain: () => void;
  onReset: () => void;
  isBusy: boolean;
}

export function FragranceInformation({
  perfume,
  panelRef,
  onSprayAgain,
  onReset,
  isBusy,
}: FragranceInformationProps) {
  const { addItem } = useCartStore();
  const defaultSize = perfume.sizes[perfume.sizes.length - 1];

  return (
    <div
      ref={panelRef}
      className="w-full max-w-xl text-[#0B0B0D] opacity-0 pointer-events-none"
    >
      <p
        data-info-stagger
        className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#6B4223]"
      >
        {perfume.family}
      </p>

      <h2
        data-info-stagger
        className="mt-2 font-editorial text-4xl font-light tracking-tight text-[#0B0B0D] sm:text-5xl"
      >
        {perfume.name}
      </h2>

      <p
        data-info-stagger
        className="mt-2 font-editorial text-xl italic text-[#0B0B0D]/85"
      >
        {perfume.tagline}
      </p>

      <p
        data-info-stagger
        className="mt-4 text-sm leading-relaxed text-[#0B0B0D]/80 sm:text-base"
      >
        {perfume.description}
      </p>

      {/* Progressive Olfactory Notes */}
      <div
        data-info-stagger
        className="mt-6 space-y-3 border-y border-[#0B0B0D]/15 py-5"
      >
        <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
          <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#6B4223]">
            Top Notes
          </span>
          <span className="text-sm text-[#0B0B0D]">
            {perfume.notes.top.ingredients.join(", ")}
          </span>
        </div>
        <div className="h-[1px] w-full bg-[#0B0B0D]/10" />
        <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
          <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#6B4223]">
            Heart Notes
          </span>
          <span className="text-sm text-[#0B0B0D]">
            {perfume.notes.heart.ingredients.join(", ")}
          </span>
        </div>
        <div className="h-[1px] w-full bg-[#0B0B0D]/10" />
        <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
          <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#6B4223]">
            Base Notes
          </span>
          <span className="text-sm text-[#0B0B0D]">
            {perfume.notes.base.ingredients.join(", ")}
          </span>
        </div>
      </div>

      {/* Size & Price */}
      <div
        data-info-stagger
        className="mt-5 flex items-baseline justify-between"
      >
        <span className="text-xs tracking-[0.16em] uppercase text-[#4A4137]">
          {defaultSize.label} · {perfume.concentration}
        </span>
        <span className="font-mono text-xl font-medium text-[#0B0B0D]">
          {formatINR(defaultSize.priceInr)}
        </span>
      </div>

      {/* Actions (44px+ touch targets) */}
      <div
        data-info-stagger
        className="mt-7 flex flex-wrap items-center gap-3"
      >
        <MagneticButton
          variant="outline-dark"
          className="min-h-[44px] !bg-[#0B0B0D] !text-[#F5F0E8] hover:!bg-[#1F1F23]"
          onClick={() => addItem(perfume, defaultSize, 1, true)}
        >
          Add to Bag
        </MagneticButton>

        <Link to={`/product/${perfume.slug}`}>
          <MagneticButton variant="outline-dark" className="min-h-[44px]">
            <span>Discover More</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </MagneticButton>
        </Link>

        <button
          type="button"
          onClick={onSprayAgain}
          disabled={isBusy}
          className="inline-flex min-h-[44px] items-center gap-1.5 px-3 py-2 text-xs font-medium tracking-[0.14em] uppercase text-[#6B4223] transition-opacity hover:opacity-75 disabled:opacity-40 cursor-pointer"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Spray Again</span>
        </button>

        <button
          type="button"
          onClick={onReset}
          disabled={isBusy}
          className="inline-flex min-h-[44px] items-center gap-1.5 px-2.5 py-2 text-xs tracking-[0.14em] uppercase text-[#4A4137] transition-colors hover:text-[#0B0B0D] disabled:opacity-40 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
}
