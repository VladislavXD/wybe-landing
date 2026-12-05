import React from "react";
import { cn } from "@/lib/utils";

type Orb = {
  color: string;
  opacity: number;
  className: string;
  anim: string;
};

const PRESETS: Record<string, Orb[]> = {
  hero: [
    { color: "#5B4BA8", opacity: 0.32, className: "-left-[160px] -top-[120px] size-[520px]", anim: "wy-drift-1 22s ease-in-out infinite" },
    { color: "#B5646F", opacity: 0.2, className: "-right-[180px] top-[30%] size-[480px]", anim: "wy-drift-2 26s ease-in-out infinite" },
    { color: "#2F7F79", opacity: 0.2, className: "left-[25%] -bottom-[260px] size-[460px]", anim: "wy-drift-3 24s ease-in-out infinite" },
  ],
  soft: [
    { color: "#5B4BA8", opacity: 0.16, className: "-left-[200px] top-[10%] size-[420px]", anim: "wy-drift-1 26s ease-in-out infinite" },
    { color: "#B5646F", opacity: 0.12, className: "-right-[200px] bottom-[5%] size-[420px]", anim: "wy-drift-2 28s ease-in-out infinite" },
  ],
  teal: [
    { color: "#2F7F79", opacity: 0.18, className: "-right-[160px] -top-[120px] size-[440px]", anim: "wy-drift-2 24s ease-in-out infinite" },
    { color: "#5B4BA8", opacity: 0.14, className: "-left-[200px] bottom-0 size-[400px]", anim: "wy-drift-3 28s ease-in-out infinite" },
  ],
};

/**
 * Приглушённые цветные ореолы + зерно, как фон гостевого приложения.
 */
export function AmbientGlow({
  preset = "soft",
  grain = true,
  className,
}: {
  preset?: keyof typeof PRESETS;
  grain?: boolean;
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {PRESETS[preset].map((o, i) => (
        <div
          key={i}
          className={cn("absolute rounded-full blur-[110px] will-change-transform", o.className)}
          style={{ background: o.color, opacity: o.opacity, animation: o.anim }}
        />
      ))}
      {grain && <Grain />}
    </div>
  );
}

export function Grain({ opacity = 0.07 }: { opacity?: number }) {
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full mix-blend-soft-light" style={{ opacity }}>
      <filter id="wy-grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#wy-grain)" />
    </svg>
  );
}
