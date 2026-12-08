"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Droplets, Heart, ImageIcon, TreePine } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { galleryDrawings } from "@/data/gallery-drawings";
import sponsorData from "@/data/gallery-sponsors.json";

type Lang = "es" | "en";
type Sponsor = { name: string; artwork?: string };

const sponsors = sponsorData as Sponsor[];

const ui = {
  es: {
    badge: "Arte por el agua",
    title: "Tu donación siembra futuro",
    subtitle:
      "Apoya la reforestación en Santander, Colombia, y la construcción de un parque natural en la Provincia de Vélez para proteger el agua.",
    note: "Donaciones por Zelle / Bank of America. Sin Stripe, sin intermediarios.",
    languageLabel: "Idioma",
    zelleTitle: "Cómo donar",
    zelleText:
      "Envía tu transferencia por Zelle y completa el formulario para recibir tu carta de agradecimiento tipo diploma al instante.",
    amountLabel: "Destino de los fondos",
    amountText:
      "Reforestación en Santander, Colombia · Parque natural en la Provincia de Vélez · Protección de fuentes de agua y biodiversidad.",
    galleryTitle: "Elige una obra",
    galleryText:
      "41 dibujos originales de Yohan Ariza, cada uno con su técnica y su historia ambiental. Selecciona tu favorito y pulsa DONAR.",
    viewGallery: "Ver la galería",
    donate: "Donar ahora",
    stepsTitle: "De la obra al territorio",
    steps: [
      "Eliges el dibujo que más te conmueve.",
      "Donas por Zelle a (401) 436-2753 o yohan.ariza@outlook.com.",
      "Recibes tu diploma inmediato y, si lo autorizas, tu nombre se publica como patrocinador del parque.",
    ],
    sponsorTitle: "Patrocinadores del parque",
    sponsorText:
      "Con tu consentimiento, tu nombre quedará registrado entre los patrocinadores del futuro parque natural en la Provincia de Vélez.",
    sponsorsEmpty:
      "Aún no hay nombres publicados. Los donantes que autoricen aparecerán aquí después de la revisión del Instituto.",
  },
  en: {
    badge: "Art for Water",
    title: "Your donation plants the future",
    subtitle:
      "Support reforestation in Santander, Colombia, and the creation of a natural park in the Vélez Province to protect water.",
    note: "Donations via Zelle / Bank of America. No Stripe, no intermediaries.",
    languageLabel: "Language",
    zelleTitle: "How to donate",
    zelleText:
      "Send your transfer via Zelle and complete the form to receive your certificate of gratitude instantly.",
    amountLabel: "Where funds go",
    amountText:
      "Reforestation in Santander, Colombia · A natural park in the Vélez Province · Protection of water sources and biodiversity.",
    galleryTitle: "Choose an artwork",
    galleryText:
      "41 original drawings by Yohan Ariza, each with its medium and environmental story. Pick your favorite and click DONATE.",
    viewGallery: "View the gallery",
    donate: "Donate now",
    stepsTitle: "From artwork to land",
    steps: [
      "Choose the drawing that moves you most.",
      "Donate via Zelle to (401) 436-2753 or yohan.ariza@outlook.com.",
      "Receive your instant certificate and, if you agree, have your name listed as a park sponsor.",
    ],
    sponsorTitle: "Park sponsors",
    sponsorText:
      "With your consent, your name will be recorded among the sponsors of the future natural park in the Vélez Province.",
    sponsorsEmpty:
      "No names published yet. Donors who authorize it will appear here after Institute review.",
  },
};

function titleOf(art: (typeof galleryDrawings)[number], lang: Lang) {
  return lang === "es" ? art.titleEs : art.titleEn;
}

export default function DonationsPage() {
  const [lang, setLang] = useState<Lang>("es");
  const t = ui[lang];
  const featured = galleryDrawings.slice(0, 3);

  return (
    <>
      <Header />
      <main className="min-h-screen pt-20 md:pt-32">
        <section className="relative overflow-hidden bg-gradient-to-br from-emerald-600 via-emerald-500 to-teal-600 py-20 text-white sm:py-28">
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/5 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-amber-400/10 blur-3xl" />
          <div className="section-container relative text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-200">
              <Heart className="h-3.5 w-3.5" /> {t.badge}
            </span>
            <h1 className="mt-6 text-4xl font-extrabold sm:text-5xl">
              {t.title}
            </h1>
            <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-emerald-100">
              {t.subtitle}
            </p>
            <p className="mt-3 text-sm text-emerald-200">{t.note}</p>

            <div className="mt-6 flex justify-center">
              <div className="inline-flex rounded-xl bg-white/10 p-1 backdrop-blur-sm">
                {(["es", "en"] as Lang[]).map((code) => (
                  <button
                    key={code}
                    onClick={() => setLang(code)}
                    aria-pressed={lang === code}
                    className={`rounded-lg px-4 py-2 text-sm font-bold transition-colors ${
                      lang === code
                        ? "bg-amber-400 text-emerald-950"
                        : "text-white hover:bg-white/10"
                    }`}
                  >
                    {code === "es" ? "Español" : "English"}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="/gallery"
                className="btn-primary justify-center bg-amber-400 text-emerald-950 hover:bg-amber-300"
              >
                <ImageIcon className="h-5 w-5" /> {t.viewGallery}
              </a>
              <a
                href="/contact?service=Donations"
                className="btn-outline justify-center border-white/40 bg-white/10 text-white hover:border-white hover:bg-white hover:text-emerald-800"
              >
                <Heart className="h-5 w-5" /> {t.donate}
              </a>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="section-container">
            <div className="grid gap-6 lg:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8"
              >
                <div className="flex items-center gap-2 text-emerald-700">
                  <Droplets className="h-6 w-6" />
                  <h2 className="text-xl font-bold">{t.zelleTitle}</h2>
                </div>
                <p className="mt-3 leading-relaxed text-emerald-700">
                  {t.zelleText}
                </p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <a
                    href="tel:+14014362753"
                    className="rounded-xl bg-white p-4 font-bold text-slate-700 shadow-sm hover:text-emerald-700"
                  >
                    (401) 436-2753
                  </a>
                  <a
                    href="mailto:yohan.ariza@outlook.com"
                    className="break-all rounded-xl bg-white p-4 font-bold text-slate-700 shadow-sm hover:text-emerald-700"
                  >
                    yohan.ariza@outlook.com
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="rounded-2xl border border-amber-200 bg-amber-50 p-8"
              >
                <div className="flex items-center gap-2 text-amber-800">
                  <TreePine className="h-6 w-6" />
                  <h2 className="text-xl font-bold">{t.amountLabel}</h2>
                </div>
                <p className="mt-3 leading-relaxed text-amber-800">
                  {t.amountText}
                </p>
              </motion.div>
            </div>

            <div className="mt-20 text-center">
              <ImageIcon className="mx-auto h-8 w-8 text-emerald-500" />
              <h2 className="mt-4 text-3xl font-bold text-slate-800">
                {t.galleryTitle}
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-slate-500">
                {t.galleryText}
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {featured.map((art, index) => (
                <motion.a
                  key={art.id}
                  href="/gallery"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm card-shadow-hover"
                >
                  <div className="flex h-56 items-center justify-center bg-slate-50 p-4">
                    <img
                      src={`/gallery-drawings/${art.file}`}
                      alt={titleOf(art, lang)}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 p-5">
                    <p className="font-bold text-slate-800">
                      {titleOf(art, lang)}
                    </p>
                    <ArrowRight className="h-4 w-4 text-emerald-500" />
                  </div>
                </motion.a>
              ))}
            </div>

            <div className="mt-16 rounded-2xl bg-gradient-to-br from-emerald-50 to-emerald-100/50 p-8 text-center sm:p-12">
              <Heart className="mx-auto h-10 w-10 text-emerald-500" />
              <h3 className="mt-4 text-2xl font-bold text-emerald-800">
                {t.stepsTitle}
              </h3>
              <div className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-3">
                {t.steps.map((step, index) => (
                  <div
                    key={step}
                    className="rounded-xl bg-white/80 p-5 text-left"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-sm font-black text-white">
                      {index + 1}
                    </span>
                    <p className="mt-3 text-sm leading-relaxed text-emerald-800">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mx-auto mt-8 max-w-2xl text-sm leading-relaxed text-emerald-700">
                <strong>{t.sponsorTitle}:</strong> {t.sponsorText}
              </p>
              <div className="mx-auto mt-6 max-w-2xl rounded-xl bg-white/80 p-5 text-left">
                {sponsors.length > 0 ? (
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {sponsors.map((sponsor) => (
                      <li
                        key={`${sponsor.name}-${sponsor.artwork ?? ""}`}
                        className="flex items-center gap-2 text-sm font-medium text-emerald-800"
                      >
                        <Heart className="h-4 w-4 fill-emerald-200 text-emerald-600" />
                        <span>{sponsor.name}</span>
                        {sponsor.artwork && (
                          <span className="text-xs font-normal text-emerald-600">
                            · {sponsor.artwork}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-center text-sm text-emerald-700">
                    {t.sponsorsEmpty}
                  </p>
                )}
              </div>
              <a
                href="/gallery"
                className="btn-primary mt-6 inline-flex items-center gap-2"
              >
                <ImageIcon className="h-4 w-4" /> {t.viewGallery}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
