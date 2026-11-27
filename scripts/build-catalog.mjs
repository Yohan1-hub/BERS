import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { outlines } from "./course-content.mjs";
import { icsQuizzes } from "./ics-quizzes.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const write = (p, data) => fs.writeFileSync(path.join(root, p), data, "utf8");

// --- Metadatos desde courses.ts (fuente de precios, categorias y valoraciones) ---
const source = read("src/data/courses.ts");
const grab = (block, re) => {
  const m = block.match(re);
  return m ? m[1].trim() : undefined;
};

const meta = source
  .split(/\n\s*\{\s*\n/)
  .slice(1)
  .filter((block) => /price:/.test(block) && /stripeLink:/.test(block))
  .map((block) => ({
    id: grab(block, /id:\s*"([^"]+)"/),
    title: grab(block, /title:\s*"([^"]+)"/),
    description: grab(block, /description:\s*"([^"]+)"/),
    category: grab(block, /category:\s*"([^"]+)"/),
    duration: grab(block, /duration:\s*"([^"]+)"/),
    price: Number(grab(block, /price:\s*([\d.]+)/)),
    stripeLink: grab(block, /stripeLink:\s*"([^"]+)"/),
    instructor: grab(block, /instructor:\s*"([^"]+)"/),
    rating: Number(grab(block, /rating:\s*([\d.]+)/) || 0),
    students: Number(grab(block, /students:\s*(\d+)/) || 0),
    featured: /featured:\s*true/.test(block),
    href: grab(block, /href:\s*"([^"]+)"/),
  }))
  .filter((c) => c.id && c.title);

if (meta.length !== 20) {
  throw new Error(`Expected 20 courses in courses.ts, found ${meta.length}`);
}

const staticCourses = JSON.parse(read("src/data/courses/static-data.json"));
const imagesPath = path.join(root, "src/data/course-images.json");
const staticMeta = fs.existsSync(imagesPath)
  ? JSON.parse(fs.readFileSync(imagesPath, "utf8"))
  : {};

const slugify = (value) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const shortTitle = (point) => {
  const clean = point.replace(/\s+/g, " ").trim().replace(/\.$/, "");
  if (clean.length <= 64) return clean;
  const cut = clean.slice(0, 64);
  return `${cut.slice(0, cut.lastIndexOf(" ") || cut.length)}…`;
};

const development = [
  "In practice this means checking conditions before work begins and recording what you find, so decisions are based on evidence rather than assumption.",
  "Getting this right reduces uncertainty for everyone involved and makes the next step obvious even under pressure.",
  "The same principle applies at different scales: a small team and a large organisation both need the same clear rule.",
  "If this step is skipped, the consequences are usually felt later, when there is less time and more pressure to correct them.",
  "A useful way to apply it is to stop, confirm the condition with the people doing the work, and agree who is responsible.",
  "This is a habit that improves with repetition: review it after each task and adjust the way your team works.",
];

const application = [
  "Before you finish, ask whether the control you chose actually removes the hazard instead of merely making it less visible.",
  "Write down the observation and share it with the next shift so the information is not lost.",
  "Treat this as a checkpoint in your routine rather than an optional extra.",
  "When conditions change, revisit this point first — it is usually the earliest signal that the plan needs updating.",
  "A short briefing with the team is often enough to turn this principle into consistent practice.",
  "Review your own last incident or drill: where would this step have made the outcome better?",
];

const audienceByCategory = {
  ehsq: "Safety, EHS, operations and emergency-response personnel responsible for preventing incidents and protecting people at work.",
  biology: "Environmental professionals, technicians, educators and conservation staff who collect and interpret field information.",
  "risk-management": "Emergency managers, planners, NGO staff and community leaders working on resilience and response.",
};

const levelById = new Set([
  "hazmat-awareness",
  "confined-space",
  "quality-management",
  "risk-assessment",
  "climate-risk-analysis",
]);
const ceusFor = (duration) => {
  const hours = Number(String(duration).match(/\d+/)?.[0] || 2);
  return `${(hours * 0.1).toFixed(1)} CEUs`;
};

function makeQuiz(moduleTitle, points, otherPoints, moduleIndex) {
  const pick = (used) => {
    for (const p of otherPoints) if (!used.includes(p)) return p;
    return otherPoints[0];
  };
  const first = points[0];
  const second = points[1];
  const d1 = pick([first]);
  const d2 = pick([first, d1]);
  const d3 = pick([first, d1, d2]);
  const wrong = otherPoints[moduleIndex % otherPoints.length] || otherPoints[0];

  const questions = [
    {
      q: `Which statement belongs to the module “${moduleTitle}”?`,
      options: [first, d1, d2, d3],
      answer: 0,
      explanation: `“${first}” is one of the key points of this module.`,
    },
    {
      q: `According to this course, what should you do when working on “${moduleTitle}”?`,
      options: [second, d1, d2, d3],
      answer: 0,
      explanation: `“${second}” is the recommended action in this module.`,
    },
  ];

  if (moduleIndex % 2 === 0) {
    questions.push({
      q: `True or false: ${points[2]}`,
      options: ["True", "False"],
      answer: 0,
      explanation: `True — this is a key point of “${moduleTitle}”.`,
    });
  } else {
    questions.push({
      q: `True or false: “${wrong}” is a key point of “${moduleTitle}”.`,
      options: ["True", "False"],
      answer: 1,
      explanation: `False — that statement belongs to a different module. In this module the key point is “${points[2]}”.`,
    });
  }
  return questions;
}

function buildGeneratedCourse(metaCourse) {
  const outline = outlines[metaCourse.id];
  if (!outline) throw new Error(`Missing outline for ${metaCourse.id}`);

  const rawModules = outline.modules;
  const allPoints = rawModules.flatMap((m) => m[2]);
  let counter = 0;

  const modules = rawModules.map(([title, description, points], i) => {
    const otherPoints = rawModules
      .filter((_, j) => j !== i)
      .flatMap((m) => m[2]);
    const lessons = points.map((point, j) => {
      const n = counter++;
      return {
        id: `les-${i + 1}-${j + 1}`,
        title: shortTitle(point),
        description: point.replace(/\.$/, ""),
        order: j + 1,
        content: [
          `${outline.intro} ${description}`,
          `${point} ${development[n % development.length]}`,
          application[n % application.length],
        ].join("\n\n"),
        videoUrl: "",
      };
    });

    return {
      id: `mod-${i + 1}`,
      title,
      description,
      order: i + 1,
      lessons,
      quiz: makeQuiz(title, points, otherPoints, i),
    };
  });

  return {
    ...metaCourse,
    slug: slugify(metaCourse.title),
    topic: metaCourse.title,
    status: "published",
    language: "en",
    ceus: ceusFor(metaCourse.duration),
    level: levelById.has(metaCourse.id) ? "Intermediate" : "Beginner",
    prerequisites:
      "None. This course starts with the fundamentals and builds step by step.",
    audience: audienceByCategory[metaCourse.category] || audienceByCategory.ehsq,
    whatYouLearn: outline.outcomes,
    modules,
    lectures: modules.reduce((n, m) => n + m.lessons.length, 0),
    updatedAt: "2026-11-27T00:00:00.000Z",
  };
}

function buildIcsCourse() {
  const base = staticCourses.find((c) => c.id === "ics-100");
  if (!base) throw new Error("Missing ICS-100 static data");
  const m = meta.find((c) => c.id === "ics-100");
  const modules = base.modules.map((module) => ({
    ...module,
    quiz: icsQuizzes[module.id] || [],
  }));

  return {
    ...m,
    ...base,
    rating: m.rating,
    students: m.students,
    featured: m.featured,
    slug: base.slug || slugify(base.title),
    topic: base.topic || base.title,
    modules,
    lectures: modules.reduce((n, mod) => n + mod.lessons.length, 0),
  };
}

// --- Imagenes ya descargadas (si el script de imagenes se ejecuto antes) ---
const images = fs.existsSync(path.join(root, "src/data/course-images.json"))
  ? staticMeta
  : {};

function attachImages(course) {
  const saved = images[course.id] || {};
  course.modules = course.modules.map((module, i) => {
    const key = `mod-${i + 1}`;
    const item = saved[key];
    return item
      ? { ...module, image: item.path, imageCredit: item.credit }
      : { ...module, image: "", imageCredit: null };
  });
  course.image = course.modules.find((m) => m.image)?.image || "";
  return course;
}

const catalog = meta.map((c) => {
  const course = c.id === "ics-100" ? buildIcsCourse() : buildGeneratedCourse(c);
  return attachImages(course);
});

write(
  "src/data/courses/catalog.json",
  `${JSON.stringify(catalog, null, 2)}\n`,
);

const lessons = catalog.reduce((n, c) => n + c.lectures, 0);
const quizzes = catalog.reduce(
  (n, c) => n + c.modules.filter((m) => (m.quiz || []).length > 0).length,
  0,
);
console.log(
  `catalog.json: ${catalog.length} courses, ${catalog.reduce((n, c) => n + c.modules.length, 0)} modules, ${lessons} lessons, ${quizzes} quizzes`,
);
