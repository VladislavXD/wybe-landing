import React from "react";
import { cn } from "@/lib/utils";

/** Знак бесконтактной оплаты / NFC: три дуги. */
export function NfcMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M8.2 8.6a4.8 4.8 0 0 1 0 6.8" />
      <path d="M11.9 6a8.6 8.6 0 0 1 0 12" />
      <path d="M15.6 3.4a12.4 12.4 0 0 1 0 17.2" />
    </svg>
  );
}

/** Расходящиеся кольца вокруг NFC-метки. Только CSS, transform/opacity. */
export function NfcPulse({
  className,
  color = "#EBC6A0",
  count = 3,
  duration = 2.6,
}: {
  className?: string;
  color?: string;
  count?: number;
  duration?: number;
}) {
  return (
    <span aria-hidden="true" className={cn("pointer-events-none absolute inset-0", className)}>
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="absolute inset-0 rounded-full border"
          style={{
            borderColor: color,
            animation: `wy-ring ${duration}s ease-out ${(i * duration) / count}s infinite`,
          }}
        />
      ))}
    </span>
  );
}
