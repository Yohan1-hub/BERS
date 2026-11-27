import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const creditsPath = path.join(root, "src/data/course-images.json");
const saved = JSON.parse(fs.readFileSync(creditsPath, "utf8"));
const imageDir = path.join(root, "public/course-images");
const API = "https://api.openverse.org/v1/images";
const UA = "BERSInstituteSiteBuilder/1.0 (contact: yohan.ariza@bersinstitute.org)";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const overrides = {
  "first-aid/mod-3": "bandage first aid",
  "hazmat-awareness/mod-2": "hazmat protective suit",
  "quality-management/mod-2": "quality inspection worker",
  "industrial-hygiene/mod-1": "air sampling pump",
  "emergency-planning/mod-2": "evacuation drill",
  "environmental-microbiology/mod-2": "water bacteria lab",
  "environmental-microbiology/mod-3": "microscope soil",
  "risk-assessment/mod-1": "safety checklist inspection",
  "risk-assessment/mod-2": "hazard inspection worker",
  "risk-assessment/mod-3": "risk assessment meeting",
  "early-warning-systems/mod-4": "warning siren emergency",
  "climate-risk-analysis/mod-4": "flood protection wall",
};
const blacklist =
  /chatgpt|ai generated|for sale|troll|obelisk|scrubbing|butt|navy medicine|protesting|panel discussion|spinout|joins|converse/i;

const stop = new Set(["with", "from", "this", "that", "and", "the", "for", "into"]);
const tokensFor = (q) => q.toLowerCase().split(/\s+/).filter((t) => t.length > 3 && !stop.has(t));

async function getJson(url, attempt = 1) {
  const res = await fetch(url, {
    headers: { "User-Agent": UA, Accept: "application/json" },
    signal: AbortSignal.timeout(25000),
  });
  if (res.status === 429 && attempt < 4) {
    await sleep(3000 * attempt);
    return getJson(url, attempt + 1);
  }
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function search(query) {
  const variants = [
    "&license_type=commercial,modification&mature=false&page_size=20",
    "&mature=false&page_size=20",
  ];
  const found = [];
  for (const extra of variants) {
    try {
      const data = await getJson(
        `${API}/?q=${encodeURIComponent(query)}&license=cc0,by,by-sa,pdm${extra}`,
      );
      if (Array.isArray(data.results)) {
        found.push(...data.results.filter((r) => r.id && (r.url || r.thumbnail)));
      }
    } catch (error) {
      console.warn(`Search ${query}: ${error.message}`);
    }
    await sleep(400);
  }
  const tokens = tokensFor(query);
  const unique = [...new Map(found.map((r) => [r.id, r])).values()].filter(
    (r) => !blacklist.test(r.title || ""),
  );
  return unique
    .map((r) => {
      const title = (r.title || "").toLowerCase();
      const tags = (r.tags || []).map((t) => String(t.name || "").toLowerCase());
      const score = tokens.reduce(
        (n, t) => n + (title.includes(t) ? 2 : 0) + (tags.some((tag) => tag.includes(t)) ? 1 : 0),
        0,
      );
      return { ...r, _score: score };
    })
    .filter((r) => r._score > 0)
    .sort((a, b) => b._score - a._score);
}

const extFor = (t) =>
  t?.includes("png") ? "png" : t?.includes("webp") ? "webp" : t?.includes("gif") ? "gif" : "jpg";

async function download(result, filename) {
  const urls = [`${API}/${encodeURIComponent(result.id)}/thumb/?width=900`, result.url].filter(Boolean);
  let last = new Error("download failed");
  for (const url of urls) {
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const res = await fetch(url, {
          headers: { "User-Agent": UA },
          signal: AbortSignal.timeout(35000),
        });
        if (!res.ok) {
          last = new Error(`HTTP ${res.status}`);
          if (res.status === 424 || res.status === 429 || res.status >= 500) {
            await sleep(1000 * attempt);
            continue;
          }
          break;
        }
        const type = res.headers.get("content-type") || "image/jpeg";
        if (!type.startsWith("image/")) throw new Error(`type ${type}`);
        const bytes = Buffer.from(await res.arrayBuffer());
        if (bytes.length < 1000) throw new Error("too small");
        const name = filename.replace(/\.[^.]+$/, `.${extFor(type)}`);
        for (const old of fs.readdirSync(imageDir)) {
          if (old.startsWith(filename.replace(/\.[^.]+$/, "")) && old !== name) {
            fs.unlinkSync(path.join(imageDir, old));
          }
        }
        fs.writeFileSync(path.join(imageDir, name), bytes);
        return `/course-images/${name}`;
      } catch (error) {
        last = error;
        await sleep(800 * attempt);
      }
    }
  }
  throw last;
}

let done = 0;
for (const [key, query] of Object.entries(overrides)) {
  const [courseId, moduleId] = key.split("/");
  const filename = `${courseId}-${moduleId}.jpg`;
  try {
    const candidates = (await search(query)).slice(0, 7);
    let imagePath = null;
    let chosen = null;
    for (const candidate of candidates) {
      try {
        imagePath = await download(candidate, filename);
        chosen = candidate;
        break;
      } catch {
        // probar siguiente
      }
    }
    if (!imagePath) throw new Error("no downloadable candidate");
    saved[courseId] = saved[courseId] || {};
    saved[courseId][moduleId] = {
      path: imagePath,
      credit: {
        title: chosen.title || "Untitled image",
        creator: chosen.creator || "Unknown creator",
        license: (chosen.license || "").toUpperCase(),
        licenseUrl: chosen.license_url || "",
        sourceUrl: chosen.foreign_landing_url || chosen.detail_url || "",
        provider: chosen.provider || "Openverse",
      },
    };
    fs.writeFileSync(creditsPath, `${JSON.stringify(saved, null, 2)}\n`, "utf8");
    console.log(`${key}: ${chosen.title}`);
    done++;
  } catch (error) {
    console.warn(`FAILED ${key}: ${error.message}`);
  }
  await sleep(300);
}
console.log(`Fixed ${done}/${Object.keys(overrides).length}`);
