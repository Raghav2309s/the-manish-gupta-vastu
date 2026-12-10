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
      className="mt-10 rounded-2xl border border-[#D4A84B] bg-[#FFFFFF] p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#13382C]">
            {locale === "hi" ? "वास्तु ज्ञान क्विज़ (+10 अंक)" : "Interactive Knowledge Check (+10 pts)"}
          </h2>
          <p className="mt-1 text-sm text-[#3D5248]">
            Test your grasp of this topic—each accurate choice awards +10 mastery points.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl bg-[#13382C] px-4 py-2 text-sm font-bold text-[#D4A84B]">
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
            <div key={q.id} className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F2] p-5">
              <p className="font-display text-base font-bold text-[#13382C]">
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
                      className={`flex min-h-11 items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-left text-sm font-medium transition-colors cursor-pointer ${
                        isRight
                          ? "border-[#13382C] bg-[#13382C] text-[#FAF7F2]"
                          : isPicked
                            ? "border-[#C26D2D] bg-[#C26D2D] text-[#FFFFFF]"
                            : "border-[#E5DEC9] bg-[#FFFFFF] text-[#13382C] hover:border-[#13382C]"
                      }`}
                    >
                      <span>{opt}</span>
                      {isRight && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D4A84B]" />}
                      {isPicked && !isRight && <XCircle className="h-4 w-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <p
                  className={`mt-3 text-xs font-semibold ${
                    correct ? "text-[#13382C]" : "text-[#C26D2D]"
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
