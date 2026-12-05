import React from "react";
import { Logo } from "@/components/wybe/Logo";
import { NAV_LINKS } from "@/lib/nav";

export default function Footer() {
  return (
    <footer className="relative border-t border-wy-line bg-wy-deep">
      <div className="wy-container flex flex-col gap-10 py-14 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm space-y-4">
          <Logo />
          <p className="text-[14px] leading-relaxed text-wy-muted">
            Один QR или NFC на столе: музыка от DJ с автовозвратом, электронное меню
            для кухни и бара, отзывы и чаевые гостей.
          </p>
        </div>

        <nav aria-label="Ссылки в подвале" className="flex flex-wrap gap-x-8 gap-y-3">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[14px] font-semibold text-wy-text-2 transition-colors hover:text-wy-cream"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="space-y-1 text-[13px] text-wy-subtle md:text-right">
          <p className="font-semibold text-wy-muted">Wybe © 2026 · Пилотный проект</p>
          <p>Разработано для демонстрации 10 пилотным заведениям</p>
          <div className="flex gap-4 pt-3 md:justify-end">
            <a href="#" className="font-semibold text-wy-text-2 hover:text-wy-cream">Telegram</a>
            <a href="#" className="font-semibold text-wy-text-2 hover:text-wy-cream">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
