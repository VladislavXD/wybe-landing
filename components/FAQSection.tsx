"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import { SectionHeader } from "@/components/wybe/SectionHeader";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "Что именно гость получает по QR или NFC?",
    a: "Он открывает страницу вашего заведения в браузере и выбирает: заказать трек у DJ, посмотреть электронное меню и заказать еду или оставить отзыв с чаевыми. Приложение скачивать не нужно.",
  },
  {
    q: "Как попадают блюда в электронное меню?",
    a: "Вы заполняете меню в кабинете заведения на wybe.uz: названия, цены, категории, стоп-лист. Изменения сразу видны гостям, печатать новое меню не нужно.",
  },
  {
    q: "Как работают отзывы и чаевые?",
    a: "Гость ставит оценку, отмечает, что понравилось, при желании пишет комментарий и выбирает чаевые для официанта и бара. Рейтинг и темы отзывов вы видите в кабинете.",
  },
  {
    q: "Чем NFC отличается от QR?",
    a: "NFC-метка встроена в акриловую стойку: достаточно приложить телефон. QR нужен тем, у кого NFC выключен или не поддерживается. Оба способа ведут на одну и ту же страницу.",
  },
  {
    q: "Кому поступает выручка и как настроить сплит?",
    a: "Выручка распределяется автоматически в заданной пропорции — например, 50% диджею и 50% заведению. Деньги приходят напрямую на карты диджеев или расчётный счёт заведения.",
  },
  {
    q: "Что происходит, если диджей отклоняет трек?",
    a: "Если трек не подходит концепции или DJ не может его поставить, он нажимает «Отклонить». 100% суммы моментально возвращается на карту гостя без комиссий.",
  },
  {
    q: "Как защититься от нежелательной музыки?",
    a: "В интерфейсе DJ есть стоп-лист слов и жанров. Диджей вправе отклонить любой трек без объяснения причин, а автовозврат сохраняет лояльность гостя.",
  },
  {
    q: "Нужно ли покупать оборудование?",
    a: "Нет. Wybe — облачный сервис. Гостям нужны только QR-стойки (мы даём их бесплатно), а диджей использует свой смартфон, планшет или ноутбук.",
  },
  {
    q: "Какие условия для 10 пилотных заведений?",
    a: "0% комиссии платформы на 3 месяца, бесплатные брендированные QR-стойки и выездная настройка.",
  },
  {
    q: "Сколько времени занимает запуск?",
    a: "Регистрация заведения и создание QR-стоек — 5–10 минут. Тестовую смену можно провести уже сегодня вечером.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative border-t border-wy-line py-24 lg:py-32">
      <div className="wy-container grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeader eyebrow="FAQ" title="Частые вопросы" lead="Не нашли ответ? Напишите нам — ответим за 15 минут." />
        </div>

        <ul className="border-t border-wy-line">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={i} data-reveal className="border-b border-wy-line">
                <h3>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left text-[17px] font-bold tracking-[-0.01em] text-wy-cream transition-colors hover:text-white"
                  >
                    {f.q}
                    <span
                      className={cn(
                        "flex size-9 shrink-0 items-center justify-center rounded-full border border-wy-line-strong text-wy-text-2 transition-transform duration-300",
                        isOpen && "rotate-45 border-wy-sand/40 text-wy-sand"
                      )}
                    >
                      <Plus className="size-4" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-${i}`}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[620px] pb-6 text-[15px] leading-[1.7] text-wy-muted">{f.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
