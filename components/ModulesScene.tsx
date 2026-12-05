"use client";

import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ChefHat, Check, Heart, Music, QrCode, Star } from "lucide-react";
import { AmbientGlow } from "@/components/wybe/AmbientGlow";
import { NfcMark, NfcPulse } from "@/components/wybe/Nfc";
import { SectionHeader } from "@/components/wybe/SectionHeader";
import {
  AppScreen,
  FoodSheet,
  MODULES,
  type ModuleKey,
  ReviewSheet,
  ScaledPhone,
} from "@/components/wybe/GuestScreens";
import { COVERS, TrackPill } from "@/components/wybe/TrackPill";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ORDER: ModuleKey[] = ["music", "food", "review"];

const COPY: Record<ModuleKey, { title: string; text: string; chips: string[] }> = {
  music: {
    title: "Музыка: трек от гостя, решение за DJ",
    text: "Гость называет ставку, диджей принимает или отклоняет. Принял — деньги делятся, отказал — возвращаются гостю целиком.",
    chips: ["Ставка = приоритет", "100% автовозврат"],
  },
  food: {
    title: "Меню: блюда с вашей админки на телефоне гостя",
    text: "Вы заполняете меню в кабинете заведения: фото, цены, стоп-лист. Гость выбирает блюда, заказ уходит на кухню без официанта.",
    chips: ["Правки без печати меню", "Заказ сразу на кухню"],
  },
  review: {
    title: "Отзывы: оценка и чаевые, пока вечер идёт",
    text: "Тот же QR или NFC открывает форму: звёзды, что понравилось, комментарий и чаевые бару или официанту в один клик.",
    chips: ["Честные оценки", "Чаевые команде"],
  },
};

const ICONS: Record<ModuleKey, React.ElementType> = {
  music: Music,
  food: ChefHat,
  review: Star,
};

/** Одна стойка с QR и NFC, из которой растут три сервиса. */
function EntryBadge() {
  return (
    <div className="flex items-center gap-3 rounded-full border border-white/10 bg-[rgba(20,20,21,0.8)] py-1.5 pl-1.5 pr-4 backdrop-blur-md">
      <span className="relative flex size-9 items-center justify-center rounded-full border border-wy-sand/40 text-wy-sand">
        <NfcPulse count={2} />
        <NfcMark className="relative size-4" />
      </span>
      <span className="flex items-center gap-1.5 text-[12px] font-bold text-wy-text-2">
        <QrCode className="size-4 text-wy-cream" />
        Один QR или NFC
      </span>
    </div>
  );
}

export default function ModulesScene() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = root.current!;
        const q = gsap.utils.selector(el);

        // Начальные состояния
        gsap.set(q("[data-m-text]"), { autoAlpha: 0, y: 26 });
        gsap.set(q('[data-m-text="0"]'), { autoAlpha: 1, y: 0 });
        gsap.set(q('[data-m-screen="1"], [data-m-screen="2"]'), { autoAlpha: 0, y: 60, scale: 0.94 });
        gsap.set(q("[data-m-chips]"), { autoAlpha: 0, y: 20 });
        gsap.set(q('[data-m-chips="0"]'), { autoAlpha: 1, y: 0 });
        gsap.set(q('[data-m-sheet="1"], [data-m-sheet="2"]'), { yPercent: 105 });
        gsap.set(q("[data-m-cart-full]"), { autoAlpha: 0 });
        gsap.set(q("[data-m-star]"), { scale: 0.5, opacity: 0.18, transformOrigin: "50% 50%" });
        gsap.set(q("[data-m-tab]"), { opacity: 0.45 });
        gsap.set(q('[data-m-tab="0"]'), { opacity: 1 });
        gsap.set(q("[data-m-bar]"), { scaleX: 0, transformOrigin: "0% 50%" });
        gsap.set(q("[data-m-glow]"), { backgroundColor: MODULES.music.glow });

        const dist = () => (window.innerWidth < 1024 ? 2600 : 3600);
        const tl = gsap.timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: {
            trigger: q("[data-m-pin]")[0],
            start: "top top",
            end: () => `+=${dist()}`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Общий прогресс
        tl.to(q("[data-m-bar]"), { scaleX: 1, ease: "none", duration: 3 }, 0);

        for (let i = 1; i < 3; i++) {
          // Текст и вкладки
          tl.to(q(`[data-m-text="${i - 1}"]`), { autoAlpha: 0, y: -22, duration: 0.2 }, i - 0.05);
          tl.fromTo(q(`[data-m-text="${i}"]`), { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.3 }, i + 0.1);
          tl.to(q(`[data-m-tab="${i - 1}"]`), { opacity: 0.45, duration: 0.2 }, i);
          tl.to(q(`[data-m-tab="${i}"]`), { opacity: 1, duration: 0.2 }, i);

          // Экраны: предыдущий уходит назад, новый въезжает
          tl.to(q(`[data-m-screen="${i - 1}"]`), { autoAlpha: 0, y: -50, scale: 0.94, duration: 0.4 }, i - 0.05);
          tl.to(q(`[data-m-screen="${i}"]`), { autoAlpha: 1, y: 0, scale: 1, duration: 0.45 }, i);

          // Чипы вокруг телефона
          tl.to(q(`[data-m-chips="${i - 1}"]`), { autoAlpha: 0, y: -16, duration: 0.2 }, i - 0.05);
          tl.to(q(`[data-m-chips="${i}"]`), { autoAlpha: 1, y: 0, duration: 0.3 }, i + 0.1);
        }

        // Свечение меняет цвет вместе с модулем
        tl.to(q("[data-m-glow]"), { backgroundColor: MODULES.food.glow, duration: 0.6, ease: "none" }, 0.8);
        tl.to(q("[data-m-glow]"), { backgroundColor: MODULES.review.glow, duration: 0.6, ease: "none" }, 1.8);

        // Музыка: пластинка на фоне чуть оживает
        tl.to(q("[data-m-disc]"), { rotation: 540, ease: "none", duration: 3 }, 0);

        // Меню: шторка, блюда, корзина
        tl.to(q('[data-m-sheet="1"]'), { yPercent: 0, duration: 0.45, ease: "power3.out" }, 1.45);
        tl.to(q('[data-m-dish="0"]'), { backgroundColor: "rgba(235,198,160,0.16)", duration: 0.15 }, 1.65);
        tl.to(q('[data-m-plus="0"]'), { scale: 1.25, duration: 0.12, yoyo: true, repeat: 1 }, 1.65);
        tl.to(q('[data-m-dish="2"]'), { backgroundColor: "rgba(235,198,160,0.16)", duration: 0.15 }, 1.78);
        tl.to(q('[data-m-plus="2"]'), { scale: 1.25, duration: 0.12, yoyo: true, repeat: 1 }, 1.78);
        tl.to(q("[data-m-cart-empty]"), { autoAlpha: 0, duration: 0.15 }, 1.85);
        tl.to(q("[data-m-cart-full]"), { autoAlpha: 1, duration: 0.15 }, 1.85);
        tl.to(q("[data-m-cart]"), { backgroundColor: "#F2EFE9", borderColor: "#F2EFE9", duration: 0.2 }, 1.85);
        tl.to(q('[data-m-sheet="1"]'), { yPercent: 105, duration: 0.3, ease: "power2.in" }, 1.98);

        // Отзыв: шторка, звёзды по очереди, чаевые
        tl.to(q('[data-m-sheet="2"]'), { yPercent: 0, duration: 0.45, ease: "power3.out" }, 2.45);
        tl.to(q("[data-m-star]"), { scale: 1, opacity: 1, duration: 0.18, stagger: 0.07, ease: "back.out(2.4)" }, 2.65);
        tl.to(
          q('[data-m-tip="2"]'),
          { backgroundColor: "#F2EFE9", color: "#16151B", borderColor: "#F2EFE9", duration: 0.2 },
          2.95
        );
        tl.to(q("[data-m-send]"), { scale: 0.96, backgroundColor: "#EBC6A0", duration: 0.12, yoyo: true, repeat: 1 }, 3.0);
      });
    },
    { scope: root }
  );

  return (
    <section id="modules" ref={root} className="relative border-t border-wy-line">
      {/* Закреплённая сцена */}
      <div data-m-pin className="relative h-[100svh] min-h-[640px] overflow-hidden motion-reduce:hidden">
        <AmbientGlow preset="soft" />
        <div
          data-m-glow
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 size-[520px] -translate-y-1/2 rounded-full opacity-25 blur-[120px] lg:left-[68%]"
        />

        <div className="wy-container relative flex h-full flex-col justify-center gap-4 pb-4 pt-[84px] lg:grid lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-10 lg:pt-[72px]">
          {/* Текст */}
          <div>
            <p className="wy-eyebrow">Один стол · три сервиса</p>
            <h2 className="wy-h2 mt-3 hidden lg:block">Одна стойка: музыка, меню и отзывы гостей</h2>

            <div className="mt-3 flex gap-2 lg:mt-8" role="tablist" aria-label="Сервисы">
              {ORDER.map((k, i) => {
                const I = ICONS[k];
                return (
                  <span
                    key={k}
                    data-m-tab={i}
                    className="inline-flex h-9 items-center gap-2 rounded-full border border-wy-line-strong px-3.5 text-[13px] font-semibold text-wy-cream"
                  >
                    <I className="size-3.5 text-wy-sand" strokeWidth={2} />
                    {MODULES[k].short}
                  </span>
                );
              })}
            </div>

            <div className="relative mt-4 min-h-[210px] lg:mt-8 lg:min-h-[260px]">
              {ORDER.map((k, i) => (
                <div key={k} data-m-text={i} className="absolute inset-x-0 top-0">
                  <span className="wy-num text-[13px] font-semibold text-wy-sand">0{i + 1} / 03</span>
                  <h3 className="mt-2 text-[22px] font-extrabold leading-[1.08] tracking-[-0.035em] text-wy-cream sm:text-[28px] lg:text-[38px]">
                    {COPY[k].title}
                  </h3>
                  <p className="mt-3 max-w-[480px] text-[14px] leading-[1.55] text-wy-muted lg:text-[17px] lg:leading-[1.6]">
                    {COPY[k].text}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {COPY[k].chips.map((c) => (
                      <span key={c} className="wy-pill !h-8">
                        <Check className="size-3.5 text-wy-ok" strokeWidth={2.5} />
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 hidden h-[3px] max-w-[420px] overflow-hidden rounded-full bg-white/8 lg:block" aria-hidden="true">
              <div data-m-bar className="h-full w-full rounded-full bg-gradient-to-r from-wy-plum via-wy-sand to-wy-rose" />
            </div>
          </div>

          {/* Телефон */}
          <div className="relative flex justify-center">
            {/* Вход: стойка */}
            <div className="absolute left-1/2 top-0 z-30 hidden -translate-x-[210px] lg:block xl:-translate-x-[250px]">
              <EntryBadge />
            </div>

            {/* Пластинка фоном (для музыки) */}
            <div
              data-m-disc
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 hidden size-[420px] -translate-x-1/2 -translate-y-1/2 opacity-[0.16] lg:block"
            >
              <svg viewBox="0 0 240 240" className="size-full" fill="none">
                {[118, 98, 80, 62].map((r) => (
                  <circle key={r} cx="120" cy="120" r={r} stroke="#fff" strokeWidth="0.8" />
                ))}
                <circle cx="120" cy="120" r="30" fill="#EBC6A0" />
              </svg>
            </div>

            <div className="relative">
              <ScaledPhone>
                <div className="relative size-full">
                  <div data-m-screen="0" className="absolute inset-0">
                    <AppScreen kind="music" />
                  </div>
                  <div data-m-screen="1" className="absolute inset-0">
                    <div className="relative size-full">
                      <AppScreen kind="food" />
                      <FoodSheet />
                    </div>
                  </div>
                  <div data-m-screen="2" className="absolute inset-0">
                    <div className="relative size-full">
                      <AppScreen kind="review" />
                      <ReviewSheet />
                    </div>
                  </div>
                </div>
              </ScaledPhone>

              {/* Чипы вокруг телефона */}
              <div className="pointer-events-none absolute -left-6 top-[14%] z-20 sm:-left-24">
                <div data-m-chips="0">
                  <TrackPill title="Blinding Lights" cover={COVERS.weeknd} className="wy-floaty" />
                </div>
                <div data-m-chips="1" className="absolute left-0 top-0">
                  <span className="wy-floaty inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-[rgba(20,20,21,0.8)] px-3.5 py-2 text-[12px] font-bold text-wy-cream backdrop-blur-md">
                    <ChefHat className="size-3.5 text-wy-sand" />
                    Заказ №28 на кухне
                  </span>
                </div>
                <div data-m-chips="2" className="absolute left-0 top-0">
                  <span className="wy-floaty inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-[rgba(20,20,21,0.8)] px-3.5 py-2 text-[12px] font-bold text-wy-cream backdrop-blur-md">
                    <Heart className="size-3.5 text-[#E86A8A]" fill="currentColor" />
                    Чаевые 20 000 сум
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Без анимации: обычные карточки */}
      <div className="wy-container hidden py-24 motion-reduce:block">
        <SectionHeader
          eyebrow="Один стол · три сервиса"
          title="Одна стойка: музыка, меню и отзывы гостей"
        />
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {ORDER.map((k, i) => (
            <li key={k} className="wy-card p-6">
              <span className="wy-num text-[13px] font-semibold text-wy-sand">0{i + 1} / 03</span>
              <h3 className="mt-2 text-[20px] font-extrabold tracking-[-0.03em] text-wy-cream">{COPY[k].title}</h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-wy-muted">{COPY[k].text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
