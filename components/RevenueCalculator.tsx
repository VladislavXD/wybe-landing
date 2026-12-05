"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { SectionHeader, fmt } from "@/components/wybe/SectionHeader";
import { cn } from "@/lib/utils";

const SHIFTS_PER_MONTH = 12;

function Slider({
  id,
  label,
  value,
  display,
  min,
  max,
  step,
  onChange,
  minLabel,
  maxLabel,
}: {
  id: string;
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  minLabel: string;
  maxLabel: string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[14px] font-semibold text-wy-text-2">
          {label}
        </label>
        <span className="wy-num shrink-0 whitespace-nowrap text-[18px] font-semibold text-wy-cream">{display}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="wy-range mt-4"
        style={{ "--wy-range-pct": `${pct}%` } as React.CSSProperties}
      />
      <div className="mt-2 flex justify-between text-[12px] text-wy-subtle">
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>
    </div>
  );
}

export default function RevenueCalculator() {
  const [avgPrice, setAvgPrice] = useState(100000);
  const [orders, setOrders] = useState(25);
  const [share, setShare] = useState(50);

  const perNight = orders * avgPrice * (share / 100);
  const monthly = perNight * SHIFTS_PER_MONTH;
  const yearly = monthly * 12;

  return (
    <section id="revenue-calc" className="relative border-t border-wy-line py-24 lg:py-32">
      <div className="wy-container">
        <SectionHeader
          eyebrow="Калькулятор дохода"
          title="Сколько заработает ваше заведение"
          lead="Калькулятор считает только заказы музыки. Электронное меню и отзывы доход напрямую не добавляют: они делают работу заведения удобнее и быстрее."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-[1.25fr_1fr]">
          {/* Параметры */}
          <div data-reveal className="wy-card space-y-10 p-7 sm:p-10">
            <Slider
              id="calc-price"
              label="Средняя ставка за трек"
              value={avgPrice}
              display={`${fmt(avgPrice)} сум`}
              min={20000}
              max={300000}
              step={10000}
              onChange={setAvgPrice}
              minLabel="20 000"
              maxLabel="300 000"
            />
            <Slider
              id="calc-orders"
              label="Принятых заказов за вечер"
              value={orders}
              display={`${orders}`}
              min={5}
              max={80}
              step={5}
              onChange={setOrders}
              minLabel="5"
              maxLabel="80"
            />

            <div className="border-t border-wy-line pt-8">
              <p className="text-[14px] font-semibold text-wy-text-2">Доля заведения</p>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {[40, 50, 60].map((p) => (
                  <button
                    key={p}
                    onClick={() => setShare(p)}
                    aria-pressed={share === p}
                    className={cn(
                      "wy-num h-11 rounded-full border text-[14px] font-semibold transition-colors",
                      share === p
                        ? "border-wy-cream bg-wy-cream text-wy-ink"
                        : "border-wy-line-strong text-wy-text-2 hover:border-white/25 hover:text-wy-cream"
                    )}
                  >
                    {p}%
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Результат */}
          <div
            data-reveal
            className="relative flex flex-col overflow-hidden rounded-[20px] border border-wy-sand/20 bg-wy-raised p-7 sm:p-10"
          >
            <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-wy-sand opacity-[0.12] blur-[80px]" />
            <div className="pointer-events-none absolute -bottom-28 -left-16 size-64 rounded-full bg-wy-plum opacity-20 blur-[80px]" />

            <p className="relative text-[14px] font-semibold text-wy-text-2">Доход заведения в месяц</p>
            <p className="wy-num relative mt-3 break-words text-[clamp(2.25rem,5vw,3.25rem)] font-semibold leading-none text-wy-sand">
              {fmt(monthly)}
            </p>
            <p className="relative mt-2 text-[14px] text-wy-muted">сум · при {SHIFTS_PER_MONTH} сменах</p>

            <dl className="relative mt-10 grid grid-cols-2 gap-6 border-t border-wy-line pt-6">
              <div>
                <dt className="text-[12px] text-wy-muted">За вечер</dt>
                <dd className="wy-num mt-1.5 whitespace-nowrap text-[16px] font-semibold text-wy-cream sm:text-[18px]">{fmt(perNight)}</dd>
              </div>
              <div>
                <dt className="text-[12px] text-wy-muted">За год</dt>
                <dd className="wy-num mt-1.5 whitespace-nowrap text-[16px] font-semibold text-wy-cream sm:text-[18px]">≈ {fmt(yearly)}</dd>
              </div>
            </dl>

            <p className="relative mt-auto pt-10 text-[13px] leading-relaxed text-wy-muted">
              <span className="font-semibold text-wy-text-2">0 сум на старте.</span> Не нужно покупать
              оборудование или платить подписку.
            </p>
            <a href="#pilot" className="wy-btn-primary group relative mt-6 w-full">
              Получить пилот бесплатно
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
