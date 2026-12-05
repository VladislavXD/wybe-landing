"use client";

import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Обёртка: при прокрутке блок плывёт вверх и плавно разворачивается в 3D,
 * внутри [data-sf-item] проявляются по очереди. Только transform/opacity.
 * При prefers-reduced-motion ничего не делает.
 */
export function ScrollFloat({
  children,
  className,
  from = 90,
  to = -50,
  tilt = 14,
}: {
  children: React.ReactNode;
  className?: string;
  from?: number;
  to?: number;
  tilt?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(ref.current, { transformPerspective: 1100 });
        gsap.fromTo(
          ref.current,
          { y: from, rotationY: -tilt, rotationX: 4 },
          {
            y: to,
            rotationY: tilt,
            rotationX: -3,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 0.7 },
          }
        );
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
