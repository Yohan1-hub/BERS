"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  ChevronRight,
  XCircle,
} from "lucide-react";

type QuizQuestion = {
  q: string;
  options: string[];
  answer: number;
  explanation: string;
};

export default function QuizClient({ course, module }: { course: any; module: any }) {
  const questions: QuizQuestion[] = module.quiz || [];
  const storageKey = `bers_quiz_${course.id}_${module.id}`;

  const [answers, setAnswers] = useState<number[]>(() => questions.map(() => -1));
  const [submitted, setSubmitted] = useState(false);
  const [previous, setPrevious] = useState<any>(null);

  useEffect(() => {
    try {
      setPrevious(JSON.parse(window.localStorage.getItem(storageKey) || "null"));
    } catch {
      setPrevious(null);
    }
  }, [storageKey]);

  const score = answers.reduce(
    (n, answer, i) => n + (answer === questions[i]?.answer ? 1 : 0),
    0,
  );
  const percent = questions.length ? Math.round((score / questions.length) * 100) : 0;
  const passed = percent >= 75;

  const nextModule = course.modules.findIndex((m: any) => m.id === module.id) + 1;
  const following = course.modules[nextModule];

  function submit() {
    if (submitted || answers.some((a) => a < 0)) return;
    setSubmitted(true);
    const result = {
      score,
      total: questions.length,
      percent,
      passed,
      date: new Date().toISOString(),
    };
    setPrevious(result);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(storageKey, JSON.stringify(result));
    }
  }

  function retry() {
    setAnswers(questions.map(() => -1));
    setSubmitted(false);
  }

  return (
    <main className="min-h-screen bg-white pt-20 md:pt-32">
      <div className="section-container max-w-4xl py-10">
        <Link
          href={`/courses/${course.id}/`}
          className="mb-6 flex items-center gap-1 text-sm font-medium text-emerald-600 hover:text-emerald-700"
        >
          <ArrowLeft className="h-4 w-4" /> Back to course
        </Link>

        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-6">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-emerald-700">
            <HelpCircle className="h-4 w-4" /> Module {module.order} quiz
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-800">{module.title}</h1>
          <p className="mt-1 text-sm text-slate-500">
            {course.title} · {questions.length} questions · Passing score 75%
          </p>
          {previous && !submitted && (
            <p className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs text-slate-500">
              {previous.passed ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <XCircle className="h-3.5 w-3.5 text-amber-600" />
              )}
              Last attempt: {previous.score}/{previous.total} ({previous.percent}%)
            </p>
          )}
        </div>

        {questions.length === 0 ? (
          <p className="mt-8 text-slate-500">This module does not have a quiz yet.</p>
        ) : (
          <form
            className="mt-6 space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
          >
            {questions.map((question, qi) => {
              const chosen = answers[qi];
              const correct = chosen === question.answer;
              return (
                <div key={qi} className="rounded-xl border border-slate-200 p-5">
                  <p className="font-semibold text-slate-800">
                    {qi + 1}. {question.q}
                  </p>
                  <div className="mt-3 space-y-2">
                    {question.options.map((option, oi) => {
                      const isAnswer = oi === question.answer;
                      const isChosen = oi === chosen;
                      let style =
                        "border-slate-200 bg-white hover:bg-slate-50 cursor-pointer";
                      if (submitted && isAnswer)
                        style = "border-emerald-400 bg-emerald-50 cursor-default";
                      else if (submitted && isChosen)
                        style = "border-rose-400 bg-rose-50 cursor-default";
                      else if (isChosen)
                        style = "border-emerald-400 bg-emerald-50 cursor-pointer";
                      return (
                        <label
                          key={oi}
                          className={`flex items-start gap-3 rounded-lg border px-3 py-2.5 text-sm text-slate-600 transition-colors ${style}`}
                        >
                          <input
                            type="radio"
                            name={`q-${qi}`}
                            checked={isChosen}
                            disabled={submitted}
                            onChange={() =>
                              setAnswers((prev) => {
                                const next = [...prev];
                                next[qi] = oi;
                                return next;
                              })
                            }
                            className="mt-0.5 h-4 w-4 accent-emerald-600"
                          />
                          <span>{option}</span>
                          {submitted && isAnswer && (
                            <CheckCircle2 className="ml-auto h-4 w-4 shrink-0 text-emerald-600" />
                          )}
                          {submitted && isChosen && !isAnswer && (
                            <XCircle className="ml-auto h-4 w-4 shrink-0 text-rose-600" />
                          )}
                        </label>
                      );
                    })}
                  </div>
                  {submitted && (
                    <p
                      className={`mt-3 text-sm ${
                        correct ? "text-emerald-700" : "text-amber-700"
                      }`}
                    >
                      {correct ? "Correct. " : "Not quite. "}
                      {question.explanation}
                    </p>
                  )}
                </div>
              );
            })}

            {!submitted ? (
              <button
                type="submit"
                disabled={answers.some((a) => a < 0)}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Submit answers
              </button>
            ) : (
              <div
                className={`rounded-xl border p-6 ${
                  passed
                    ? "border-emerald-200 bg-emerald-50"
                    : "border-amber-200 bg-amber-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  {passed ? (
                    <CheckCircle2 className="h-8 w-8 text-emerald-600" />
                  ) : (
                    <XCircle className="h-8 w-8 text-amber-600" />
                  )}
                  <div>
                    <h2
                      className={`text-lg font-bold ${passed ? "text-emerald-800" : "text-amber-800"}`}
                    >
                      {passed ? "Quiz passed" : "Keep practising"}
                    </h2>
                    <p className={`text-sm ${passed ? "text-emerald-700" : "text-amber-700"}`}>
                      You scored {score}/{questions.length} ({percent}%). Your result was saved on
                      this device.
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={retry}
                    className="inline-flex items-center gap-2 rounded-lg border-2 border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:border-slate-300"
                  >
                    <RotateCcw className="h-4 w-4" /> Try again
                  </button>
                  <Link
                    href={`/courses/${course.id}/learn/`}
                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700"
                  >
                    Back to lessons
                  </Link>
                  {following && (
                    <Link
                      href={`/courses/${course.id}/quiz/${following.id}/`}
                      className="inline-flex items-center gap-2 rounded-lg border-2 border-emerald-200 px-4 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50"
                    >
                      Next module <ChevronRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </div>
            )}
          </form>
        )}
      </div>
    </main>
  );
}
