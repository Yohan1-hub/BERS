"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle,
  Heart,
  Loader2,
  Mail,
  Send,
  TreePine,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DonationCertificate from "@/components/DonationCertificate";

const CONTACT_EMAIL = "yohan.ariza@bersinstitute.org";
// Activated FormSubmit endpoint. Submissions are delivered to the institute
// inbox through the "cc" below.
const FORM_ENDPOINT = "https://formsubmit.co/ajax/69umkhql8x7n@fldubai.com";

type Status = "idle" | "sending" | "success" | "error";

type FormState = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  donationAmount: string;
  sponsorConsent: boolean;
};

type UrlState = {
  service: string;
  isDonation: boolean;
  art: string;
  artTitle: string;
  message: string;
};

const emptyForm: FormState = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
  donationAmount: "",
  sponsorConsent: false,
};

function donationMessage(artTitle: string) {
  const work =
    artTitle ||
    "la obra elegida en la galería / the artwork chosen in the gallery";
  return [
    "Hola BERS Institute,",
    "",
    "Quiero donar por Zelle / Bank of America a (401) 436-2753 y yohan.ariza@outlook.com.",
    `Obra elegida: ${work}`,
    "Monto: [indicar monto]",
    "Destino: reforestación en Santander, Colombia; parque natural en la Provincia de Vélez para protección del agua.",
    "",
    "Hello BERS Institute,",
    "I would like to donate via Zelle / Bank of America.",
    `Selected artwork: ${work}`,
    "Amount: [please specify]",
    "Purpose: reforestation in Santander, Colombia; a natural park in the Vélez Province to protect water.",
  ].join("\n");
}

function readUrlState(): UrlState {
  const fallback: UrlState = {
    service: "",
    isDonation: false,
    art: "",
    artTitle: "",
    message: "",
  };
  if (typeof window === "undefined") return fallback;

  const params = new URLSearchParams(window.location.search);
  const service = params.get("service") || "";
  const isDonation =
    service.toLowerCase() === "donations" || params.get("donation") === "1";
  const art = params.get("art") || "";
  const artTitle = params.get("artTitle") || "";

  return {
    service,
    isDonation,
    art,
    artTitle,
    message: isDonation ? donationMessage(artTitle) : "",
  };
}

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [honey, setHoney] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [donationMeta, setDonationMeta] = useState({
    isDonation: false,
    art: "",
    artTitle: "",
  });
  const [certificateDate, setCertificateDate] = useState("");

  useEffect(() => {
    const state = readUrlState();
    setDonationMeta({
      isDonation: state.isDonation,
      art: state.art,
      artTitle: state.artTitle,
    });
    setForm((current) => ({
      ...current,
      service: state.service || current.service,
      message: state.message || current.message,
    }));
  }, []);

  const firstName =
    form.name.trim().split(/\s+/)[0] ||
    (donationMeta.isDonation ? "Gracias" : "there");
  const fullWidthSuccess = status === "success" && donationMeta.isDonation;

  const mailtoFallback = () => {
    const donationLines = donationMeta.isDonation
      ? [
          `Artwork: ${donationMeta.artTitle || "Gallery artwork"}`,
          `Amount: ${form.donationAmount || "Not specified"}`,
          `Sponsor consent: ${form.sponsorConsent ? "Yes" : "No"}`,
        ]
      : [];
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Service: ${form.service}`,
      ...donationLines,
      "",
      form.message,
    ].join("\n");
    const subject = donationMeta.isDonation
      ? `Donation intent${donationMeta.artTitle ? ` — ${donationMeta.artTitle}` : ""}`
      : `Quote request${form.service ? ` — ${form.service}` : ""}`;
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const subject = donationMeta.isDonation
      ? `New donation${donationMeta.artTitle ? ` — ${donationMeta.artTitle}` : ""}`
      : `New quote request${form.service ? ` — ${form.service}` : ""}`;

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          service: form.service,
          message: form.message,
          artworkId: donationMeta.art,
          artworkTitle: donationMeta.artTitle,
          donationAmount: form.donationAmount,
          sponsorConsent: form.sponsorConsent
            ? "Yes - publish my name"
            : "No - keep my name private",
          _subject: subject,
          _template: "table",
          _captcha: "false",
          _cc: CONTACT_EMAIL,
          _replyto: form.email,
          _honey: honey,
        }),
      });

      const data = await res.json().catch(() => ({}));
      const ok = data?.success === true || data?.success === "true";
      if (res.ok && ok) {
        if (donationMeta.isDonation) {
          setCertificateDate(
            new Intl.DateTimeFormat("es-CO", {
              day: "numeric",
              month: "long",
              year: "numeric",
            }).format(new Date()),
          );
        }
        setStatus("success");
      } else {
        setErrorMessage(
          "The online form is temporarily unavailable. Please send your request using the direct email link below — it reaches the same inbox.",
        );
        setStatus("error");
      }
    } catch {
      setErrorMessage(
        "We could not reach the server. Please use the direct email link below.",
      );
      setStatus("error");
    }
  };

  const reset = () => {
    const state = readUrlState();
    setForm({
      ...emptyForm,
      service: state.service,
      message: state.message,
    });
    setDonationMeta({
      isDonation: state.isDonation,
      art: state.art,
      artTitle: state.artTitle,
    });
    setCertificateDate("");
    setHoney("");
    setStatus("idle");
    setErrorMessage("");
  };

  return (
    <>
      <Header />
      <main className="min-h-screen pt-20 md:pt-32">
        <section className="bg-gradient-to-br from-emerald-600 to-emerald-800 py-16 text-white sm:py-20">
          <div className="section-container text-center">
            <h1 className="text-3xl font-extrabold sm:text-4xl">
              {donationMeta.isDonation ? "Donate with Zelle" : "Contact Us"}
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-emerald-100">
              {donationMeta.isDonation
                ? "Confirm your artwork, send your transfer, and receive your certificate of gratitude instantly."
                : "Request a quote, ask about our services, or start a project with us."}
            </p>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="section-container">
            {donationMeta.isDonation && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-10 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8"
              >
                <div className="flex items-center gap-2 text-emerald-700">
                  <Heart className="h-5 w-5 fill-emerald-200" />
                  <h3 className="text-lg font-bold">
                    Donar por Zelle / Donate with Zelle
                  </h3>
                </div>
                <div className="mt-4 grid gap-4 text-sm text-emerald-800 sm:grid-cols-2">
                  <div className="rounded-xl bg-white/70 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
                      Bank of America · Zelle
                    </p>
                    <p className="mt-1 font-bold">
                      <a href="tel:+14014362753" className="hover:underline">
                        (401) 436-2753
                      </a>
                    </p>
                    <p className="font-bold">
                      <a
                        href="mailto:yohan.ariza@outlook.com"
                        className="break-all hover:underline"
                      >
                        yohan.ariza@outlook.com
                      </a>
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/70 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
                      Destino / Purpose
                    </p>
                    <p className="mt-1 leading-relaxed">
                      Reforestación en Santander, Colombia, y construcción de un
                      parque natural en la Provincia de Vélez para proteger el
                      agua. / Reforestation in Santander, Colombia, and a natural
                      park in the Vélez Province to protect water.
                    </p>
                  </div>
                </div>
                {donationMeta.artTitle && (
                  <p className="mt-4 text-sm font-semibold text-emerald-700">
                    Obra elegida / Selected artwork: {donationMeta.artTitle}
                  </p>
                )}
                <p className="mt-3 text-sm text-emerald-700">
                  Después de enviar la transferencia, completa este formulario:
                  tu diploma aparece al instante. / After sending the transfer,
                  complete this form and your certificate appears instantly.
                </p>
              </motion.div>
            )}

            <div
              className={`mx-auto grid max-w-5xl gap-12 ${
                fullWidthSuccess ? "lg:grid-cols-1" : "lg:grid-cols-2"
              }`}
            >
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                {status === "success" ? (
                  donationMeta.isDonation ? (
                    <div className="rounded-2xl bg-emerald-50 p-6 sm:p-8">
                      <div className="flex items-start gap-4">
                        <CheckCircle className="h-10 w-10 shrink-0 text-emerald-500" />
                        <div>
                          <h3 className="text-2xl font-bold text-emerald-800">
                            ¡Gracias, {firstName}!
                          </h3>
                          <p className="mt-2 text-emerald-700">
                            Registramos tu apoyo. Este es tu diploma
                            descargable e imprimible:
                          </p>
                        </div>
                      </div>
                      <DonationCertificate
                        donorName={form.name}
                        artworkTitle={
                          donationMeta.artTitle || "Arte por el agua"
                        }
                        dateText={certificateDate}
                        sponsorConsent={form.sponsorConsent}
                      />
                      <p className="mt-5 text-xs leading-relaxed text-emerald-700">
                        {form.sponsorConsent
                          ? "Incluiremos tu nombre entre los patrocinadores del futuro parque natural en la Provincia de Vélez."
                          : "Tu nombre se mantiene privado. Si deseas aparecer como patrocinador, envíanos otro mensaje indicándolo."}
                      </p>
                      <button onClick={reset} className="btn-primary mt-6">
                        Registrar otra donación
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center rounded-2xl bg-emerald-50 p-12 text-center">
                      <CheckCircle className="h-12 w-12 text-emerald-500" />
                      <h3 className="mt-4 text-xl font-bold text-emerald-800">
                        Message sent!
                      </h3>
                      <p className="mt-2 text-emerald-600">
                        Thanks {firstName}. We received your request and will
                        reply within 24 hours.
                      </p>
                      <button onClick={reset} className="btn-primary mt-6">
                        Send another
                      </button>
                    </div>
                  )
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="text-sm font-medium text-slate-700">
                          Name *
                        </label>
                        <input
                          required
                          value={form.name}
                          onChange={(e) =>
                            setForm({ ...form, name: e.target.value })
                          }
                          className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-emerald-500"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-700">
                          Email *
                        </label>
                        <input
                          required
                          type="email"
                          value={form.email}
                          onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                          }
                          className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-emerald-500"
                        />
                      </div>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="text-sm font-medium text-slate-700">
                          Phone
                        </label>
                        <input
                          value={form.phone}
                          onChange={(e) =>
                            setForm({ ...form, phone: e.target.value })
                          }
                          className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-emerald-500"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-700">
                          Service of Interest
                        </label>
                        <input
                          value={form.service}
                          onChange={(e) =>
                            setForm({ ...form, service: e.target.value })
                          }
                          placeholder="Type a service name or select..."
                          className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-emerald-500"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-700">
                        Message *
                      </label>
                      <textarea
                        rows={5}
                        required
                        value={form.message}
                        onChange={(e) =>
                          setForm({ ...form, message: e.target.value })
                        }
                        className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-emerald-500"
                      />
                    </div>

                    {donationMeta.isDonation && (
                      <div className="space-y-5">
                        <div>
                          <label className="text-sm font-medium text-slate-700">
                            Monto de la donación / Donation amount (opcional)
                          </label>
                          <input
                            value={form.donationAmount}
                            onChange={(e) =>
                              setForm({
                                ...form,
                                donationAmount: e.target.value,
                              })
                            }
                            placeholder="Ej. $25 / USD 25"
                            className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-emerald-500"
                          />
                        </div>
                        <label className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
                          <input
                            type="checkbox"
                            checked={form.sponsorConsent}
                            onChange={(e) =>
                              setForm({
                                ...form,
                                sponsorConsent: e.target.checked,
                              })
                            }
                            className="mt-0.5 h-4 w-4 shrink-0 accent-emerald-600"
                          />
                          <span className="text-sm leading-relaxed text-emerald-800">
                            Deseo que mi nombre aparezca publicado entre los
                            patrocinadores del futuro parque natural en la
                            Provincia de Vélez. / I agree to have my name listed
                            among the sponsors of the future natural park in the
                            Vélez Province.
                          </span>
                        </label>
                      </div>
                    )}

                    {/* Honeypot: hidden from people, catches bots */}
                    <input
                      type="text"
                      name="_honey"
                      value={honey}
                      onChange={(e) => setHoney(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />

                    {status === "error" && (
                      <div className="flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                        <div>
                          <p>{errorMessage}</p>
                          <a
                            href={mailtoFallback()}
                            className="mt-1 inline-block font-semibold text-amber-900 underline"
                          >
                            Send it from your email app instead
                          </a>
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="btn-primary w-full justify-center disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                    >
                      {status === "sending" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" /> Sending...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          {donationMeta.isDonation
                            ? "Confirmar y recibir diploma"
                            : "Send Message"}
                        </>
                      )}
                    </button>
                    <p className="text-xs text-slate-400">
                      Your message goes straight to {CONTACT_EMAIL}.
                    </p>
                  </form>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="space-y-8"
              >
                <div>
                  <h3 className="text-lg font-bold text-slate-800">
                    Get in Touch
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    Ready to start a project or need more information? Fill out
                    the form and we&apos;ll get back to you within 24 hours.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50">
                      <Mail className="h-5 w-5 text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-700">
                        Email
                      </p>
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="text-sm text-slate-500 hover:text-emerald-600"
                      >
                        {CONTACT_EMAIL}
                      </a>
                    </div>
                  </div>
                </div>

                {donationMeta.isDonation && (
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
                    <div className="flex items-center gap-2 text-emerald-700">
                      <TreePine className="h-5 w-5" />
                      <h4 className="font-bold">Arte → agua / Art → water</h4>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-emerald-700">
                      Cada donación se destina a reforestación y a la protección
                      del agua en Santander. Tu obra favorita se convierte en un
                      compromiso real con el paisaje. / Every donation supports
                      reforestation and water protection in Santander. Your
                      favorite artwork becomes a real commitment to the land.
                    </p>
                  </div>
                )}

                <div className="rounded-2xl bg-slate-50 p-6">
                  <h4 className="font-bold text-slate-700">
                    Our Service Areas
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {[
                      "EHSQ",
                      "Biological & Environmental",
                      "Risk Management",
                      "CSR & Governance",
                      "Animal Health & Veterinary",
                      "Training & Capacity Building",
                      "Sustainability & Climate",
                    ].map((cat) => (
                      <li
                        key={cat}
                        className="flex items-center gap-2 text-sm text-slate-500"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        {cat}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
