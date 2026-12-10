"use client";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { WA_URL } from "@/lib/info";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function WhatsAppFab() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.75);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.a
          exit={{ scale: 0, opacity: 0 }}
          href={WA_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escríbenos por WhatsApp"
          initial={reduce ? false : { scale: 0, opacity: 0 }}
          key="wa-fab"
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3.5 font-bold text-ink shadow-[0_10px_30px_-5px_rgba(37,211,102,0.65)] sm:bottom-6 sm:right-6 sm:px-6"
        >
          <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/40 motion-reduce:hidden" />
          <WhatsAppIcon className="h-7 w-7" />
          <span className="text-sm sm:text-base">Escríbenos</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
