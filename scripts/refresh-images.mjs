import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const catalog = JSON.parse(fs.readFileSync(path.join(root, "src/data/courses/catalog.json"), "utf8"));
const creditsPath = path.join(root, "src/data/course-images.json");
const saved = JSON.parse(fs.readFileSync(creditsPath, "utf8"));
const imageDir = path.join(root, "public/course-images");
const API = "https://api.openverse.org/v1/images";
const UA = "BERSInstituteSiteBuilder/1.0 (contact: yohan.ariza@bersinstitute.org)";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Consulta visual concreta para cada modulo, en lugar del titulo academico del modulo.
const queries = {
  "ics-100": [
    "incident command post emergency",
    "emergency operations center responders",
    "firefighter radio command scene",
    "emergency supplies staging area",
    "emergency planning meeting map",
    "first responder briefing disaster",
  ],
  "first-aid": [
    "first aid kit supplies",
    "CPR training manikin",
    "bandage wound dressing",
    "paramedic emergency assistance",
  ],
  "fire-safety": [
    "fire extinguisher use",
    "fire evacuation drill building",
    "firefighter hose water",
    "fire alarm sprinkler system",
  ],
  "hazmat-awareness": [
    "hazmat suit protective equipment",
    "chemical spill cleanup response",
    "hazardous materials warning label",
    "hazmat team decontamination",
  ],
  "workplace-safety": [
    "construction workers hard hats safety",
    "safety inspection checklist workplace",
    "ergonomic office workstation",
    "workplace safety sign warning",
  ],
  "confined-space": [
    "confined space entry permit",
    "manhole sewer worker",
    "storage tank inspection",
    "confined space rescue tripod",
  ],
  "environmental-compliance": [
    "environmental inspection field",
    "hazardous waste storage drums",
    "air quality monitoring station",
    "water discharge permit sampling",
  ],
  "quality-management": [
    "ISO 9001 certification document",
    "quality control inspection factory",
    "internal audit meeting documents",
    "manufacturing quality metrics chart",
  ],
  "emergency-planning": [
    "emergency operations center",
    "evacuation assembly point drill",
    "emergency responder planning map",
    "tabletop exercise emergency planning",
  ],
  "industrial-hygiene": [
    "air sampling pump industrial hygiene",
    "worker hearing protection noise",
    "chemical fume hood laboratory",
    "industrial ventilation duct",
  ],
  "general-biology": [
    "cell microscope biology",
    "forest ecosystem biodiversity",
    "food web nature ecology",
    "native plant conservation habitat",
  ],
  "water-quality": [
    "water sampling river scientist",
    "water quality test laboratory",
    "stream macroinvertebrate sampling",
    "watershed riparian buffer stream",
  ],
  "wildlife-conservation": [
    "camera trap wildlife",
    "wildlife habitat conservation",
    "park ranger patrolling",
    "bison herd grassland",
  ],
  "climate-biology": [
    "coral bleaching climate",
    "drought forest trees",
    "climate change wildflowers",
    "heat affected wildlife",
  ],
  "environmental-microbiology": [
    "microscope bacteria laboratory",
    "waterborne pathogen testing",
    "soil microorganisms research",
    "laboratory petri dish culture",
  ],
  "disaster-risk-reduction": [
    "community disaster risk training",
    "flood sandbags community",
    "participatory risk mapping",
    "disaster evacuation volunteers",
  ],
  "early-warning-systems": [
    "weather radar storm",
    "flood warning siren",
    "early warning radio communication",
    "emergency warning sign community",
  ],
  "risk-assessment": [
    "risk assessment checklist",
    "hazard inspection workplace",
    "risk matrix planning",
    "site safety assessment",
  ],
  "climate-risk-analysis": [
    "flood mapping climate",
    "sea wall flood protection",
    "drought cracked land",
    "climate adaptation green infrastructure",
  ],
  "humanitarian-logistics": [
    "humanitarian aid warehouse",
    "relief supplies distribution",
    "food aid truck delivery",
    "emergency shelter supplies",
  ],
};

const stop = new Set(["with", "from", "this", "that", "and", "the", "for", "into", "over", "under"]);
const tokensFor = (q) =>
  q.toLowerCase().split(/\s+/).filter((t) => t.length > 3 && !stop.has(t));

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
    `&license_type=commercial,modification&mature=false&aspect_ratio=wide&page_size=10`,
    `&license_type=commercial,modification&mature=false&page_size=10`,
    `&mature=false&page_size=10`,
  ];
  const found = [];
  for (const extra of variants) {
    const url = `${API}/?q=${encodeURIComponent(query)}&license=cc0,by,by-sa,pdm${extra}`;
    try {
      const data = await getJson(url);
      if (Array.isArray(data.results)) {
        found.push(...data.results.filter((r) => r.id && (r.url || r.thumbnail)));
      }
    } catch (error) {
      if (!/429/.test(error.message)) console.warn(`Search ${query}: ${error.message}`);
    }
    await sleep(350);
  }
  const tokens = tokensFor(query);
  const unique = [...new Map(found.map((r) => [r.id, r])).values()];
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
    .sort((a, b) => b._score - a._score);
}

const extFor = (type) =>
  type?.includes("png") ? "png" : type?.includes("webp") ? "webp" : type?.includes("gif") ? "gif" : "jpg";

async function download(result, filename) {
  const urls = [
    `${API}/${encodeURIComponent(result.id)}/thumb/?width=900`,
    result.url,
  ].filter(Boolean);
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
          if (res.status === 429 || res.status === 424 || res.status >= 500) {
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

const jobs = [];
for (const course of catalog) {
  const list = queries[course.id] || [];
  course.modules.forEach((module, i) => {
    const query = list[i] || `${course.title} ${module.title}`;
    jobs.push({ course, module, query });
  });
}

console.log(`Refreshing ${jobs.length} module images with curated queries...`);
let done = 0;
let failed = 0;

for (const { course, module, query } of jobs) {
  await sleep(250);
  const filename = `${course.id}-${module.id}.jpg`;
  try {
    const candidates = (await search(query)).slice(0, 6);
    if (!candidates.length) throw new Error("no candidates");
    let savedPath = null;
    let chosen = null;
    let last = null;
    for (const candidate of candidates) {
      try {
        savedPath = await download(candidate, filename);
        chosen = candidate;
        break;
      } catch (error) {
        last = error;
      }
    }
    if (!savedPath) throw last || new Error("all downloads failed");
    saved[course.id] = saved[course.id] || {};
    saved[course.id][module.id] = {
      path: savedPath,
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
    done++;
  } catch (error) {
    failed++;
    console.warn(`FAILED ${course.id}/${module.id}: ${error.message}`);
  }
  if ((done + failed) % 10 === 0) console.log(`  ${done + failed}/${jobs.length} processed`);
}

console.log(`Refreshed: ${done}, failed: ${failed}`);
