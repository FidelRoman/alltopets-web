import Image from "next/image";
import { BIZ, WA_URL } from "@/lib/info";
import { Hero, ParallaxImage } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const services = [
  { img: "servicio-consulta", alt: "Veterinario auscultando a un gato", title: "Consulta veterinaria", text: "Revisión general y orientación para el cuidado y la salud de tu mascota." },
  { img: "servicio-vacunacion", alt: "Veterinario aplicando una vacuna a un perro", title: "Vacunación", text: "Esquemas de vacunación para perros y gatos. Consulta cuál corresponde a tu mascota." },
  { img: "servicio-desparasitacion", alt: "Gato blanco durante una revisión veterinaria", title: "Desparasitación", text: "Prevención y control de parásitos internos y externos." },
  { img: "servicio-grooming", alt: "Perro durante su baño en una peluquería canina", title: "Baño y grooming", text: "Higiene y cuidado del pelaje para que tu mascota luzca y se sienta bien." },
  { img: "servicio-cirugia", alt: "Gato con vendaje después de un procedimiento", title: "Cirugías", text: "Procedimientos quirúrgicos. Escríbenos para evaluar el caso de tu mascota." },
  { img: "servicio-laboratorio", alt: "Insumos médicos y resultados de análisis veterinarios", title: "Laboratorio y diagnóstico", text: "Apoyo diagnóstico para entender mejor la salud de tu mascota." },
];

const reasons = [
  { n: "01", title: "Trato cercano", text: "Atención pensada para que tú y tu mascota se sientan tranquilos." },
  { n: "02", title: "Explicaciones claras", text: "Te contamos qué necesita tu mascota y resolvemos tus dudas." },
  { n: "03", title: "Fácil de encontrar", text: "Ubicados en Jr. Ignacio Álvarez Thomas, en Breña." },
  { n: "04", title: "Cita por WhatsApp", text: "Escríbenos desde tu celular y agenda sin complicaciones." },
];

function Stars() {
  return <span aria-label="4.6 de 5 estrellas" className="tracking-[0.2em] text-amber">★★★★★</span>;
}

export default function Home() {
  return (
    <>
      <header className="absolute inset-x-0 top-0 z-30">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5" aria-label="Principal">
          <a href="#inicio" className="font-display text-2xl font-semibold tracking-tight text-white">Alltopets</a>
          <div className="hidden items-center gap-8 text-sm font-semibold text-white/90 md:flex">
            <a href="#servicios" className="hover:text-white">Servicios</a>
            <a href="#nosotros" className="hover:text-white">Nosotros</a>
            <a href="#resenas" className="hover:text-white">Reseñas</a>
            <a href="#ubicacion" className="hover:text-white">Ubicación</a>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="rounded-full bg-white px-5 py-2 text-ink transition hover:bg-amber">Escríbenos</a>
          </div>
        </nav>
      </header>

      <main>
        <Hero />

        {/* Franja de datos */}
        <section aria-label="Datos" className="bg-ink text-white">
          <dl className="mx-auto grid max-w-6xl grid-cols-3 divide-x divide-white/15 px-2 py-6 text-center">
            <div className="px-2"><dt className="text-xs uppercase tracking-wider text-white/60">Google</dt><dd className="mt-1 font-display text-2xl font-semibold sm:text-3xl">{BIZ.rating} ★</dd></div>
            <div className="px-2"><dt className="text-xs uppercase tracking-wider text-white/60">Reseñas</dt><dd className="mt-1 font-display text-2xl font-semibold sm:text-3xl">{BIZ.reviews}</dd></div>
            <div className="px-2"><dt className="text-xs uppercase tracking-wider text-white/60">Ubicación</dt><dd className="mt-1 font-display text-2xl font-semibold sm:text-3xl">Breña</dd></div>
          </dl>
        </section>

        {/* Servicios */}
        <section id="servicios" className="mx-auto max-w-6xl px-5 py-24">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal">Servicios</p>
            <h2 className="mt-3 max-w-2xl font-display text-4xl font-semibold leading-tight sm:text-5xl">Todo lo que tu mascota necesita, en un solo lugar</h2>
            <p className="mt-4 max-w-2xl text-lg text-ink/75">Atención veterinaria para perros, gatos y otras mascotas. Consúltanos por WhatsApp para saber qué servicio necesita la tuya.</p>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.1}>
                <article className="group h-full overflow-hidden rounded-3xl bg-white shadow-[0_20px_50px_-30px_rgba(15,42,39,0.45)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-28px_rgba(15,118,110,0.55)]">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={`/images/${s.img}.webp`} alt={s.alt} fill sizes="(min-width:1024px) 360px, (min-width:640px) 45vw, 92vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-2xl font-semibold">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink/75">{s.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-sm text-ink/60">Los servicios disponibles y sus costos se confirman directamente con la clínica.</p>
        </section>

        {/* Por qué elegirnos */}
        <section id="nosotros" className="bg-white py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <ParallaxImage src="/images/nosotros.webp" alt="Perro golden retriever sonriendo junto a su dueña" sizes="(min-width:1024px) 520px, 92vw" className="aspect-[4/5] rounded-[2rem] shadow-[0_40px_80px_-40px_rgba(15,42,39,0.6)]" />
            </Reveal>
            <div>
              <Reveal>
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal">Nosotros</p>
                <h2 className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl">¿Por qué elegirnos?</h2>
              </Reveal>
              <ul className="mt-10 space-y-7">
                {reasons.map((r, i) => (
                  <Reveal key={r.n} delay={i * 0.1}>
                    <li className="flex gap-5">
                      <span className="font-display text-3xl font-semibold text-amber">{r.n}</span>
                      <div>
                        <h3 className="text-xl font-bold">{r.title}</h3>
                        <p className="mt-1 text-ink/75">{r.text}</p>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Reseñas */}
        <section id="resenas" className="mx-auto max-w-6xl px-5 py-24">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-14 text-center text-white sm:px-12">
              <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-teal/40 blur-3xl" />
              <p className="relative text-sm font-bold uppercase tracking-[0.2em] text-amber">Reseñas en Google</p>
              <p className="relative mt-4 font-display text-7xl font-semibold sm:text-8xl">{BIZ.rating}</p>
              <p className="relative mt-2 text-3xl"><Stars /></p>
              <p className="relative mt-3 text-xl font-semibold">{BIZ.reviews} reseñas</p>
              <p className="relative mx-auto mt-2 max-w-md text-white/75">Mira lo que opinan otros dueños de mascotas directamente en Google Maps.</p>
              <a href={BIZ.maps} target="_blank" rel="noopener noreferrer" className="relative mt-8 inline-block rounded-full bg-white px-8 py-4 font-bold text-ink transition hover:bg-amber">
                Ver reseñas en Google →
              </a>
            </div>
          </Reveal>
        </section>

        {/* Ubicación */}
        <section id="ubicacion" className="mx-auto max-w-6xl px-5 pb-24">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal">Ubicación</p>
            <h2 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">Visítanos en Breña</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 lg:grid-cols-5">
            <Reveal className="lg:col-span-2">
              <div className="h-full rounded-3xl bg-white p-7 shadow-[0_20px_50px_-30px_rgba(15,42,39,0.45)]">
                <dl className="space-y-6">
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-teal">Dirección</dt>
                    <dd className="mt-1 text-lg">{BIZ.street}<br />{BIZ.locality}, {BIZ.city}, Perú</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-teal">Teléfono / WhatsApp</dt>
                    <dd className="mt-1 text-lg"><a className="font-bold underline-offset-4 hover:underline" href={`tel:${BIZ.phoneTel}`}>{BIZ.phoneDisplay}</a></dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-teal">Horario</dt>
                    <dd className="mt-1 text-lg">Consúltanos por WhatsApp</dd>
                  </div>
                </dl>
                <a href={BIZ.maps} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block rounded-full bg-teal px-6 py-3 font-bold text-white transition hover:bg-ink">
                  Cómo llegar
                </a>
              </div>
            </Reveal>
            <Reveal className="lg:col-span-3" delay={0.1}>
              <iframe
                title="Mapa de Veterinaria Alltopets"
                src={BIZ.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-80 w-full rounded-3xl border-0 shadow-[0_20px_50px_-30px_rgba(15,42,39,0.45)] lg:h-full lg:min-h-96"
              />
            </Reveal>
          </div>
        </section>

        {/* CTA final */}
        <section id="contacto" className="relative isolate overflow-hidden px-5 py-28 text-center text-white">
          <Image src="/images/cta.webp" alt="" fill sizes="100vw" className="-z-20 object-cover object-[50%_30%]" />
          <div className="absolute inset-0 -z-10 bg-ink/75" />
          <Reveal>
            <h2 className="mx-auto max-w-2xl font-display text-4xl font-semibold leading-tight sm:text-6xl">¿Listo para agendar una cita para tu mascota?</h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-white/85">Escríbenos por WhatsApp y cuéntanos qué necesita.</p>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#25D366] px-8 py-4 text-lg font-bold text-ink shadow-[0_18px_40px_-10px_rgba(37,211,102,0.8)] transition hover:-translate-y-0.5 hover:bg-[#3ee27e]">
              <WhatsAppIcon className="h-7 w-7" />
              Escribir por WhatsApp
            </a>
            <p className="mt-5 font-semibold">{BIZ.phoneDisplay}</p>
          </Reveal>
        </section>
      </main>

      <footer className="bg-ink px-5 pb-28 pt-12 text-center text-sm text-white/70">
        <p className="font-display text-2xl text-white">{BIZ.name}</p>
        <p className="mt-2">{BIZ.street}, {BIZ.locality}, {BIZ.city} · {BIZ.phoneDisplay}</p>
        <p className="mt-6 text-xs text-white/60">
          Sitio de demostración · Fotos:{" "}
          <a href="https://www.pexels.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">Pexels</a>
          {" "}(<a href="https://github.com/FidelRoman/alltopets-web/blob/main/CREDITS.md" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">créditos</a>) · Diseñado por{" "}
          <a href="https://bitanalitica.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">Bitanalitica.com</a>
        </p>
      </footer>

      <WhatsAppFab />
    </>
  );
}
