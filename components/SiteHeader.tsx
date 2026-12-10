"use client";
import { useEffect, useState } from "react";
import { WA_URL } from "@/lib/info";
import { WhatsAppIcon } from "./WhatsAppIcon";

const links = [
  { href: "#servicios", label: "Servicios" },
  { href: "#perros-y-gatos", label: "Perros y gatos" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#resenas", label: "Reseñas" },
  { href: "#ubicacion", label: "Ubicación" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
        solid ? "bg-ink/80 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl backdrop-saturate-150" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 lg:h-20">
        <a href="#inicio" className="flex min-h-11 items-center gap-2 font-display text-2xl font-semibold tracking-tight text-white">
          <svg viewBox="0 0 32 32" className="h-7 w-7 text-amber" aria-hidden="true" fill="currentColor">
            <ellipse cx="16" cy="21" rx="7" ry="5.5" />
            <ellipse cx="7.5" cy="13.5" rx="2.6" ry="3.4" />
            <ellipse cx="12.8" cy="8.5" rx="2.6" ry="3.6" />
            <ellipse cx="19.2" cy="8.5" rx="2.6" ry="3.6" />
            <ellipse cx="24.5" cy="13.5" rx="2.6" ry="3.4" />
          </svg>
          Alltopets
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="nav-link rounded-full px-3.5 py-2.5 text-sm font-semibold text-white/85 transition hover:text-white">
              {l.label}
            </a>
          ))}
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-wa px-5 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-8px_rgba(37,211,102,0.8)]"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Agendar cita
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white lg:hidden"
        >
          <span className={`absolute h-0.5 w-5 bg-current transition duration-300 ${open ? "rotate-45" : "-translate-y-1.5"}`} />
          <span className={`absolute h-0.5 w-5 bg-current transition duration-300 ${open ? "opacity-0" : ""}`} />
          <span className={`absolute h-0.5 w-5 bg-current transition duration-300 ${open ? "-rotate-45" : "translate-y-1.5"}`} />
        </button>
      </div>

      <div
        id="menu-movil"
        hidden={!open}
        className="border-t border-white/10 bg-ink/95 px-5 pb-6 pt-2 backdrop-blur-xl lg:hidden"
      >
        <nav aria-label="Menú móvil">
          <ul className="divide-y divide-white/10">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center justify-between py-3 font-display text-xl text-white">
                  {l.label}
                  <span aria-hidden="true" className="text-amber">→</span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-5 flex min-h-13 items-center justify-center gap-3 rounded-full bg-wa py-3.5 text-lg font-bold text-ink"
          >
            <WhatsAppIcon className="h-6 w-6" />
            Agendar por WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
