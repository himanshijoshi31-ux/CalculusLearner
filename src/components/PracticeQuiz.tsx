import React, { useState } from "react";
import { quizQuestions } from "../data/syllabus";
import { Award, Check, X, RotateCcw, AlertCircle, Sparkles } from "lucide-react";

export default function PracticeQuiz() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showSummary, setShowSummary] = useState(false);

  const currentQuestion = quizQuestions[currentIndex];

  const handleOptionSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);

    if (idx === currentQuestion.correctIndex) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setIsAnswered(false);

    if (currentIndex < quizQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setShowSummary(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setShowSummary(false);
  };

  return (
    <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl border border-white/[0.06] shadow-2xl p-6 overflow-hidden">
      {/* Quiz Header */}
      <div className="flex justify-between items-start border-b border-white/[0.06] pb-5 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-emerald-500/10 text-emerald-300 text-xs font-semibold px-2.5 py-1 rounded-md flex items-center gap-1 border border-emerald-500/20">
              <Award className="w-3.5 h-3.5" />
              Self-Assessment
            </span>
            <span className="text-slate-400 text-xs font-mono">Exam preparation</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            Calculus Concept Quiz
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Test your understanding of B.Tech Calculus topics with our instant-grading practice module.
          </p>
        </div>
        
        {/* Progress Badge */}
        {!showSummary && (
          <div className="bg-slate-950 border border-white/[0.06] px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold text-slate-300 shrink-0">
            {currentIndex + 1} of {quizQuestions.length}
          </div>
        )}
      </div>

      {showSummary ? (
        /* SUMMARY STATS PANEL */
        <div className="text-center py-10 max-w-md mx-auto space-y-6 animate-fadeIn">
          <div className="relative inline-block">
            <div className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20 shadow-inner">
              <Award className="w-12 h-12 text-emerald-400" />
            </div>
            <span className="absolute -top-1 -right-1 bg-amber-500 text-white p-1.5 rounded-full shadow-lg animate-bounce">
              <Sparkles className="w-4 h-4" />
            </span>
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl font-extrabold text-white">Quiz Completed!</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Congratulations on completing the B.Tech concepts practice test. Here is your evaluation score:
            </p>
          </div>

          {/* Score Circle display */}
          <div className="bg-slate-950 border border-white/[0.05] p-5 rounded-2xl flex items-center justify-around">
            <div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono">Final Score</div>
              <div className="text-3xl font-black text-white font-mono mt-1">
                {score} <span className="text-lg text-slate-500 font-medium">/ {quizQuestions.length}</span>
              </div>
            </div>
            <div className="w-px h-10 bg-white/[0.06]"></div>
            <div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono">Accuracy</div>
              <div className="text-3xl font-black text-emerald-400 font-mono mt-1">
                {Math.round((score / quizQuestions.length) * 100)}%
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            {score === quizQuestions.length
              ? "Flawless score! You possess a perfect theoretical understanding of B.Tech Calculus."
              : score >= quizQuestions.length / 2
              ? "Good effort! Go through the worked formulas and explanations to lock in a higher grade."
              : "Review the formulas and worked example derivations in the syllabus tab to build stronger fundamentals."}
          </p>

          <button
            onClick={handleRestart}
            className="w-full bg-white text-slate-950 font-bold py-3 rounded-xl hover:bg-slate-200 transition-all flex items-center justify-center gap-2 shadow-lg text-sm"
          >
            <RotateCcw className="w-4 h-4" />
            Practice Quiz Again
          </button>
        </div>
      ) : (
        /* QUIZ QUESTION INTERACTIVE LAYOUT */
        <div className="space-y-6">
          {/* Question Text block */}
          <div className="bg-slate-950 border border-white/[0.05] rounded-xl p-5 shadow-inner">
            <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider font-mono">
              Question {currentIndex + 1}
            </span>
            <p className="text-base font-bold text-slate-200 mt-2 leading-relaxed">
              {currentQuestion.question}
            </p>
          </div>

          {/* Options list */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {currentQuestion.options.map((option, idx) => {
              let btnClass = "bg-slate-950 border-white/[0.05] text-slate-300 hover:bg-slate-900 hover:text-white";
              let iconElement = null;

              if (isAnswered) {
                if (idx === currentQuestion.correctIndex) {
                  btnClass = "bg-emerald-500/10 border-emerald-500 text-emerald-300 font-semibold shadow-md shadow-emerald-950/30";
                  iconElement = <Check className="w-4 h-4 text-emerald-400 shrink-0" />;
                } else if (idx === selectedOption) {
                  btnClass = "bg-rose-500/10 border-rose-500 text-rose-300 font-semibold shadow-md shadow-rose-950/30";
                  iconElement = <X className="w-4 h-4 text-rose-400 shrink-0" />;
                } else {
                  btnClass = "bg-slate-950/40 border-white/[0.02] text-slate-500 opacity-50 cursor-not-allowed";
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleOptionSelect(idx)}
                  disabled={isAnswered}
                  className={`w-full text-left p-4 rounded-xl border text-xs font-medium transition-all flex items-center justify-between gap-4 ${btnClass}`}
                >
                  <span className="font-sans leading-relaxed">{option}</span>
                  {iconElement}
                </button>
              );
            })}
          </div>

          {/* Feedback/Explanation Panel */}
          {isAnswered && (
            <div className="bg-slate-950 rounded-xl p-5 border border-white/[0.06] space-y-3 animate-fadeIn font-sans shadow-2xl">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-300 font-mono">
                <AlertCircle className="w-4 h-4 text-indigo-400" />
                EXAMINATION EXPLANATION
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-mono bg-slate-900 border border-white/[0.04] p-3 rounded-lg">
                {currentQuestion.explanation}
              </p>
              
              <div className="flex justify-end pt-2">
                <button
                  onClick={handleNext}
                  className="bg-white text-slate-950 font-bold px-5 py-2.5 rounded-lg hover:bg-slate-200 transition-colors text-xs flex items-center gap-1.5"
                >
                  {currentIndex === quizQuestions.length - 1 ? "Finish and View Results" : "Next Question"}
                  <Check className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
