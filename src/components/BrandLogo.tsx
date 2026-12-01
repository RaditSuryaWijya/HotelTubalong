import React from "react";

interface BrandLogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
}

/**
 * Placeholder monogram logo "HT — TUBALONG SYARIAH".
 * Mudah diganti dengan <Image src="/images/logo.png" ... /> apabila logo resmi sudah tersedia.
 */
export function BrandLogo({ variant = "dark", size = "md" }: BrandLogoProps) {
  const isLight = variant === "light";
  const boxSize =
    size === "sm" ? "h-9 w-9" : size === "lg" ? "h-12 w-12" : "h-10 w-10";

  return (
    <div className="inline-flex items-center gap-3">
      <div
        className={`${boxSize} relative flex shrink-0 items-center justify-center rounded-lg border ${
          isLight
            ? "border-gold-warm/60 bg-emerald-dark/80 text-gold-light"
            : "border-gold-warm/70 bg-emerald-deep text-gold-light"
        } shadow-sm`}
      >
        {/* Subtle inner architectural frame */}
        <span className="pointer-events-none absolute inset-1 rounded border border-gold-warm/30" />
        <span className="font-serif text-lg font-bold tracking-wider">HT</span>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif text-lg font-bold tracking-wide sm:text-xl ${
            isLight ? "text-white" : "text-emerald-deep"
          }`}
        >
          TUBALONG SYARIAH
        </span>
        <span
          className={`mt-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] ${
            isLight ? "text-gold-light" : "text-gold-warm"
          }`}
        >
          Taliwang • Sumbawa Barat
        </span>
      </div>
    </div>
  );
}
