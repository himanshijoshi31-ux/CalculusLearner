import React, { useState } from "react";
import SyllabusTopics from "./components/SyllabusTopics";
import CalculusExplorer from "./components/CalculusExplorer";
import StepByStepSolver from "./components/StepByStepSolver";
import FormulaSheet from "./components/FormulaSheet";
import PracticeQuiz from "./components/PracticeQuiz";

import {
  BookOpen,
  Activity,
  Calculator,
  FileText,
  Award,
  GraduationCap,
  Sparkles,
  Compass
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"syllabus" | "explorer" | "solvers" | "formulas" | "quiz" >("syllabus");

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500/30 selection:text-white sleek-grid-bg">
      
      {/* Premium Header / Brand Bar */}
      <header className="bg-slate-900/80 backdrop-blur-md border-b border-white/[0.06] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Title / Brand */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-tr from-indigo-500 to-violet-600 rounded-xl flex items-center justify-center text-white shadow-[0_0_20px_rgba(99,102,241,0.3)]">
                <GraduationCap className="w-5.5 h-5.5" />
              </div>
              <div>
                <span className="font-display font-black text-base tracking-tight text-white flex items-center gap-1.5 uppercase">
                  B.Tech Calculus
                  <span className="bg-indigo-500/10 text-indigo-300 text-[10px] font-bold px-1.5 py-0.5 rounded border border-indigo-500/20">
                    Sleek Core
                  </span>
                </span>
                <p className="text-[9px] font-medium text-slate-400 uppercase tracking-widest font-mono">
                  Engineering Mathematics Hub
                </p>
              </div>
            </div>

            {/* Quick stats panel (Desktop) */}
            <div className="hidden lg:flex items-center gap-6 text-[11px] font-mono">
              <div className="text-right">
                <div className="text-slate-500 uppercase text-[9px] font-bold">COURSE SYLLABUS</div>
                <div className="font-bold text-slate-300">Mathematics-I & II</div>
              </div>
              <div className="h-6 w-px bg-white/[0.06]"></div>
              <div className="text-right">
                <div className="text-slate-500 uppercase text-[9px] font-bold">ACCELERATED CREDITS</div>
                <div className="font-bold text-indigo-400">4.0 B.Tech Credits</div>
              </div>
              <div className="h-6 w-px bg-white/[0.06]"></div>
              <div className="text-right">
                <div className="text-slate-500 uppercase text-[9px] font-bold">STUDY ASSETS</div>
                <div className="font-bold text-emerald-400">Dynamic Labs & Solvers</div>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* Hero Welcome banner */}
      <section className="relative overflow-hidden bg-slate-900 border-b border-white/[0.06] py-10">
        {/* Glow ambient effects */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-80 bg-violet-500/5 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Hero details */}
            <div className="md:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-1.5 bg-white/[0.04] px-3 py-1 rounded-full text-[11px] text-indigo-300 font-semibold border border-white/[0.06] backdrop-blur-xs">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                Semester Exam Companion for Engineering Students
              </div>
              
              <h1 className="text-3xl md:text-4xl font-display font-extrabold text-white tracking-tight leading-tight">
                Master Higher Calculus &amp; Differential Forms
              </h1>
              
              <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
                Unlock deep, visual understanding of successive differentiation, partial variables, double integration, vector fields, and classic boundary theorems. Built for the rigorous demands of B.Tech curricula.
              </p>

              {/* Syllabus pills */}
              <div className="flex flex-wrap gap-2 pt-2">
                {["Leibnitz Theorem", "Jacobians", "Euler's Theorem", "Multiple Integrals", "Gauss & Stokes' Theorems"].map((topic, i) => (
                  <span key={i} className="text-[10px] font-semibold bg-slate-800/60 text-slate-300 px-2.5 py-1 rounded-md border border-white/[0.05] font-mono">
                    #{topic}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick summary card */}
            <div className="md:col-span-4 bg-slate-900/50 rounded-2xl p-5 border border-white/[0.06] backdrop-blur-sm shadow-2xl space-y-3 font-mono text-xs">
              <div className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Compass className="w-4 h-4" />
                ENGINEERING LEARNING PORTAL
              </div>
              <ul className="space-y-2.5 text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span>Syllabus-aligned worked proofs</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span>Interactive Riemann and tangent graphers</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span>Variable-driven algebraic derivation engines</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span>Formulation reference with LaTeX index</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* Main Tabbed Navigation Menu */}
      <section className="bg-slate-950/80 backdrop-blur-md border-b border-white/[0.06] sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-1 py-3 overflow-x-auto scrollbar-none" aria-label="Tabs">
            <button
              onClick={() => setActiveTab("syllabus")}
              className={`flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-semibold rounded-xl shrink-0 transition-all ${
                activeTab === "syllabus"
                  ? "bg-indigo-600 text-white shadow-[0_0_20px_rgba(99,102,241,0.25)]"
                  : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Syllabus &amp; Notes
            </button>
            
            <button
              onClick={() => setActiveTab("explorer")}
              className={`flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-semibold rounded-xl shrink-0 transition-all ${
                activeTab === "explorer"
                  ? "bg-emerald-600 text-white shadow-[0_0_20px_rgba(16,185,129,0.25)]"
                  : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]"
              }`}
            >
              <Activity className="w-4 h-4" />
              Calculus Explorer
            </button>
            
            <button
              onClick={() => setActiveTab("solvers")}
              className={`flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-semibold rounded-xl shrink-0 transition-all ${
                activeTab === "solvers"
                  ? "bg-purple-600 text-white shadow-[0_0_20px_rgba(147,51,234,0.25)]"
                  : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]"
              }`}
            >
              <Calculator className="w-4 h-4" />
              Derivation Solvers
            </button>
            
            <button
              onClick={() => setActiveTab("formulas")}
              className={`flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-semibold rounded-xl shrink-0 transition-all ${
                activeTab === "formulas"
                  ? "bg-amber-600 text-white shadow-[0_0_20px_rgba(217,119,6,0.25)]"
                  : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]"
              }`}
            >
              <FileText className="w-4 h-4" />
              Formula Sheet
            </button>
            
            <button
              onClick={() => setActiveTab("quiz")}
              className={`flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-semibold rounded-xl shrink-0 transition-all ${
                activeTab === "quiz"
                  ? "bg-sky-600 text-white shadow-[0_0_20px_rgba(14,165,233,0.25)]"
                  : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]"
              }`}
            >
              <Award className="w-4 h-4" />
              Concept Quiz
            </button>
          </nav>
        </div>
      </section>

      {/* Active Tab View Window */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
        
        {activeTab === "syllabus" && <SyllabusTopics />}
        {activeTab === "explorer" && <CalculusExplorer />}
        {activeTab === "solvers" && <StepByStepSolver />}
        {activeTab === "formulas" && <FormulaSheet />}
        {activeTab === "quiz" && <PracticeQuiz />}

      </main>

      {/* Footer area with academic compliance details */}
      <footer className="bg-slate-950 border-t border-white/[0.05] py-8 text-center text-xs text-slate-400 font-mono relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
          <div className="font-bold uppercase text-[10px] text-slate-500">
            B.Tech Calculus Study Suite
          </div>
          <p className="text-slate-500">
            Fully aligned with university mathematics programs globally (AICTE, NBA, UGC standards).
          </p>
          <p className="text-[10px] text-slate-600">
            © 2026 Calculus Hub • Precision visual tools for higher math learning.
          </p>
        </div>
      </footer>
    </div>
  );
}
