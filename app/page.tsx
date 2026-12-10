import { BIZ, WA_URL } from "@/lib/info";
import { Hero3D } from "@/components/Hero3D";
import { Reveal } from "@/components/Reveal";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const services = [
  { icon: "🩺", title: "Consulta veterinaria", text: "Revisión general y orientación para el cuidado y la salud de tu mascota." },
  { icon: "💉", title: "Vacunación", text: "Esquemas de vacunación para perros y gatos. Consulta cuál corresponde a tu mascota." },
  { icon: "🪱", title: "Desparasitación", text: "Prevención y control de parásitos internos y externos." },
  { icon: "🛁", title: "Baño y grooming", text: "Higiene y cuidado del pelaje para que tu mascota luzca y se sienta bien." },
  { icon: "🏥", title: "Cirugías", text: "Procedimientos quirúrgicos. Escríbenos para evaluar el caso de tu mascota." },
  { icon: "🔬", title: "Laboratorio y diagnóstico", text: "Apoyo diagnóstico para entender mejor la salud de tu mascota." },
];

const reasons = [
  { icon: "💚", title: "Trato cercano", text: "Atención pensada para que tú y tu mascota se sientan tranquilos." },
  { icon: "📍", title: "En el corazón de Breña", text: "Ubicados en Jr. Ignacio Álvarez Thomas, fáciles de encontrar." },
  { icon: "💬", title: "Escríbenos por WhatsApp", text: "Resuelve dudas y agenda tu cita desde tu celular, sin complicaciones." },
  { icon: "⭐", title: "Respaldados por vecinos", text: "Una calificación de 4.6★ en Google según 211 reseñas." },
];

function WaButton({ label = "Agendar por WhatsApp", big = false }: { label?: string; big?: boolean }) {
  return (
    <a
      href={WA_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-3 rounded-full bg-[#25D366] font-display font-semibold text-white shadow-[0_14px_36px_-8px_rgba(37,211,102,0.7)] transition hover:-translate-y-0.5 hover:bg-[#1fbd5a] active:translate-y-0 ${big ? "w-full whitespace-nowrap px-6 py-4 text-lg sm:w-auto sm:px-8 sm:py-5 sm:text-xl" : "px-6 py-3.5 text-lg"}`}
    >
      <WhatsAppIcon className="h-7 w-7" />
      {label}
    </a>
  );
}

export default function Home() {
  return (
    <>
      <header className="absolute inset-x-0 top-0 z-30">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4" aria-label="Principal">
          <a href="#inicio" className="font-display text-xl font-semibold text-white">🐾 Alltopets</a>
          <div className="hidden gap-7 text-sm font-bold text-white/90 md:flex">
            <a href="#servicios" className="hover:text-white">Servicios</a>
            <a href="#nosotros" className="hover:text-white">Nosotros</a>
            <a href="#resenas" className="hover:text-white">Reseñas</a>
            <a href="#ubicacion" className="hover:text-white">Ubicación</a>
          </div>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section id="inicio" className="relative overflow-hidden bg-gradient-to-br from-teal via-[#0b7f75] to-[#115e59] pb-10 pt-20 text-white md:pb-0 md:pt-0">
          <div className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="mx-auto grid min-h-[calc(100dvh-2rem)] max-w-6xl items-center gap-2 px-5 md:grid-cols-2 md:gap-8">
            <div className="order-2 md:order-1">
              <p className="mb-3 inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-bold backdrop-blur">
                📍 Breña, Lima · ★ {BIZ.rating} en Google
              </p>
              <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                Cuidamos a tu mascota <span className="text-[#ffb26b]">como de la familia</span>
              </h1>
              <p className="mt-4 max-w-lg text-lg text-white/90">
                Veterinaria Alltopets: consultas, vacunación, grooming y más. Escríbenos y agenda una cita para tu peludito.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <WaButton big label="Escríbenos por WhatsApp" />
                <a href={`tel:${BIZ.phoneTel}`} className="whitespace-nowrap text-center font-bold underline-offset-4 hover:underline">
                  o llama al {BIZ.phoneDisplay}
                </a>
              </div>
            </div>
            <div className="relative order-1 h-[32vh] min-h-[230px] md:order-2 md:h-[75vh]">
              <Hero3D />
            </div>
          </div>
          <svg className="absolute inset-x-0 bottom-0 hidden h-12 w-full text-cream md:block" viewBox="0 0 1440 48" preserveAspectRatio="none" aria-hidden="true">
            <path fill="currentColor" d="M0 48V24c240 30 480 30 720 6s480-24 720 0v18z" />
          </svg>
        </section>

        {/* SERVICIOS */}
        <section id="servicios" className="mx-auto max-w-6xl px-5 py-20">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">Nuestros servicios</h2>
            <p className="mt-3 max-w-2xl text-lg text-ink/75">
              Atención veterinaria para perros, gatos y otras mascotas. Consúltanos por WhatsApp para saber qué servicio necesita la tuya.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.08}>
                <article className="h-full rounded-3xl bg-white p-6 shadow-[0_10px_40px_-18px_rgba(18,51,47,0.35)] transition hover:-translate-y-1.5 hover:shadow-[0_18px_44px_-16px_rgba(13,148,136,0.5)]">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange/15 text-3xl" aria-hidden="true">{s.icon}</div>
                  <h3 className="font-display text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-ink/75">{s.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-sm text-ink/60">Los servicios disponibles y sus costos se confirman directamente con la clínica.</p>
        </section>

        {/* POR QUÉ */}
        <section id="nosotros" className="bg-white py-20">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal>
              <h2 className="font-display text-3xl font-semibold sm:text-4xl">¿Por qué elegir Alltopets?</h2>
            </Reveal>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {reasons.map((r, i) => (
                <Reveal key={r.title} delay={i * 0.08}>
                  <div className="h-full rounded-3xl border-2 border-teal/15 p-6">
                    <div className="text-4xl" aria-hidden="true">{r.icon}</div>
                    <h3 className="mt-3 font-display text-xl font-semibold">{r.title}</h3>
                    <p className="mt-2 text-ink/75">{r.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* RESEÑAS */}
        <section id="resenas" className="mx-auto max-w-6xl px-5 py-20">
          <Reveal>
            <div className="rounded-[2rem] bg-gradient-to-br from-orange to-[#ff6b6b] p-8 text-center text-white sm:p-12">
              <p className="font-display text-7xl font-semibold sm:text-8xl">{BIZ.rating}</p>
              <p className="mt-1 text-4xl tracking-widest text-yellow-200" aria-label="4.6 de 5 estrellas">★★★★★</p>
              <p className="mt-3 text-xl font-bold">{BIZ.reviews} reseñas en Google</p>
              <p className="mx-auto mt-2 max-w-md text-white/90">Mira lo que opinan otros dueños de mascotas directamente en Google Maps.</p>
              <a
                href={BIZ.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block rounded-full bg-white px-7 py-3.5 font-display text-lg font-semibold text-ink transition hover:scale-105"
              >
                Ver reseñas en Google Maps →
              </a>
            </div>
          </Reveal>
        </section>

        {/* UBICACIÓN */}
        <section id="ubicacion" className="mx-auto max-w-6xl px-5 pb-20">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">Visítanos en Breña</h2>
          </Reveal>
          <div className="mt-8 grid gap-6 lg:grid-cols-5">
            <Reveal className="lg:col-span-2">
              <div className="h-full rounded-3xl bg-white p-6 shadow-[0_10px_40px_-18px_rgba(18,51,47,0.35)]">
                <dl className="space-y-5">
                  <div>
                    <dt className="text-sm font-bold uppercase tracking-wide text-teal">Dirección</dt>
                    <dd className="mt-1 text-lg">{BIZ.street}<br />{BIZ.locality}, {BIZ.city}, Perú</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-bold uppercase tracking-wide text-teal">Teléfono / WhatsApp</dt>
                    <dd className="mt-1 text-lg"><a className="font-bold underline-offset-4 hover:underline" href={`tel:${BIZ.phoneTel}`}>{BIZ.phoneDisplay}</a></dd>
                  </div>
                  <div>
                    <dt className="text-sm font-bold uppercase tracking-wide text-teal">Horario</dt>
                    <dd className="mt-1 text-lg">Consúltanos por WhatsApp</dd>
                  </div>
                </dl>
                <a
                  href={BIZ.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-block rounded-full border-2 border-teal px-5 py-2.5 font-bold text-teal transition hover:bg-teal hover:text-white"
                >
                  Cómo llegar (Google Maps)
                </a>
              </div>
            </Reveal>
            <Reveal className="lg:col-span-3" delay={0.1}>
              <iframe
                title="Mapa de Veterinaria Alltopets"
                src={BIZ.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-80 w-full rounded-3xl border-0 shadow-[0_10px_40px_-18px_rgba(18,51,47,0.35)] lg:h-full lg:min-h-96"
              />
            </Reveal>
          </div>
        </section>

        {/* CTA */}
        <section id="contacto" className="bg-gradient-to-br from-teal to-[#115e59] px-5 py-20 text-center text-white">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold sm:text-5xl">¿Listo para agendar una cita?</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/90">Escríbenos por WhatsApp y cuéntanos qué necesita tu mascota.</p>
            <div className="mt-8"><WaButton big label="Escribir por WhatsApp" /></div>
            <p className="mt-4 font-bold">{BIZ.phoneDisplay}</p>
          </Reveal>
        </section>
      </main>

      <footer className="bg-ink px-5 pb-28 pt-10 text-center text-sm text-white/70">
        <p className="font-display text-lg text-white">🐾 {BIZ.name}</p>
        <p className="mt-1">{BIZ.street}, {BIZ.locality}, {BIZ.city} · {BIZ.phoneDisplay}</p>
        <p className="mt-5 text-xs text-white/50">
          Sitio de demostración. Diseñado por{" "}
          <a href="https://bitanalitica.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">Bitanalitica.com</a>
        </p>
      </footer>

      <WhatsAppFab />
    </>
  );
}
