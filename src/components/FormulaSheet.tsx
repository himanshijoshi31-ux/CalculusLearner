import React, { useState } from "react";
import { formulaBank } from "../data/syllabus";
import { Search, Info, FileText, Check, Copy } from "lucide-react";

export default function FormulaSheet() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = ["All", ...Array.from(new Set(formulaBank.map((f) => f.category)))];

  const filteredFormulas = formulaBank.filter((f) => {
    const matchesCategory = selectedCategory === "All" || f.category === selectedCategory;
    const matchesSearch =
      f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.latex.toLowerCase().includes(search.toLowerCase()) ||
      f.meaning.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl border border-white/[0.06] shadow-2xl p-6 overflow-hidden">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-6 border-b border-white/[0.06]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-amber-500/10 text-amber-300 text-xs font-semibold px-2.5 py-1 rounded-md flex items-center gap-1 border border-amber-500/20">
              <FileText className="w-3.5 h-3.5" />
              Syllabus Reference
            </span>
            <span className="text-slate-400 text-xs font-mono">Formula cheat sheet</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            Engineering Calculus Formula Bank
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Searchable index of core formulations required for B.Tech mid-term and semester examinations.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-64">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-500">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search formulas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full text-xs pl-9 pr-4 py-2.5 bg-slate-950 border border-white/[0.06] rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-white placeholder-slate-500 shadow-inner"
          />
        </div>
      </div>

      {/* Category selector */}
      <div className="flex flex-wrap gap-1.5 mb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all border ${
              selectedCategory === cat
                ? "bg-amber-600 border-amber-500 text-white shadow-md shadow-amber-950/40"
                : "bg-slate-900 border-white/[0.05] text-slate-300 hover:bg-slate-800"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Formula list grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredFormulas.length === 0 ? (
          <div className="col-span-full text-center py-12 text-slate-400">
            <Search className="w-8 h-8 mx-auto mb-2 opacity-35" />
            No formula matching your search criteria.
          </div>
        ) : (
          filteredFormulas.map((formula) => (
            <div
              key={formula.id}
              className="bg-slate-950 border border-white/[0.05] hover:border-white/[0.1] rounded-xl p-4 transition-all flex flex-col justify-between hover:shadow-2xl"
            >
              <div>
                <div className="flex justify-between items-start gap-3">
                  <span className="text-[9px] font-bold font-mono text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 uppercase">
                    {formula.category}
                  </span>
                  <button
                    onClick={() => handleCopy(formula.id, formula.latex)}
                    className="text-slate-400 hover:text-white transition-colors p-1 hover:bg-white/[0.04] rounded-md"
                    title="Copy LaTeX formula code"
                  >
                    {copiedId === formula.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
                <h3 className="text-xs font-bold text-slate-200 mt-2 font-sans">{formula.name}</h3>
                
                <div className="bg-slate-900 border border-white/[0.04] p-3.5 rounded-lg mt-2.5 font-mono text-xs text-indigo-300 font-semibold select-all overflow-x-auto whitespace-nowrap">
                  {formula.latex}
                </div>
              </div>

              <div className="flex gap-2 items-start mt-3.5 pt-3 border-t border-white/[0.04]">
                <Info className="w-3.5 h-3.5 shrink-0 text-slate-500 mt-0.5" />
                <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                  {formula.meaning}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
