import React from "react";

const ITEMS = [
  { tag: "Club Velvet", text: "Стол №14 заказал трек за", amount: "150 000 сум" },
  { tag: "Bar 13", text: "Отказ DJ — гостю автоматически вернулось", amount: "100 000 сум" },
  { tag: "Sky Lounge", text: "В эфире ARTBAT — Flame", amount: "+300 000 сум" },
  { tag: "Sky Lounge", text: "Стол №7 заказал на кухню: паста и лимонад", amount: "118 000 сум" },
  { tag: "Bar 13", text: "Новый отзыв 5 из 5 и чаевые команде", amount: "+20 000 сум" },
  { tag: "Пилот", text: "Осталось 4 из 10 слотов для заведений", amount: "" },
];

function Row() {
  return (
    <ul className="flex shrink-0 items-center">
      {ITEMS.map((it, i) => (
        <li key={i} className="flex items-center gap-2 whitespace-nowrap px-8 text-[13px]">
          <span className="font-semibold text-wy-cream">{it.tag}</span>
          <span className="text-wy-subtle">·</span>
          <span className="text-wy-muted">{it.text}</span>
          {it.amount && <span className="wy-num font-semibold text-wy-sand">{it.amount}</span>}
        </li>
      ))}
    </ul>
  );
}

/**
 * Live-лента: бесконечная бегущая строка, замедляется при наведении (CSS).
 */
export default function LiveTicker() {
  return (
    <div className="relative z-10 border-y border-wy-line bg-wy-deep/80">
      <div className="wy-container flex h-12 items-center gap-6">
        <span className="flex shrink-0 items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-wy-text-2">
          <span className="wy-live-dot size-1.5 rounded-full bg-wy-ok" />
          Live
        </span>

        <div
          className="group relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]"
          aria-label="Последние события в заведениях"
        >
          <div className="flex w-max [animation:wy-marquee_48s_linear_infinite] group-hover:[animation-duration:120s]">
            <Row />
            <div aria-hidden="true">
              <Row />
            </div>
          </div>
        </div>

        <div className="hidden shrink-0 items-center gap-3 text-[13px] font-semibold text-wy-text-2 xl:flex">
          <span>Музыка · меню · отзывы</span>
          <span className="text-wy-subtle">·</span>
          <span>100% автовозврат денег</span>
        </div>
      </div>
    </div>
  );
}
