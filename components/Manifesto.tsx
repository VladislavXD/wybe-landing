import React from "react";
import { WordReveal } from "@/components/wybe/WordReveal";

/** Пауза после hero: короткая мысль, которая проявляется по мере прокрутки. */
export default function Manifesto() {
  return (
    <section id="manifesto" className="relative py-28 lg:py-44">
      <div className="wy-container">
        <p className="wy-eyebrow">Идея</p>
        <WordReveal className="mt-6 max-w-[980px] text-[clamp(1.9rem,4.6vw,3.9rem)] font-extrabold leading-[1.08] tracking-[-0.04em] text-wy-cream [&_em]:not-italic [&_em]:text-wy-sand">
          Гость хочет <em>свой трек</em>, <em>своё блюдо</em> и возможность сказать, как всё
          прошло. Один стол, одна стойка, <em>одно касание телефоном</em>.
        </WordReveal>
      </div>
    </section>
  );
}
