"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, X } from "lucide-react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ROLES = ["Владелец / управляющий", "Арт-директор", "Диджей", "Менеджер"];

const field =
  "h-12 w-full rounded-2xl border border-wy-line-strong bg-wy-deep px-4 text-[15px] text-wy-cream placeholder:text-wy-subtle focus:border-wy-sand/50 focus:outline-none";
const label = "mb-2 block text-[13px] font-semibold text-wy-text-2";

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ venue: "", name: "", phone: "", role: ROLES[0] });
  const firstInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    firstInput.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const close = () => {
    onClose();
    setTimeout(() => setSubmitted(false), 300);
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/70 backdrop-blur-md animate-in fade-in duration-300 sm:items-center sm:p-4"
      onMouseDown={(e) => e.target === e.currentTarget && close()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-title"
        className="relative w-full max-w-[480px] overflow-hidden rounded-t-[28px] border border-wy-line-strong bg-wy-surface p-7 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] animate-in slide-in-from-bottom-6 duration-300 sm:rounded-[28px] sm:p-9"
      >
        <div className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full bg-wy-plum opacity-25 blur-[80px]" />

        <button
          onClick={close}
          aria-label="Закрыть"
          className="absolute right-5 top-5 flex size-10 items-center justify-center rounded-full text-wy-muted transition-colors hover:bg-white/5 hover:text-wy-cream"
        >
          <X className="size-5" />
        </button>

        {!submitted ? (
          <div className="relative">
            <p className="wy-eyebrow">Пилот · осталось 4 из 10</p>
            <h3 id="contact-title" className="mt-3 text-[28px] font-extrabold leading-tight tracking-[-0.03em] text-wy-cream">
              Подключить заведение
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-wy-muted">
              Оставьте контакты — свяжемся за 15 минут, пришлём образцы стоек и откроем демо-доступ.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="mt-8 space-y-4"
            >
              <div>
                <label htmlFor="cm-venue" className={label}>Заведение</label>
                <input ref={firstInput} id="cm-venue" required value={form.venue} onChange={(e) => setForm({ ...form, venue: e.target.value })} placeholder="Velvet Lounge" className={field} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="cm-name" className={label}>Ваше имя</label>
                  <input id="cm-name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Александр" autoComplete="name" className={field} />
                </div>
                <div>
                  <label htmlFor="cm-role" className={label}>Роль</label>
                  <select id="cm-role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className={`${field} appearance-none`}>
                    {ROLES.map((r) => (
                      <option key={r} value={r} className="bg-wy-surface">{r}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="cm-phone" className={label}>Телефон или Telegram</label>
                <input id="cm-phone" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+998 90 000-00-00 или @username" autoComplete="tel" className={field} />
              </div>

              <button type="submit" className="wy-btn-primary !mt-7 w-full">
                Забронировать слот
              </button>
              <p className="text-center text-[12px] text-wy-subtle">0% комиссии на 3 месяца для пилотных заведений</p>
            </form>
          </div>
        ) : (
          <div className="relative py-6 text-center">
            <div className="pointer-events-none absolute left-1/2 top-0 size-48 -translate-x-1/2 rounded-full bg-wy-teal opacity-30 blur-[60px]" />
            <span className="relative mx-auto flex size-16 items-center justify-center rounded-full border border-wy-ok/40 text-wy-ok animate-in zoom-in duration-500">
              <Check className="size-7" />
            </span>
            <h3 id="contact-title" className="relative mt-6 text-[26px] font-extrabold tracking-[-0.03em] text-wy-cream">
              Заявка принята
            </h3>
            <p className="relative mx-auto mt-3 max-w-[340px] text-[15px] leading-relaxed text-wy-muted">
              <span className="font-semibold text-wy-cream">{form.venue || "Ваше заведение"}</span> в списке
              пилотных участников. Скоро свяжемся по телефону или в Telegram.
            </p>
            <button onClick={close} className="wy-btn-ghost relative mt-8">
              Закрыть
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
