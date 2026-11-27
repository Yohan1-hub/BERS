"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  BookOpen,
  Layers,
  ListChecks,
  Star,
  ArrowRight,
} from "lucide-react";
import catalog from "@/data/courses/catalog.json";
import { categories } from "@/data/courses";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const courses = catalog as any[];

export default function CoursesPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return courses.filter((course) => {
      const matchCategory = category === "all" || course.category === category;
      const matchSearch =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.description.toLowerCase().includes(q);
      return matchCategory && matchSearch;
    });
  }, [search, category]);

  const totalLessons = courses.reduce((n, c) => n + c.lectures, 0);
  const totalQuizzes = courses.reduce(
    (n, c) => n + c.modules.filter((m: any) => (m.quiz || []).length).length,
    0,
  );

  return (
    <div className="min-h-screen bg-white pt-20 md:pt-32">
      <Header />

      <section className="border-b border-slate-200 bg-slate-50/60">
        <div className="section-container py-8 sm:py-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-800">Courses</h1>
              <p className="mt-2 max-w-2xl text-sm text-slate-500">
                {courses.length} complete text courses · {totalLessons} lessons · {totalQuizzes}{" "}
                module quizzes. Every module includes an open-licensed photo with its credit.
              </p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search courses..."
                className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-10 pr-4 text-sm outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <button
              onClick={() => setCategory("all")}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                category === "all"
                  ? "bg-slate-800 text-white"
                  : "bg-white text-slate-600 hover:bg-slate-200"
              }`}
            >
              All ({courses.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                  category === cat.id
                    ? "bg-slate-800 text-white"
                    : "bg-white text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat.name} ({courses.filter((c) => c.category === cat.id).length})
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="section-container py-10">
        <p className="mb-5 text-sm text-slate-500">
          {filtered.length} course{filtered.length !== 1 && "s"}
        </p>

        {filtered.length === 0 ? (
          <div className="rounded-xl border-2 border-dashed border-slate-200 py-20 text-center text-slate-400">
            <BookOpen className="mx-auto mb-3 h-10 w-10" />
            No courses match your search.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((course) => (
              <article
                key={course.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-lg"
              >
                <Link href={`/courses/${course.id}/`} className="relative block h-44 overflow-hidden bg-slate-100">
                  {course.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={course.image}
                      alt={course.modules?.[0]?.imageCredit?.title || course.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-slate-300">
                      <BookOpen className="h-12 w-12" />
                    </div>
                  )}
                  {course.featured && (
                    <span className="absolute left-3 top-3 rounded-full bg-amber-400 px-2.5 py-0.5 text-[11px] font-bold text-amber-950">
                      Bestseller
                    </span>
                  )}
                </Link>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span className="uppercase tracking-wide text-emerald-700">
                      {categories.find((c) => c.id === course.category)?.name || course.category}
                    </span>
                    {typeof course.rating === "number" && (
                      <span className="flex items-center gap-1 text-amber-600">
                        <Star className="h-3 w-3 fill-amber-400" /> {course.rating.toFixed(1)}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-2 text-base font-bold leading-snug text-slate-800">
                    <Link href={`/courses/${course.id}/`} className="hover:text-emerald-700">
                      {course.title}
                    </Link>
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm text-slate-500">{course.description}</p>

                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Layers className="h-3.5 w-3.5 text-emerald-600" /> {course.modules.length} modules
                    </span>
                    <span className="flex items-center gap-1">
                      <ListChecks className="h-3.5 w-3.5 text-emerald-600" /> {course.lectures} lessons
                    </span>
                    <span>{course.duration}</span>
                  </div>

                  {course.modules?.[0]?.imageCredit && (
                    <p className="mt-3 text-[10px] leading-snug text-slate-400">
                      Photo:{" "}
                      {course.modules[0].imageCredit.sourceUrl ? (
                        <a
                          href={course.modules[0].imageCredit.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline hover:text-slate-600"
                        >
                          {course.modules[0].imageCredit.title}
                        </a>
                      ) : (
                        course.modules[0].imageCredit.title
                      )}{" "}
                      · {course.modules[0].imageCredit.creator} · {course.modules[0].imageCredit.license}
                    </p>
                  )}

                  <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="text-lg font-bold text-slate-800">${course.price}</span>
                    <Link
                      href={`/courses/${course.id}/`}
                      className="flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:text-emerald-900"
                    >
                      View course <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
