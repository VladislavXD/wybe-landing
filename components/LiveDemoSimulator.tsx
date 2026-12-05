"use client";

import React, { useState } from "react";
import { Check, RotateCcw, Search, ShieldCheck, X } from "lucide-react";
import { AmbientGlow } from "@/components/wybe/AmbientGlow";
import { COVERS, Cover } from "@/components/wybe/TrackPill";
import { Vinyl } from "@/components/wybe/Vinyl";
import { SectionHeader, fmt } from "@/components/wybe/SectionHeader";
import { cn } from "@/lib/utils";

type Status = "pending" | "accepted" | "rejected";

interface SongRequest {
  id: string;
  title: string;
  artist: string;
  table: string;
  amount: number;
  status: Status;
  time: string;
  cover: string;
  mine?: boolean;
}

const INITIAL: SongRequest[] = [
  { id: "r1", title: "Levitating", artist: "Dua Lipa", table: "Стол №14 · VIP", amount: 150000, status: "pending", time: "30 сек", cover: COVERS.dua },
  { id: "r2", title: "Flame", artist: "ARTBAT", table: "Стол №08", amount: 300000, status: "pending", time: "1 мин", cover: COVERS.artbat },
  { id: "r3", title: "Blinding Lights", artist: "The Weeknd", table: "Бар №4", amount: 50000, status: "accepted", time: "3 мин", cover: COVERS.weeknd },
];

const BIDS = [50000, 150000, 300000];

type GuestState = "idle" | "sent" | "accepted" | "rejected";

export default function LiveDemoSimulator() {
  const [requests, setRequests] = useState<SongRequest[]>(INITIAL);
  const [earned, setEarned] = useState(450000);
  const [bid, setBid] = useState(150000);
  const [query, setQuery] = useState("Fred again.. - Rumble");
  const [guest, setGuest] = useState<GuestState>("idle");

  const send = () => {
    const [artist, title] = query.includes(" - ") ? query.split(" - ") : ["Исполнитель", query];
    setRequests((prev) => [
      { id: `r-${Date.now()}`, title: title || query, artist, table: "Ваш стол №05", amount: bid, status: "pending", time: "сейчас", cover: COVERS.sand, mine: true },
      ...prev,
    ]);
    setGuest("sent");
  };

  const decide = (id: string, status: "accepted" | "rejected") => {
    const req = requests.find((r) => r.id === id);
    if (!req || req.status !== "pending") return;
    if (status === "accepted") setEarned((e) => e + req.amount);
    if (req.mine) setGuest(status);
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  const reset = () => {
    setRequests(INITIAL);
    setEarned(450000);
    setGuest("idle");
  };

  const pending = requests.filter((r) => r.status === "pending").length;

  return (
    <section id="live-demo" className="relative overflow-hidden py-24 lg:py-32">
      <AmbientGlow preset="soft" />

      <div className="wy-container relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Живое демо"
            title="Попробуйте сами — за 10 секунд"
            lead="Телефон гостя за столиком и пульт диджея — рядом. Отправьте заказ, а потом примите или отклоните его."
          />
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 self-start text-[13px] font-semibold text-wy-muted transition-colors hover:text-wy-cream lg:self-auto"
          >
            <RotateCcw className="size-3.5" />
            Сбросить демо
          </button>
        </div>

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-10">
          {/* ---------- Телефон гостя ---------- */}
          <div data-reveal className="mx-auto w-full max-w-[380px]">
            <p className="mb-4 text-center text-[13px] font-semibold text-wy-subtle">Телефон гостя</p>
            <div className="relative overflow-hidden rounded-[44px] border border-wy-line-strong bg-wy-deep p-2.5 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)]">
              <div className="relative overflow-hidden rounded-[36px] bg-wy-bg px-5 pb-6 pt-4">
                <div className="pointer-events-none absolute -left-24 -top-24 size-64 rounded-full bg-wy-plum opacity-30 blur-[70px]" />
                <div className="pointer-events-none absolute -bottom-24 -right-20 size-56 rounded-full bg-wy-rose opacity-20 blur-[70px]" />

                {/* Dynamic island */}
                <div className="relative mx-auto mb-5 h-6 w-24 rounded-full bg-black" />

                <div className="relative flex items-center justify-between">
                  <div>
                    <p className="text-[15px] font-extrabold tracking-[-0.03em] text-wy-cream">wybe</p>
                    <p className="text-[11px] text-wy-muted">Velvet Lounge</p>
                  </div>
                  <span className="rounded-full border border-wy-line-strong px-3 py-1 text-[11px] font-semibold text-wy-text-2">
                    Стол №05
                  </span>
                </div>

                {guest === "idle" || guest === "sent" ? (
                  <div className="relative">
                    <div className="mx-auto mt-6 w-[58%]">
                      <Vinyl idPrefix="demo" armDown={guest === "sent"} className={guest === "sent" ? "[&_[data-vinyl-disc]]:animate-[spin_4s_linear_infinite]" : ""} />
                    </div>

                    <label className="mt-6 block text-[11px] font-semibold text-wy-subtle" htmlFor="demo-q">
                      Какой трек поставить?
                    </label>
                    <div className="relative mt-2">
                      <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-wy-subtle" />
                      <input
                        id="demo-q"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        disabled={guest === "sent"}
                        placeholder="Артист или название"
                        className="h-11 w-full rounded-2xl border border-wy-line-strong bg-wy-surface pl-10 pr-3 text-[13px] text-wy-cream placeholder:text-wy-subtle focus:border-wy-sand/50 focus:outline-none"
                      />
                    </div>

                    <p className="mt-4 text-[11px] font-semibold text-wy-subtle">Ваша ставка</p>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {BIDS.map((p) => (
                        <button
                          key={p}
                          onClick={() => setBid(p)}
                          disabled={guest === "sent"}
                          className={cn(
                            "wy-num h-10 rounded-xl border text-[12px] font-semibold transition-colors",
                            bid === p
                              ? "border-wy-sand/60 bg-wy-sand/10 text-wy-sand"
                              : "border-wy-line text-wy-muted hover:border-wy-line-strong hover:text-wy-cream"
                          )}
                        >
                          {p / 1000}k
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={send}
                      disabled={guest === "sent" || !query.trim()}
                      className="wy-btn-primary mt-5 !h-12 w-full !text-[14px] disabled:pointer-events-none disabled:opacity-50"
                    >
                      {guest === "sent" ? "Ждём ответа DJ…" : <>Заказать за <span className="wy-num">{fmt(bid)}</span> сум</>}
                    </button>

                    <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-wy-muted">
                      <ShieldCheck className="size-3.5 text-wy-ok" strokeWidth={1.75} />
                      Отказ DJ — 100% возврат на карту
                    </p>
                  </div>
                ) : (
                  <GuestResult state={guest} amount={bid} title={query} onAgain={() => setGuest("idle")} />
                )}
              </div>
            </div>
          </div>

          {/* ---------- Пульт DJ ---------- */}
          <div data-reveal className="w-full">
            <p className="mb-4 text-center text-[13px] font-semibold text-wy-subtle lg:text-left">Пульт диджея</p>
            <div className="wy-card overflow-hidden bg-wy-surface/80 backdrop-blur-md">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-wy-line px-5 py-4 sm:px-6">
                <div className="flex items-center gap-3">
                  <span className="wy-live-dot size-2 rounded-full bg-wy-ok" />
                  <div>
                    <p className="text-[15px] font-bold text-wy-cream">DJ PLEX · в эфире</p>
                    <p className="text-[12px] text-wy-muted">Velvet Lounge · {pending} в очереди</p>
                  </div>
                </div>
                <div className="sm:text-right">
                  <p className="text-[12px] text-wy-muted">За вечер</p>
                  <p className="wy-num text-[22px] font-semibold text-wy-cream">{fmt(earned)} <span className="text-[14px] text-wy-muted">сум</span></p>
                </div>
              </div>

              <ul className="divide-y divide-wy-line">
                {requests.map((r) => (
                  <li
                    key={r.id}
                    className={cn(
                      "flex flex-col gap-4 px-5 py-4 transition-colors sm:flex-row sm:items-center sm:justify-between sm:px-6",
                      r.mine && r.status === "pending" && "bg-wy-sand/[0.04]",
                      r.status === "rejected" && "opacity-55"
                    )}
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <Cover cover={r.cover} className="size-11 rounded-xl" />
                      <div className="min-w-0">
                        <p className="truncate text-[15px] font-bold text-wy-cream">
                          {r.title} <span className="font-medium text-wy-muted">· {r.artist}</span>
                        </p>
                        <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[12px] text-wy-subtle">
                          <span className={r.mine ? "font-semibold text-wy-sand" : ""}>{r.table}</span>
                          <span>·</span>
                          <span>{r.time}</span>
                          <span>·</span>
                          <span className="wy-num font-semibold text-wy-text-2">{fmt(r.amount)} сум</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      {r.status === "pending" ? (
                        <>
                          <button
                            onClick={() => decide(r.id, "rejected")}
                            aria-label={`Отклонить ${r.title}`}
                            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-wy-line-strong px-4 text-[13px] font-semibold text-wy-text-2 transition-colors hover:border-wy-bad/50 hover:text-wy-bad"
                          >
                            <X className="size-4" /> Отклонить
                          </button>
                          <button
                            onClick={() => decide(r.id, "accepted")}
                            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-wy-cream px-4 text-[13px] font-bold text-wy-ink transition-colors hover:bg-white"
                          >
                            <Check className="size-4" /> Принять
                          </button>
                        </>
                      ) : r.status === "accepted" ? (
                        <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-wy-ok">
                          <Check className="size-4" /> В эфире · зачислено
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-wy-muted">
                          <X className="size-4" /> Отклонён · деньги вернулись
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-wy-line px-5 py-4 text-[12px] text-wy-muted sm:px-6">
                <span>Вывод на карту диджея или счёт заведения</span>
                <span className="font-semibold text-wy-sand">Комиссия 0% в пилоте</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function GuestResult({
  state,
  amount,
  title,
  onAgain,
}: {
  state: "accepted" | "rejected";
  amount: number;
  title: string;
  onAgain: () => void;
}) {
  const ok = state === "accepted";
  return (
    <div className="relative flex min-h-[452px] flex-col items-center justify-center text-center">
      <div
        className={cn(
          "pointer-events-none absolute left-1/2 top-[30%] size-56 -translate-x-1/2 rounded-full opacity-35 blur-[60px]",
          ok ? "bg-wy-teal" : "bg-wy-rose"
        )}
      />
      <span
        className={cn(
          "relative flex size-16 items-center justify-center rounded-full border",
          ok ? "border-wy-ok/40 text-wy-ok" : "border-wy-bad/40 text-wy-bad"
        )}
      >
        {ok ? <Check className="size-7" /> : <X className="size-7" />}
      </span>
      <p className="relative mt-6 text-[24px] font-extrabold leading-tight tracking-[-0.03em] text-wy-cream">
        {ok ? "Трек принят" : "DJ отклонил заказ"}
      </p>
      <p className="relative mt-2 max-w-[250px] text-[13px] leading-relaxed text-wy-muted">
        {ok ? (
          <>«{title}» прозвучит в зале в ближайшие минуты.</>
        ) : (
          <>
            <span className="wy-num font-semibold text-wy-cream">{fmt(amount)} сум</span> уже возвращены
            на вашу карту — автоматически.
          </>
        )}
      </p>
      <button onClick={onAgain} className="wy-btn-ghost relative mt-8 !h-11 !text-[14px]">
        Заказать ещё
      </button>
    </div>
  );
}
