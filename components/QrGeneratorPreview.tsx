"use client";

import React, { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Download, Music, ShieldCheck, Star, UtensilsCrossed } from "lucide-react";
import { SectionHeader } from "@/components/wybe/SectionHeader";
import { Logo } from "@/components/wybe/Logo";
import { NfcMark, NfcPulse } from "@/components/wybe/Nfc";
import { AmbientGlow } from "@/components/wybe/AmbientGlow";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const FINISH = {
  noir: {
    label: "Noir",
    body: "linear-gradient(155deg,#23212a 0%,#121116 55%,#0d0c10 100%)",
    edge: "#34313c",
    glow: "#5B4BA8",
    accent: "#EBC6A0",
  },
  sand: {
    label: "Sand",
    body: "linear-gradient(155deg,#3a2f25 0%,#1b1612 55%,#110e0b 100%)",
    edge: "#6a553f",
    glow: "#EBC6A0",
    accent: "#EBC6A0",
  },
  rose: {
    label: "Rose",
    body: "linear-gradient(155deg,#3a2229 0%,#1a1013 55%,#110a0c 100%)",
    edge: "#6a3440",
    glow: "#B5646F",
    accent: "#e9a7af",
  },
} as const;
type FinishKey = keyof typeof FINISH;

const MODES = [
  { key: "both", label: "QR + NFC" },
  { key: "qr", label: "Только QR" },
  { key: "nfc", label: "Только NFC" },
] as const;
type Mode = (typeof MODES)[number]["key"];

const SERVICES = [
  { key: "music", label: "Музыка", icon: Music },
  { key: "menu", label: "Меню", icon: UtensilsCrossed },
  { key: "review", label: "Отзыв", icon: Star },
] as const;
type ServiceKey = (typeof SERVICES)[number]["key"];

const slugify = (s: string) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9а-яё]+/gi, "-")
    .replace(/^-+|-+$/g, "") || "venue";

/** Толщина акрила: стопка однопиксельных теней цвета торца. */
const thickness = (edge: string) =>
  Array.from({ length: 9 }, (_, i) => `${i + 1}px ${i + 1}px 0 ${edge}`).join(",");

/** Малая акриловая карточка: тейбл-тент или NFC-метка рядом со стойкой. */
function SideCard({
  className,
  icon: Icon,
  title,
  hint,
  finish,
}: {
  className?: string;
  icon: React.ElementType;
  title: string;
  hint: string;
  finish: (typeof FINISH)[FinishKey];
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute z-0 hidden h-[190px] w-[132px] flex-col items-center justify-between overflow-hidden rounded-[22px] border border-white/10 p-4 opacity-90 xl:flex",
        className
      )}
      style={{
        background: finish.body,
        boxShadow: `${thickness(finish.edge).split(",").slice(0, 5).join(",")}, 0 40px 60px -20px rgba(0,0,0,0.8)`,
      }}
    >
      <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/[0.1] to-transparent" />
      <span
        className="relative flex size-12 items-center justify-center rounded-full border"
        style={{ borderColor: `${finish.accent}66`, color: finish.accent }}
      >
        <NfcPulse color={finish.accent} count={2} />
        <Icon className="relative size-5" strokeWidth={1.8} />
      </span>
      <div className="relative text-center">
        <p className="text-[15px] font-extrabold tracking-[-0.02em] text-wy-cream">{title}</p>
        <p className="mt-1 text-[10px] leading-snug text-wy-muted">{hint}</p>
      </div>
    </div>
  );
}

export default function QrGeneratorPreview() {
  const [venue, setVenue] = useState("Sky Lounge");
  const [table, setTable] = useState("14");
  const [finish, setFinish] = useState<FinishKey>("noir");
  const [mode, setMode] = useState<Mode>("both");
  const [services, setServices] = useState<ServiceKey[]>(["music", "menu", "review"]);
  const [svg, setSvg] = useState("");

  const root = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const glare = useRef<HTMLDivElement>(null);

  const toggleService = (k: ServiceKey) =>
    setServices((cur) =>
      cur.includes(k) ? (cur.length > 1 ? cur.filter((x) => x !== k) : cur) : [...cur, k]
    );

  // Домен продукта. Параметр m — какие сервисы открывает стойка.
  const url = `https://wybe.uz/v/${slugify(venue)}?t=${encodeURIComponent(table || "1")}&m=${services.join(",")}`;
  const f = FINISH[finish];

  useEffect(() => {
    let alive = true;
    QRCode.toString(url, {
      type: "svg",
      margin: 0,
      errorCorrectionLevel: "M",
      color: { dark: "#16151B", light: "#00000000" },
    }).then((out) => alive && setSvg(out));
    return () => {
      alive = false;
    };
  }, [url]);

  const download = async () => {
    const dataUrl = await QRCode.toDataURL(url, {
      width: 1024,
      margin: 2,
      color: { dark: "#16151B", light: "#F2EFE9" },
    });
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = `wybe-qr-${slugify(venue)}-${table || "1"}.png`;
    a.click();
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Стойка медленно поворачивается вместе со скроллом.
        gsap.set(scene.current, { transformPerspective: 1200 });
        gsap.fromTo(
          scene.current,
          { rotationY: -24, rotationX: 6, y: 50 },
          {
            rotationY: 24,
            rotationX: -4,
            y: -50,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );

        // 2. Наклон от курсора (десктоп, поверх скролла) + блик.
        const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        if (!fine) return;
        const node = tilt.current!;
        gsap.set(node, { transformPerspective: 1100 });
        const rx = gsap.quickTo(node, "rotationX", { duration: 0.6, ease: "power3.out" });
        const ry = gsap.quickTo(node, "rotationY", { duration: 0.6, ease: "power3.out" });
        const onMove = (e: PointerEvent) => {
          const r = node.getBoundingClientRect();
          const nx = (e.clientX - r.left) / r.width - 0.5;
          const ny = (e.clientY - r.top) / r.height - 0.5;
          ry(nx * 18);
          rx(-ny * 14);
          glare.current?.style.setProperty("--gx", `${(nx + 0.5) * 100}%`);
          glare.current?.style.setProperty("--gy", `${(ny + 0.5) * 100}%`);
        };
        const onLeave = () => {
          rx(0);
          ry(0);
        };
        node.addEventListener("pointermove", onMove);
        node.addEventListener("pointerleave", onLeave);
        return () => {
          node.removeEventListener("pointermove", onMove);
          node.removeEventListener("pointerleave", onLeave);
        };
      });
    },
    { scope: root }
  );

  const field =
    "h-12 w-full rounded-2xl border border-wy-line-strong bg-wy-deep px-4 text-[15px] font-semibold text-wy-cream placeholder:text-wy-subtle focus:border-wy-sand/50 focus:outline-none";

  const showQr = mode !== "nfc";
  const showNfc = mode !== "qr";

  return (
    <section id="qr-stands" ref={root} className="relative overflow-hidden border-t border-wy-line py-24 lg:py-32">
      <AmbientGlow preset="soft" />
      <div className="wy-container relative">
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div>
            <SectionHeader
              eyebrow="Стойки с QR и NFC"
              title="Одна акриловая стойка — музыка, меню и отзывы"
              lead="В акрил встроена NFC-метка: гость прикладывает телефон, и открывается нужный сервис. Рядом QR для тех, у кого NFC выключен. Соберите стойку под своё заведение: QR в превью настоящий, его можно отсканировать."
            />

            <div data-reveal className="mt-10 space-y-5">
              <div className="grid grid-cols-[1fr_110px] gap-3">
                <div>
                  <label htmlFor="qr-venue" className="mb-2 block text-[13px] font-semibold text-wy-text-2">
                    Заведение
                  </label>
                  <input id="qr-venue" value={venue} maxLength={28} onChange={(e) => setVenue(e.target.value)} placeholder="Resto-Bar 13" className={field} />
                </div>
                <div>
                  <label htmlFor="qr-table" className="mb-2 block text-[13px] font-semibold text-wy-text-2">
                    Стол
                  </label>
                  <input id="qr-table" value={table} maxLength={4} inputMode="numeric" onChange={(e) => setTable(e.target.value)} placeholder="14" className={cn(field, "wy-num")} />
                </div>
              </div>

              <div>
                <p className="mb-2 text-[13px] font-semibold text-wy-text-2">Что на стойке</p>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Режим стойки">
                  {MODES.map((m) => (
                    <button
                      key={m.key}
                      onClick={() => setMode(m.key)}
                      aria-pressed={mode === m.key}
                      className={cn(
                        "inline-flex h-11 items-center rounded-full border px-4 text-[14px] font-semibold transition-colors",
                        mode === m.key
                          ? "border-wy-cream bg-wy-cream text-wy-ink"
                          : "border-wy-line-strong text-wy-muted hover:text-wy-cream"
                      )}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-[13px] font-semibold text-wy-text-2">Что открывает стойка</p>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Сервисы на стойке">
                  {SERVICES.map((sv) => {
                    const I = sv.icon;
                    const on = services.includes(sv.key);
                    return (
                      <button
                        key={sv.key}
                        onClick={() => toggleService(sv.key)}
                        aria-pressed={on}
                        className={cn(
                          "inline-flex h-11 items-center gap-2 rounded-full border px-4 text-[14px] font-semibold transition-colors",
                          on
                            ? "border-wy-sand/60 bg-wy-sand/12 text-wy-sand"
                            : "border-wy-line-strong text-wy-muted hover:text-wy-cream"
                        )}
                      >
                        <I className="size-4" strokeWidth={1.8} />
                        {sv.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="mb-2 text-[13px] font-semibold text-wy-text-2">Отделка акрила</p>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(FINISH) as FinishKey[]).map((k) => (
                    <button
                      key={k}
                      onClick={() => setFinish(k)}
                      aria-pressed={finish === k}
                      className={cn(
                        "inline-flex h-11 items-center gap-2 rounded-full border px-4 text-[14px] font-semibold transition-colors",
                        finish === k
                          ? "border-wy-cream text-wy-cream"
                          : "border-wy-line-strong text-wy-muted hover:text-wy-cream"
                      )}
                    >
                      <span className="size-3 rounded-full" style={{ background: FINISH[k].glow }} />
                      {FINISH[k].label}
                    </button>
                  ))}
                </div>
              </div>

              <button onClick={download} className="wy-btn-ghost !h-12">
                <Download className="size-4" />
                Скачать QR в PNG
              </button>
            </div>
          </div>

          {/* Сцена со стойкой */}
          <div className="relative flex justify-center py-8">
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 size-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-[110px] transition-colors duration-700"
              style={{ background: f.glow }}
            />

            <div ref={scene} className="relative will-change-transform">
              {/* Дополнительные акриловые карточки позади стойки */}
              <SideCard
                className="-left-[150px] top-[16%] -rotate-[9deg]"
                icon={UtensilsCrossed}
                title="Меню"
                hint="Приложи, чтобы заказать"
                finish={f}
              />
              <SideCard
                className="-right-[150px] top-[40%] rotate-[8deg]"
                icon={Star}
                title="Отзыв"
                hint="Оцени вечер и дай чаевые"
                finish={f}
              />

              <div ref={tilt} className="relative will-change-transform">
                {/* Корпус стойки */}
                <div
                  className="relative flex h-[500px] w-[300px] flex-col items-center overflow-hidden rounded-[30px] border border-white/12 px-7 pb-5 pt-7 transition-[background] duration-500 sm:h-[540px] sm:w-[336px]"
                  style={{
                    background: f.body,
                    boxShadow: `${thickness(f.edge)}, 0 60px 90px -20px rgba(0,0,0,0.85)`,
                  }}
                >
                  {/* Блик, следует за курсором */}
                  <div
                    ref={glare}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-70 mix-blend-soft-light"
                    style={{
                      background:
                        "radial-gradient(420px circle at var(--gx,25%) var(--gy,12%), rgba(255,255,255,0.55), transparent 55%)",
                    }}
                  />
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-white/[0.09] to-transparent" />
                  <div className="pointer-events-none absolute -left-12 top-0 h-full w-28 rotate-12 bg-white/[0.03]" />

                  <Logo className="relative scale-90" />
                  <p className="relative mt-4 w-full truncate text-center text-[22px] font-extrabold tracking-[-0.03em] text-wy-cream">
                    {venue || "Ваше заведение"}
                  </p>
                  <p className="wy-num relative mt-1 text-[13px] font-semibold" style={{ color: f.accent }}>
                    Стол №{table || "1"}
                  </p>

                  <div className="relative mt-5 flex w-full flex-1 flex-col items-center justify-center gap-4">
                    {showQr && (
                      <div className="rounded-2xl bg-wy-cream p-3.5 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.6)]">
                        <div
                          className={cn(
                            "[&_svg]:size-full",
                            showNfc ? "size-[116px] sm:size-[128px]" : "size-[168px] sm:size-[188px]"
                          )}
                          aria-label={`QR-код: ${url}`}
                          role="img"
                          dangerouslySetInnerHTML={{ __html: svg }}
                        />
                      </div>
                    )}

                    {showNfc && (
                      <div className="relative flex w-full items-center justify-center">
                        <div
                          className={cn(
                            "relative flex items-center justify-center rounded-full border",
                            showQr ? "size-[64px]" : "size-[120px]"
                          )}
                          style={{ borderColor: `${f.accent}66`, color: f.accent }}
                        >
                          <NfcPulse color={f.accent} />
                          <NfcMark className={cn("relative", showQr ? "size-7" : "size-14")} />
                        </div>
                        <p className="ml-4 max-w-[110px] text-[13px] font-bold leading-snug text-wy-cream">
                          {showQr ? "Приложи телефон" : "Приложи телефон к метке"}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="relative mt-3 flex w-full items-center justify-center gap-2">
                    {SERVICES.filter((sv) => services.includes(sv.key)).map((sv) => {
                      const I = sv.icon;
                      return (
                        <span
                          key={sv.key}
                          className="inline-flex h-7 items-center gap-1.5 rounded-full border border-white/12 bg-black/25 px-2.5 text-[11px] font-bold text-wy-cream"
                        >
                          <I className="size-3" style={{ color: f.accent }} strokeWidth={2} />
                          {sv.label}
                        </span>
                      );
                    })}
                  </div>
                  <p className="relative mt-2.5 flex items-center gap-1.5 text-[10.5px] text-wy-muted">
                    <ShieldCheck className="size-3.5 text-wy-ok" strokeWidth={1.75} />
                    {services.includes("music") ? "100% возврат, если DJ откажет" : "Без приложения, прямо в браузере"}
                  </p>
                </div>

                {/* Демонстрация касания телефоном */}
                {showNfc && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 bottom-[22%] w-[112px] sm:-right-16"
                  >
                    <div className="animate-[wy-tap_5s_ease-in-out_infinite]">
                      <div className="aspect-[9/17] rounded-[20px] border border-white/15 bg-[#0f0e13] p-2 shadow-[0_24px_40px_-10px_rgba(0,0,0,0.9)]">
                        <div className="mx-auto h-1 w-8 rounded-full bg-white/10" />
                        <div className="mt-3 h-12 rounded-xl bg-gradient-to-br from-wy-rose/70 to-wy-plum/70" />
                        <div className="mt-2 h-2 w-3/4 rounded-full bg-white/15" />
                        <div className="mt-1.5 h-2 w-1/2 rounded-full bg-white/10" />
                        <div className="mt-3 h-5 rounded-full bg-wy-cream" />
                      </div>
                    </div>
                    <span className="absolute -top-9 left-1/2 -translate-x-1/2 animate-[wy-toast_5s_ease-in-out_infinite] whitespace-nowrap rounded-full border border-white/12 bg-wy-surface px-3 py-1.5 text-[11px] font-bold text-wy-ok shadow-lg">
                      Меню открыто
                    </span>
                  </div>
                )}
              </div>

              {/* Подставка */}
              <div className="mx-auto -mt-1 h-3 w-[84%] rounded-b-xl bg-gradient-to-r from-[#17161b] via-[#34313c] to-[#17161b]" />
              <div className="mx-auto h-7 w-[70%] rounded-[50%] bg-black/60 blur-xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
