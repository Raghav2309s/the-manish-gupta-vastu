"use client";

import React, { useState } from "react";
import { Award, CheckCircle2, XCircle } from "lucide-react";
import type { QuizQuestion } from "@/data/guides";
import { useApp } from "@/components/AppProvider";

export function GuideQuiz({ quiz }: { quiz: QuizQuestion[] }) {
  const { locale } = useApp();
  const [selected, setSelected] = useState<Record<string, number>>({});

  const totalPoints = quiz.reduce((acc, q) => {
    const choice = selected[q.id];
    return choice === q.correctIndex ? acc + 10 : acc;
  }, 0);

  return (
    <section
      data-testid="guide-quiz"
      className="mt-10 rounded-[4px] border border-[#C8A25A]/55 bg-[#FFFFFF] p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#23150F]">
            {locale === "hi" ? "वास्तु ज्ञान क्विज़ (+10 अंक)" : "Interactive Knowledge Check (+10 pts)"}
          </h2>
          <p className="mt-1 text-sm text-[#55443B]">
            {locale === "hi"
              ? "इस अध्याय की समझ परखें — प्रत्येक सही उत्तर पर +10 अंक।"
              : "Test your grasp of this topic—each accurate choice awards +10 mastery points."}
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-[4px] bg-[#23150F] px-4 py-2 text-sm font-bold text-[#C8A25A]">
          <Award className="h-4 w-4" aria-hidden="true" />
          <span className="tabular-nums" data-testid="quiz-score">
            Score: {totalPoints} / {quiz.length * 10} pts
          </span>
        </div>
      </div>

      <div className="mt-6 space-y-6">
        {quiz.map((q, idx) => {
          const picked = selected[q.id];
          const answered = picked !== undefined;
          const correct = picked === q.correctIndex;

          return (
            <div key={q.id} className="rounded-[4px] border border-[#E6DFD3] bg-[#FAF8F5] p-5">
              <p className="font-display text-base font-bold text-[#23150F]">
                Q{idx + 1}. {locale === "hi" ? q.questionHi : q.questionEn}
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, optIdx) => {
                  const isPicked = picked === optIdx;
                  const isRight = answered && optIdx === q.correctIndex;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSelected((prev) => ({ ...prev, [q.id]: optIdx }))}
                      className={`flex min-h-11 items-center justify-between gap-2 rounded-[4px] border px-3.5 py-2 text-left text-sm font-medium transition-colors cursor-pointer ${
                        isRight
                          ? "border-[#23150F] bg-[#23150F] text-[#FAF8F5]"
                          : isPicked
                            ? "border-[#6E1D1B] bg-[#6E1D1B] text-[#FAF8F5]"
                            : "border-[#E6DFD3] bg-[#FFFFFF] text-[#23150F] hover:border-[#6E1D1B]"
                      }`}
                    >
                      <span>{opt}</span>
                      {isRight && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C8A25A]" />}
                      {isPicked && !isRight && <XCircle className="h-4 w-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <p
                  className={`mt-3 text-xs font-semibold ${
                    correct ? "text-[#23150F]" : "text-[#6E1D1B]"
                  }`}
                >
                  {correct ? "+10 pts! " : "Note: "}
                  {q.explanationEn}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
