"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import { Check, ChefHat, Heart, ShieldCheck, Star } from "lucide-react";
import { SectionHeader, fmt } from "@/components/wybe/SectionHeader";
import { Cover, COVERS } from "@/components/wybe/TrackPill";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- Иллюстрации карточек ---------- */

function RefundArt() {
  return (
    <div className="relative flex size-full items-center justify-center">
      <div className="absolute size-[210px] animate-[wy-orbit_16s_linear_infinite] rounded-full border border-dashed border-wy-sand/45" />
      <div className="absolute size-[150px] rounded-full border border-white/10" />
      <span className="relative flex size-[104px] items-center justify-center rounded-full bg-wy-ok/12 text-wy-ok shadow-[0_0_60px_rgba(95,211,154,0.25)]">
        <ShieldCheck className="size-12" strokeWidth={1.4} />
      </span>
      <span className="wy-floaty absolute left-[6%] top-[14%] rounded-full border border-white/10 bg-wy-surface/90 px-3.5 py-1.5 text-[12px] font-semibold text-wy-bad">
        Отклонено
      </span>
      <span className="wy-floaty-delayed wy-num absolute bottom-[12%] right-[6%] rounded-full border border-white/10 bg-wy-surface/90 px-3.5 py-1.5 text-[13px] font-semibold text-wy-ok">
        +150 000 сум
      </span>
    </div>
  );
}

function ZeroArt() {
  return (
    <div className="relative flex size-full flex-col items-center justify-center gap-5">
      <p className="wy-num text-[88px] font-semibold leading-none tracking-[-0.05em] text-wy-cream sm:text-[112px]">
        0<span className="ml-2 text-[28px] text-wy-sand sm:text-[34px]">сум</span>
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        {["терминалы", "планшеты", "звук"].map((t) => (
          <span
            key={t}
            className="rounded-full border border-white/10 px-3 py-1 text-[12px] font-semibold text-wy-subtle line-through decoration-wy-bad/70"
          >
            {t}
          </span>
        ))}
        <span className="rounded-full bg-wy-sand px-3 py-1 text-[12px] font-bold text-wy-ink">нужна только стойка</span>
      </div>
    </div>
  );
}

function ControlArt() {
  return (
    <div className="mx-auto flex size-full max-w-[320px] flex-col justify-center gap-4">
      <div className="rounded-2xl border border-white/10 bg-wy-surface/80 p-4">
        <div className="flex items-baseline justify-between text-[12px] font-semibold text-wy-text-2">
          <span>Мин. ставка</span>
          <span className="wy-num text-wy-sand">50 000 сум</span>
        </div>
        <div className="relative mt-4 h-1 rounded-full bg-white/10">
          <span className="absolute inset-y-0 left-0 w-[45%] rounded-full bg-wy-sand" />
          <span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 animate-[wy-slider_5s_ease-in-out_infinite] rounded-full bg-wy-cream shadow-[0_0_0_6px_rgba(235,198,160,0.16)]" />
        </div>
      </div>
      <div className="rounded-2xl border border-white/10 bg-wy-surface/80 p-4">
        <p className="text-[12px] font-semibold text-wy-text-2">Допустимые жанры</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            ["House", true],
            ["Deep Tech", true],
            ["Pop", false],
            ["Hip-Hop", true],
          ].map(([g, on]) => (
            <span
              key={String(g)}
              className={cn(
                "rounded-full border px-3 py-1 text-[12px] font-semibold",
                on ? "border-wy-sand bg-wy-sand text-wy-ink" : "border-white/12 text-wy-subtle"
              )}
            >
              {g}
            </span>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-wy-surface/80 px-4 py-3 text-[12px] font-semibold text-wy-text-2">
        Стоп-слова
        <span className="wy-num rounded-full bg-white/8 px-2.5 py-0.5 text-wy-cream">3</span>
      </div>
    </div>
  );
}

function SplitArt() {
  const R = 54;
  const C = 2 * Math.PI * R;
  return (
    <div className="relative flex size-full items-center justify-center gap-6">
      <div className="hidden rounded-2xl border border-white/10 bg-wy-surface/80 p-3.5 sm:block">
        <p className="text-[11px] font-semibold text-wy-muted">DJ</p>
        <p className="wy-num mt-1 text-[20px] font-semibold text-wy-cream">50%</p>
      </div>
      <svg viewBox="0 0 140 140" className="size-[170px] -rotate-90" fill="none" aria-hidden="true">
        <circle cx="70" cy="70" r={R} stroke="rgba(255,255,255,0.08)" strokeWidth="14" />
        <circle
          cx="70"
          cy="70"
          r={R}
          stroke="#EBC6A0"
          strokeWidth="14"
          strokeDasharray={`${C / 2 - 6} ${C}`}
          strokeLinecap="round"
          className="origin-center animate-[wy-orbit_18s_linear_infinite]"
        />
        <circle
          cx="70"
          cy="70"
          r={R}
          stroke="#8E86D9"
          strokeWidth="14"
          strokeDasharray={`${C / 2 - 6} ${C}`}
          strokeDashoffset={-C / 2}
          strokeLinecap="round"
          className="origin-center animate-[wy-orbit_18s_linear_infinite]"
        />
      </svg>
      <div className="hidden rounded-2xl border border-white/10 bg-wy-surface/80 p-3.5 sm:block">
        <p className="text-[11px] font-semibold text-wy-muted">Заведение</p>
        <p className="wy-num mt-1 text-[20px] font-semibold text-wy-cream">50%</p>
      </div>
    </div>
  );
}

const QUEUE_BASE = [
  { id: "a", t: "Flame · ARTBAT", bid: 100000, c: COVERS.artbat },
  { id: "b", t: "Levitating · Dua Lipa", bid: 50000, c: COVERS.dua },
  { id: "c", t: "Blinding Lights", bid: 150000, c: COVERS.weeknd },
  { id: "d", t: "Strobe · deadmau5", bid: 70000, c: COVERS.plum },
];

function QueueArt() {
  const [bump, setBump] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setBump((b) => (b + 1) % 4), 2200);
    return () => clearInterval(id);
  }, []);
  const rows = QUEUE_BASE.map((r, i) => (i === bump ? { ...r, bid: r.bid + 120000 } : r)).sort(
    (x, y) => y.bid - x.bid
  );
  return (
    <ul className="mx-auto flex size-full max-w-[330px] flex-col justify-center gap-2.5">
      {rows.map((r, i) => (
        <motion.li
          key={r.id}
          layout
          transition={{ type: "spring", stiffness: 380, damping: 34 }}
          className="flex items-center gap-3 rounded-2xl border border-white/10 bg-wy-surface/85 p-2.5"
        >
          <span className="wy-num w-4 text-center text-[12px] text-wy-subtle">{i + 1}</span>
          <Cover cover={r.c} className="size-8 rounded-lg" />
          <span className="min-w-0 flex-1 truncate text-[13px] font-bold text-wy-cream">{r.t}</span>
          <span className="wy-num text-[12px] font-semibold text-wy-sand">{fmt(r.bid)}</span>
        </motion.li>
      ))}
    </ul>
  );
}

function LaunchArt() {
  const items = ["Профиль заведения", "Макеты стоек", "Обучение команды"];
  return (
    <div className="mx-auto flex size-full max-w-[330px] flex-col items-center justify-center gap-5">
      <p className="wy-num text-[64px] font-semibold leading-none tracking-[-0.05em] text-wy-cream">
        5<span className="text-wy-sand">:00</span>
      </p>
      <ul className="w-full space-y-2.5">
        {items.map((t, i) => (
          <li
            key={t}
            className="flex items-center gap-3 rounded-2xl border border-white/10 bg-wy-surface/85 px-4 py-3 text-[13px] font-semibold text-wy-text-2"
          >
            <span
              className="flex size-5 items-center justify-center rounded-full bg-wy-ok/20 text-wy-ok"
              style={{ animation: `wy-check-cycle 7s ease-in-out ${i * 1.4}s infinite` }}
            >
              <Check className="size-3" strokeWidth={3} />
            </span>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}


function MenuArt() {
  const rows = [
    { n: "Паста карбонара", p: "85 000", on: true, c: COVERS.sand },
    { n: "Тартар из тунца", p: "98 000", on: true, c: COVERS.artbat },
    { n: "Эспрессо-тоник", p: "стоп-лист", on: false, c: COVERS.plum },
  ];
  return (
    <div className="mx-auto flex size-full max-w-[340px] flex-col justify-center gap-2.5">
      <div className="flex items-center justify-between px-1 text-[12px] font-semibold text-wy-text-2">
        <span className="flex items-center gap-2">
          <ChefHat className="size-4 text-wy-sand" />
          Кабинет заведения
        </span>
        <span className="wy-pill !h-6 !px-2.5 !text-[11px]">wybe.uz</span>
      </div>
      {rows.map((r, i) => (
        <div
          key={r.n}
          className={cn(
            "flex items-center gap-3 rounded-2xl border border-white/10 bg-wy-surface/85 p-2.5",
            !r.on && "opacity-60"
          )}
        >
          <Cover cover={r.c} className="size-9 rounded-xl" />
          <span className="min-w-0 flex-1 truncate text-[13px] font-bold text-wy-cream">{r.n}</span>
          <span className={cn("wy-num text-[12px] font-semibold", r.on ? "text-wy-sand" : "text-wy-bad")}>{r.p}</span>
          <span
            className={cn("relative h-5 w-9 rounded-full", r.on ? "bg-wy-sand" : "bg-white/10")}
            style={i === 0 ? { animation: "wy-check-cycle 6s ease-in-out infinite" } : undefined}
          >
            <span className={cn("absolute top-1/2 size-3.5 -translate-y-1/2 rounded-full", r.on ? "left-[18px] bg-wy-ink" : "left-0.5 bg-wy-text-2")} />
          </span>
        </div>
      ))}
      <p className="px-1 pt-1 text-center text-[11px] text-wy-muted">Правка в админке — и меню у гостей обновилось</p>
    </div>
  );
}

function ReviewArt() {
  return (
    <div className="mx-auto flex size-full max-w-[320px] flex-col justify-center gap-3">
      <div className="rounded-2xl border border-white/10 bg-wy-surface/85 p-4 text-center">
        <p className="text-[10px] font-extrabold tracking-[0.14em] text-wy-subtle">ОЦЕНИТЕ ВЕЧЕР</p>
        <div className="mt-3 flex justify-center gap-2.5">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star
              key={i}
              className="size-7 text-wy-sand drop-shadow-[0_0_10px_rgba(235,198,160,0.45)]"
              fill="currentColor"
              strokeWidth={1}
              style={{ animation: `wy-check-cycle 5s ease-in-out ${i * 0.18}s infinite` }}
            />
          ))}
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {["Музыка & DJ", "Кухня & Еда", "Атмосфера"].map((t, i) => (
          <span
            key={t}
            className={cn(
              "rounded-full border px-3 py-1 text-[12px] font-semibold",
              i !== 1 ? "border-wy-sand/50 bg-wy-sand/12 text-wy-sand" : "border-white/12 text-wy-muted"
            )}
          >
            {t}
          </span>
        ))}
      </div>
      <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-wy-surface/85 px-4 py-3 text-[12px] font-semibold text-wy-text-2">
        <span className="flex items-center gap-2">
          <Heart className="size-4 text-[#E86A8A]" fill="currentColor" />
          Чаевые команде
        </span>
        <span className="wy-num text-wy-cream">20 000 сум</span>
      </div>
    </div>
  );
}

/* ---------- Данные карточек ---------- */

const CARDS = [
  {
    title: "Меню из вашей админки",
    sub: "Еда на телефоне гостя",
    text: "Заполняйте меню в кабинете заведения: блюда, цены, стоп-лист. Гость открывает его по QR или NFC и заказывает без ожидания официанта.",
    chips: ["Правки без печати", "Заказ сразу на кухню"],
    tint: "from-[#EBC6A0]/30 via-[#2a2119]/60 to-transparent",
    Art: MenuArt,
  },
  {
    title: "Отзывы и чаевые",
    sub: "Обратная связь, пока вечер идёт",
    text: "Тот же QR открывает форму: оценка, что понравилось, комментарий и чаевые бару или официанту. Вы видите рейтинг сразу, а не через месяц.",
    chips: ["Оценка и теги", "Чаевые в 1 клик"],
    tint: "from-[#B5646F]/35 via-[#2a1a1f]/60 to-transparent",
    Art: ReviewArt,
  },
  {
    title: "100% доверие гостей",
    sub: "Автовозврат при отказе",
    text: "Если DJ отклонил трек (стоп-лист, не тот стиль), деньги сразу возвращаются на карту гостя. Никаких конфликтов и жалоб.",
    chips: ["Стоп-лист", "Не тот стиль", "Сразу на карту"],
    tint: "from-[#2F7F79]/35 via-[#1c2a2b]/60 to-transparent",
    Art: RefundArt,
  },
  {
    title: "0 сум на запуск",
    sub: "Без оборудования",
    text: "Не нужны терминалы, планшеты или звуковое оборудование. Всё работает в браузере у гостя, а у вас только стойки на столах.",
    chips: ["Без терминалов", "Без подписки на старте"],
    tint: "from-[#EBC6A0]/30 via-[#2a2119]/60 to-transparent",
    Art: ZeroArt,
  },
  {
    title: "Полный контроль DJ",
    sub: "Диджей решает всё в 1 клик",
    text: "Минимальная ставка, стоп-слова и допустимые жанры настраиваются под сет. Диджей остаётся хозяином вечера.",
    chips: ["Порог цены", "Жанры", "Стоп-слова"],
    tint: "from-[#5B4BA8]/40 via-[#1d1a2e]/60 to-transparent",
    Art: ControlArt,
  },
  {
    title: "Автоматический сплит",
    sub: "Выплаты без задержек",
    text: "Деньги распределяются сразу после принятия заказа: часть диджею, часть заведению. На карты или расчётный счёт.",
    chips: ["40 / 50 / 60%", "Карты и р/с"],
    tint: "from-[#8E86D9]/30 via-[#1e1c2c]/60 to-transparent",
    Art: SplitArt,
  },
  {
    title: "Защита очереди",
    sub: "Динамическая цена",
    text: "Чем выше ставка, тем раньше трек в ротации. Так очередь не превращается в спам, а лучшие заказы поднимаются сами.",
    chips: ["Ставка = приоритет", "Антиспам"],
    tint: "from-[#B5646F]/35 via-[#2a1a1f]/60 to-transparent",
    Art: QueueArt,
  },
  {
    title: "Запуск за 5 минут",
    sub: "Мы берём настройку на себя",
    text: "Создаём профиль заведения, готовим макеты стоек и обучаем команду за один звонок. Дальше вы просто смотрите на выручку.",
    chips: ["Один звонок", "Макеты стоек"],
    tint: "from-[#2F7F79]/30 via-[#5B4BA8]/20 to-transparent",
    Art: LaunchArt,
  },
];

export default function ServiceStack() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          const st = { trigger: next, start: "top 78%", end: "top 24%", scrub: true };
          gsap.to(card.querySelector("[data-stack-inner]"), {
            scale: 0.93,
            transformOrigin: "50% 0%",
            ease: "none",
            scrollTrigger: st,
          });
          gsap.to(card.querySelector("[data-stack-shade]"), { opacity: 0.62, ease: "none", scrollTrigger: st });
        });
        // Иллюстрация плавно въезжает внутри своей карточки.
        cards.forEach((card) => {
          gsap.fromTo(
            card.querySelector("[data-stack-art]"),
            { y: 50, scale: 0.94 },
            {
              y: 0,
              scale: 1,
              ease: "power2.out",
              scrollTrigger: { trigger: card, start: "top 85%", end: "top 40%", scrub: 0.6 },
            }
          );
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="features" ref={root} className="relative border-t border-wy-line py-24 lg:py-32">
      <div className="wy-container">
        <SectionHeader
          eyebrow="Что вы получаете"
          title="Всё продумано для гостя, кухни и DJ"
          lead="Музыка, меню и отзывы работают от одной стойки. Музыка приносит доход, а меню и отзывы делают сервис быстрее и удобнее для гостей и команды."
        />

        <div className="mt-14 space-y-6 md:space-y-8">
          {CARDS.map(({ title, sub, text, chips, tint, Art }, i) => (
            <div
              key={title}
              data-stack-card
              className="md:sticky"
              style={{ top: `calc(92px + ${i * 14}px)` }}
            >
              <div
                data-stack-inner
                className="relative overflow-hidden rounded-[28px] border border-wy-line-strong bg-wy-surface-alt will-change-transform"
              >
                <div className={cn("pointer-events-none absolute inset-0 bg-gradient-to-br opacity-80", tint)} />
                <div className="relative grid gap-8 p-6 sm:p-9 md:min-h-[400px] md:grid-cols-[1fr_1.02fr] md:items-center md:gap-10 md:p-12">
                  <div>
                    <span className="wy-num text-[13px] font-semibold text-wy-sand">
                      0{i + 1} <span className="text-wy-subtle">/ 0{CARDS.length}</span>
                    </span>
                    <h3 className="mt-4 text-[clamp(1.6rem,3vw,2.35rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-wy-cream">
                      {title}
                    </h3>
                    <p className="mt-2 text-[15px] font-semibold text-wy-sand">{sub}</p>
                    <p className="mt-4 max-w-[440px] text-[15px] leading-[1.65] text-wy-muted">{text}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {chips.map((c) => (
                        <span key={c} className="wy-pill !h-8">
                          <Check className="size-3.5 text-wy-ok" strokeWidth={2.5} />
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div
                    data-stack-art
                    className="relative min-h-[260px] overflow-hidden rounded-[22px] border border-white/8 bg-black/25 p-5 md:min-h-[320px]"
                  >
                    <Art />
                  </div>
                </div>
                <div
                  data-stack-shade
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-wy-bg opacity-0"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
