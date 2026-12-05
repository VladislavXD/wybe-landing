import React from "react";
import { ArrowRight, Check } from "lucide-react";
import { AmbientGlow } from "@/components/wybe/AmbientGlow";
import { Vinyl } from "@/components/wybe/Vinyl";

const PERKS = [
  "0% комиссии сервиса на 3 месяца",
  "Акриловые стойки с QR и NFC бесплатно",
  "Электронное меню и отзывы в одном подключении",
  "Выезд и настройка за 0 сум",
  "Брендинг под ваше заведение",
];

const TOTAL = 10;
const TAKEN = 6;

export default function PilotOffer({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section id="pilot" className="relative py-24 lg:py-32">
      <div className="wy-container">
        <div
          data-reveal
          className="relative overflow-hidden rounded-[28px] border border-wy-line-strong bg-wy-surface-alt px-7 py-12 sm:px-12 sm:py-16 lg:px-16"
        >
          <AmbientGlow preset="hero" />
          <div className="pointer-events-none absolute -right-[10%] top-1/2 hidden w-[420px] -translate-y-1/2 opacity-70 lg:block">
            <Vinyl idPrefix="pilot" className="[&_[data-vinyl-disc]]:animate-[spin_18s_linear_infinite]" />
          </div>

          <div className="relative max-w-[640px]">
            <p className="wy-eyebrow">Пилотная программа</p>
            <h2 className="wy-h2 mt-4">Станьте одним из 10 первых заведений</h2>
            <p className="mt-5 text-[17px] leading-[1.6] text-wy-muted">
              Запускаем закрытую группу из 10 клубов и баров. Подключитесь сейчас и получите все
              привилегии без затрат.
            </p>

            <ul className="mt-9 grid gap-3.5 sm:grid-cols-2">
              {PERKS.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[15px] font-medium text-wy-text-2">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-wy-sand/12 text-wy-sand">
                    <Check className="size-3" strokeWidth={2.5} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>

            {/* Счётчик слотов */}
            <div className="mt-10 max-w-[420px]">
              <div className="flex items-baseline justify-between text-[13px]">
                <span className="font-semibold text-wy-text-2">Свободно слотов</span>
                <span className="wy-num font-semibold text-wy-cream">
                  {TOTAL - TAKEN} <span className="text-wy-subtle">/ {TOTAL}</span>
                </span>
              </div>
              <div className="mt-3 flex gap-1.5" aria-hidden="true">
                {Array.from({ length: TOTAL }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 flex-1 rounded-full ${i < TAKEN ? "bg-wy-sand" : "bg-white/10"}`}
                  />
                ))}
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button onClick={onOpenModal} className="wy-btn-primary group">
                Забронировать слот
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>
              <p className="text-[13px] text-wy-muted sm:ml-3">Презентация для команды — 15 минут</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
