"use client";
import Image, { getImageProps } from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { BIZ, WA_URL } from "@/lib/info";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-12%"]);

  const common = { alt: "", fill: true, priority: true, quality: 75 } as const;
  const { props: desktop } = getImageProps({ ...common, src: "/images/hero.webp", sizes: "100vw" });
  const { props: mobile } = getImageProps({ ...common, src: "/images/hero-mobile.webp", sizes: "100vw" });
  const { fill: _f, ...mobileRest } = mobile;
  void _f;

  const item = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section ref={ref} id="inicio" className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink text-white md:items-center">
      <motion.div style={{ y }} className="absolute inset-x-0 top-0 -z-20 h-[66%] md:-top-[6%] md:h-[112%]">
        <picture>
          <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes="100vw" />
          <img
            {...mobileRest}
            alt="Veterinario revisando a un perro pomerania"
            className="absolute inset-0 h-full w-full object-cover object-[40%_0%]"
          />
        </picture>
      </motion.div>
      {/* overlays */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink from-38% via-ink/55 via-55% to-ink/5 md:bg-gradient-to-r md:from-ink md:from-0% md:via-ink/70 md:via-45% md:to-transparent" />
      <div className="absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-ink/60 to-transparent" />

      <motion.div style={{ y: textY }} className="mx-auto w-full max-w-6xl px-5 pb-14 pt-32 md:py-32">
        <div className="max-w-xl">
          <motion.p {...item(0)} className="mb-5 hidden items-center gap-2 sm:inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-semibold backdrop-blur">
            <span className="text-amber">★</span> {BIZ.rating} en Google · {BIZ.reviews} reseñas
          </motion.p>
          <motion.h1 {...item(1)} className="font-display text-[2.35rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            Cuidado veterinario <span className="italic text-amber">con cariño</span> para tu mascota
          </motion.h1>
          <motion.p {...item(2)} className="mt-5 max-w-md text-lg leading-relaxed text-white/85">
            Consultas, vacunación, grooming y más en el corazón de Breña, Lima. Escríbenos y agenda una cita.
          </motion.p>
          <motion.div {...item(3)} className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-full bg-[#25D366] px-7 py-4 text-lg font-bold text-ink shadow-[0_18px_40px_-10px_rgba(37,211,102,0.8)] transition hover:-translate-y-0.5 hover:bg-[#3ee27e]"
            >
              <WhatsAppIcon className="h-7 w-7" />
              Agendar por WhatsApp
            </a>
            <a href={`tel:${BIZ.phoneTel}`} className="whitespace-nowrap text-center font-semibold text-white/90 underline-offset-4 hover:underline">
              o llama al {BIZ.phoneDisplay}
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

export function ParallaxImage({
  src,
  alt,
  className = "",
  sizes,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-7%", "7%"]);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="absolute inset-x-0 -top-[9%] h-[118%]">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      </motion.div>
    </div>
  );
}
