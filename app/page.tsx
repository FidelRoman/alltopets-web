import Image, { getImageProps } from "next/image";
import { BIZ, WA_URL, waLink } from "@/lib/info";
import { Counter } from "@/components/Counter";
import { MaskReveal, Reveal } from "@/components/Reveal";
import { SiteHeader } from "@/components/SiteHeader";
import { TiltCard } from "@/components/TiltCard";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const services = [
  { img: "servicio-consulta", alt: "Veterinario auscultando con estetoscopio a un gato sobre la camilla", title: "Consulta veterinaria", text: "Revisión general y orientación para el cuidado y la salud de tu mascota.", msg: "Hola Alltopets, quisiera agendar una consulta para mi mascota" },
  { img: "servicio-vacunacion", alt: "Veterinaria aplicando una vacuna a un perro mestizo", title: "Vacunación", text: "Esquemas de vacunación para perros y gatos. Consulta cuál corresponde a tu mascota.", msg: "Hola Alltopets, quisiera información sobre vacunación para mi mascota" },
  { img: "servicio-desparasitacion-perro", alt: "Veterinario con estetoscopio sosteniendo a un perro pomerania", title: "Desparasitación", text: "Prevención y control de parásitos internos y externos.", msg: "Hola Alltopets, quisiera información sobre desparasitación para mi mascota" },
  { img: "servicio-grooming", alt: "Groomer bañando a un perro pequeño en una tina de peluquería canina", title: "Baño y grooming", text: "Higiene y cuidado del pelaje para que tu mascota luzca y se sienta bien.", msg: "Hola Alltopets, quisiera agendar baño y grooming para mi mascota" },
  { img: "servicio-cirugia", alt: "Manos con guantes vendando la pata de un gato tras un procedimiento", title: "Cirugías", text: "Procedimientos quirúrgicos. Escríbenos para evaluar el caso de tu mascota.", msg: "Hola Alltopets, quisiera consultar sobre una cirugía para mi mascota" },
  { img: "servicio-laboratorio", alt: "Insumos médicos y hoja de resultados de análisis clínicos", title: "Laboratorio y diagnóstico", text: "Apoyo diagnóstico para entender mejor la salud de tu mascota.", msg: "Hola Alltopets, quisiera información sobre análisis de laboratorio para mi mascota" },
];

const reasons = [
  { n: "01", title: "Trato cercano", text: "Atención pensada para que tú y tu mascota se sientan tranquilos." },
  { n: "02", title: "Explicaciones claras", text: "Te contamos qué necesita tu mascota y resolvemos tus dudas." },
  { n: "03", title: "Perros y gatos", text: "Recibimos a perros, gatos y otras mascotas de la familia." },
  { n: "04", title: "Cita por WhatsApp", text: "Escríbenos desde tu celular y agenda sin complicaciones." },
];

const marquee = ["Consultas", "Vacunación", "Desparasitación", "Baño y grooming", "Cirugías", "Laboratorio", "Perros", "Gatos"];

function Paw({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="currentColor">
      <ellipse cx="16" cy="21" rx="7" ry="5.5" />
      <ellipse cx="7.5" cy="13.5" rx="2.6" ry="3.4" />
      <ellipse cx="12.8" cy="8.5" rx="2.6" ry="3.6" />
      <ellipse cx="19.2" cy="8.5" rx="2.6" ry="3.6" />
      <ellipse cx="24.5" cy="13.5" rx="2.6" ry="3.4" />
    </svg>
  );
}

function WaButton({ href = WA_URL, children, className = "" }: { href?: string; children: React.ReactNode; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-wa px-7 text-lg font-bold text-ink shadow-[0_18px_40px_-12px_rgba(37,211,102,0.75)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_50px_-12px_rgba(37,211,102,0.9)] active:translate-y-0 ${className}`}
    >
      <WhatsAppIcon className="h-6 w-6 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
      {children}
    </a>
  );
}

function Hero() {
  const common = { alt: "Mascota recibiendo atención en una consulta veterinaria", fill: true, priority: true, quality: 75 } as const;
  const { props: desktop } = getImageProps({ ...common, src: "/images/hero.webp", sizes: "100vw" });
  const { props: mobile } = getImageProps({ ...common, src: "/images/hero-movil-gato.webp", sizes: "100vw" });
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { fill, style, ...img } = mobile;

  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink text-white lg:items-center">
      <div className="hero-parallax absolute inset-x-0 top-0 -z-20 h-[64%] lg:h-full">
        <picture>
          <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes="100vw" />
          <img {...img} alt={common.alt} fetchPriority="high" className="hero-zoom absolute inset-0 h-full w-full object-cover object-[50%_0%] md:object-[60%_30%] lg:object-center" />
        </picture>
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,var(--ink)_40%,rgb(13_37_34/0.6)_58%,rgb(13_37_34/0.1)_85%)] lg:bg-[linear-gradient(90deg,var(--ink)_0%,rgb(13_37_34/0.88)_35%,rgb(13_37_34/0.35)_65%,rgb(13_37_34/0.05)_100%)]" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-ink/70 to-transparent" />

      <div className="mx-auto w-full max-w-6xl px-5 pb-12 pt-28 lg:py-36">
        <div className="max-w-[36rem] lg:max-w-[42rem]">
          <p className="rise-solid mb-6 hidden items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-md sm:inline-flex" style={{ animationDelay: "0.1s" }}>
            <span className="text-amber" aria-hidden="true">★</span> {BIZ.rating} en Google · {BIZ.reviews} reseñas
          </p>
          <h1 id="hero-title" className="font-display text-[2.5rem] font-semibold leading-[1.02] tracking-[-0.02em] sm:text-6xl lg:text-[4.4rem]">
            <span className="line"><span style={{ animationDelay: "0.15s" }}>Cuidado veterinario</span></span>
            <span className="line"><span style={{ animationDelay: "0.27s" }}><em className="font-medium text-amber">con cariño</em> para</span></span>
            <span className="line"><span style={{ animationDelay: "0.39s" }}>tu mascota</span></span>
          </h1>
          <p className="rise-solid mt-6 max-w-lg text-lg leading-relaxed text-white/90" style={{ animationDelay: "0.55s" }}>
            Perros, gatos y toda la familia peluda. Consultas, vacunación, grooming y más en el corazón de Breña, Lima.
          </p>
          <div className="rise-solid mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6" style={{ animationDelay: "0.7s" }}>
            <WaButton className="w-full sm:w-auto">Agendar por WhatsApp</WaButton>
            <a href={`tel:${BIZ.phoneTel}`} className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap font-semibold text-white underline-offset-4 hover:underline">
              o llama al {BIZ.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Composición flotante (escritorio) */}
      <div aria-hidden="true" className="rise pointer-events-none absolute bottom-12 right-8 hidden w-56 lg:block xl:right-[max(2rem,calc((100vw-72rem)/2))]" style={{ animationDelay: "0.9s" }}>
        <div className="overflow-hidden rounded-[1.75rem] border border-white/20 bg-white/10 p-2 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] backdrop-blur-md">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.35rem]">
            <Image src="/images/gato-retrato.webp" alt="" fill sizes="224px" className="object-cover" />
          </div>
          <p className="px-2 pb-1 pt-3 text-sm font-semibold text-white">Perros y gatos, bienvenidos <Paw className="ml-1 inline h-3.5 w-3.5 text-amber" /></p>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <a href="#contenido" className="sr-only z-[60] rounded-full bg-amber px-5 py-3 font-bold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Saltar al contenido
      </a>
      <SiteHeader />

      <main id="contenido">
        <Hero />

        {/* Datos con contador */}
        <section aria-label="Datos de la veterinaria" className="bg-ink text-white">
          <dl className="mx-auto grid max-w-6xl grid-cols-3 divide-x divide-white/15 px-2 py-8 text-center">
            <div className="px-2">
              <dt className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-white/70">Google</dt>
              <dd className="mt-1 font-display text-3xl font-semibold sm:text-4xl"><Counter value={BIZ.rating} decimals={1} /> <span className="text-amber" aria-hidden="true">★</span></dd>
            </div>
            <div className="px-2">
              <dt className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-white/70">Reseñas</dt>
              <dd className="mt-1 font-display text-3xl font-semibold sm:text-4xl"><Counter value={BIZ.reviews} /></dd>
            </div>
            <div className="px-2">
              <dt className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-white/70">Ubicación</dt>
              <dd className="mt-1 font-display text-3xl font-semibold sm:text-4xl">Breña</dd>
            </div>
          </dl>
        </section>

        {/* Marquee */}
        <div className="marquee overflow-hidden border-y border-ink/10 bg-sand py-5" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((k) => (
              <ul key={k} className="flex shrink-0 items-center">
                {marquee.map((w) => (
                  <li key={w} className="flex items-center gap-6 pr-6 font-display text-2xl italic text-ink/80 sm:text-3xl">
                    {w}
                    <Paw className="h-5 w-5 text-amber" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* Servicios */}
        <section id="servicios" aria-labelledby="servicios-title" className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end">
            <Reveal>
              <p className="eyebrow">Servicios</p>
              <h2 id="servicios-title" className="mt-4 font-display text-[2.4rem] font-semibold leading-[1.05] tracking-[-0.02em] sm:text-6xl">
                Todo lo que tu mascota necesita, <em className="font-medium text-teal">en un solo lugar</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-lg leading-relaxed text-ink/80 lg:pb-2">
                Atención veterinaria para perros, gatos y otras mascotas. Toca un servicio para escribirnos directo por WhatsApp.
              </p>
            </Reveal>
          </div>

          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={(i % 3) * 0.08} className="h-full">
                  <TiltCard className="group h-full rounded-[1.75rem] bg-white shadow-[0_1px_0_rgba(13,37,34,0.06),0_24px_50px_-30px_rgba(13,37,34,0.45)] hover:shadow-[0_1px_0_rgba(13,37,34,0.06),0_40px_70px_-30px_rgba(11,107,99,0.55)]">
                    <article className="flex h-full flex-col">
                      <div className="relative aspect-[4/3] overflow-hidden rounded-t-[1.75rem]">
                        <Image src={`/images/${s.img}.webp`} alt={s.alt} fill sizes="(min-width: 1152px) 357px, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw" className="object-cover transition duration-700 ease-out group-hover:scale-[1.06]" />
                        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-ink backdrop-blur">0{i + 1}</span>
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        <h3 className="font-display text-2xl font-semibold tracking-[-0.01em]">{s.title}</h3>
                        <p className="mt-2 flex-1 leading-relaxed text-ink/80">{s.text}</p>
                        <a
                          href={waLink(s.msg)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Consultar por WhatsApp: ${s.title}`}
                          className="mt-5 inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-ink/15 px-4 text-sm font-bold text-teal transition hover:border-teal hover:bg-teal hover:text-white"
                        >
                          Consultar <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                        </a>
                      </div>
                    </article>
                  </TiltCard>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-sm text-ink/75">Los servicios disponibles y sus costos se confirman directamente con la clínica.</p>
        </section>

        {/* Perros y gatos */}
        <section id="perros-y-gatos" aria-labelledby="pyg-title" className="relative overflow-hidden rounded-t-[2.5rem] bg-ink py-24 text-white sm:rounded-t-[4rem] sm:py-32">
          <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-teal/40 blur-[100px]" />
          <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 lg:grid-cols-2">
            <div className="relative order-2 pb-16 lg:order-1 lg:pb-0">
              <MaskReveal className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]">
                <Image src="/images/perros-y-gatos.webp" alt="Un gato atigrado y un yorkshire terrier sentados juntos sobre una manta" fill sizes="(min-width: 1024px) 560px, 92vw" className="object-cover" />
              </MaskReveal>
              <div className="float-up absolute -bottom-2 right-3 w-[42%] sm:right-6 lg:-right-8">
                <MaskReveal from="right" delay={0.25} className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border-4 border-ink shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]">
                  <Image src="/images/gato-ojos-verdes.webp" alt="Gato blanco con manchas y ojos verdes mirando a la cámara" fill sizes="(min-width: 1024px) 240px, 40vw" className="object-cover" />
                </MaskReveal>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <Reveal>
                <p className="eyebrow !text-amber">Perros y gatos</p>
                <h2 id="pyg-title" className="mt-4 font-display text-[2.4rem] font-semibold leading-[1.05] tracking-[-0.02em] sm:text-6xl">
                  Cada mascota es <em className="font-medium text-amber">única</em>
                </h2>
                <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/85">
                  Los gatos y los perros tienen necesidades distintas. Por eso escuchamos tu caso y te orientamos según la especie, la edad y el estilo de vida de tu mascota.
                </p>
                <ul className="mt-8 flex flex-wrap gap-3">
                  {["Gatos", "Perros", "Cachorros y gatitos", "Mascotas mayores"].map((t) => (
                    <li key={t} className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold text-white/90">{t}</li>
                  ))}
                </ul>
              </Reveal>
              <WaButton href={waLink("Hola Alltopets, quisiera agendar una cita para mi gato")} className="mt-10 w-full sm:w-auto">Agendar para mi gato</WaButton>
            </div>
          </div>
        </section>

        {/* Por qué elegirnos */}
        <section id="nosotros" aria-labelledby="nosotros-title" className="bg-cream py-24 sm:py-32">
          <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 lg:grid-cols-2 lg:gap-20">
            <div className="relative pb-14 pr-10 sm:pr-16">
              <MaskReveal from="left" className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] shadow-[0_40px_80px_-40px_rgba(13,37,34,0.6)]">
                <div className="parallax absolute inset-x-0 -top-[8%] h-[116%]">
                  <Image src="/images/nosotros.webp" alt="Golden retriever sonriente junto a su dueña" fill sizes="(min-width: 1024px) 480px, 85vw" className="object-cover" />
                </div>
              </MaskReveal>
              <div className="float-up absolute bottom-0 right-0 w-[44%]">
                <MaskReveal delay={0.2} className="relative aspect-square overflow-hidden rounded-[1.75rem] border-[6px] border-cream shadow-[0_30px_60px_-25px_rgba(13,37,34,0.6)]">
                  <Image src="/images/gato-atigrado.webp" alt="Gato atigrado de pelo largo con mirada atenta" fill sizes="(min-width: 1024px) 220px, 40vw" className="object-cover" />
                </MaskReveal>
              </div>
            </div>
            <div>
              <Reveal>
                <p className="eyebrow">Nosotros</p>
                <h2 id="nosotros-title" className="mt-4 font-display text-[2.4rem] font-semibold leading-[1.05] tracking-[-0.02em] sm:text-6xl">¿Por qué elegirnos?</h2>
              </Reveal>
              <ul className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
                {reasons.map((r, i) => (
                  <li key={r.n}>
                    <Reveal delay={i * 0.08} className="group flex gap-6 py-6">
                      <span className="font-display text-3xl font-medium italic text-teal transition-transform duration-500 group-hover:-translate-y-1">{r.n}</span>
                      <div>
                        <h3 className="text-xl font-bold">{r.title}</h3>
                        <p className="mt-1 leading-relaxed text-ink/80">{r.text}</p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Reseñas */}
        <section id="resenas" aria-labelledby="resenas-title" className="px-5 pb-24 sm:pb-32">
          <Reveal className="mx-auto max-w-6xl">
            <div className="relative overflow-hidden rounded-[2rem] bg-teal px-6 py-16 text-center text-white sm:px-12 sm:py-20">
              <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-amber/30 blur-3xl" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-ink/40 blur-3xl" />
              <h2 id="resenas-title" className="relative text-sm font-extrabold uppercase tracking-[0.22em] text-white">Reseñas en Google</h2>
              <p className="relative mt-4 font-display text-8xl font-semibold leading-none tracking-tight sm:text-9xl">
                <Counter value={BIZ.rating} decimals={1} />
              </p>
              <p className="relative mt-4 text-3xl tracking-[0.25em] text-amber" role="img" aria-label="4.6 de 5 estrellas">★★★★★</p>
              <p className="relative mt-3 text-xl font-semibold"><Counter value={BIZ.reviews} /> reseñas</p>
              <p className="relative mx-auto mt-3 max-w-md text-white/90">Mira lo que opinan otros dueños de mascotas directamente en Google Maps.</p>
              <a href={BIZ.maps} target="_blank" rel="noopener noreferrer" className="group relative mt-9 inline-flex min-h-13 items-center gap-2 rounded-full bg-white px-8 font-bold text-ink transition hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)]">
                Ver reseñas en Google <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
              </a>
            </div>
          </Reveal>
        </section>

        {/* Ubicación */}
        <section id="ubicacion" aria-labelledby="ubicacion-title" className="mx-auto max-w-6xl px-5 pb-24 sm:pb-32">
          <Reveal>
            <p className="eyebrow">Ubicación</p>
            <h2 id="ubicacion-title" className="mt-4 font-display text-[2.4rem] font-semibold leading-[1.05] tracking-[-0.02em] sm:text-6xl">Visítanos en Breña</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-5">
            <Reveal className="lg:col-span-2">
              <div className="flex h-full flex-col rounded-[1.75rem] bg-white p-8 shadow-[0_24px_50px_-30px_rgba(13,37,34,0.45)]">
                <dl className="space-y-6">
                  <div>
                    <dt className="text-xs font-extrabold uppercase tracking-[0.18em] text-teal">Dirección</dt>
                    <dd className="mt-1.5 text-lg">
                      <address className="not-italic">{BIZ.street}<br />{BIZ.locality}, {BIZ.city}, Perú</address>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-extrabold uppercase tracking-[0.18em] text-teal">Teléfono / WhatsApp</dt>
                    <dd className="mt-1.5 text-lg"><a className="inline-flex min-h-11 items-center font-bold underline-offset-4 hover:underline" href={`tel:${BIZ.phoneTel}`}>{BIZ.phoneDisplay}</a></dd>
                  </div>
                  <div>
                    <dt className="text-xs font-extrabold uppercase tracking-[0.18em] text-teal">Horario</dt>
                    <dd className="mt-1.5 text-lg">Consúltanos por WhatsApp</dd>
                  </div>
                </dl>
                <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-8">
                  <a href={BIZ.maps} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-teal px-6 font-bold text-white transition hover:bg-ink">
                    Cómo llegar <span aria-hidden="true">↗</span>
                  </a>
                  <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink/15 px-6 font-bold text-ink transition hover:border-ink">
                    <WhatsAppIcon className="h-5 w-5" /> WhatsApp
                  </a>
                </div>
              </div>
            </Reveal>
            <Reveal className="lg:col-span-3" delay={0.1}>
              <div className="h-80 overflow-hidden rounded-[1.75rem] bg-sand shadow-[0_24px_50px_-30px_rgba(13,37,34,0.45)] sm:h-96 lg:h-full lg:min-h-[26rem]">
                <iframe
                  title="Mapa de Google con la ubicación de Veterinaria Alltopets en Breña"
                  src={BIZ.mapsEmbed}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="h-full w-full border-0"
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* CTA final */}
        <section id="contacto" aria-labelledby="cta-title" className="relative isolate overflow-hidden px-5 py-28 text-center text-white sm:py-40">
          <div className="parallax absolute inset-x-0 -top-[8%] -z-20 h-[116%]">
            <Image src="/images/cta-gatito-perro.webp" alt="Un gatito tricolor y un perro de pelo blanco abrazados sobre una cama" fill sizes="100vw" className="object-cover object-[50%_40%]" />
          </div>
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/80" />
          <Reveal>
            <h2 id="cta-title" className="mx-auto max-w-3xl font-display text-[2.4rem] font-semibold leading-[1.05] tracking-[-0.02em] sm:text-6xl">
              ¿Listo para agendar una cita para <em className="font-medium text-amber">tu mascota</em>?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-white/90">Escríbenos por WhatsApp y cuéntanos qué necesita.</p>
          </Reveal>
          <WaButton className="mt-10">Escribir por WhatsApp</WaButton>
          <p className="mt-6"><a href={`tel:${BIZ.phoneTel}`} className="inline-flex min-h-11 items-center font-semibold underline-offset-4 hover:underline">{BIZ.phoneDisplay}</a></p>
        </section>
      </main>

      <footer className="bg-ink px-5 pb-28 pt-16 text-white/80">
        <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-3">
          <div>
            <p className="flex items-center gap-2 font-display text-2xl text-white"><Paw className="h-6 w-6 text-amber" /> Alltopets</p>
            <p className="mt-3 text-sm leading-relaxed">Veterinaria en Breña, Lima. Cuidado para perros, gatos y toda la familia peluda.</p>
          </div>
          <div className="text-sm">
            <h2 className="text-xs font-extrabold uppercase tracking-[0.18em] text-white">Contacto</h2>
            <address className="mt-3 not-italic leading-relaxed">{BIZ.street}<br />{BIZ.locality}, {BIZ.city}, Perú</address>
            <a href={`tel:${BIZ.phoneTel}`} className="mt-1 inline-flex min-h-11 items-center hover:text-white">{BIZ.phoneDisplay}</a>
          </div>
          <nav aria-label="Pie de página" className="text-sm">
            <h2 className="text-xs font-extrabold uppercase tracking-[0.18em] text-white">Secciones</h2>
            <ul className="mt-2 grid grid-cols-2 gap-x-4">
              {[["#servicios", "Servicios"], ["#perros-y-gatos", "Perros y gatos"], ["#nosotros", "Nosotros"], ["#resenas", "Reseñas"], ["#ubicacion", "Ubicación"], ["#contacto", "Contacto"]].map(([h, l]) => (
                <li key={h}><a href={h} className="inline-flex min-h-11 items-center hover:text-white">{l}</a></li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mx-auto mt-12 flex max-w-6xl flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Sitio de demostración · Fotos:{" "}
            <a href="https://www.pexels.com" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline hover:text-white">Pexels</a>{" "}
            (<a href="https://github.com/FidelRoman/alltopets-web/blob/main/CREDITS.md" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline hover:text-white">créditos</a>)
          </p>
          <p>
            Diseñado por{" "}
            <a href="https://bitanalitica.com" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline hover:text-white">Bitanalitica.com</a>
          </p>
        </div>
      </footer>

      <WhatsAppFab />
    </>
  );
}
