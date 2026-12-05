import React from "react";
import { cn } from "@/lib/utils";

/**
 * Логотип Wybe: маленькая пластинка с песочной этикеткой + словесный знак.
 */
export function Logo({
  className,
  withWordmark = true,
}: {
  className?: string;
  withWordmark?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        viewBox="0 0 32 32"
        className="size-8 shrink-0"
        aria-hidden="true"
        fill="none"
      >
        <defs>
          <linearGradient id="wy-logo-label" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#EBC6A0" />
            <stop offset="100%" stopColor="#B5646F" />
          </linearGradient>
        </defs>
        <circle cx="16" cy="16" r="15" fill="#121116" stroke="#2E2C35" />
        <circle cx="16" cy="16" r="11.5" stroke="rgba(255,255,255,0.07)" />
        <circle cx="16" cy="16" r="9" stroke="rgba(255,255,255,0.05)" />
        <circle cx="16" cy="16" r="6" fill="url(#wy-logo-label)" />
        <circle cx="16" cy="16" r="1.4" fill="#0D0C10" />
      </svg>
      {withWordmark && (
        <span className="text-[22px] font-extrabold leading-none tracking-[-0.04em] text-wy-cream">
          wybe
        </span>
      )}
    </span>
  );
}
