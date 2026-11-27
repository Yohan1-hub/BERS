"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Shield,
  Leaf,
  AlertTriangle,
  Star,
  Search,
  BookOpen,
  ArrowRight,
  Layers,
  ListChecks,
} from "lucide-react";
import catalog from "@/data/courses/catalog.json";
import { categories } from "@/data/courses";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const courses = catalog as any[];

const categoryIcons: Record<string, typeof Shield> = {
  ehsq: Shield,
  biology: Leaf,
  "risk-management": AlertTriangle,
};

export default function TrainingPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = courses.filter((c) => {
    const matchCategory = activeCategory === "all" || c.category === activeCategory;
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q || c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q);
    return matchCategory && matchSearch;
  });

  return (
    <div className="min-h-screen bg-white pt-20 md:pt-32">
      <Header />
      <div className="border-b border-slate-200 bg-white">
        <div className="section-container py-6 sm:py-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-800 sm:text-3xl">
                EHSQ &amp; Biology Training
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                {courses.length} complete courses with text lessons and a quiz for every module.
              </p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                placeholder="Search courses..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-10 pr-4 text-sm outline-none transition-colors focus:border-slate-500"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveCategory("all")}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                activeCategory === "all"
                  ? "bg-slate-800 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              All
            </button>
            {categories.map((cat) => {
              const Icon = categoryIcons[cat.id];
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                    activeCategory === cat.id
                      ? "bg-slate-800 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="section-container py-8">
        {filtered.length === 0 ? (
          <div className="py-20 text-center">
            <BookOpen className="mx-auto h-12 w-12 text-slate-300" />
            <p className="mt-4 text-lg font-medium text-slate-500">
              No courses match your search.
            </p>
          </div>
        ) : (
          <>
            <p className="mb-6 text-sm text-slate-500">
              {filtered.length} result{filtered.length !== 1 && "s"}
            </p>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((course, index) => (
                <CourseCard key={course.id} course={course} index={index} />
              ))}
            </div>
          </>
        )}
      </div>
      <Footer />
    </div>
  );
}

function CourseCard({ course, index }: { course: any; index: number }) {
  const Icon = categoryIcons[course.category] || Shield;

  return (
    <motion.a
      href={`/courses/${course.id}/`}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.3, delay: (index % 8) * 0.04 }}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-shadow hover:shadow-lg"
    >
      <div className="relative flex h-36 items-center justify-center bg-emerald-50">
        {course.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={course.image}
            alt={course.modules?.[0]?.imageCredit?.title || course.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <Icon className="h-14 w-14 text-emerald-200" />
        )}
        {course.featured && (
          <span className="absolute left-2 top-2 rounded bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-700">
            Bestseller
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <span className="truncate rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500">
          {categories.find((c) => c.id === course.category)?.name}
        </span>

        <h3 className="mt-2 text-sm font-bold leading-snug text-slate-800 line-clamp-2">
          <Link href={`/courses/${course.id}/`} className="hover:text-emerald-700">
            {course.title}
          </Link>
        </h3>
        <p className="mt-1 text-xs text-slate-400">{course.instructor}</p>

        <div className="mt-1.5 flex items-center gap-2">
          <span className="text-sm font-bold text-amber-600">
            {typeof course.rating === "number" ? course.rating.toFixed(1) : "—"}
          </span>
          <div className="flex items-center">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                className={`h-3 w-3 ${
                  s <= Math.round(course.rating || 0)
                    ? "fill-amber-400 text-amber-400"
                    : "text-slate-200"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-slate-400">
            ({course.students?.toLocaleString("en-US")})
          </span>
        </div>

        <div className="mt-1.5 flex gap-3 text-xs text-slate-400">
          <span className="flex items-center gap-1">
            <Layers className="h-3 w-3" /> {course.modules.length}
          </span>
          <span className="flex items-center gap-1">
            <ListChecks className="h-3 w-3" /> {course.lectures}
          </span>
          <span>{course.duration}</span>
        </div>

        {course.modules?.[0]?.imageCredit && (
          <p className="mt-2 line-clamp-2 text-[10px] text-slate-400">
            Photo: {course.modules[0].imageCredit.title} ·{" "}
            {course.modules[0].imageCredit.license}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3">
          <span className="text-lg font-bold text-slate-800">${course.price}</span>
          <span className="flex items-center gap-1 text-xs font-semibold text-primary transition-colors group-hover:text-secondary">
            View course <ArrowRight className="h-3 w-3" />
          </span>
        </div>
      </div>
    </motion.a>
  );
}
