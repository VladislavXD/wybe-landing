"use client";

import React, { useMemo, useState } from "react";
import { Check, ChefHat, Minus, Plus, RotateCcw, ShoppingBag } from "lucide-react";
import { AmbientGlow } from "@/components/wybe/AmbientGlow";
import { COVERS, Cover } from "@/components/wybe/TrackPill";
import { PhoneFrame } from "@/components/wybe/GuestScreens";
import { SectionHeader, fmt } from "@/components/wybe/SectionHeader";
import { ScrollFloat } from "@/components/wybe/ScrollFloat";
import { cn } from "@/lib/utils";

type Cat = "kitchen" | "bar";

interface Dish {
  id: string;
  name: string;
  note: string;
  price: number;
  cat: Cat;
  on: boolean;
  cover: string;
}

const START: Dish[] = [
  { id: "d1", name: "Паста карбонара", note: "Гуанчале, пекорино", price: 85000, cat: "kitchen", on: true, cover: COVERS.sand },
  { id: "d2", name: "Тартар из тунца", note: "Авокадо, кунжут", price: 98000, cat: "kitchen", on: true, cover: COVERS.artbat },
  { id: "d3", name: "Бургер с говядиной", note: "Чеддер, соус барбекю", price: 92000, cat: "kitchen", on: true, cover: COVERS.weeknd },
  { id: "d4", name: "Негрони", note: "Джин, кампари, вермут", price: 68000, cat: "bar", on: true, cover: COVERS.plum },
  { id: "d5", name: "Лимонад «Базилик»", note: "0,4 л", price: 33000, cat: "bar", on: true, cover: COVERS.dua },
  { id: "d6", name: "Эспрессо-тоник", note: "Кофе, тоник, апельсин", price: 38000, cat: "bar", on: false, cover: COVERS.sand },
];

type Phase = "browse" | "sent";

export default function FoodMenuDemo() {
  const [dishes, setDishes] = useState<Dish[]>(START);
  const [cat, setCat] = useState<Cat>("kitchen");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [phase, setPhase] = useState<Phase>("browse");
  const [lastOrder, setLastOrder] = useState<{ lines: string[]; total: number } | null>(null);

  const visible = dishes.filter((d) => d.on && d.cat === cat);
  const total = useMemo(
    () => dishes.reduce((s, d) => s + (cart[d.id] ?? 0) * d.price, 0),
    [dishes, cart]
  );
  const count = Object.values<number>(cart).reduce((s, n) => s + n, 0);

  const patch = (id: string, p: Partial<Dish>) => {
    setDishes((prev) => prev.map((d) => (d.id === id ? { ...d, ...p } : d)));
    // Блюдо ушло в стоп-лист: убираем из корзины гостя.
    if (p.on === false) setCart((c) => Object.fromEntries(Object.entries(c).filter(([k]) => k !== id)));
  };
  const add = (id: string, delta: number) =>
    setCart((c) => {
      const n = Math.max(0, (c[id] ?? 0) + delta);
      const next = { ...c };
      if (n === 0) delete next[id];
      else next[id] = n;
      return next;
    });

  const send = () => {
    if (!count) return;
    const lines = dishes.filter((d) => cart[d.id]).map((d) => `${cart[d.id]} × ${d.name}`);
    setLastOrder({ lines, total });
    setPhase("sent");
    setCart({});
  };
  const reset = () => {
    setDishes(START);
    setCart({});
    setPhase("browse");
    setLastOrder(null);
    setCat("kitchen");
  };

  return (
    <section id="menu-demo" className="relative overflow-hidden border-t border-wy-line py-24 lg:py-32">
      <AmbientGlow preset="teal" />
      <div className="wy-container relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Электронное меню"
            title="Измените цену в админке — гость увидит её сразу"
            lead="Слева кабинет заведения, справа телефон гостя. Цены и блюда здесь для примера: в жизни всё берётся из вашего меню. Уберите блюдо в стоп-лист и сделайте заказ."
          />
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 self-start text-[13px] font-semibold text-wy-muted transition-colors hover:text-wy-cream lg:self-auto"
          >
            <RotateCcw className="size-3.5" />
            Сбросить демо
          </button>
        </div>

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-[1.15fr_auto] lg:gap-12">
          {/* Админка */}
          <div data-reveal className="wy-card overflow-hidden">
            <div className="flex items-center justify-between border-b border-wy-line px-5 py-4">
              <p className="text-[14px] font-bold text-wy-cream">Меню · кабинет заведения</p>
              <span className="wy-pill !h-7 text-[12px]">wybe.uz</span>
            </div>
            <ul className="divide-y divide-wy-line">
              {dishes.map((d) => (
                <li key={d.id} className={cn("flex items-center gap-3 px-5 py-3.5 transition-opacity", !d.on && "opacity-55")}>
                  <Cover cover={d.cover} className="size-10 rounded-xl" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14px] font-bold text-wy-cream">{d.name}</p>
                    <p className="truncate text-[12px] text-wy-muted">{d.cat === "kitchen" ? "Кухня" : "Бар"} · {d.note}</p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => patch(d.id, { price: Math.max(5000, d.price - 5000) })}
                      aria-label={`Снизить цену: ${d.name}`}
                      className="flex size-8 items-center justify-center rounded-full border border-wy-line-strong text-wy-text-2 hover:text-wy-cream"
                    >
                      <Minus className="size-3.5" />
                    </button>
                    <span className="wy-num w-[68px] text-center text-[13px] font-semibold text-wy-sand">{fmt(d.price)}</span>
                    <button
                      onClick={() => patch(d.id, { price: d.price + 5000 })}
                      aria-label={`Поднять цену: ${d.name}`}
                      className="flex size-8 items-center justify-center rounded-full border border-wy-line-strong text-wy-text-2 hover:text-wy-cream"
                    >
                      <Plus className="size-3.5" />
                    </button>
                  </div>

                  <button
                    role="switch"
                    aria-checked={d.on}
                    aria-label={`В меню: ${d.name}`}
                    onClick={() => patch(d.id, { on: !d.on })}
                    className={cn(
                      "relative h-6 w-11 shrink-0 rounded-full border transition-colors",
                      d.on ? "border-wy-sand bg-wy-sand" : "border-wy-line-strong bg-white/5"
                    )}
                  >
                    <span
                      className={cn(
                        "absolute top-1/2 size-4 -translate-y-1/2 rounded-full transition-all",
                        d.on ? "left-[24px] bg-wy-ink" : "left-1 bg-wy-text-2"
                      )}
                    />
                  </button>
                </li>
              ))}
            </ul>

            {/* Заказ на кухне */}
            <div className="border-t border-wy-line bg-wy-deep px-5 py-4">
              <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-wy-text-2">
                <ChefHat className="size-4 text-wy-sand" />
                Кухня
              </p>
              {lastOrder ? (
                <div className="mt-3 animate-in fade-in slide-in-from-bottom-2 rounded-2xl border border-wy-sand/30 bg-wy-sand/[0.06] p-4 duration-500">
                  <div className="flex items-center justify-between text-[12px] font-semibold">
                    <span className="text-wy-sand">Новый заказ · Стол 7</span>
                    <span className="wy-num text-wy-cream">{fmt(lastOrder.total)} сум</span>
                  </div>
                  <ul className="mt-2 space-y-1 text-[13px] text-wy-text-2">
                    {lastOrder.lines.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p className="mt-3 text-[13px] text-wy-muted">Пока пусто. Закажите блюдо на телефоне справа, и тикет появится здесь.</p>
              )}
            </div>
          </div>

          {/* Телефон гостя */}
          <ScrollFloat className="flex justify-center">
              <PhoneFrame glow="#2F7F79">
                <div className="flex h-full flex-col px-4 pb-4 pt-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-[16px] font-extrabold tracking-[-0.03em] text-wy-cream">Sky Lounge</p>
                      <p className="mt-1 flex items-center gap-1.5 text-[10.5px] text-wy-muted">
                        <span className="size-1.5 rounded-full bg-wy-ok" />
                        Кухня и бар открыты
                      </p>
                    </div>
                    <span className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] font-semibold text-wy-text-2">
                      Стол <b className="text-wy-cream">7</b>
                    </span>
                  </div>

                  {phase === "browse" ? (
                    <>
                      <div className="mt-4 flex gap-1.5">
                        {(["kitchen", "bar"] as Cat[]).map((c) => (
                          <button
                            key={c}
                            onClick={() => setCat(c)}
                            className={cn(
                              "rounded-full border px-3.5 py-1.5 text-[11px] font-semibold transition-colors",
                              cat === c ? "border-wy-sand/50 bg-wy-sand/15 text-wy-sand" : "border-white/10 text-wy-muted"
                            )}
                          >
                            {c === "kitchen" ? "Кухня" : "Бар"}
                          </button>
                        ))}
                      </div>

                      <ul className="mt-3 flex-1 space-y-2 overflow-y-auto pr-0.5 [scrollbar-width:none]">
                        {visible.length === 0 && (
                          <li className="rounded-2xl border border-dashed border-white/10 p-5 text-center text-[12px] text-wy-muted">
                            В этой категории всё в стоп-листе
                          </li>
                        )}
                        {visible.map((d) => {
                          const n = cart[d.id] ?? 0;
                          return (
                            <li key={d.id} className="flex items-center gap-2.5 rounded-2xl border border-white/8 bg-white/[0.03] p-2">
                              <Cover cover={d.cover} className="size-12 rounded-xl" />
                              <div className="min-w-0 flex-1 leading-tight">
                                <p className="truncate text-[12.5px] font-bold text-wy-cream">{d.name}</p>
                                <p className="truncate text-[10px] text-wy-muted">{d.note}</p>
                                <p className="wy-num mt-1 text-[11.5px] font-semibold text-wy-sand">{fmt(d.price)}</p>
                              </div>
                              {n === 0 ? (
                                <button
                                  onClick={() => add(d.id, 1)}
                                  aria-label={`Добавить: ${d.name}`}
                                  className="flex size-8 items-center justify-center rounded-full bg-wy-cream text-wy-ink"
                                >
                                  <Plus className="size-4" strokeWidth={2.6} />
                                </button>
                              ) : (
                                <div className="flex items-center gap-1.5">
                                  <button
                                    onClick={() => add(d.id, -1)}
                                    aria-label={`Убрать: ${d.name}`}
                                    className="flex size-7 items-center justify-center rounded-full border border-white/15 text-wy-cream"
                                  >
                                    <Minus className="size-3.5" />
                                  </button>
                                  <span className="wy-num w-3 text-center text-[12px] font-semibold text-wy-cream">{n}</span>
                                  <button
                                    onClick={() => add(d.id, 1)}
                                    aria-label={`Ещё: ${d.name}`}
                                    className="flex size-7 items-center justify-center rounded-full bg-wy-cream text-wy-ink"
                                  >
                                    <Plus className="size-3.5" strokeWidth={2.6} />
                                  </button>
                                </div>
                              )}
                            </li>
                          );
                        })}
                      </ul>

                      <button
                        onClick={send}
                        disabled={!count}
                        className={cn(
                          "mt-3 flex h-[46px] items-center justify-center gap-2 rounded-full text-[13px] font-extrabold transition-colors",
                          count ? "bg-wy-cream text-wy-ink" : "border border-white/12 text-wy-subtle"
                        )}
                      >
                        <ShoppingBag className="size-4" />
                        {count ? `Заказать · ${fmt(total)} сум` : "Выберите блюда"}
                      </button>
                    </>
                  ) : (
                    <div className="flex flex-1 flex-col items-center justify-center text-center animate-in fade-in zoom-in-95 duration-500">
                      <span className="flex size-16 items-center justify-center rounded-full bg-wy-ok/15 text-wy-ok shadow-[0_0_50px_rgba(95,211,154,0.25)]">
                        <Check className="size-8" strokeWidth={2.2} />
                      </span>
                      <p className="mt-5 text-[22px] font-extrabold leading-tight tracking-[-0.03em] text-wy-cream">
                        Заказ принят
                        <br />
                        <span className="text-wy-sand">кухней</span>
                      </p>
                      <p className="mt-3 text-[12px] text-wy-muted">Подача примерно через 15 минут</p>
                      <button
                        onClick={() => setPhase("browse")}
                        className="mt-6 h-10 rounded-full border border-white/15 px-5 text-[12px] font-semibold text-wy-text-2 hover:text-wy-cream"
                      >
                        Заказать ещё
                      </button>
                    </div>
                  )}
                </div>
              </PhoneFrame>
          </ScrollFloat>
        </div>
      </div>
    </section>
  );
}
