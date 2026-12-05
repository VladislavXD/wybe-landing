"use client";

import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Check, ShieldCheck } from "lucide-react";
import { Vinyl } from "@/components/wybe/Vinyl";
import { AmbientGlow } from "@/components/wybe/AmbientGlow";
import { COVERS, Cover } from "@/components/wybe/TrackPill";
import { NfcMark, NfcPulse } from "@/components/wybe/Nfc";
import { SectionHeader, fmt } from "@/components/wybe/SectionHeader";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STEPS = [
  {
    title: "Стойка на столе",
    text: "Гость подносит телефон к NFC-метке или сканирует QR. Ничего скачивать не нужно: нужный сервис открывается в браузере.",
    chip: "Меню за 2 секунды",
  },
  {
    title: "Выбирает трек и ставку",
    text: "Находит песню, указывает сумму и платит через Payme или Click. Заявка уходит прямо диджею.",
    chip: "Оплата за 3 секунды",
  },
  {
    title: "DJ принимает: трек в эфире",
    text: "Диджей видит заказ на пульте и принимает его в один клик. Деньги делятся автоматически, тонарм опускается.",
    chip: "Сплит без задержек",
  },
  {
    title: "Или отклоняет: деньги вернулись",
    text: "Стоп-лист или не тот стиль для зала: 100% суммы сразу возвращаются гостю. Никаких конфликтов и разборок.",
    chip: "100% автовозврат",
  },
];

/* Детерминированный «QR» для иллюстрации (не настоящий код). */
function MiniQr({ className }: { className?: string }) {
  const N = 11;
  const cells: React.ReactNode[] = [];
  let seed = 7;
  const rnd = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  const inFinder = (x: number, y: number) =>
    (x < 4 && y < 4) || (x > N - 5 && y < 4) || (x < 4 && y > N - 5);
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++)
      if (!inFinder(x, y) && rnd() > 0.5)
        cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" rx="0.2" />);
  const finder = (x: number, y: number) => (
    <g key={`f${x}${y}`}>
      <rect x={x} y={y} width="3.4" height="3.4" rx="0.7" fill="none" stroke="currentColor" strokeWidth="0.7" />
      <rect x={x + 1} y={y + 1} width="1.4" height="1.4" rx="0.3" />
    </g>
  );
  return (
    <svg viewBox={`-0.4 -0.4 ${N + 0.8} ${N + 0.8}`} className={className} fill="currentColor" aria-hidden="true">
      {cells}
      {finder(0, 0)}
      {finder(N - 3.4, 0)}
      {finder(0, N - 3.4)}
    </svg>
  );
}

function MiniStand() {
  return (
    <div className="relative aspect-[3/4.1] w-full overflow-hidden rounded-[18px] border border-white/10 bg-[#121116] p-[9%] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/[0.08] to-transparent" />
      <p className="relative text-center text-[11px] font-extrabold tracking-tight text-wy-cream">wybe</p>
      <div className="relative mx-auto mt-[7%] w-[62%] rounded-lg bg-wy-cream p-[7%] text-wy-ink">
        <MiniQr className="block size-full" />
      </div>
      <div className="relative mx-auto mt-[9%] flex aspect-square w-[34%] items-center justify-center rounded-full border border-wy-sand/40 text-wy-sand">
        <NfcPulse color="#EBC6A0" />
        <NfcMark className="relative size-[55%]" />
      </div>
      <p className="relative mt-[6%] text-center text-[9px] font-bold leading-tight text-wy-text-2">
        Приложи или сканируй
      </p>
    </div>
  );
}

function MiniPhone() {
  return (
    <div className="relative aspect-[9/17.5] w-full rounded-[22px] border border-white/12 bg-[#0f0e13] p-[7%] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)]">
      <div className="mx-auto h-1 w-[28%] rounded-full bg-white/10" />
      <div className="mt-[9%] flex items-center gap-1.5">
        <span className="flex size-[18px] items-center justify-center rounded-full bg-wy-sand/20 text-[9px] font-bold text-wy-sand">S</span>
        <div className="min-w-0 leading-none">
          <p className="truncate text-[9px] font-bold text-wy-cream">Sky Lounge</p>
          <p className="mt-0.5 flex items-center gap-1 text-[7px] text-wy-muted">
            <span className="size-1 rounded-full bg-wy-ok" />
            принимает заявки
          </p>
        </div>
      </div>
      <div className="mt-[8%] h-[16px] rounded-full border border-white/10 bg-white/[0.04]" />
      <div data-s-phone-row className="mt-[8%] flex items-center gap-1.5 rounded-xl border border-white/8 bg-white/[0.03] p-1.5">
        <Cover cover={COVERS.weeknd} className="size-5 rounded-md" />
        <div className="min-w-0 leading-tight">
          <p className="truncate text-[8px] font-bold text-wy-cream">Blinding Lights</p>
          <p className="truncate text-[7px] text-wy-muted">The Weeknd</p>
        </div>
      </div>
      <div className="mt-1.5 flex items-center gap-1.5 rounded-xl border border-white/8 bg-white/[0.03] p-1.5">
        <Cover cover={COVERS.dua} className="size-5 rounded-md" />
        <div className="min-w-0 leading-tight">
          <p className="truncate text-[8px] font-bold text-wy-cream">Levitating</p>
          <p className="truncate text-[7px] text-wy-muted">Dua Lipa</p>
        </div>
      </div>
      <div
        data-s-phone-btn
        className="absolute inset-x-[7%] bottom-[5%] flex h-[26px] items-center justify-center rounded-full bg-wy-cream text-[8px] font-extrabold text-wy-ink"
      >
        Заказать · 150 000 сум
      </div>
    </div>
  );
}

export default function ScrollStory() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = root.current!;
        const q = gsap.utils.selector(el);
        const stage = el.querySelector<HTMLElement>("[data-s-stage]")!;
        const arm = q("[data-s-vinyl] [data-vinyl-arm]");
        const disc = q("[data-s-vinyl] [data-vinyl-disc]");
        const earnEl = el.querySelector<HTMLElement>("[data-s-earn]")!;
        const ring = q("[data-s-ring]");
        const earn = { v: 0 };

        gsap.set(arm, { rotation: -28, transformOrigin: "80.15% 11.92%" });
        gsap.set(q("[data-s-text]"), { autoAlpha: 0, y: 24 });
        gsap.set(q('[data-s-text="0"]'), { autoAlpha: 1, y: 0 });
        gsap.set(q("[data-s-phone]"), { autoAlpha: 0, x: 150 });
        gsap.set(q("[data-s-dj]"), { autoAlpha: 0, y: -40 });
        gsap.set(q("[data-s-refund]"), { autoAlpha: 0, y: -30, scale: 0.96 });
        gsap.set(q("[data-s-fly]"), { autoAlpha: 0 });
        gsap.set(q("[data-s-ok]"), { autoAlpha: 0, y: 6 });
        gsap.set(q("[data-s-stand]"), { scale: 1.32, transformOrigin: "0% 100%" });
        gsap.set(q("[data-s-vinyl]"), { opacity: 0.5, scale: 0.94 });
        gsap.set(ring, { strokeDasharray: 214, strokeDashoffset: 214 });
        gsap.set(q("[data-s-refund-ok]"), { scale: 0, transformOrigin: "50% 50%" });

        const dist = () => (window.innerWidth < 1024 ? 3000 : 4200);
        const tl = gsap.timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: {
            trigger: q("[data-s-pin]")[0],
            start: "top top",
            end: () => `+=${dist()}`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Непрерывное: пластинка вращается на протяжении всей истории.
        tl.to(disc, { rotation: 1080, ease: "none", duration: 4 }, 0);

        // Смена текстов и индикатора шага.
        const dots = q("[data-s-dot]");
        gsap.set(dots[0], { backgroundColor: "#EBC6A0", borderColor: "#EBC6A0" });
        for (let i = 1; i < 4; i++) {
          tl.to(q(`[data-s-text="${i - 1}"]`), { autoAlpha: 0, y: -22, duration: 0.2 }, i - 0.05);
          tl.fromTo(
            q(`[data-s-text="${i}"]`),
            { autoAlpha: 0, y: 26 },
            { autoAlpha: 1, y: 0, duration: 0.3 },
            i + 0.1
          );
          tl.to(dots[i], { backgroundColor: "#EBC6A0", borderColor: "#EBC6A0", duration: 0.2 }, i);
        }

        // Шаг 2: телефон, выбор трека, нажатие.
        tl.to(q("[data-s-stand]"), { scale: 1, autoAlpha: 0.6, duration: 0.5 }, 1);
        tl.to(q("[data-s-phone]"), { autoAlpha: 1, x: 0, duration: 0.55 }, 1);
        tl.to(q("[data-s-phone-row]"), { backgroundColor: "rgba(235,198,160,0.16)", duration: 0.2 }, 1.5);
        tl.to(q("[data-s-phone-btn]"), { scale: 0.95, backgroundColor: "#EBC6A0", duration: 0.15 }, 1.78);
        tl.to(q("[data-s-phone-btn]"), { scale: 1, duration: 0.15 }, 1.93);

        // Шаг 3: заказ летит к DJ, DJ принимает, тонарм опускается.
        tl.to(q("[data-s-dj]"), { autoAlpha: 1, y: 0, duration: 0.5 }, 2);
        tl.to(q("[data-s-fly]"), { autoAlpha: 1, duration: 0.12 }, 2.02);
        tl.to(
          q("[data-s-fly]"),
          {
            x: () => -stage.offsetWidth * 0.36,
            y: () => -stage.offsetHeight * 0.3,
            duration: 0.5,
            ease: "power2.inOut",
          },
          2.1
        );
        tl.to(q("[data-s-fly]"), { autoAlpha: 0, duration: 0.12 }, 2.58);
        tl.to(q("[data-s-phone]"), { autoAlpha: 0.3, duration: 0.4 }, 2.4);
        tl.to(q("[data-s-accept]"), { backgroundColor: "#5FD39A", color: "#0d0c10", duration: 0.2 }, 2.62);
        tl.to(q("[data-s-vinyl]"), { opacity: 1, scale: 1, duration: 0.5 }, 2.55);
        tl.to(arm, { rotation: 0, duration: 0.5, ease: "power2.inOut" }, 2.62);
        tl.to(
          earn,
          {
            v: 150000,
            duration: 0.4,
            ease: "none",
            onUpdate: () => {
              earnEl.textContent = `+${fmt(Math.round(earn.v / 1000) * 1000)} сум`;
            },
          },
          2.7
        );
        tl.to(q("[data-s-ok]"), { autoAlpha: 1, y: 0, duration: 0.25 }, 2.85);

        // Шаг 4: отказ, тонарм поднимается, деньги возвращаются.
        tl.to(q("[data-s-dj]"), { autoAlpha: 0, y: 24, duration: 0.35 }, 3);
        tl.to(q("[data-s-phone]"), { autoAlpha: 0, duration: 0.3 }, 3);
        tl.to(arm, { rotation: -28, duration: 0.5, ease: "power2.inOut" }, 3);
        tl.to(q("[data-s-vinyl]"), { opacity: 0.55, scale: 0.94, duration: 0.5 }, 3);
        tl.to(q("[data-s-refund]"), { autoAlpha: 1, y: 0, scale: 1, duration: 0.5 }, 3.1);
        tl.to(ring, { strokeDashoffset: 0, ease: "none", duration: 0.55 }, 3.3);
        tl.to(q("[data-s-refund-ok]"), { scale: 1, duration: 0.3, ease: "back.out(2)" }, 3.8);
      });
    },
    { scope: root }
  );

  return (
    <section id="how-it-works" ref={root} className="relative border-t border-wy-line">
      {/* Закреплённая сцена */}
      <div data-s-pin className="relative h-[100svh] min-h-[620px] overflow-hidden motion-reduce:hidden">
        <AmbientGlow preset="teal" />
        <div className="wy-container relative flex h-full flex-col justify-center gap-5 pb-4 pt-[84px] lg:grid lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-10 lg:pt-[72px]">
          {/* Текст шагов */}
          <div>
            <p className="wy-eyebrow">Музыка: как это работает</p>
            <h2 className="wy-h2 mt-3 hidden lg:block">Три шага от стола до танцпола</h2>
            <div className="mt-4 flex items-start gap-5 lg:mt-12">
              <div className="flex gap-2 pt-2 lg:flex-col lg:gap-3" aria-hidden="true">
                {STEPS.map((_, i) => (
                  <span key={i} data-s-dot className="block size-2.5 rounded-full border border-white/25" />
                ))}
              </div>
              <div className="relative min-h-[240px] flex-1 lg:min-h-[250px]">
                {STEPS.map((s, i) => (
                  <div key={s.title} data-s-text={i} className="absolute inset-x-0 top-0">
                    <span className="wy-num text-[13px] font-semibold text-wy-sand">0{i + 1} / 04</span>
                    <h3 className="mt-2 text-[24px] font-extrabold leading-[1.05] tracking-[-0.035em] text-wy-cream sm:text-[30px] lg:text-[40px]">
                      {s.title}
                    </h3>
                    <p className="mt-3 max-w-[470px] text-[14px] leading-[1.55] text-wy-muted lg:text-[17px] lg:leading-[1.6]">
                      {s.text}
                    </p>
                    <span className="wy-pill mt-4 !h-8">
                      <Check className="size-3.5 text-wy-ok" strokeWidth={2.5} />
                      {s.chip}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Сцена */}
          <div className="flex justify-center">
            <div
              data-s-stage
              className="relative aspect-square w-[min(80vw,calc(100svh-450px),560px)] lg:w-[min(560px,calc(100svh-150px))]"
            >
              {/* Пластинка */}
              <div data-s-vinyl className="absolute inset-[6%] will-change-transform">
                <Vinyl idPrefix="story" />
              </div>

              {/* Стойка */}
              <div data-s-stand className="absolute bottom-[2%] left-[0%] z-20 w-[34%]">
                <MiniStand />
              </div>

              {/* Телефон гостя */}
              <div data-s-phone className="absolute right-[1%] top-[20%] z-30 w-[33%]">
                <MiniPhone />
              </div>

              {/* Заказ летит от гостя к DJ */}
              <div
                data-s-fly
                className="absolute left-[62%] top-[52%] z-40 inline-flex items-center gap-2 rounded-full border border-white/12 bg-[rgba(20,20,21,0.85)] py-1 pl-1 pr-3 text-[11px] font-semibold text-wy-cream shadow-lg backdrop-blur-md"
              >
                <Cover cover={COVERS.weeknd} className="size-6 rounded-full" />
                Blinding Lights
              </div>

              {/* Пульт DJ */}
              <div
                data-s-dj
                className="wy-card absolute left-[1%] top-[0%] z-30 w-[64%] bg-wy-surface/90 p-3 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-md sm:p-4"
              >
                <div className="flex items-center justify-between text-[11px] font-semibold text-wy-text-2">
                  <span className="flex items-center gap-1.5">
                    <span className="wy-live-dot size-1.5 rounded-full bg-wy-ok" />
                    DJ PLEX · пульт
                  </span>
                  <span data-s-earn className="wy-num text-wy-sand">+0 сум</span>
                </div>
                <div className="mt-3 flex items-center gap-2.5 rounded-xl border border-white/8 bg-white/[0.03] p-2">
                  <Cover cover={COVERS.weeknd} className="size-9 rounded-lg" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12px] font-bold text-wy-cream">Blinding Lights</p>
                    <p className="wy-num truncate text-[10px] text-wy-muted">Стол 14 · 150 000 сум</p>
                  </div>
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  <span className="flex h-8 items-center justify-center rounded-full border border-white/12 text-[11px] font-semibold text-wy-text-2">
                    Отклонить
                  </span>
                  <span
                    data-s-accept
                    className="flex h-8 items-center justify-center rounded-full bg-wy-cream text-[11px] font-extrabold text-wy-ink"
                  >
                    Принять
                  </span>
                </div>
                <p data-s-ok className="mt-2.5 flex items-center gap-1.5 text-[11px] font-semibold text-wy-ok">
                  <span className="wy-live-dot size-1.5 rounded-full bg-wy-ok" />
                  В эфире · деньги распределены
                </p>
              </div>

              {/* Возврат */}
              <div
                data-s-refund
                className="wy-card absolute left-[1%] top-[0%] z-40 w-[64%] bg-wy-surface/90 p-3 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-md sm:p-4"
              >
                <p className="flex items-center gap-1.5 text-[11px] font-semibold text-wy-bad">
                  <span className="size-1.5 rounded-full bg-wy-bad" />
                  Отклонено · стоп-лист
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <div className="relative size-[76px] shrink-0">
                    <svg viewBox="0 0 80 80" className="size-full -rotate-90" fill="none" aria-hidden="true">
                      <circle cx="40" cy="40" r="34" stroke="rgba(255,255,255,0.08)" strokeWidth="4" />
                      <circle
                        data-s-ring
                        cx="40"
                        cy="40"
                        r="34"
                        stroke="#5FD39A"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span
                      data-s-refund-ok
                      className="absolute inset-0 flex items-center justify-center text-wy-ok"
                    >
                      <ShieldCheck className="size-7" strokeWidth={1.7} />
                    </span>
                  </div>
                  <div>
                    <p className="wy-num text-[18px] font-semibold leading-none text-wy-cream">150 000 сум</p>
                    <p className="mt-1.5 text-[11px] leading-snug text-wy-muted">
                      вернулись гостю
                      <br />
                      на карту, 100%
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Без анимации: обычный список */}
      <div className="wy-container hidden py-24 motion-reduce:block">
        <SectionHeader
          eyebrow="Как это работает"
          title="Три шага от стола до танцпола"
          lead="Полный цикл: от сканирования QR до трека в эфире и денег на счёте заведения."
        />
        <ol className="mt-12 grid gap-8 md:grid-cols-2">
          {STEPS.map((s, i) => (
            <li key={s.title} className="wy-card p-6">
              <span className="wy-num text-[13px] font-semibold text-wy-sand">0{i + 1} / 04</span>
              <h3 className="mt-2 text-[22px] font-extrabold tracking-[-0.03em] text-wy-cream">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-wy-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
