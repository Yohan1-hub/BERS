"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Check,
  Droplets,
  Heart,
  Sparkles,
  TreePine,
  X,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { galleryDrawings, type GalleryDrawing } from "@/data/gallery-drawings";
import { galleryContext } from "@/data/gallery-context";

type Lang = "es" | "en";

const ui = {
  es: {
    badge: "Galería solidaria",
    title: "Arte por el agua",
    subtitle:
      "41 dibujos originales de Yohan Ariza. Elige el que más te conmueva y conviértelo en bosque, agua y futuro.",
    intro:
      "Cada obra tiene una técnica, una historia y un contexto ambiental global: qué le ocurre hoy a esa especie o paisaje en todo el mundo. Tu donación apoya la reforestación en Santander, Colombia, y la construcción de un parque natural en la Provincia de Vélez para proteger las fuentes de agua.",
    languageLabel: "Idioma",
    howTitle: "Cómo participar",
    steps: [
      "Explora los dibujos y abre el que más te guste.",
      "Elige tu obra favorita y pulsa DONAR.",
      "Envía tu donación por Zelle y recibe tu diploma al instante.",
    ],
    viewArt: "Ver obra",
    favorite: "Elegir favorita",
    selected: "Tu obra elegida",
    donate: "DONAR",
    medium: "Técnica",
    story: "Por qué la dibujé",
    contextTitle: "Qué está pasando hoy",
    close: "Cerrar",
    chooseThis: "Elegir esta obra",
    chosen: "Obra elegida ✓",
    causeTitle: "Tu donación, en acción",
    cause:
      "Fondos para reforestación en Santander, Colombia, con miras a un parque natural en la Provincia de Vélez y a la protección del agua.",
    selectedBar: "Has elegido",
    change: "Cambiar",
    footerNote:
      "Zelle / Bank of America · Teléfono (401) 436-2753 · yohan.ariza@outlook.com",
  },
  en: {
    badge: "Fundraising gallery",
    title: "Art for Water",
    subtitle:
      "41 original drawings by Yohan Ariza. Choose the one that moves you and turn it into forest, water, and future.",
    intro:
      "Every work has a medium, a story, and a global environmental context: what is happening today to that species or landscape around the world. Your donation supports reforestation in Santander, Colombia, and the creation of a natural park in the Vélez Province to protect water sources.",
    languageLabel: "Language",
    howTitle: "How to take part",
    steps: [
      "Explore the drawings and open the one you like most.",
      "Choose your favorite artwork and click DONATE.",
      "Send your Zelle donation and receive your certificate instantly.",
    ],
    viewArt: "View artwork",
    favorite: "Choose favorite",
    selected: "Your chosen artwork",
    donate: "DONATE",
    medium: "Medium",
    story: "Why I drew it",
    contextTitle: "What is happening today",
    close: "Close",
    chooseThis: "Choose this artwork",
    chosen: "Artwork chosen ✓",
    causeTitle: "Your donation, in action",
    cause:
      "Funds support reforestation in Santander, Colombia, toward a natural park in the Vélez Province and the protection of water.",
    selectedBar: "You have chosen",
    change: "Change",
    footerNote:
      "Zelle / Bank of America · Phone (401) 436-2753 · yohan.ariza@outlook.com",
  },
};

function titleOf(art: GalleryDrawing, lang: Lang) {
  return lang === "es" ? art.titleEs : art.titleEn;
}

function mediumOf(art: GalleryDrawing, lang: Lang) {
  return lang === "es" ? art.mediumEs : art.mediumEn;
}

function storyOf(art: GalleryDrawing, lang: Lang) {
  return lang === "es" ? art.storyEs : art.storyEn;
}

function contextOf(art: GalleryDrawing, lang: Lang) {
  const entry = galleryContext[art.id];
  if (!entry) return null;
  const text = lang === "es" ? entry.es : entry.en;
  return text?.trim() ? text : null;
}

function donateHref(art: GalleryDrawing, lang: Lang) {
  const params = new URLSearchParams({
    service: "Donations",
    art: art.id,
    artTitle: titleOf(art, lang),
    cause: "Reforestación Santander / Vélez water protection",
  });
  return `/contact?${params.toString()}`;
}

export default function GalleryPage() {
  const [lang, setLang] = useState<Lang>("es");
  const [favoriteId, setFavoriteId] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const t = ui[lang];

  const active = useMemo(
    () => galleryDrawings.find((art) => art.id === activeId) ?? null,
    [activeId],
  );
  const favorite = useMemo(
    () => galleryDrawings.find((art) => art.id === favoriteId) ?? null,
    [favoriteId],
  );
  const activeContext = active ? contextOf(active, lang) : null;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = active ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <>
      <Header />
      <main className="min-h-screen pt-20 md:pt-32">
        <section className="relative overflow-hidden bg-gradient-to-br from-emerald-700 via-emerald-600 to-teal-700 py-16 text-white sm:py-24">
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-amber-300/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
          <div className="section-container relative">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-200">
                  <Sparkles className="h-3.5 w-3.5" /> {t.badge}
                </span>
                <h1 className="mt-6 text-4xl font-extrabold sm:text-5xl lg:text-6xl">
                  {t.title}
                </h1>
                <p className="mt-4 text-xl font-medium text-emerald-50">
                  {t.subtitle}
                </p>
                <p className="mt-4 max-w-2xl leading-relaxed text-emerald-100">
                  {t.intro}
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-emerald-100">
                  {t.languageLabel}
                </p>
                <div className="mt-2 flex gap-2">
                  {(["es", "en"] as Lang[]).map((code) => (
                    <button
                      key={code}
                      onClick={() => setLang(code)}
                      aria-pressed={lang === code}
                      className={`rounded-lg px-4 py-2 text-sm font-bold transition-colors ${
                        lang === code
                          ? "bg-amber-400 text-emerald-950"
                          : "bg-white/10 text-white hover:bg-white/20"
                      }`}
                    >
                      {code === "es" ? "Español" : "English"}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {t.steps.map((step, index) => (
                <div
                  key={step}
                  className="rounded-xl border border-white/10 bg-white/5 p-5"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-400 text-sm font-black text-emerald-950">
                      {index + 1}
                    </span>
                    <p className="text-sm font-medium text-emerald-50">{step}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-slate-50">
          <div className="section-container">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-3xl font-bold text-slate-800">
                  {lang === "es" ? "Las 41 obras" : "The 41 artworks"}
                </h2>
                <p className="mt-2 text-slate-500">
                  {lang === "es"
                    ? "Haz clic en una obra para leer su técnica y el contexto global de la especie o el paisaje."
                    : "Click any artwork to read its medium and the global context of the species or landscape."}
                </p>
              </div>
              <div className="flex items-center gap-2 text-sm font-medium text-emerald-700">
                <Droplets className="h-4 w-4" />
                {lang === "es" ? "Arte → agua" : "Art → water"}
              </div>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {galleryDrawings.map((art, index) => {
                const isFavorite = favoriteId === art.id;
                return (
                  <motion.article
                    key={art.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.35, delay: (index % 4) * 0.04 }}
                    className={`group overflow-hidden rounded-2xl border bg-white shadow-sm transition-all card-shadow-hover ${
                      isFavorite
                        ? "border-emerald-400 ring-2 ring-emerald-200"
                        : "border-slate-200"
                    }`}
                  >
                    <button
                      onClick={() => setActiveId(art.id)}
                      className="relative block h-60 w-full bg-slate-100"
                      aria-label={`${t.viewArt}: ${titleOf(art, lang)}`}
                    >
                      <img
                        src={`/gallery-drawings/${art.file}`}
                        alt={titleOf(art, lang)}
                        loading="lazy"
                        className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute left-3 top-3 rounded-md bg-white/85 px-2 py-1 text-[10px] font-bold text-slate-500 backdrop-blur-sm">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {isFavorite && (
                        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-emerald-500 px-3 py-1 text-[10px] font-bold text-white shadow">
                          <Check className="h-3 w-3" /> {t.selected}
                        </span>
                      )}
                    </button>

                    <div className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-lg font-bold leading-snug text-slate-800">
                          {titleOf(art, lang)}
                        </h3>
                        <button
                          onClick={() => setFavoriteId(art.id)}
                          aria-label={`${t.favorite}: ${titleOf(art, lang)}`}
                          aria-pressed={isFavorite}
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            isFavorite
                              ? "border-rose-200 bg-rose-50 text-rose-500"
                              : "border-slate-200 text-slate-400 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-500"
                          }`}
                        >
                          <Heart
                            className="h-4 w-4"
                            fill={isFavorite ? "currentColor" : "none"}
                          />
                        </button>
                      </div>

                      <p className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-emerald-600">
                        {t.medium}: {mediumOf(art, lang)}
                      </p>
                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-500">
                        {storyOf(art, lang)}
                      </p>

                      <div className="mt-5 flex items-center gap-2">
                        <button
                          onClick={() => setActiveId(art.id)}
                          className="btn-outline flex-1 justify-center px-3 py-2 text-xs"
                        >
                          {t.viewArt}
                        </button>
                        {isFavorite && (
                          <a
                            href={donateHref(art, lang)}
                            className="btn-primary px-4 py-2 text-xs"
                          >
                            {t.donate}
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <AnimatePresence>
        {favorite && !active && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="fixed bottom-0 left-0 right-0 z-40 border-t border-emerald-200 bg-white/95 shadow-[0_-10px_40px_rgba(15,118,110,0.12)] backdrop-blur-md"
          >
            <div className="section-container flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <Heart className="h-5 w-5 fill-rose-400 text-rose-500" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
                    {t.selectedBar}
                  </p>
                  <p className="text-sm font-bold text-slate-800">
                    {titleOf(favorite, lang)}
                  </p>
                </div>
                <button
                  onClick={() => setFavoriteId(null)}
                  className="ml-2 text-xs font-semibold text-slate-400 underline hover:text-slate-600"
                >
                  {t.change}
                </button>
              </div>
              <a href={donateHref(favorite, lang)} className="btn-primary justify-center">
                {t.donate} <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveId(null)}
            className="fixed inset-0 z-[60] overflow-y-auto bg-slate-950/80 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(event) => event.stopPropagation()}
              className="mx-auto my-4 max-w-6xl rounded-3xl bg-white p-4 shadow-2xl sm:p-8"
            >
              <div className="mb-6 flex items-center justify-between gap-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600">
                  {lang === "es" ? "Obra de Yohan Ariza" : "Artwork by Yohan Ariza"}
                </p>
                <button
                  onClick={() => setActiveId(null)}
                  aria-label={t.close}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-800"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
                <div className="flex items-center justify-center rounded-2xl bg-slate-50 p-4">
                  <img
                    src={`/gallery-drawings/${active.file}`}
                    alt={titleOf(active, lang)}
                    className="max-h-[70vh] w-full object-contain"
                  />
                </div>

                <div className="flex flex-col">
                  <h2 className="text-3xl font-extrabold text-slate-800">
                    {titleOf(active, lang)}
                  </h2>
                  <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-emerald-600">
                    {t.medium}: {mediumOf(active, lang)}
                  </p>

                  <h3 className="mt-8 text-sm font-bold uppercase tracking-wider text-slate-400">
                    {t.story}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-slate-600">
                    {storyOf(active, lang)}
                  </p>

                  {activeContext && (
                    <>
                      <h3 className="mt-8 text-sm font-bold uppercase tracking-wider text-slate-400">
                        {t.contextTitle}
                      </h3>
                      <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-slate-600">
                        {activeContext}
                      </p>
                    </>
                  )}

                  <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                    <div className="flex items-center gap-2 text-emerald-700">
                      <TreePine className="h-5 w-5" />
                      <h3 className="font-bold">{t.causeTitle}</h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-emerald-700">
                      {t.cause}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <button
                      onClick={() => setFavoriteId(active.id)}
                      className={`btn-outline flex-1 justify-center ${
                        favoriteId === active.id
                          ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                          : ""
                      }`}
                    >
                      {favoriteId === active.id ? (
                        <>
                          <Check className="h-4 w-4" /> {t.chosen}
                        </>
                      ) : (
                        <>
                          <Heart className="h-4 w-4" /> {t.chooseThis}
                        </>
                      )}
                    </button>
                    <a
                      href={donateHref(active, lang)}
                      className="btn-primary flex-1 justify-center"
                    >
                      {t.donate} <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>

                  <p className="mt-4 text-xs text-slate-400">{t.footerNote}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}
