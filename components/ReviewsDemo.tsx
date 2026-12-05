"use client";

import React, { useState } from "react";
import { Check, Heart, RotateCcw, Sparkles, Star } from "lucide-react";
import { AmbientGlow } from "@/components/wybe/AmbientGlow";
import { PhoneFrame } from "@/components/wybe/GuestScreens";
import { SectionHeader, fmt } from "@/components/wybe/SectionHeader";
import { ScrollFloat } from "@/components/wybe/ScrollFloat";
import { cn } from "@/lib/utils";

const TAGS = ["Музыка & DJ", "Кухня & Еда", "Бар & Коктейли", "Скорость подачи", "Атмосфера вечера", "Сервис и персонал"];
const TIPS = [0, 10000, 20000, 50000];
const LABELS = ["", "Можно лучше", "Нормально", "Хорошо", "Отлично", "Великолепно!"];

/** Стартовая статистика заведения (иллюстративная). */
const BASE = {
  count: 128,
  sum: 128 * 4.7,
  tips: 1240000,
  tags: { "Музыка & DJ": 64, "Кухня & Еда": 52, "Бар & Коктейли": 41, "Скорость подачи": 23, "Атмосфера вечера": 71, "Сервис и персонал": 37 } as Record<string, number>,
};

export default function ReviewsDemo() {
  const [stars, setStars] = useState(5);
  const [hover, setHover] = useState(0);
  const [picked, setPicked] = useState<string[]>(["Музыка & DJ", "Атмосфера вечера"]);
  const [tip, setTip] = useState(10000);
  const [comment, setComment] = useState("");
  const [sent, setSent] = useState(false);
  const [stats, setStats] = useState(BASE);
  const [lastTip, setLastTip] = useState(0);

  const shown = hover || stars;
  const avg = stats.sum / stats.count;
  const maxTag = Math.max(...Object.values<number>(stats.tags));

  const toggle = (t: string) =>
    setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));

  const send = () => {
    setStats((s: typeof BASE) => ({
      count: s.count + 1,
      sum: s.sum + stars,
      tips: s.tips + tip,
      tags: Object.fromEntries(Object.entries(s.tags).map(([k, v]) => [k, v + (picked.includes(k) ? 1 : 0)])),
    }));
    setLastTip(tip);
    setSent(true);
  };
  const reset = () => {
    setStats(BASE);
    setSent(false);
    setStars(5);
    setPicked(["Музыка & DJ", "Атмосфера вечера"]);
    setTip(10000);
    setComment("");
    setLastTip(0);
  };

  return (
    <section id="reviews-demo" className="relative overflow-hidden border-t border-wy-line py-24 lg:py-32">
      <AmbientGlow preset="soft" />
      <div className="wy-container relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Отзывы и чаевые"
            title="Гость поставил оценку — вы увидели её сразу"
            lead="Заполните форму как гость и отправьте. Рейтинг, темы и чаевые в кабинете обновятся на ваших глазах."
          />
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 self-start text-[13px] font-semibold text-wy-muted transition-colors hover:text-wy-cream lg:self-auto"
          >
            <RotateCcw className="size-3.5" />
            Сбросить демо
          </button>
        </div>

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-[auto_1.1fr] lg:gap-14">
          {/* Телефон гостя */}
          <ScrollFloat className="flex justify-center" tilt={-14}>
            <PhoneFrame glow="#B5646F">
              <div className="flex h-full flex-col px-4 pb-4 pt-6">
                {!sent ? (
                  <>
                    <p className="text-[17px] font-extrabold tracking-[-0.03em] text-wy-cream">Оставить отзыв</p>
                    <p className="text-[11px] text-wy-muted">Sky Lounge · стол 7</p>

                    <div className="mt-3 rounded-2xl border border-white/8 bg-white/[0.03] p-3 text-center">
                      <p className="text-[8.5px] font-extrabold tracking-[0.14em] text-wy-subtle">ОЦЕНИТЕ АТМОСФЕРУ ВЕЧЕРА</p>
                      <div className="mt-2.5 flex justify-center gap-2" onMouseLeave={() => setHover(0)}>
                        {[1, 2, 3, 4, 5].map((n) => (
                          <button
                            key={n}
                            onClick={() => setStars(n)}
                            onMouseEnter={() => setHover(n)}
                            aria-label={`Оценка ${n}`}
                            aria-pressed={stars === n}
                            className="transition-transform hover:scale-110 active:scale-95"
                          >
                            <Star
                              className={cn(
                                "size-[28px] transition-colors",
                                n <= shown ? "text-wy-sand drop-shadow-[0_0_10px_rgba(235,198,160,0.5)]" : "text-white/15"
                              )}
                              fill="currentColor"
                              strokeWidth={1}
                            />
                          </button>
                        ))}
                      </div>
                      <p className="mt-2 h-4 text-[11px] font-bold text-wy-cream">{LABELS[shown]}</p>
                    </div>

                    <p className="mt-3 text-[10.5px] font-semibold text-wy-muted">Что понравилось больше всего?</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {TAGS.map((t) => (
                        <button
                          key={t}
                          onClick={() => toggle(t)}
                          aria-pressed={picked.includes(t)}
                          className={cn(
                            "rounded-full border px-2.5 py-1 text-[10px] font-semibold transition-colors",
                            picked.includes(t)
                              ? "border-wy-sand/50 bg-wy-sand/12 text-wy-sand"
                              : "border-white/10 text-wy-muted hover:text-wy-cream"
                          )}
                        >
                          {t}
                        </button>
                      ))}
                    </div>

                    <label htmlFor="rv-comment" className="mt-3 text-[10.5px] font-semibold text-wy-muted">
                      Комментарий <span className="text-wy-subtle">· необязательно</span>
                    </label>
                    <textarea
                      id="rv-comment"
                      value={comment}
                      maxLength={140}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Поделитесь впечатлениями…"
                      className="mt-1.5 h-[54px] w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] p-2.5 text-[11.5px] text-wy-cream placeholder:text-wy-subtle focus:border-wy-sand/50 focus:outline-none"
                    />

                    <p className="mt-3 flex items-center gap-1.5 text-[10.5px] font-semibold text-wy-muted">
                      <Heart className="size-3 text-[#E86A8A]" />
                      Чаевые официанту и бару
                    </p>
                    <div className="mt-2 grid grid-cols-4 gap-1.5">
                      {TIPS.map((t) => (
                        <button
                          key={t}
                          onClick={() => setTip(t)}
                          aria-pressed={tip === t}
                          className={cn(
                            "wy-num h-8 rounded-full border text-[10px] font-bold transition-colors",
                            tip === t ? "border-wy-cream bg-wy-cream text-wy-ink" : "border-white/10 text-wy-text-2"
                          )}
                        >
                          {t === 0 ? "Без" : fmt(t)}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={send}
                      className="mt-auto flex h-[46px] items-center justify-center gap-2 rounded-full bg-wy-cream text-[13px] font-extrabold text-wy-ink transition-transform active:scale-[0.98]"
                    >
                      <Sparkles className="size-4" />
                      Отправить отзыв
                    </button>
                  </>
                ) : (
                  <div className="flex flex-1 flex-col items-center justify-center text-center animate-in fade-in zoom-in-95 duration-500">
                    <span className="flex size-16 items-center justify-center rounded-full bg-wy-sand/15 text-wy-sand shadow-[0_0_50px_rgba(235,198,160,0.25)]">
                      <Heart className="size-8" fill="currentColor" />
                    </span>
                    <p className="mt-5 text-[22px] font-extrabold leading-tight tracking-[-0.03em] text-wy-cream">
                      Спасибо,
                      <br />
                      <span className="text-wy-sand">нам важно это знать</span>
                    </p>
                    {lastTip > 0 && (
                      <p className="wy-num mt-3 text-[12px] text-wy-text-2">Чаевые {fmt(lastTip)} сум отправлены команде</p>
                    )}
                    <button
                      onClick={() => setSent(false)}
                      className="mt-6 h-10 rounded-full border border-white/15 px-5 text-[12px] font-semibold text-wy-text-2 hover:text-wy-cream"
                    >
                      Ещё один отзыв
                    </button>
                  </div>
                )}
              </div>
            </PhoneFrame>
          </ScrollFloat>

          {/* Кабинет */}
          <div data-reveal className="wy-card overflow-hidden">
            <div className="flex items-center justify-between border-b border-wy-line px-5 py-4 sm:px-7">
              <p className="text-[14px] font-bold text-wy-cream">Отзывы · кабинет заведения</p>
              <span className="flex items-center gap-2 text-[12px] font-semibold text-wy-text-2">
                <span className="wy-live-dot size-1.5 rounded-full bg-wy-ok" />
                В реальном времени
              </span>
            </div>

            <div className="grid gap-px bg-wy-line sm:grid-cols-3">
              <div className="bg-wy-surface p-5 sm:p-6">
                <p className="text-[12px] text-wy-muted">Средний рейтинг</p>
                <p className="wy-num mt-2 flex items-baseline gap-1.5 text-[40px] font-semibold leading-none text-wy-sand">
                  {avg.toFixed(2)}
                  <Star className="size-5" fill="currentColor" />
                </p>
              </div>
              <div className="bg-wy-surface p-5 sm:p-6">
                <p className="text-[12px] text-wy-muted">Всего отзывов</p>
                <p className="wy-num mt-2 text-[40px] font-semibold leading-none text-wy-cream">{stats.count}</p>
              </div>
              <div className="bg-wy-surface p-5 sm:p-6">
                <p className="text-[12px] text-wy-muted">Чаевые команде</p>
                <p className="wy-num mt-2 text-[26px] font-semibold leading-none text-wy-cream sm:text-[28px]">
                  {fmt(stats.tips)}
                </p>
                <p className="mt-1 text-[12px] text-wy-muted">сум</p>
              </div>
            </div>

            <div className="p-5 sm:p-7">
              <p className="text-[13px] font-semibold text-wy-text-2">За что хвалят</p>
              <ul className="mt-4 space-y-3.5">
                {TAGS.map((t) => (
                  <li key={t} className="grid grid-cols-[130px_1fr_32px] items-center gap-3 text-[13px] sm:grid-cols-[170px_1fr_36px]">
                    <span className="truncate font-medium text-wy-text-2">{t}</span>
                    <span className="h-1.5 overflow-hidden rounded-full bg-white/8">
                      <span
                        className="block h-full rounded-full bg-gradient-to-r from-wy-sand to-wy-rose transition-[width] duration-700 ease-out"
                        style={{ width: `${(stats.tags[t] / maxTag) * 100}%` }}
                      />
                    </span>
                    <span className="wy-num text-right text-wy-muted">{stats.tags[t]}</span>
                  </li>
                ))}
              </ul>

              {sent && (
                <div className="mt-6 animate-in fade-in slide-in-from-bottom-2 rounded-2xl border border-wy-sand/30 bg-wy-sand/[0.06] p-4 duration-500">
                  <p className="flex items-center gap-2 text-[12px] font-semibold text-wy-sand">
                    <Check className="size-3.5" strokeWidth={2.6} />
                    Новый отзыв · Стол 7 · {stars} из 5
                  </p>
                  <p className="mt-2 text-[14px] leading-relaxed text-wy-text-2">
                    {comment.trim() || "Гость оценил вечер без комментария."}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
