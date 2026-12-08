"use client";

import { Download, Printer } from "lucide-react";

type Props = {
  donorName: string;
  artworkTitle: string;
  dateText: string;
  sponsorConsent: boolean;
};

const xmlEntities: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&apos;",
};

function escapeXml(value: string) {
  return value.replace(/[&<>"']/g, (char) => xmlEntities[char] ?? char);
}

function wrapText(value: string, maxChars: number, maxLines: number) {
  const words = value.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  if (lines.length === 0) return [""];

  if (lines.length > maxLines) {
    const clipped = lines.slice(0, maxLines);
    const last = clipped[maxLines - 1];
    clipped[maxLines - 1] =
      last.length > maxChars - 3
        ? `${last.slice(0, maxChars - 3)}...`
        : `${last}...`;
    return clipped.map(escapeXml);
  }

  return lines.map(escapeXml);
}

function textLines(lines: string[], startY: number, dy: number, attrs: string) {
  return lines
    .map(
      (line, index) =>
        `<text x="600" y="${startY + index * dy}" text-anchor="middle" ${attrs}>${line}</text>`,
    )
    .join("");
}

function certificateSvg({
  donorName,
  artworkTitle,
  dateText,
  sponsorConsent,
}: Props) {
  const nameLines = wrapText(donorName || "Donante / Donor", 30, 2);
  const titleLines = wrapText(artworkTitle || "Arte por el agua", 46, 2);
  const bodyRaw = `Por elegir "${artworkTitle || "una obra de la galería"}" y apoyar la reforestación en Santander, Colombia: un parque natural en la Provincia de Vélez para proteger el agua. / For choosing "${artworkTitle || "a gallery artwork"}" and supporting reforestation in Santander, Colombia: a natural park in the Vélez Province to protect water.`;
  const bodyLines = wrapText(bodyRaw, 104, 4);

  const nameEndY = 340 + (nameLines.length - 1) * 52;
  const ruleY = nameEndY + 24;
  const titleStartY = ruleY + 58;
  const titleEndY = titleStartY + (titleLines.length - 1) * 32;
  const bodyStartY = titleEndY + 54;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800" role="img" aria-label="Certificate of gratitude">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f8fafc"/>
      <stop offset="1" stop-color="#ecfdf5"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="800" fill="url(#bg)"/>
  <rect x="26" y="26" width="1148" height="748" fill="none" stroke="#047857" stroke-width="8"/>
  <rect x="42" y="42" width="1116" height="716" fill="none" stroke="#d97706" stroke-width="2"/>
  <circle cx="90" cy="90" r="5" fill="#d97706"/>
  <circle cx="1110" cy="90" r="5" fill="#d97706"/>
  <circle cx="90" cy="710" r="5" fill="#d97706"/>
  <circle cx="1110" cy="710" r="5" fill="#d97706"/>
  <text x="600" y="115" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="700" letter-spacing="6" fill="#047857">BERS INSTITUTE LLC</text>
  <text x="600" y="180" text-anchor="middle" font-family="Georgia, serif" font-size="40" font-weight="700" fill="#0f172a">CERTIFICATE OF GRATITUDE</text>
  <text x="600" y="222" text-anchor="middle" font-family="Georgia, serif" font-size="27" font-weight="600" fill="#047857">CERTIFICADO DE AGRADECIMIENTO</text>
  <text x="600" y="276" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" letter-spacing="3" fill="#64748b">PRESENTED TO / OTORGADO A</text>
  ${textLines(nameLines, 340, 52, 'font-family="Georgia, serif" font-size="44" font-weight="700" fill="#0f172a"')}
  <line x1="350" y1="${ruleY}" x2="850" y2="${ruleY}" stroke="#d97706" stroke-width="2"/>
  ${textLines(titleLines, titleStartY, 32, 'font-family="Georgia, serif" font-size="26" font-style="italic" fill="#047857"')}
  ${textLines(
    bodyLines,
    bodyStartY,
    32,
    'font-family="Arial, sans-serif" font-size="17" fill="#334155"',
  )}
  <text x="120" y="672" font-family="Arial, sans-serif" font-size="15" fill="#64748b">Date / Fecha: ${escapeXml(dateText)}</text>
  <text x="1080" y="672" text-anchor="end" font-family="Arial, sans-serif" font-size="15" fill="#64748b">Sponsor listing / Patrocinador: ${sponsorConsent ? "Yes / Sí" : "Private / Privado"}</text>
  <line x1="120" y1="716" x2="480" y2="716" stroke="#94a3b8" stroke-width="1"/>
  <line x1="720" y1="716" x2="1080" y2="716" stroke="#94a3b8" stroke-width="1"/>
  <text x="300" y="742" text-anchor="middle" font-family="Georgia, serif" font-size="20" font-weight="700" fill="#0f172a">Yohan Ariza</text>
  <text x="900" y="742" text-anchor="middle" font-family="Georgia, serif" font-size="20" font-weight="700" fill="#0f172a">BERS Institute LLC</text>
  <text x="300" y="760" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#64748b">Gracias por convertir arte en agua y vida</text>
  <text x="900" y="760" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#64748b">Art into water, water into life</text>
</svg>`;
}

export default function DonationCertificate({
  donorName,
  artworkTitle,
  dateText,
  sponsorConsent,
}: Props) {
  const svg = certificateSvg({
    donorName,
    artworkTitle,
    dateText,
    sponsorConsent,
  });

  const download = () => {
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    const slug =
      donorName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "donante";
    anchor.href = url;
    anchor.download = `Diploma_BERS_${slug}.svg`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mt-6">
      <div
        className="print-certificate w-full overflow-hidden rounded-xl border border-emerald-200 bg-white shadow-lg"
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      <div className="no-print mt-4 flex flex-col gap-3 sm:flex-row">
        <button
          onClick={download}
          className="btn-primary justify-center"
          type="button"
        >
          <Download className="h-4 w-4" /> Descargar diploma
        </button>
        <button
          onClick={() => window.print()}
          className="btn-outline justify-center"
          type="button"
        >
          <Printer className="h-4 w-4" /> Imprimir / guardar como PDF
        </button>
      </div>
    </div>
  );
}
