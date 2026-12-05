import React from "react";
import { cn } from "@/lib/utils";

/** Обложки треков: мягкие градиенты из палитры продукта вместо картинок. */
export const COVERS = {
  weeknd: "linear-gradient(135deg,#B5646F 0%,#5A3B46 100%)",
  dua: "linear-gradient(135deg,#8E86D9 0%,#3B3F58 100%)",
  artbat: "linear-gradient(135deg,#2F7F79 0%,#2F4A45 100%)",
  sand: "linear-gradient(135deg,#EBC6A0 0%,#B5646F 100%)",
  plum: "linear-gradient(135deg,#5B4BA8 0%,#2A2445 100%)",
} as const;

export function Cover({
  cover,
  className,
}: {
  cover: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn("relative block shrink-0 overflow-hidden rounded-md", className)}
      style={{ background: cover }}
    >
      <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.25),transparent_55%)]" />
    </span>
  );
}

/** Капсула трека, как «плавающие» чипы вокруг пластинки в гостевом приложении. */
export function TrackPill({
  title,
  cover,
  className,
}: {
  title: string;
  cover: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[rgba(20,20,21,0.72)] py-1.5 pl-1.5 pr-4 text-[13px] font-semibold text-wy-cream shadow-[0_12px_30px_-10px_rgba(0,0,0,0.6)] backdrop-blur-md",
        className
      )}
    >
      <Cover cover={cover} className="size-7 rounded-full" />
      <span className="whitespace-nowrap">{title}</span>
    </div>
  );
}
