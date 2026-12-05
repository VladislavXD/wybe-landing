import React from "react";
import {
  ArrowRight,
  Disc3,
  Flame,
  Heart,
  Mic,
  MessageSquareHeart,
  Music,
  Plus,
  Sparkles,
  Star,
  UtensilsCrossed,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { COVERS, Cover } from "@/components/wybe/TrackPill";

/**
 * Экраны гостевого приложения в стиле trackup-app (орбита, крупный заголовок
 * с песочным акцентом, кремовая кнопка). Используются в сцене «Три сервиса»
 * и в карточках. Размер экрана фиксированный: 290 × 600.
 */

export type ModuleKey = "music" | "food" | "review";

type Badge = { icon: React.ElementType; text: string; dot: string };

export const MODULES: Record<
  ModuleKey,
  {
    short: string;
    icon: React.ElementType;
    orbit: string;
    status: string;
    badgeA: Badge;
    badgeB: Badge;
    title: string;
    accent: string;
    text: string;
    cta: string;
    foot: string;
    glow: string;
  }
> = {
  music: {
    short: "Музыка",
    icon: Music,
    orbit: "LIVE DJ",
    status: "DJ в эфире",
    badgeA: { icon: Disc3, text: "DJ PLEX", dot: "#8E86D9" },
    badgeB: { icon: Flame, text: "Трек от 50 000", dot: "#EBC6A0" },
    title: "Музыка по твоей",
    accent: "цене",
    text: "Выбери трек, назови ставку и оплати. Если DJ откажет, деньги вернутся сразу.",
    cta: "Заказать трек",
    foot: "100% возврат при отказе DJ",
    glow: "#5B4BA8",
  },
  food: {
    short: "Меню",
    icon: UtensilsCrossed,
    orbit: "KITCHEN LIVE",
    status: "Кухня и бар открыты",
    badgeA: { icon: Mic, text: "Авторский бар", dot: "#EBC6A0" },
    badgeB: { icon: Flame, text: "Подача ~15 мин", dot: "#F5A524" },
    title: "Вкусная еда,",
    accent: "прямо к столу",
    text: "Выбери блюда и напитки в цифровом меню. Заказ сразу уйдёт на кухню без ожидания официанта.",
    cta: "Посмотреть меню",
    foot: "Быстрая подача · оплата картой или счётом",
    glow: "#2F7F79",
  },
  review: {
    short: "Отзывы",
    icon: Star,
    orbit: "FEEDBACK & TIPS",
    status: "Сервис и атмосфера",
    badgeA: { icon: Star, text: "Рейтинг 4.9", dot: "#EBC6A0" },
    badgeB: { icon: MessageSquareHeart, text: "Чаевые в 1 клик", dot: "#E86A8A" },
    title: "Твои эмоции,",
    accent: "важны для нас",
    text: "Поделись впечатлениями о вечере и оставь чаевые команде. Твой отзыв помогает заведению становиться лучше.",
    cta: "Оставить отзыв",
    foot: "Честные отзывы · чаевые бармену и официанту",
    glow: "#B5646F",
  },
};

/** Корпус телефона 290×600. */
export function PhoneFrame({
  children,
  className,
  glow = "#5B4BA8",
}: {
  children: React.ReactNode;
  className?: string;
  glow?: string;
}) {
  return (
    <div
      className={cn(
        "relative h-[600px] w-[290px] overflow-hidden rounded-[38px] border border-white/12 bg-[#0c0b10] shadow-[0_50px_100px_-30px_rgba(0,0,0,0.95)]",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full opacity-35 blur-[70px]"
        style={{ background: glow }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-20 size-64 rounded-full bg-wy-rose opacity-15 blur-[70px]"
      />
      <div className="relative size-full">{children}</div>
    </div>
  );
}

/** Масштабирует телефон 290×600 под адаптивный блок. */
export function ScaledPhone({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("relative h-[348px] w-[168px] sm:h-[420px] sm:w-[203px] lg:h-[600px] lg:w-[290px]", className)}>
      <div className="absolute left-0 top-0 h-[600px] w-[290px] origin-top-left scale-[0.58] sm:scale-[0.7] lg:scale-100">
        {children}
      </div>
    </div>
  );
}

/** Главный экран модуля: орбита, заголовок, кнопка. */
export function AppScreen({ kind, table = "7" }: { kind: ModuleKey; table?: string }) {
  const m = MODULES[kind];
  const Icon = m.icon;
  const A = m.badgeA.icon;
  const B = m.badgeB.icon;
  return (
    <PhoneFrame glow={m.glow}>
      <div className="flex h-full flex-col px-5 pb-5 pt-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[17px] font-extrabold tracking-[-0.03em] text-wy-cream">Sky Lounge</p>
            <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-wy-muted">
              <span className="size-1.5 rounded-full bg-wy-ok" />
              {m.status}
            </p>
          </div>
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-semibold text-wy-text-2">
            Стол <b className="text-wy-cream">{table}</b>
          </span>
        </div>

        {/* Орбита */}
        <div className="relative mt-5 flex flex-1 items-center justify-center">
          <div className="relative size-[200px]">
            <div className="absolute inset-0 rounded-full border border-white/8" />
            <div className="absolute inset-[16px] animate-[wy-orbit_40s_linear_infinite] rounded-full border border-dashed border-white/10" />
            <div className="absolute inset-[34px] rounded-full border border-white/10 bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,0.1),rgba(255,255,255,0.01)_65%)]" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5">
              <span className="relative flex size-[54px] items-center justify-center rounded-2xl border border-white/12 bg-white/[0.06] text-wy-sand">
                <Icon className="size-6" strokeWidth={1.6} />
                <span className="absolute -right-1.5 -top-1.5 size-3.5 rounded-full border border-wy-ok/40 bg-wy-ok/30" />
              </span>
              <span className="text-[9px] font-extrabold tracking-[0.14em] text-wy-sand">{m.orbit}</span>
            </div>
          </div>

          <span className="absolute right-0 top-[6%] inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[rgba(20,20,21,0.8)] px-2.5 py-1 text-[10.5px] font-bold text-wy-cream backdrop-blur-md">
            <A className="size-3" style={{ color: m.badgeA.dot }} strokeWidth={2} />
            {m.badgeA.text}
          </span>
          <span className="absolute bottom-[4%] left-0 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[rgba(20,20,21,0.8)] px-2.5 py-1 text-[10.5px] font-bold text-wy-cream backdrop-blur-md">
            <B className="size-3" style={{ color: m.badgeB.dot }} strokeWidth={2} />
            {m.badgeB.text}
          </span>
        </div>

        <h3 className="text-[25px] font-extrabold leading-[1.02] tracking-[-0.04em] text-wy-cream">
          {m.title}
          <br />
          <span className="text-wy-sand">{m.accent}</span>
        </h3>
        <p className="mt-2.5 text-[11.5px] leading-[1.5] text-wy-muted">{m.text}</p>
        <div className="mt-4 flex h-[46px] items-center justify-center gap-2 rounded-full bg-wy-cream text-[14px] font-extrabold text-wy-ink">
          {m.cta}
          <ArrowRight className="size-4" />
        </div>
        <p className="mt-3 text-center text-[9.5px] text-wy-subtle">{m.foot}</p>
      </div>
    </PhoneFrame>
  );
}

/* ---------- Шторки поверх экрана ---------- */

export const DISHES = [
  { name: "Паста карбонара", note: "Гуанчале, пекорино", price: 85000, cover: COVERS.sand },
  { name: "Тартар из тунца", note: "Авокадо, кунжут", price: 98000, cover: COVERS.artbat },
  { name: "Лимонад «Базилик»", note: "0,4 л", price: 33000, cover: COVERS.dua },
] as const;

export function FoodSheet() {
  return (
    <div
      data-m-sheet="1"
      className="absolute inset-x-0 bottom-0 z-10 flex h-[80%] flex-col rounded-t-[28px] border-t border-white/12 bg-[#121116] px-4 pb-4 pt-3 shadow-[0_-30px_60px_-20px_rgba(0,0,0,0.9)]"
    >
      <span className="mx-auto h-1 w-9 rounded-full bg-white/15" />
      <div className="mt-3 flex items-center justify-between">
        <p className="text-[15px] font-extrabold tracking-[-0.02em] text-wy-cream">Меню</p>
        <span className="text-[11px] text-wy-muted">Стол 7</span>
      </div>
      <div className="mt-3 flex gap-1.5">
        {["Кухня", "Бар", "Десерты"].map((c, i) => (
          <span
            key={c}
            className={cn(
              "rounded-full border px-3 py-1 text-[10.5px] font-semibold",
              i === 0 ? "border-wy-sand/50 bg-wy-sand/15 text-wy-sand" : "border-white/10 text-wy-muted"
            )}
          >
            {c}
          </span>
        ))}
      </div>
      <ul className="mt-3 space-y-2">
        {DISHES.map((d, i) => (
          <li
            key={d.name}
            data-m-dish={i}
            className="flex items-center gap-2.5 rounded-2xl border border-white/8 bg-white/[0.03] p-2"
          >
            <Cover cover={d.cover} className="size-11 rounded-xl" />
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-[12px] font-bold text-wy-cream">{d.name}</p>
              <p className="truncate text-[10px] text-wy-muted">{d.note}</p>
              <p className="wy-num mt-1 text-[11px] font-semibold text-wy-sand">{d.price.toLocaleString("ru-RU").replace(/,/g, " ")}</p>
            </div>
            <span
              data-m-plus={i}
              className="flex size-7 items-center justify-center rounded-full bg-wy-cream text-wy-ink"
            >
              <Plus className="size-3.5" strokeWidth={2.6} />
            </span>
          </li>
        ))}
      </ul>
      <div
        data-m-cart
        className="relative mt-auto flex h-[44px] items-center justify-center overflow-hidden rounded-full border border-white/12 text-[13px] font-extrabold text-wy-text-2"
      >
        <span data-m-cart-empty className="absolute">Выберите блюда</span>
        <span data-m-cart-full className="absolute text-wy-ink">Заказать · 118 000 сум</span>
      </div>
    </div>
  );
}

export function ReviewSheet() {
  return (
    <div
      data-m-sheet="2"
      className="absolute inset-x-0 bottom-0 z-10 flex h-[86%] flex-col rounded-t-[28px] border-t border-white/12 bg-[#121116] px-4 pb-4 pt-3 shadow-[0_-30px_60px_-20px_rgba(0,0,0,0.9)]"
    >
      <span className="mx-auto h-1 w-9 rounded-full bg-white/15" />
      <p className="mt-3 text-[15px] font-extrabold tracking-[-0.02em] text-wy-cream">Оставить отзыв</p>
      <div className="mt-3 rounded-2xl border border-white/8 bg-white/[0.03] p-3 text-center">
        <p className="text-[8.5px] font-extrabold tracking-[0.14em] text-wy-subtle">ОЦЕНИТЕ АТМОСФЕРУ ВЕЧЕРА</p>
        <div className="mt-2.5 flex justify-center gap-2.5">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star
              key={i}
              data-m-star={i}
              className="size-[26px] text-wy-sand drop-shadow-[0_0_10px_rgba(235,198,160,0.5)]"
              fill="currentColor"
              strokeWidth={1}
            />
          ))}
        </div>
        <p data-m-star-label className="mt-2 text-[11px] font-bold text-wy-cream">Великолепно!</p>
      </div>
      <p className="mt-3 text-[10.5px] font-semibold text-wy-muted">Что понравилось больше всего?</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {[
          ["Музыка & DJ", true],
          ["Кухня & Еда", true],
          ["Бар & Коктейли", false],
          ["Атмосфера", true],
        ].map(([t, on]) => (
          <span
            key={String(t)}
            className={cn(
              "rounded-full border px-2.5 py-1 text-[10px] font-semibold",
              on ? "border-wy-sand/50 bg-wy-sand/12 text-wy-sand" : "border-white/10 text-wy-muted"
            )}
          >
            {t}
          </span>
        ))}
      </div>
      <p className="mt-3.5 flex items-center gap-1.5 text-[10.5px] font-semibold text-wy-muted">
        <Heart className="size-3 text-[#E86A8A]" />
        Чаевые официанту и бару
      </p>
      <div className="mt-2 grid grid-cols-4 gap-1.5">
        {["Без", "10 000", "20 000", "50 000"].map((t, i) => (
          <span
            key={t}
            data-m-tip={i}
            className="flex h-8 items-center justify-center rounded-full border border-white/10 text-[10px] font-bold text-wy-text-2"
          >
            {t}
          </span>
        ))}
      </div>
      <div
        data-m-send
        className="mt-auto flex h-[44px] items-center justify-center gap-2 rounded-full bg-wy-cream text-[13px] font-extrabold text-wy-ink"
      >
        <Sparkles className="size-4" />
        Отправить отзыв
      </div>
    </div>
  );
}
