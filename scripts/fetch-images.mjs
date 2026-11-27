import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const catalogPath = path.join(root, "src/data/courses/catalog.json");
const creditsPath = path.join(root, "src/data/course-images.json");
const imageDir = path.join(root, "public/course-images");
fs.mkdirSync(imageDir, { recursive: true });

const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
const saved = fs.existsSync(creditsPath)
  ? JSON.parse(fs.readFileSync(creditsPath, "utf8"))
  : {};

const UA = "BERSInstituteSiteBuilder/1.0 (contact: yohan.ariza@bersinstitute.org)";
const API = "https://api.openverse.org/v1/images";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJson(url, attempt = 1) {
  const res = await fetch(url, {
    headers: { "User-Agent": UA, Accept: "application/json" },
    signal: AbortSignal.timeout(25000),
  });
  if (res.status === 429 && attempt < 4) {
    await sleep(3000 * attempt);
    return getJson(url, attempt + 1);
  }
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

async function searchImage(query) {
  const variants = [
    `&license_type=commercial,modification&mature=false&aspect_ratio=wide&page_size=6`,
    `&license_type=commercial,modification&mature=false&page_size=8`,
    `&mature=false&page_size=8`,
  ];
  const found = [];
  for (const extra of variants) {
    const url = `${API}/?q=${encodeURIComponent(query)}&license=cc0,by,by-sa,pdm${extra}`;
    try {
      const data = await getJson(url);
      const results = Array.isArray(data.results) ? data.results : [];
      found.push(...results.filter((r) => r.id && (r.url || r.thumbnail)));
    } catch (error) {
      if (!/429/.test(error.message)) console.warn(`Search: ${error.message}`);
    }
    await sleep(400);
  }
  return found;
}

const extFor = (type) => {
  if (type?.includes("png")) return "png";
  if (type?.includes("webp")) return "webp";
  if (type?.includes("gif")) return "gif";
  return "jpg";
};

async function downloadImage(result, filename) {
  const candidates = [
    `${API}/${encodeURIComponent(result.id)}/thumb/?width=1000`,
    result.url,
    result.thumbnail,
  ].filter(Boolean);
  let lastError = new Error("No downloadable image URL");

  for (const url of candidates) {
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const res = await fetch(url, {
          headers: { "User-Agent": UA },
          signal: AbortSignal.timeout(35000),
        });
        if (!res.ok) {
          lastError = new Error(`HTTP ${res.status} downloading ${url}`);
          if (res.status === 429 || res.status === 424 || res.status >= 500) {
            await sleep(1200 * attempt);
            continue;
          }
          break;
        }
        const type = res.headers.get("content-type") || "image/jpeg";
        if (!type.startsWith("image/")) {
          lastError = new Error(`Unexpected content-type ${type}`);
          break;
        }
        const ext = extFor(type);
        const finalName = filename.replace(/\.[^.]+$/, `.${ext}`);
        const bytes = Buffer.from(await res.arrayBuffer());
        if (bytes.length < 1000) throw new Error("Image too small");
        fs.writeFileSync(path.join(imageDir, finalName), bytes);
        return `/course-images/${finalName}`;
      } catch (error) {
        lastError = error;
        await sleep(800 * attempt);
      }
    }
  }
  throw lastError;
}

const cleanQuery = (value) =>
  value
    .replace(/\b(course|module|lesson| introduction| overview| fundamentals| final)\b/gi, " ")
    .replace(/[^a-zA-Z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 90);

async function mapLimit(items, limit, fn) {
  const results = new Array(items.length);
  let index = 0;
  async function worker() {
    while (index < items.length) {
      const i = index++;
      try {
        results[i] = { ok: true, value: await fn(items[i], i) };
      } catch (error) {
        results[i] = { ok: false, error: String(error?.message || error) };
      }
    }
  }
  await Promise.all(Array.from({ length: limit }, worker));
  return results;
}

const jobs = [];
for (const course of catalog) {
  for (const module of course.modules) {
    const key = `${course.id}/${module.id}`;
    if (saved[course.id]?.[module.id]?.path) {
      const file = path.join(root, "public", saved[course.id][module.id].path);
      if (fs.existsSync(file)) continue;
    }
    jobs.push({ course, module, key });
  }
}

console.log(`Images to fetch: ${jobs.length} (of ${catalog.reduce((n, c) => n + c.modules.length, 0)} modules)`);

const outcomes = await mapLimit(jobs, 2, async ({ course, module }, i) => {
  await sleep(300);
  const filename = `${course.id}-${module.id}.jpg`;
  const generic = {
    ehsq: "workplace safety training",
    biology: "nature environment wildlife",
    "risk-management": "emergency response planning",
  }[course.category] || "environment landscape";
  const queries = [
    cleanQuery(`${course.topic} ${module.title}`),
    cleanQuery(course.topic),
    generic,
  ];
  const candidates = [];
  for (const query of queries) {
    if (!query) continue;
    candidates.push(...(await searchImage(query)));
    await sleep(250);
  }
  const unique = [...new Map(candidates.map((r) => [r.id, r])).values()].slice(0, 8);
  if (!unique.length) throw new Error("No open-licensed image found");

  let imagePath = null;
  let result = null;
  let lastError = null;
  for (const candidate of unique) {
    try {
      imagePath = await downloadImage(candidate, filename);
      result = candidate;
      break;
    } catch (error) {
      lastError = error;
    }
  }
  if (!imagePath) throw lastError || new Error("All image downloads failed");

  const credit = {
    title: result.title || "Untitled image",
    creator: result.creator || "Unknown creator",
    license: (result.license || "").toUpperCase(),
    licenseUrl: result.license_url || "",
    sourceUrl: result.foreign_landing_url || result.detail_url || "",
    provider: result.provider || "Openverse",
  };

  saved[course.id] = saved[course.id] || {};
  saved[course.id][module.id] = { path: imagePath, credit };
  fs.writeFileSync(
    creditsPath,
    `${JSON.stringify(saved, null, 2)}\n`,
    "utf8",
  );
  return `${course.id}/${module.id}`;
});

const ok = outcomes.filter((o) => o.ok).length;
const failed = outcomes.filter((o) => !o.ok);
console.log(`Images saved: ${ok}`);
if (failed.length) {
  console.warn(`Failed: ${failed.length}`);
  for (const f of failed.slice(0, 15)) console.warn(`  ${f.error}`);
}
