import Link from "next/link";
import catalog from "@/data/courses/catalog.json";
import QuizClient from "./QuizClient";

const list = catalog as any[];

export function generateStaticParams(): { id: string; module: string }[] {
  return list.flatMap((course) =>
    course.modules.map((module: any) => ({ id: course.id, module: module.id })),
  );
}

export default function QuizPage({
  params,
}: {
  params: { id: string; module: string };
}) {
  const course = list.find((c: any) => c.id === params.id) || null;
  const module = course?.modules.find((m: any) => m.id === params.module) || null;

  if (!course || !module) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 pt-20 md:pt-32">
        <p className="text-lg text-slate-500">Quiz not found</p>
        <Link href="/courses/" className="text-sm text-emerald-600 underline">
          Browse courses
        </Link>
      </div>
    );
  }

  return <QuizClient course={course} module={module} />;
}
