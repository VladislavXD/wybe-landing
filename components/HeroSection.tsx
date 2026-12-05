"use client";

import React, { useRef } from "react";
import { ArrowRight, ChefHat, ShieldCheck, Star } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Vinyl } from "@/components/wybe/Vinyl";
import { AmbientGlow } from "@/components/wybe/AmbientGlow";
import { COVERS, Cover, TrackPill } from "@/components/wybe/TrackPill";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface HeroSectionProps {
  onOpenModal: () => void;
}

/**
 * Слои глубины:
 *  [data-speed]  — смещение при скролле (scrub), чем больше, тем быстрее уходит
 *  [data-depth]  — смещение от курсора, px при отклонении курсора на край экрана
 */
export default function HeroSection({ onOpenModal }: HeroSectionProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          desktop: "(min-width: 1024px)",
        },
        (ctx) => {
          const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
          if (!motion) return;

          // 1. Появление: заголовок построчно, затем остальное. Один раз.
          const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
          tl.from("[data-hero-line] > span", { yPercent: 110, duration: 0.9, stagger: 0.09 })
            .from("[data-hero-fade]", { y: 16, opacity: 0, duration: 0.7, stagger: 0.07 }, "-=0.55")
            .from("[data-hero-vinyl]", { scale: 0.9, opacity: 0, duration: 1.1 }, 0.1)
            .from("[data-hero-float]", { y: 24, opacity: 0, duration: 0.8, stagger: 0.08 }, 0.45);

          // 2. Параллакс при скролле + лёгкий поворот пластинки от прогресса.
          const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 };
          gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
            const speed = parseFloat(el.dataset.speed || "0");
            gsap.to(el, { yPercent: -speed * 100, ease: "none", scrollTrigger: st });
          });
          gsap.to("[data-hero-vinyl]", { scale: 1.18, ease: "none", scrollTrigger: st });

          // Тонарм опускается на пластинку, она начинает вращаться.
          gsap.to("[data-hero-vinyl] [data-vinyl-arm]", { rotation: 0, duration: 1.4, delay: 1.1, ease: "power2.inOut" });
          gsap.to("[data-hero-vinyl] [data-vinyl-disc]", { rotation: 360, duration: 16, ease: "none", repeat: -1, delay: 1.3 });

          // 3. Параллакс от курсора (только десктоп).
          if (!desktop) return;
          const layers = gsap.utils.toArray<HTMLElement>("[data-depth]").map((el) => ({
            depth: parseFloat(el.dataset.depth || "0"),
            x: gsap.quickTo(el, "x", { duration: 1.2, ease: "power3.out" }),
            y: gsap.quickTo(el, "y", { duration: 1.2, ease: "power3.out" }),
          }));
          const onMove = (e: PointerEvent) => {
            const nx = e.clientX / window.innerWidth - 0.5;
            const ny = e.clientY / window.innerHeight - 0.5;
            layers.forEach((l) => {
              l.x(nx * l.depth);
              l.y(ny * l.depth);
            });
          };
          window.addEventListener("pointermove", onMove, { passive: true });
          return () => window.removeEventListener("pointermove", onMove);
        }
      );
    },
    { scope: root }
  );

  return (
    <section
      id="top"
      ref={root}
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-[112px] lg:pb-24"
    >
      <AmbientGlow preset="hero" />

      <div className="wy-container relative grid items-center gap-14 lg:grid-cols-[1.08fr_1fr] lg:gap-8">
        {/* Текст */}
        <div data-speed="0.08" className="relative z-10 max-w-[620px]">
          <div data-hero-fade className="wy-pill mb-7">
            <span className="size-1.5 rounded-full bg-wy-sand" />
            Музыка · Меню · Отзывы — с одного стола
          </div>

          <h1 className="text-[clamp(2.5rem,5.2vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.045em] text-wy-cream">
            <span data-hero-line className="block overflow-hidden pb-[0.06em]">
              <span className="block">Один QR на столе.</span>
            </span>
            <span data-hero-line className="block overflow-hidden pb-[0.06em]">
              <span className="block text-wy-sand">Музыка, еда и отзывы</span>
            </span>
            <span data-hero-line className="block overflow-hidden pb-[0.06em]">
              <span className="block text-wy-sand">гостей в 1 касание</span>
            </span>
          </h1>

          <p data-hero-fade className="mt-7 max-w-[540px] text-[17px] leading-[1.6] text-wy-muted">
            Гость сканирует QR или прикладывает телефон к акриловой стойке. Заказывает трек
            у DJ, выбирает блюда в меню, которое вы ведёте в админке, или оставляет отзыв
            с чаевыми. Приложение скачивать не нужно.
          </p>

          <div data-hero-fade className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#modules" className="wy-btn-primary group">
              Посмотреть, как это работает
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
            <button onClick={onOpenModal} className="wy-btn-ghost">
              Подключить заведение
            </button>
          </div>

          <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-wy-muted">
            <span className="inline-flex items-center gap-2 font-semibold text-wy-text-2">
              <ShieldCheck className="size-4 text-wy-ok" strokeWidth={1.75} />
              Автовозврат 100%, если DJ отклонил трек
            </span>
            <span className="hidden text-wy-subtle sm:inline">·</span>
            <span>Payme · Click</span>
          </div>
        </div>

        {/* Сцена с пластинкой */}
        <div className="relative mx-auto aspect-square w-full max-w-[540px]">
          {/* Пластинка */}
          <div data-speed="0.04" className="absolute inset-[11%]">
            <div data-depth="14" className="size-full">
              <div data-hero-vinyl className="size-full">
                <Vinyl idPrefix="hero" />
              </div>
            </div>
          </div>

          {/* Капсулы треков */}
          <div data-speed="0.16" className="absolute right-[2%] top-[6%]">
            <div data-depth="30">
              <div data-hero-float>
                <TrackPill title="Levitating · Dua Lipa" cover={COVERS.dua} className="wy-floaty" />
              </div>
            </div>
          </div>
          <div data-speed="0.22" className="absolute -left-[2%] top-[44%] hidden sm:block">
            <div data-depth="38">
              <div data-hero-float>
                <TrackPill title="Flame · ARTBAT" cover={COVERS.artbat} className="wy-floaty-delayed" />
              </div>
            </div>
          </div>

          {/* Карточка заказа гостя */}
          <div data-speed="0.12" className="absolute left-0 top-[2%] w-[min(62%,250px)] sm:top-[10%]">
            <div data-depth="24">
              <div data-hero-float className="wy-card bg-wy-surface/85 p-3.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md">
                <p className="text-[11px] font-semibold text-wy-subtle">Столик №14 · VIP Zone</p>
                <div className="mt-2.5 flex items-center gap-3">
                  <Cover cover={COVERS.weeknd} className="size-10 rounded-lg" />
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-bold text-wy-cream">Blinding Lights</p>
                    <p className="truncate text-[12px] text-wy-muted">The Weeknd</p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-wy-line pt-2.5">
                  <span className="text-[12px] text-wy-muted">Ставка</span>
                  <span className="wy-num text-[13px] font-semibold text-wy-sand">150 000 сум</span>
                </div>
              </div>
            </div>
          </div>

          {/* Карточка DJ */}
          <div data-speed="0.2" className="absolute bottom-[4%] right-0 w-[min(60%,240px)] sm:bottom-[8%]">
            <div data-depth="34">
              <div data-hero-float className="wy-card bg-wy-surface/85 p-3.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md">
                <p className="flex items-center gap-2 text-[12px] font-semibold text-wy-text-2">
                  <span className="size-1.5 rounded-full bg-wy-ok" />
                  DJ PLEX принял заказ
                </p>
                <p className="wy-num mt-2 text-[22px] font-semibold text-wy-cream">+150 000 сум</p>
                <p className="mt-1 text-[12px] text-wy-muted">
                  В эфире через <span className="wy-num text-wy-text-2">2:30</span>
                </p>
              </div>
            </div>
          </div>

          <div data-speed="0.18" className="absolute left-[30%] top-[-3%] hidden sm:block">
            <div data-depth="26">
              <div data-hero-float>
                <span className="wy-floaty-delayed inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-[rgba(20,20,21,0.72)] px-3.5 py-2 text-[13px] font-semibold text-wy-cream shadow-[0_12px_30px_-10px_rgba(0,0,0,0.6)] backdrop-blur-md">
                  <ChefHat className="size-4 text-wy-sand" />
                  Паста карбонара · 85 000
                </span>
              </div>
            </div>
          </div>
          <div data-speed="0.3" className="absolute -right-[1%] top-[48%] hidden sm:block">
            <div data-depth="40">
              <div data-hero-float>
                <span className="wy-floaty inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-[rgba(20,20,21,0.72)] px-3.5 py-2 text-[13px] font-semibold text-wy-cream shadow-[0_12px_30px_-10px_rgba(0,0,0,0.6)] backdrop-blur-md">
                  <Star className="size-4 text-wy-sand" fill="currentColor" />
                  5.0 · чаевые 20 000
                </span>
              </div>
            </div>
          </div>

          <div data-speed="0.26" className="absolute bottom-[0%] left-[8%] hidden sm:block">
            <div data-depth="44">
              <div data-hero-float>
                <TrackPill title="Blinding Lights" cover={COVERS.weeknd} className="wy-floaty" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
