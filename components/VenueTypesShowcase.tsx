"use client";

import React, { useState } from "react";
import { Check, Disc3, Flame, Mic, UtensilsCrossed, Wine } from "lucide-react";
import { SectionHeader } from "@/components/wybe/SectionHeader";
import { cn } from "@/lib/utils";

const VENUES = [
  {
    id: "resto-cafe",
    short: "Рестораны и кафе",
    title: "Рестораны, кафе и бары с кухней",
    icon: UtensilsCrossed,
    stat: "3 в 1",
    statLabel: "музыка, меню и отзывы с одной стойки",
    description:
      "Гость открывает меню по QR или NFC, заказывает блюда и напитки без ожидания официанта, а в конце вечера оставляет отзыв и чаевые.",
    bullets: [
      "Меню заполняется из кабинета заведения",
      "Стоп-лист и цены меняются без перепечатки",
      "Отзывы и чаевые команде в один клик",
    ],
  },
  {
    id: "clubs",
    short: "Клубы",
    title: "Ночные клубы и dance-бары",
    icon: Disc3,
    stat: "+45%",
    statLabel: "к чаевым DJ",
    description:
      "Высокая динамика смены. Гости заказывают бэнгеры во время пика вечеринки — DJ решает, что вписывается в сет.",
    bullets: [
      "Динамические цены в час пик",
      "Очередь треков без срыва сета резидента",
      "Автовозврат, если жанр не подходит",
    ],
  },
  {
    id: "lounge",
    short: "Лаунджи",
    title: "Лаунджи и кальянные",
    icon: Flame,
    stat: "150k",
    statLabel: "средняя ставка, сум",
    description:
      "Гости отдыхают компаниями и охотно платят за любимый deep house или chillout за своим столом.",
    bullets: [
      "Высокий средний чек со столика",
      "Жанровые фильтры под атмосферу",
      "0% комиссии на 3 месяца пилота",
    ],
  },
  {
    id: "resto",
    short: "Ресто-бары",
    title: "Ресто-бары и пабы",
    icon: Wine,
    stat: "50/50",
    statLabel: "сплит заведение / DJ",
    description:
      "Идеально для дней рождения, корпоративов и больших компаний — трек с поздравлением прямо со стола.",
    bullets: [
      "Записка-поздравление для диджея",
      "Гостям не нужно скачивать приложение",
      "Гибкий сплит между заведением и DJ",
    ],
  },
  {
    id: "karaoke",
    short: "Караоке",
    title: "Караоке и ивент-холлы",
    icon: Mic,
    stat: "×2",
    statLabel: "за приоритет в очереди",
    description:
      "Возможность поставить песню вне очереди за повышенную ставку — под полным контролем ведущего.",
    bullets: [
      "Ставки на ускорение очереди",
      "Полный контроль арт-директора",
      "Вывод выручки на счёт компании",
    ],
  },
];

export default function VenueTypesShowcase() {
  const [activeId, setActiveId] = useState(VENUES[0].id);
  const active = VENUES.find((v) => v.id === activeId) ?? VENUES[0];
  const Icon = active.icon;

  return (
    <section id="venues" className="relative border-t border-wy-line py-24 lg:py-32">
      <div className="wy-container">
        <SectionHeader
          eyebrow="Форматы"
          title="Работает в любом заведении: от клуба до ресторана"
        />

        <div
          data-reveal
          role="tablist"
          aria-label="Формат заведения"
          className="mt-12 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]"
        >
          {VENUES.map((v) => {
            const I = v.icon;
            const on = v.id === activeId;
            return (
              <button
                key={v.id}
                role="tab"
                aria-selected={on}
                onClick={() => setActiveId(v.id)}
                className={cn(
                  "inline-flex h-11 shrink-0 items-center gap-2 rounded-full border px-5 text-[14px] font-semibold transition-colors",
                  on
                    ? "border-wy-cream bg-wy-cream text-wy-ink"
                    : "border-wy-line-strong text-wy-text-2 hover:border-white/25 hover:text-wy-cream"
                )}
              >
                <I className="size-4" strokeWidth={1.75} />
                {v.short}
              </button>
            );
          })}
        </div>

        <div
          data-reveal
          key={active.id}
          role="tabpanel"
          className="wy-card mt-6 grid animate-in fade-in duration-500 gap-10 p-7 sm:p-10 md:grid-cols-[1.4fr_1fr] md:gap-12"
        >
          <div>
            <h3 className="text-[clamp(1.5rem,2.6vw,2rem)] font-extrabold leading-tight tracking-[-0.03em] text-wy-cream">
              {active.title}
            </h3>
            <p className="mt-4 max-w-[520px] text-[16px] leading-[1.65] text-wy-muted">{active.description}</p>
            <ul className="mt-8 space-y-3.5">
              {active.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-[15px] font-medium text-wy-text-2">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-wy-sand/12 text-wy-sand">
                    <Check className="size-3" strokeWidth={2.5} />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-wy-line bg-wy-deep p-7">
            <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-wy-plum opacity-25 blur-[60px]" />
            <Icon className="relative size-7 text-wy-sand" strokeWidth={1.5} />
            <div className="relative mt-12">
              <p className="wy-num text-[56px] font-semibold leading-none text-wy-cream">{active.stat}</p>
              <p className="mt-3 text-[14px] text-wy-muted">{active.statLabel}</p>
            </div>
            <p className="relative mt-8 border-t border-wy-line pt-5 text-[13px] leading-relaxed text-wy-muted">
              Запуск за 5 минут: бесплатные QR-стойки и помощь при подключении.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
