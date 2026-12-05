import React from "react";
import { cn } from "@/lib/utils";

/** Единый заголовок секции: eyebrow + H2 + подзаголовок. */
export function SectionHeader({
  eyebrow,
  title,
  lead,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      data-reveal
      className={cn(
        "max-w-[720px]",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <p className="wy-eyebrow">{eyebrow}</p>
      <h2 data-split className="wy-h2 mt-4">
        {title}
      </h2>
      {lead && (
        <p className="mt-5 text-[17px] leading-[1.6] text-wy-muted">{lead}</p>
      )}
    </div>
  );
}

export const fmt = (n: number) => n.toLocaleString("ru-RU").replace(/,/g, " ");
