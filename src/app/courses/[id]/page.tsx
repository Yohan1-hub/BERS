import Link from "next/link";
import {
  ArrowLeft,
  Play,
  Check,
  CheckCircle2,
  Clock,
  GraduationCap,
  Users,
  Award,
  Globe,
  Layers,
  ListChecks,
  BookOpen,
  HelpCircle,
  Camera,
} from "lucide-react";
import catalog from "@/data/courses/catalog.json";
import { categories } from "@/data/courses";

const list = catalog as any[];

export function generateStaticParams(): { id: string }[] {
  return list.map((course) => ({ id: course.id }));
}

function PhotoCredit({ credit }: { credit: any }) {
  if (!credit) return null;
  return (
    <p className="mt-2 flex flex-wrap items-center gap-1 text-[11px] text-slate-400">
      <Camera className="h-3 w-3" />
      Photo:{" "}
      {credit.sourceUrl ? (
        <a
          href={credit.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-slate-600"
        >
          {credit.title}
        </a>
      ) : (
        credit.title
      )}
      <span>· {credit.creator} · </span>
      <a
        href={credit.licenseUrl || credit.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="underline hover:text-slate-600"
      >
        {credit.license}
      </a>
    </p>
  );
}

export default function CourseDetailPage({ params }: { params: { id: string } }) {
  const course = list.find((c: any) => c.id === params.id) || null;

  if (!course) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 pt-20 md:pt-32">
        <p className="text-lg text-slate-500">Course not found</p>
        <Link href="/courses/" className="text-sm text-emerald-600 underline">
          Browse courses
        </Link>
      </div>
    );
  }

  const allLessons = course.modules.flatMap((m: any) =>
    m.lessons.map((l: any) => ({ ...l, moduleTitle: m.title })),
  );
  const quizCount = course.modules.filter((m: any) => (m.quiz || []).length).length;

  const includes = [
    { icon: Clock, label: course.duration },
    { icon: Layers, label: `${course.modules.length} modules` },
    { icon: ListChecks, label: `${allLessons.length} lessons` },
    { icon: HelpCircle, label: `${quizCount} module quizzes` },
    { icon: Award, label: course.ceus || "0.2 CEUs" },
    { icon: Globe, label: "English" },
    { icon: GraduationCap, label: course.level || "Beginner" },
  ];

  return (
    <main className="min-h-screen bg-white pt-20 md:pt-32">
      <div className="section-container py-10">
        <Link
          href="/courses/"
          className="mb-6 flex items-center gap-1 text-sm font-medium text-emerald-600 hover:text-emerald-700"
        >
          <ArrowLeft className="h-4 w-4" /> Back to courses
        </Link>

        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold uppercase text-emerald-700">
                {course.status}
              </span>
              <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold uppercase text-primary">
                {categories.find((c) => c.id === course.category)?.name || course.category}
              </span>
              {course.featured && (
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold uppercase text-amber-700">
                  Bestseller
                </span>
              )}
            </div>

            <h1 className="text-3xl font-bold text-slate-800 md:text-4xl">{course.title}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
              <span className="flex items-center gap-1.5">
                <GraduationCap className="h-4 w-4 text-emerald-600" /> Instructor:{" "}
                <span className="font-medium text-slate-700">{course.instructor}</span>
              </span>
              {typeof course.rating === "number" && (
                <span className="text-amber-600">{course.rating.toFixed(1)} / 5</span>
              )}
              {typeof course.students === "number" && (
                <span className="flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-slate-400" />{" "}
                  {course.students.toLocaleString("en-US")} enrolled
                </span>
              )}
            </div>

            <p className="mt-4 text-lg leading-relaxed text-slate-500">{course.description}</p>

            <figure className="mt-8 overflow-hidden rounded-xl border border-slate-200">
              {course.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={course.image}
                  alt={course.modules?.[0]?.imageCredit?.title || course.title}
                  className="aspect-video w-full object-cover"
                />
              ) : null}
              <figcaption className="bg-slate-50 px-4 py-2">
                <PhotoCredit credit={course.modules?.[0]?.imageCredit} />
              </figcaption>
            </figure>

            {course.whatYouLearn?.length > 0 && (
              <div className="mt-8 rounded-xl border border-slate-200 p-6">
                <h2 className="text-lg font-bold text-slate-800">What you&apos;ll learn</h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {course.whatYouLearn.map((item: string, i: number) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {(course.prerequisites || course.audience) && (
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {course.prerequisites && (
                  <div className="rounded-xl border border-slate-200 p-6">
                    <h3 className="flex items-center gap-2 text-sm font-bold text-slate-800">
                      <Check className="h-4 w-4 text-emerald-600" /> Prerequisites
                    </h3>
                    <p className="mt-2 text-sm text-slate-500">{course.prerequisites}</p>
                  </div>
                )}
                {course.audience && (
                  <div className="rounded-xl border border-slate-200 p-6">
                    <h3 className="flex items-center gap-2 text-sm font-bold text-slate-800">
                      <Users className="h-4 w-4 text-emerald-600" /> Who this course is for
                    </h3>
                    <p className="mt-2 text-sm text-slate-500">{course.audience}</p>
                  </div>
                )}
              </div>
            )}

            <div className="mt-8">
              <div className="mb-4 flex items-end justify-between gap-4">
                <h2 className="text-lg font-bold text-slate-800">Course content</h2>
                <p className="text-xs text-slate-400">
                  {course.modules.length} modules · {allLessons.length} lessons · {quizCount} quizzes
                </p>
              </div>

              <div className="space-y-4">
                {course.modules.map((module: any) => (
                  <div key={module.id} className="overflow-hidden rounded-xl border border-slate-200">
                    <div className="border-b border-slate-100 bg-slate-50/60 p-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                        Module {module.order}
                      </p>
                      <h3 className="mt-0.5 font-semibold text-slate-800">{module.title}</h3>
                      <p className="mt-1 text-sm text-slate-500">{module.description}</p>
                      <div className="mt-3 grid gap-3 sm:grid-cols-[180px_1fr] sm:items-start">
                        {module.image && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={module.image}
                            alt={module.imageCredit?.title || module.title}
                            className="h-24 w-full rounded-lg object-cover"
                          />
                        )}
                        <div>
                          <PhotoCredit credit={module.imageCredit} />
                          <Link
                            href={`/courses/${course.id}/quiz/${module.id}/`}
                            className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                          >
                            <HelpCircle className="h-3.5 w-3.5" /> Take module quiz (
                            {(module.quiz || []).length} questions)
                          </Link>
                        </div>
                      </div>
                    </div>

                    {module.lessons.map((lesson: any) => (
                      <div
                        key={lesson.id}
                        className="flex items-start gap-3 border-b border-slate-100 p-4 last:border-0 hover:bg-slate-50/50"
                      >
                        <span className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                          <Play className="h-3 w-3" />
                        </span>
                        <div>
                          <p className="text-sm font-medium text-slate-700">
                            {lesson.order}. {lesson.title}
                          </p>
                          <p className="mt-0.5 text-sm text-slate-500">{lesson.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-36 rounded-xl border border-slate-200 shadow-sm">
              <div className="border-b border-slate-100 p-4 pb-3">
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-slate-800">${course.price}</span>
                  <span className="text-xs text-slate-400">one-time</span>
                </div>
              </div>
              <div className="space-y-4 p-4">
                <Link
                  href={`/courses/${course.id}/checkout/`}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-primary-700 hover:shadow-lg"
                >
                  <Play className="h-4 w-4" /> Start Course
                </Link>
                <Link
                  href={`/courses/${course.id}/learn/`}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 transition-all hover:border-slate-300"
                >
                  <BookOpen className="h-4 w-4" /> Preview lessons
                </Link>
                <ul className="space-y-3">
                  {includes.map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-slate-600">
                      <item.icon className="h-4 w-4 shrink-0 text-primary" />
                      {item.label}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-slate-100 bg-slate-50/60 p-4">
                <p className="text-xs text-slate-500">
                  All lessons are text-based and available on this device after the demo checkout.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-2xl bg-gradient-to-r from-primary to-emerald-700 p-8 text-center text-white">
          <h2 className="text-xl font-bold">Ready to take the course?</h2>
          <p className="mx-auto mt-1 max-w-xl text-sm text-emerald-50">
            Complete {course.title} at your own pace, answer every module quiz and review your results.
          </p>
          <Link
            href={`/courses/${course.id}/checkout/`}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-8 py-3 text-sm font-semibold text-primary transition-all hover:bg-emerald-50 hover:shadow-lg"
          >
            <Play className="h-4 w-4" /> Start Course
          </Link>
        </div>
      </div>
    </main>
  );
}
