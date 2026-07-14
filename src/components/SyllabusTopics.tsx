import React, { useState } from "react";
import { syllabusTopics } from "../data/syllabus";
import { Topic, SubTopic } from "../types";
import { BookOpen, ChevronRight, ListOrdered, CheckCircle, Search, Info, GraduationCap } from "lucide-react";

export default function SyllabusTopics() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | "Differential" | "Integral" | "Vector">("All");
  const [activeTopic, setActiveTopic] = useState<Topic>(syllabusTopics[0]);
  const [activeSubTopic, setActiveSubTopic] = useState<SubTopic>(syllabusTopics[0].subtopics[0]);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTopics = syllabusTopics.filter((topic) => {
    const matchesCategory = selectedCategory === "All" || topic.category === selectedCategory;
    const matchesSearch =
      topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.subtopics.some(
        (sub) =>
          sub.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          sub.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesCategory && matchesSearch;
  });

  const categories = ["All", "Differential", "Integral", "Vector"] as const;

  return (
    <div className="space-y-6">
      {/* Syllabus Header controls */}
      <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl p-6 border border-white/[0.06] flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-indigo-500/10 text-indigo-300 text-[10px] font-semibold px-2.5 py-1 rounded-md flex items-center gap-1 border border-indigo-500/20">
              <BookOpen className="w-3.5 h-3.5" />
              Interactive Syllabus
            </span>
            <span className="text-slate-400 text-xs font-mono">B.Tech Engineering Mathematics I &amp; II</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Core Curriculum Notes</h2>
          <p className="text-sm text-slate-400 mt-1">
            Syllabus-aligned topics covering successive differentiation, Jacobians, multiple integrals, and vector theorems.
          </p>
        </div>

        {/* Search input */}
        <div className="relative w-full md:w-72">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-500">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search syllabus, concepts, formulas..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs pl-9 pr-4 py-2.5 bg-slate-950 border border-white/[0.06] rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-white placeholder-slate-500 shadow-inner"
          />
        </div>
      </div>

      {/* Category selector pills */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-xl text-xs font-medium transition-all duration-200 border ${
              selectedCategory === category
                ? "bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-950/50"
                : "bg-slate-900 text-slate-300 border-white/[0.05] hover:bg-slate-800 hover:text-white"
            }`}
          >
            {category} {category !== "All" ? "Calculus" : "Topics"}
          </button>
        ))}
      </div>

      {/* Main split screen textbook layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Sidebar - Topic & Subtopic Selector List */}
        <div className="lg:col-span-4 space-y-4 max-h-[640px] overflow-y-auto pr-1">
          {filteredTopics.length === 0 ? (
            <div className="text-center py-12 bg-slate-900/60 rounded-2xl border border-white/[0.06] text-slate-400">
              <Search className="w-8 h-8 mx-auto mb-2 opacity-35" />
              <p className="text-sm">No calculus topics found matching your filters.</p>
            </div>
          ) : (
            filteredTopics.map((topic) => (
              <div
                key={topic.id}
                className={`p-4 rounded-xl border transition-all duration-200 ${
                  activeTopic.id === topic.id
                    ? "bg-slate-900/80 border-white/[0.12] shadow-2xl"
                    : "bg-slate-900/40 border-white/[0.05] hover:border-white/[0.1]"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded border ${
                    topic.category === "Differential" ? "bg-purple-500/10 text-purple-300 border-purple-500/20" :
                    topic.category === "Integral" ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/20" :
                    "bg-amber-500/10 text-amber-300 border-amber-500/20"
                  }`}>
                    {topic.category}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">
                    {topic.subtopics.length} core units
                  </span>
                </div>
                <h3 className="font-bold text-white text-sm">{topic.title}</h3>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">{topic.description}</p>

                {/* Subtopic list inside expanded card */}
                <div className="mt-3.5 space-y-1.5 pt-3 border-t border-white/[0.06]">
                  {topic.subtopics.map((sub) => {
                    const isSelected = activeSubTopic.id === sub.id && activeTopic.id === topic.id;
                    return (
                      <button
                        key={sub.id}
                        onClick={() => {
                          setActiveTopic(topic);
                          setActiveSubTopic(sub);
                        }}
                        className={`w-full text-left text-xs px-3 py-2 rounded-lg transition-all flex items-center justify-between group border ${
                          isSelected
                            ? "bg-indigo-600 border-indigo-500 text-white font-semibold shadow-md shadow-indigo-950/50"
                            : "bg-slate-950/40 border-transparent hover:bg-slate-850 hover:text-white text-slate-300"
                        }`}
                      >
                        <span className="truncate">{sub.title}</span>
                        <ChevronRight className={`w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-transform ${
                          isSelected ? "translate-x-0.5 text-white" : "text-slate-400"
                        }`} />
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Right Pane - Rich Learning Material */}
        <div className="lg:col-span-8 bg-slate-900/60 backdrop-blur-md rounded-2xl border border-white/[0.06] shadow-2xl p-6 lg:p-8 space-y-6 max-h-[640px] overflow-y-auto">
          {/* Header */}
          <div className="border-b border-white/[0.06] pb-5">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-semibold text-indigo-400 font-mono">
                {activeTopic.title}
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-xs font-medium text-slate-400">
                {activeSubTopic.title}
              </span>
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight">
              {activeSubTopic.title}
            </h1>
            <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
              {activeSubTopic.description}
            </p>
          </div>

          {/* Formulas block */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 font-mono">
              <GraduationCap className="w-4 h-4 text-indigo-400" />
              Essential Formulations
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {activeSubTopic.formulas.map((form, i) => (
                <div key={i} className="bg-slate-950 rounded-xl p-4 border border-white/[0.05] font-mono relative group">
                  <div className="text-[10px] uppercase font-bold text-slate-500 mb-1">Formula {i + 1}</div>
                  <div className="text-xs font-semibold text-indigo-300 mb-1.5 select-all overflow-x-auto whitespace-pre-wrap">
                    {form.latex}
                  </div>
                  <div className="text-[11px] text-slate-400 font-sans leading-relaxed">
                    {form.explanation}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Key steps block */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 font-mono">
              <ListOrdered className="w-4 h-4 text-emerald-400" />
              Step-by-Step Solving Algorithm
            </h4>
            <div className="bg-slate-950 rounded-xl p-4 border border-white/[0.05] space-y-3">
              {activeSubTopic.keySteps.map((step, idx) => (
                <div key={idx} className="flex gap-3 items-start text-xs">
                  <span className="w-5 h-5 shrink-0 bg-slate-900 border border-white/[0.1] rounded-md flex items-center justify-center font-bold text-slate-300 font-mono shadow-inner">
                    {idx + 1}
                  </span>
                  <p className="text-slate-300 leading-relaxed mt-0.5">{step}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Worked example blocks */}
          <div className="space-y-4 pt-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 font-mono">
              <CheckCircle className="w-4 h-4 text-amber-400" />
              Syllabus Numerical Worked Example
            </h4>
            
            <div className="border border-white/[0.06] rounded-xl overflow-hidden shadow-2xl bg-slate-950">
              {/* Problem Statement banner */}
              <div className="bg-amber-500/[0.04] p-4 border-b border-white/[0.06]">
                <span className="text-[9px] font-bold uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                  PROBLEM STATEMENT
                </span>
                <p className="font-semibold text-slate-200 text-xs mt-2.5 leading-relaxed font-mono">
                  {activeSubTopic.workedExample.problem}
                </p>
              </div>

              {/* Steps accordion */}
              <div className="divide-y divide-white/[0.04]">
                {activeSubTopic.workedExample.steps.map((step, idx) => (
                  <div key={idx} className="p-4 bg-slate-950 hover:bg-slate-900/[0.2] transition-colors">
                    <h5 className="font-semibold text-slate-300 text-xs flex items-center gap-1.5 mb-1.5 font-mono">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                      {step.title}
                    </h5>
                    <div className="text-xs text-slate-300 font-mono bg-slate-900/60 p-3 rounded-lg border border-white/[0.04] overflow-x-auto whitespace-pre-wrap leading-relaxed">
                      {step.derivation}
                    </div>
                  </div>
                ))}
              </div>

              {/* Final Highlighted Answer box */}
              <div className="bg-emerald-500/[0.04] p-4 border-t border-white/[0.06] flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                <div>
                  <span className="text-[9px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                    FINAL DERIVED SOLUTION
                  </span>
                  <div className="font-mono text-sm font-bold text-white mt-2">
                    {activeSubTopic.workedExample.finalAnswer}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-400 bg-slate-900 px-2.5 py-1 rounded-md border border-white/[0.08]">
                  <Info className="w-3.5 h-3.5 text-slate-500" />
                  Step-by-step verified
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
