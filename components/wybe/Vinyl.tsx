import React from "react";
import { cn } from "@/lib/utils";

/**
 * Виниловая пластинка с тонармом. Порт GramophoneDisc + Tonearm из гостевого
 * приложения (trackup-app/client/components/guest/gramophone).
 *
 * Анимация управляется снаружи (GSAP) через data-атрибуты:
 *  - [data-vinyl-disc]  — вращение пластинки
 *  - [data-vinyl-arm]   — поворот тонарма (rotate -28deg = поднят, 0 = на пластинке)
 */
const GROOVES = [106, 98, 90, 82, 74, 66, 58];

export function Vinyl({
  className,
  armDown = false,
  idPrefix = "vinyl",
}: {
  className?: string;
  armDown?: boolean;
  idPrefix?: string;
}) {
  const gradId = `${idPrefix}-label`;
  return (
    <div className={cn("relative aspect-square", className)} aria-hidden="true">
      {/* Тень под пластинкой */}
      <div className="absolute inset-[4%] rounded-full shadow-[0_40px_80px_-10px_rgba(0,0,0,0.75)]" />

      <div data-vinyl-disc className="absolute inset-0 will-change-transform">
        <svg viewBox="0 0 240 240" className="block size-full" fill="none">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#EBC6A0" />
              <stop offset="100%" stopColor="#B5646F" />
            </linearGradient>
          </defs>
          <circle cx="120" cy="120" r="118" fill="#121116" stroke="#2E2C35" strokeWidth="1.5" />
          {GROOVES.map((r, i) => (
            <circle
              key={r}
              cx="120"
              cy="120"
              r={r}
              stroke={i % 2 === 0 ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.075)"}
              strokeWidth="0.8"
            />
          ))}
          <circle cx="120" cy="120" r="44" fill={`url(#${gradId})`} stroke="rgba(0,0,0,0.25)" strokeWidth="1.2" />
          <circle cx="120" cy="120" r="30" stroke="rgba(13,12,16,0.12)" strokeWidth="0.8" />
          <circle cx="120" cy="92" r="4" fill="rgba(13,12,16,0.4)" />
          <circle cx="120" cy="120" r="4.5" fill="#0D0C10" />
        </svg>
      </div>

      {/* Статичный блик (не вращается вместе с пластинкой) */}
      <svg viewBox="0 0 240 240" className="pointer-events-none absolute inset-0 size-full" fill="none">
        <path d="M120 120 L80.3 11 A116 116 0 0 1 159.7 11 Z" fill="rgba(255,255,255,0.045)" />
        <path d="M120 120 L159.7 229 A116 116 0 0 1 80.3 229 Z" fill="rgba(255,255,255,0.045)" />
      </svg>

      {/* Тонарм */}
      <div
        data-vinyl-arm
        className="pointer-events-none absolute -right-[16%] -top-[9%] h-[71%] w-[50%] will-change-transform"
        style={{
          transformOrigin: "80.15% 11.92%",
          transform: armDown ? "rotate(0deg)" : "rotate(-28deg)",
        }}
      >
        <svg viewBox="0 0 120 170" className="block size-full overflow-visible" fill="none">
          <circle cx="96" cy="20" r="14" fill="#2A2831" stroke="#4A4752" strokeWidth="2" />
          <circle cx="96" cy="20" r="5" fill="#CFC8BE" />
          <path
            d="M96 20 L96 92 L64 146"
            stroke="#CFC8BE"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="55" y="142" width="17" height="26" rx="3" transform="rotate(32 63 146)" fill="#CFC8BE" />
        </svg>
      </div>
    </div>
  );
}
