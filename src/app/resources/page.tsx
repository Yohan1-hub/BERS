import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Camera,
  ExternalLink,
  FileText,
  GraduationCap,
  HelpCircle,
  Layers,
  Library,
} from "lucide-react";
import catalog from "@/data/courses/catalog.json";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const courses = catalog as any[];
const totalLessons = courses.reduce((n, c) => n + c.lectures, 0);
const totalQuizzes = courses.reduce(
  (n, c) => n + c.modules.filter((m: any) => (m.quiz || []).length).length,
  0,
);

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-white pt-20 md:pt-32">
      <Header />

      <section className="border-b border-slate-200 bg-emerald-50/60">
        <div className="section-container py-10">
          <h1 className="text-3xl font-bold text-slate-800">Resources</h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-500">
            All study material published by BERS Institute: the RBT exam app, {courses.length}{" "}
            text courses, {totalLessons} lessons, {totalQuizzes} module quizzes and the credits for
            every open-licensed photo used on the site.
          </p>
        </div>
      </section>

      <div className="section-container space-y-12 py-10">
        {/* RBT */}
        <section>
          <h2 className="flex items-center gap-2 text-xl font-bold text-slate-800">
            <GraduationCap className="h-5 w-5 text-emerald-600" /> Exam preparation
          </h2>
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            <article className="rounded-xl border border-slate-200 p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-slate-800">RBT Exam Prep app</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Practical study tool with 260 practice questions, 91 flashcards, 33 abbreviations
                    and a bilingual study guide.
                  </p>
                </div>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                  Free
                </span>
              </div>
              <ul className="mt-4 grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
                <li className="flex items-center gap-2"><FileText className="h-4 w-4 text-emerald-600" /> 260 exam questions</li>
                <li className="flex items-center gap-2"><Library className="h-4 w-4 text-emerald-600" /> 91 flashcards</li>
                <li className="flex items-center gap-2"><BookOpen className="h-4 w-4 text-emerald-600" /> 33 abbreviations</li>
                <li className="flex items-center gap-2"><HelpCircle className="h-4 w-4 text-emerald-600" /> Study guide</li>
              </ul>
              <a
                href="/rbt/"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-700"
              >
                Open RBT app <ExternalLink className="h-4 w-4" />
              </a>
            </article>

            <article className="rounded-xl border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-800">Text courses &amp; drills</h3>
              <p className="mt-1 text-sm text-slate-500">
                Use the incident-command and planning courses as practical drill material for teams.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["ics-100", "emergency-planning", "first-aid", "risk-assessment"].map((id) => (
                  <Link
                    key={id}
                    href={`/courses/${id}/`}
                    className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                  >
                    {courses.find((c) => c.id === id)?.title || id}
                  </Link>
                ))}
              </div>
              <Link
                href="/courses/"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-900"
              >
                Browse all courses <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          </div>
        </section>

        {/* Course materials */}
        <section>
          <h2 className="flex items-center gap-2 text-xl font-bold text-slate-800">
            <Layers className="h-5 w-5 text-emerald-600" /> Course materials
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Every course contains text lessons and a quiz for each module.
          </p>
          <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3">Course</th>
                  <th className="px-4 py-3">Modules / lessons</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {courses.map((course) => (
                  <tr key={course.id} className="hover:bg-slate-50/60">
                    <td className="px-4 py-3 font-medium text-slate-700">
                      <Link href={`/courses/${course.id}/`} className="hover:text-emerald-700">
                        {course.title}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-slate-500">
                      {course.modules.length} / {course.lectures}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-3 text-xs font-semibold text-emerald-700">
                        <Link href={`/courses/${course.id}/learn/`}>Lessons</Link>
                        <Link href={`/courses/${course.id}/quiz/${course.modules[0].id}/`}>
                          First quiz
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Photo credits */}
        <section>
          <h2 className="flex items-center gap-2 text-xl font-bold text-slate-800">
            <Camera className="h-5 w-5 text-emerald-600" /> Photo credits &amp; licences
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            All module photos come from Openverse under CC0, CC BY, CC BY-SA or public-domain
            licences. Credits are shown in the course pages and listed here in full.
          </p>
          <div className="mt-4 space-y-3">
            {courses.map((course) => (
              <details
                key={course.id}
                className="rounded-xl border border-slate-200 bg-white open:shadow-sm"
              >
                <summary className="cursor-pointer px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  {course.title} ({course.modules.length} photos)
                </summary>
                <div className="border-t border-slate-100 px-5 py-3">
                  <ul className="space-y-2 text-xs text-slate-500">
                    {course.modules.map((module: any) => {
                      const credit = module.imageCredit;
                      if (!credit) return null;
                      return (
                        <li key={module.id} className="flex flex-wrap items-baseline gap-x-2">
                          <span className="font-semibold text-slate-600">{module.title}:</span>
                          {credit.sourceUrl ? (
                            <a
                              href={credit.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-emerald-700 underline hover:text-emerald-900"
                            >
                              {credit.title}
                            </a>
                          ) : (
                            <span>{credit.title}</span>
                          )}
                          <span>by {credit.creator}</span>
                          <a
                            href={credit.licenseUrl || credit.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-emerald-700 underline hover:text-emerald-900"
                          >
                            {credit.license}
                          </a>
                          <span>via {credit.provider}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </details>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
