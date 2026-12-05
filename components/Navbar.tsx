"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/wybe/Logo";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "@/lib/nav";


export default function Navbar({ onOpenModal }: { onOpenModal: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled || open
          ? "border-b border-wy-line bg-wy-bg/80 backdrop-blur-xl"
          : "border-b border-transparent"
      )}
    >
      <div className="wy-container flex h-[72px] items-center justify-between">
        <a href="#top" aria-label="Wybe — на главную" className="rounded-lg">
          <Logo />
        </a>

        <nav aria-label="Основная навигация" className="hidden items-center gap-8 lg:flex">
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

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenModal}
            className="wy-btn-primary hidden !h-11 !px-5 !text-[14px] sm:inline-flex"
          >
            Подключить заведение
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={open}
            className="inline-flex size-11 items-center justify-center rounded-full border border-wy-line-strong text-wy-cream lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="h-[calc(100svh-72px)] overflow-y-auto border-t border-wy-line bg-wy-bg px-5 pb-10 pt-6 lg:hidden">
          <nav aria-label="Мобильная навигация" className="flex flex-col">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-wy-line py-5 text-[26px] font-extrabold tracking-[-0.03em] text-wy-cream"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <button
            onClick={() => {
              setOpen(false);
              onOpenModal();
            }}
            className="wy-btn-primary mt-8 w-full"
          >
            Подключить заведение
          </button>
        </div>
      )}
    </header>
  );
}
