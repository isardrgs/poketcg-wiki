"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AppLang, QuizQuestion, UI_TEXT } from "@/lib/i18n";
import { PixelPokeball, PixelTrophy } from "../PixelIcons";

const QUESTIONS_PER_ROUND = 5;

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

interface QuizViewProps {
  lang: AppLang;
  onAnswerFeedback: (correct: boolean) => void;
}

export function QuizView({ lang, onAnswerFeedback }: QuizViewProps) {
  const [roundQuestions, setRoundQuestions] = useState<QuizQuestion[]>([]);
  const [shuffledOptions, setShuffledOptions] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  const t = UI_TEXT[lang].quiz;

  const startGame = useCallback(() => {
    const pool = UI_TEXT[lang].quiz.questions;
    const picked = shuffleArray(pool).slice(0, QUESTIONS_PER_ROUND);
    setRoundQuestions(picked);
    setCurrentIndex(0);
    setScore(0);
    setSelectedOption(null);
    setFinished(false);
    if (picked.length > 0) {
      setShuffledOptions(shuffleArray(picked[0].options));
    }
  }, [lang]);

  useEffect(() => {
    startGame();
  }, [startGame]);

  const currentQuestion = roundQuestions[currentIndex];

  const handleSelectOption = (option: string) => {
    if (selectedOption || !currentQuestion) return;

    setSelectedOption(option);
    const isCorrect = option === currentQuestion.answer;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
    onAnswerFeedback(isCorrect);

    setTimeout(() => {
      const nextIdx = currentIndex + 1;
      if (nextIdx < roundQuestions.length) {
        setCurrentIndex(nextIdx);
        setSelectedOption(null);
        setShuffledOptions(shuffleArray(roundQuestions[nextIdx].options));
      } else {
        setFinished(true);
      }
    }, 650);
  };

  if (roundQuestions.length === 0) return null;

  const progressPercent = finished
    ? 100
    : Math.round((currentIndex / roundQuestions.length) * 100);

  return (
    <div className="max-w-2xl mx-auto py-3">
      <div className="pixel-box bg-[#1B213D] overflow-hidden">
        <div className="bg-[#E3350D] border-b-2 border-[#090B16] px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PixelTrophy className="w-4 h-4 text-[#FFCB05]" />
            <span className="font-pixel text-[10px] sm:text-xs text-white">
              POKEQUIZ.BAT
            </span>
          </div>
          <span className="font-pixel text-[9px] text-[#FFCB05]">
            {t.points}: {score}/{roundQuestions.length}
          </span>
        </div>

        <div className="bg-[#13172B] px-4 py-2.5 border-b-2 border-[#090B16] flex items-center gap-3">
          <span className="font-pixel text-[9px] text-[#4ADE80] shrink-0">
            EXP
          </span>
          <div className="flex-1 h-3.5 bg-[#090B16] p-0.5 border border-[#3D487A]">
            <div
              className="h-full bg-[#4ADE80] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="font-pixel text-[9px] text-slate-300 shrink-0">
            {finished
              ? t.end
              : `${currentIndex + 1}/${roundQuestions.length}`}
          </span>
        </div>

        <div className="p-5 sm:p-7">
          {finished ? (
            <div className="flex flex-col items-center text-center gap-4 py-4">
              <PixelPokeball className="w-12 h-12" />
              <h2 className="font-pixel text-base sm:text-lg text-[#FFCB05]">
                {t.completed}
              </h2>
              <p className="text-sm sm:text-base text-slate-200 max-w-md leading-relaxed">
                {score === roundQuestions.length
                  ? t.perfect(score, roundQuestions.length)
                  : score >= 3
                    ? t.good(score, roundQuestions.length)
                    : t.train(score, roundQuestions.length)}
              </p>
              <button
                type="button"
                onClick={startGame}
                className="pixel-btn mt-2 bg-[#FFCB05] text-[#090B16] px-5 py-2.5 font-pixel text-xs cursor-pointer"
              >
                {t.playAgain}
              </button>
            </div>
          ) : (
            currentQuestion && (
              <div className="flex flex-col gap-5">
                <div className="bg-[#0F1326] border-2 border-[#090B16] p-4 shadow-[inset_2px_2px_0_rgba(0,0,0,0.5)]">
                  <span className="font-pixel text-[9px] text-[#38BDF8] block mb-2">
                    {t.questionOf(currentIndex + 1, roundQuestions.length)}
                  </span>
                  <h2 className="text-sm sm:text-base font-semibold text-white leading-relaxed">
                    {currentQuestion.question}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {shuffledOptions.map((option) => {
                    let btnColor =
                      "bg-[#242C54] hover:bg-[#313B70] text-slate-100";
                    if (selectedOption) {
                      if (option === currentQuestion.answer) {
                        btnColor = "bg-[#16A34A] text-white";
                      } else if (option === selectedOption) {
                        btnColor = "bg-[#DC2626] text-white";
                      } else {
                        btnColor = "bg-[#191F3A] text-slate-400 opacity-60";
                      }
                    }

                    return (
                      <button
                        key={option}
                        type="button"
                        disabled={selectedOption !== null}
                        onClick={() => handleSelectOption(option)}
                        className={`pixel-btn p-3.5 text-left text-xs sm:text-sm font-medium cursor-pointer disabled:cursor-default ${btnColor}`}
                      >
                        <span className="font-pixel text-[10px] mr-2 opacity-75">
                          &gt;
                        </span>
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
