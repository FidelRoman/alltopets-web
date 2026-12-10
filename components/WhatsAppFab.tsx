"use client";
import { useEffect, useState } from "react";
import { WA_URL } from "@/lib/info";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function WhatsAppFab() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.75);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <a
      href={WA_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={`fab fixed bottom-4 right-4 z-40 flex min-h-14 items-center gap-2 rounded-full bg-wa px-5 font-bold text-ink shadow-[0_14px_34px_-8px_rgba(37,211,102,0.75)] transition-[opacity,transform] duration-500 hover:scale-105 active:scale-95 sm:bottom-6 sm:right-6 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <span aria-hidden="true" className="absolute inset-0 -z-10 rounded-full bg-wa/50 motion-safe:animate-[ping_2.4s_cubic-bezier(0,0,0.2,1)_infinite]" />
      <WhatsAppIcon className="h-7 w-7" />
      <span className="text-[0.95rem]">Escríbenos</span>
    </a>
  );
}
