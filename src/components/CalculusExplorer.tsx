import React, { useState, useMemo, useRef } from "react";
import { Play, RotateCcw, Activity, Sparkles, Sliders } from "lucide-react";

interface FunctionPreset {
  id: string;
  name: string;
  expr: string;
  evalF: (x: number) => number;
  evalDF: (x: number) => number;
  evalInt: (x: number) => number; // antiderivative
  rangeY: [number, number];
  rangeX: [number, number];
}

export default function CalculusExplorer() {
  const presets: FunctionPreset[] = [
    {
      id: "sine",
      name: "Sine Function: sin(x)",
      expr: "f(x) = sin(x)",
      evalF: (x) => Math.sin(x),
      evalDF: (x) => Math.cos(x),
      evalInt: (x) => -Math.cos(x),
      rangeY: [-2, 2],
      rangeX: [-5, 5],
    },
    {
      id: "cubic",
      name: "Cubic Polynomial: 0.1x³ - x",
      expr: "f(x) = 0.1x³ - x",
      evalF: (x) => 0.1 * Math.pow(x, 3) - x,
      evalDF: (x) => 0.3 * Math.pow(x, 2) - 1,
      evalInt: (x) => 0.025 * Math.pow(x, 4) - 0.5 * Math.pow(x, 2),
      rangeY: [-4, 4],
      rangeX: [-5, 5],
    },
    {
      id: "parabola",
      name: "Parabola: 0.25x² - 2",
      expr: "f(x) = 0.25x² - 2",
      evalF: (x) => 0.25 * x * x - 2,
      evalDF: (x) => 0.5 * x,
      evalInt: (x) => (1 / 12) * Math.pow(x, 3) - 2 * x,
      rangeY: [-3, 4],
      rangeX: [-5, 5],
    },
    {
      id: "exponential",
      name: "Exponential Peak: e^(0.4x) - 1.5",
      expr: "f(x) = e^(0.4x) - 1.5",
      evalF: (x) => Math.exp(0.4 * x) - 1.5,
      evalDF: (x) => 0.4 * Math.exp(0.4 * x),
      evalInt: (x) => (1 / 0.4) * Math.exp(0.4 * x) - 1.5 * x,
      rangeY: [-3, 6],
      rangeX: [-5, 5],
    }
  ];

  const [selectedPreset, setSelectedPreset] = useState<FunctionPreset>(presets[0]);
  const [mode, setMode] = useState<"derivative" | "integral">("derivative");
  
  // Derivative state
  const [evalX, setEvalX] = useState<number>(1.0);
  
  // Integral state
  const [intA, setIntA] = useState<number>(-3);
  const [intB, setIntB] = useState<number>(3);
  const [rectCount, setRectCount] = useState<number>(16);
  const [sumType, setSumType] = useState<"left" | "right" | "midpoint">("midpoint");

  // SVG Coordinates translation
  const width = 500;
  const height = 320;
  const padding = 40;

  const { rangeX, rangeY } = selectedPreset;

  const toSvgX = (x: number) => {
    return padding + ((x - rangeX[0]) / (rangeX[1] - rangeX[0])) * (width - 2 * padding);
  };

  const toSvgY = (y: number) => {
    return height - padding - ((y - rangeY[0]) / (rangeY[1] - rangeY[0])) * (height - 2 * padding);
  };

  const toMathX = (svgX: number) => {
    return rangeX[0] + ((svgX - padding) / (width - 2 * padding)) * (rangeX[1] - rangeX[0]);
  };

  // Generate SVG path for the curve
  const curvePath = useMemo(() => {
    let points = [];
    const steps = 150;
    for (let i = 0; i <= steps; i++) {
      const x = rangeX[0] + (i / steps) * (rangeX[1] - rangeX[0]);
      const y = selectedPreset.evalF(x);
      if (y >= rangeY[0] - 2 && y <= rangeY[1] + 2) {
        points.push(`${toSvgX(x)},${toSvgY(y)}`);
      }
    }
    return `M ${points.join(" L ")}`;
  }, [selectedPreset, rangeX, rangeY]);

  // Tangent line values
  const tangentData = useMemo(() => {
    if (mode !== "derivative") return null;
    const x0 = evalX;
    const y0 = selectedPreset.evalF(x0);
    const m = selectedPreset.evalDF(x0);

    const xStart = rangeX[0];
    const yStart = m * (xStart - x0) + y0;
    const xEnd = rangeX[1];
    const yEnd = m * (xEnd - x0) + y0;

    return {
      x0,
      y0,
      slope: m,
      path: `M ${toSvgX(xStart)},${toSvgY(yStart)} L ${toSvgX(xEnd)},${toSvgY(yEnd)}`,
    };
  }, [selectedPreset, mode, evalX, rangeX]);

  // Riemann Rectangles
  const riemannRects = useMemo(() => {
    if (mode !== "integral") return [];
    const rects = [];
    const dx = (intB - intA) / rectCount;

    for (let i = 0; i < rectCount; i++) {
      const xLeft = intA + i * dx;
      const xRight = xLeft + dx;
      
      let xEval = xLeft;
      if (sumType === "right") xEval = xRight;
      else if (sumType === "midpoint") xEval = xLeft + dx / 2;

      const yVal = selectedPreset.evalF(xEval);

      const svgXLeft = toSvgX(xLeft);
      const svgXRight = toSvgX(xRight);
      const svgWidth = svgXRight - svgXLeft;

      const svgYBaseline = toSvgY(0);
      const svgYValue = toSvgY(yVal);
      
      const svgY = Math.min(svgYBaseline, svgYValue);
      const svgHeight = Math.abs(svgYBaseline - svgYValue);

      rects.push({
        x: svgXLeft,
        y: svgY,
        w: svgWidth,
        h: svgHeight,
        yVal,
        xEval,
      });
    }
    return rects;
  }, [selectedPreset, mode, intA, intB, rectCount, sumType]);

  // Compute actual vs numerical integration
  const integrationResults = useMemo(() => {
    if (mode !== "integral") return null;
    
    const exact = selectedPreset.evalInt(intB) - selectedPreset.evalInt(intA);

    const dx = (intB - intA) / rectCount;
    let approx = 0;
    for (let i = 0; i < rectCount; i++) {
      const xLeft = intA + i * dx;
      let xEval = xLeft;
      if (sumType === "right") xEval = xLeft + dx;
      else if (sumType === "midpoint") xEval = xLeft + dx / 2;
      
      approx += selectedPreset.evalF(xEval) * dx;
    }

    const error = Math.abs(exact - approx);
    const errorPercent = exact !== 0 ? (error / Math.abs(exact)) * 100 : 0;

    return {
      exact: exact.toFixed(5),
      approx: approx.toFixed(5),
      error: error.toFixed(5),
      errorPercent: errorPercent.toFixed(2),
    };
  }, [selectedPreset, mode, intA, intB, rectCount, sumType]);

  // Graph Grid lines
  const gridLines = useMemo(() => {
    const lines = [];
    for (let x = Math.ceil(rangeX[0]); x <= Math.floor(rangeX[1]); x++) {
      if (x === 0) continue;
      lines.push({
        x1: toSvgX(x),
        y1: padding,
        x2: toSvgX(x),
        y2: height - padding,
        label: x.toString(),
        isLabelX: true,
        val: x,
      });
    }
    for (let y = Math.ceil(rangeY[0]); y <= Math.floor(rangeY[1]); y++) {
      if (y === 0) continue;
      lines.push({
        x1: padding,
        y1: toSvgY(y),
        x2: width - padding,
        y2: toSvgY(y),
        label: y.toString(),
        isLabelX: false,
        val: y,
      });
    }
    return lines;
  }, [rangeX, rangeY]);

  const svgRef = useRef<SVGSVGElement>(null);
  const handleSvgInteraction = (e: React.MouseEvent<SVGSVGElement> | React.TouchEvent<SVGSVGElement>) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    let clientX = 0;
    if ("touches" in e) {
      if (e.touches.length === 0) return;
      clientX = e.touches[0].clientX;
    } else {
      clientX = e.clientX;
    }

    const relativeX = clientX - rect.left;
    const mathX = toMathX(relativeX);
    
    if (mode === "derivative") {
      const clampedX = Math.max(rangeX[0], Math.min(rangeX[1], mathX));
      setEvalX(clampedX);
    } else if (mode === "integral") {
      const distToA = Math.abs(mathX - intA);
      const distToB = Math.abs(mathX - intB);
      const clampedX = Math.max(rangeX[0], Math.min(rangeX[1], MathX_clamped(mathX)));
      
      if (distToA < distToB) {
        if (clampedX < intB - 0.2) setIntA(Number(clampedX.toFixed(1)));
      } else {
        if (clampedX > intA + 0.2) setIntB(Number(clampedX.toFixed(1)));
      }
    }
  };

  const MathX_clamped = (x: number) => {
    return Math.max(rangeX[0], Math.min(rangeX[1], x));
  };

  return (
    <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl border border-white/[0.06] shadow-2xl p-6 overflow-hidden">
      {/* Upper header details */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-6 border-b border-white/[0.06]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-emerald-500/10 text-emerald-300 text-xs font-semibold px-2.5 py-1 rounded-md flex items-center gap-1 border border-emerald-500/20">
              <Activity className="w-3.5 h-3.5" />
              Interactive Lab
            </span>
            <span className="text-slate-400 text-xs font-mono">B.Tech Module II</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            Dynamic Calculus Explorer
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Visualize rate of change (tangents) and accumulation of area (Riemann integrals) in real time.
          </p>
        </div>

        {/* Mode Selector */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-white/[0.06]">
          <button
            onClick={() => setMode("derivative")}
            className={`px-4 py-2 text-xs font-medium rounded-lg transition-all duration-200 ${
              mode === "derivative"
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-950/50"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Derivative (dy/dx)
          </button>
          <button
            onClick={() => setMode("integral")}
            className={`px-4 py-2 text-xs font-medium rounded-lg transition-all duration-200 ${
              mode === "integral"
                ? "bg-emerald-600 text-white shadow-md shadow-emerald-950/50"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Integral (∫ f(x) dx)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Graph Display Area */}
        <div className="lg:col-span-7 flex flex-col items-center">
          {/* Preset buttons */}
          <div className="w-full flex flex-wrap gap-2 mb-4 justify-start">
            {presets.map((preset) => (
              <button
                key={preset.id}
                onClick={() => {
                  setSelectedPreset(preset);
                  setEvalX(0.5);
                }}
                className={`text-[11px] px-3.5 py-2 rounded-lg font-medium transition-all border ${
                  selectedPreset.id === preset.id
                    ? "bg-white text-slate-950 border-white shadow-md"
                    : "bg-slate-950/60 text-slate-300 hover:bg-slate-800 border-white/[0.05]"
                }`}
              >
                {preset.expr}
              </button>
            ))}
          </div>

          {/* SVG Graph Canvas */}
          <div className="relative w-full bg-slate-950 rounded-2xl p-4 shadow-2xl border border-white/[0.06]">
            <div className="absolute top-3 left-4 text-[10px] font-mono text-slate-300 bg-slate-900/80 px-2.5 py-1 rounded-md border border-white/[0.08] backdrop-blur-md flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              {selectedPreset.name}
            </div>

            <svg
              ref={svgRef}
              viewBox={`0 0 ${width} ${height}`}
              className="w-full h-auto cursor-crosshair overflow-visible"
              onMouseDown={handleSvgInteraction}
              onTouchStart={handleSvgInteraction}
              onMouseMove={(e) => e.buttons === 1 && handleSvgInteraction(e)}
              onTouchMove={handleSvgInteraction}
            >
              {/* Grid Background */}
              {gridLines.map((line, idx) => (
                <g key={idx} className="opacity-25">
                  <line
                    x1={line.x1}
                    y1={line.y1}
                    x2={line.x2}
                    y2={line.y2}
                    stroke="#475569"
                    strokeWidth="1"
                    strokeDasharray="2,4"
                  />
                  {line.isLabelX ? (
                    <text
                      x={line.x1}
                      y={height - padding + 15}
                      fill="#94a3b8"
                      fontSize="9"
                      fontFamily="monospace"
                      textAnchor="middle"
                    >
                      {line.label}
                    </text>
                  ) : (
                    <text
                      x={padding - 12}
                      y={line.y1 + 3}
                      fill="#94a3b8"
                      fontSize="9"
                      fontFamily="monospace"
                      textAnchor="end"
                    >
                      {line.label}
                    </text>
                  )}
                </g>
              ))}

              {/* Main Axes */}
              <line
                x1={padding}
                y1={toSvgY(0)}
                x2={width - padding}
                y2={toSvgY(0)}
                stroke="#64748b"
                strokeWidth="1.5"
                opacity="0.7"
              />
              <line
                x1={toSvgX(0)}
                y1={padding}
                x2={toSvgX(0)}
                y2={height - padding}
                stroke="#64748b"
                strokeWidth="1.5"
                opacity="0.7"
              />
              
              {/* Origin indicator */}
              <circle cx={toSvgX(0)} cy={toSvgY(0)} r="3.5" fill="#64748b" opacity="0.8" />

              {/* Riemann Rectangles (Accumulation Visual) */}
              {mode === "integral" &&
                riemannRects.map((r, i) => (
                  <rect
                    key={i}
                    x={r.x}
                    y={r.y}
                    width={r.w}
                    height={r.h}
                    fill={r.yVal >= 0 ? "rgba(16, 185, 129, 0.15)" : "rgba(239, 68, 68, 0.15)"}
                    stroke={r.yVal >= 0 ? "rgba(16, 185, 129, 0.7)" : "rgba(239, 68, 68, 0.7)"}
                    strokeWidth="1"
                    opacity="0.9"
                  />
                ))}

              {/* Plotted Function Curve */}
              <path
                d={curvePath}
                fill="none"
                stroke="#10b981"
                strokeWidth="3.5"
                strokeLinecap="round"
                className="transition-all duration-300"
              />

              {/* Tangent Line Visual */}
              {mode === "derivative" && tangentData && (
                <>
                  <path
                    d={tangentData.path}
                    fill="none"
                    stroke="#a78bfa"
                    strokeWidth="2.5"
                    strokeDasharray="4,2"
                  />
                  <circle
                    cx={toSvgX(tangentData.x0)}
                    cy={toSvgY(tangentData.y0)}
                    r="6"
                    fill="#8b5cf6"
                    stroke="#ffffff"
                    strokeWidth="2"
                    className="shadow-md"
                  />
                </>
              )}

              {/* Limits highlights (Integral mode) */}
              {mode === "integral" && (
                <>
                  <line
                    x1={toSvgX(intA)}
                    y1={padding}
                    x2={toSvgX(intA)}
                    y2={height - padding}
                    stroke="#3b82f6"
                    strokeWidth="2"
                    strokeDasharray="4,4"
                  />
                  <line
                    x1={toSvgX(intB)}
                    y1={padding}
                    x2={toSvgX(intB)}
                    y2={height - padding}
                    stroke="#3b82f6"
                    strokeWidth="2"
                    strokeDasharray="4,4"
                  />
                  <text
                    x={toSvgX(intA)}
                    y={padding - 8}
                    fill="#60a5fa"
                    fontSize="10"
                    fontWeight="bold"
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    a = {intA}
                  </text>
                  <text
                    x={toSvgX(intB)}
                    y={padding - 8}
                    fill="#60a5fa"
                    fontSize="10"
                    fontWeight="bold"
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    b = {intB}
                  </text>
                </>
              )}
            </svg>

            {/* Instruction tooltip */}
            <div className="mt-2 text-center text-[10px] text-slate-500 font-mono">
              {mode === "derivative"
                ? "💡 Drag inside graph or slide below to change tangent point x₀"
                : "💡 Drag near boundaries to dynamically adjust integration interval [a, b]"}
            </div>
          </div>
        </div>

        {/* Controls and Dynamic Analysis Panel */}
        <div className="lg:col-span-5 flex flex-col gap-5 justify-between self-stretch">
          <div className="bg-slate-950/60 p-5 rounded-2xl border border-white/[0.06] flex-1 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-300 mb-4 flex items-center gap-1.5 font-mono">
                <Sliders className="w-4 h-4 text-indigo-400" />
                Adjust Math Controls
              </h3>

              {/* Derivative Mode Controls */}
              {mode === "derivative" && (
                <div className="space-y-5">
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-400 mb-2 font-mono">
                      <span>Point of Tangency (x₀)</span>
                      <span className="text-violet-300 bg-violet-500/10 px-2 py-0.5 rounded border border-violet-500/20">x = {evalX.toFixed(2)}</span>
                    </div>
                    <input
                      type="range"
                      min={rangeX[0]}
                      max={rangeX[1]}
                      step="0.05"
                      value={evalX}
                      onChange={(e) => setEvalX(parseFloat(e.target.value))}
                      className="w-full accent-violet-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
                    />
                  </div>

                  <div className="bg-slate-950 rounded-xl p-4 border border-white/[0.05] shadow-inner space-y-3.5">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono">Calculated Output</div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-slate-900/40 p-2.5 rounded-lg border border-white/[0.04]">
                        <div className="text-[9px] font-mono text-slate-500">FUNCTION VALUE</div>
                        <div className="text-sm font-mono font-bold text-slate-200 mt-1">
                          f({evalX.toFixed(1)}) = <span className="text-emerald-400">{selectedPreset.evalF(evalX).toFixed(3)}</span>
                        </div>
                      </div>
                      
                      <div className="bg-slate-900/40 p-2.5 rounded-lg border border-white/[0.04]">
                        <div className="text-[9px] font-mono text-slate-500">SLOPE OF TANGENT</div>
                        <div className="text-sm font-mono font-bold text-slate-200 mt-1">
                          f'({evalX.toFixed(1)}) = <span className="text-violet-400">{selectedPreset.evalDF(evalX).toFixed(3)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-white/[0.04] text-xs text-slate-300 leading-relaxed font-mono">
                      <div className="font-semibold text-slate-200 text-[11px] mb-1">Tangent Line Equation:</div>
                      <span className="text-violet-300 text-[11px] bg-violet-500/5 px-2 py-1 rounded border border-violet-500/10 block overflow-x-auto whitespace-nowrap">
                        y - ({selectedPreset.evalF(evalX).toFixed(2)}) = {selectedPreset.evalDF(evalX).toFixed(2)}(x - {evalX.toFixed(2)})
                      </span>
                      <div className="mt-2 text-slate-400 font-sans text-[11px] leading-relaxed">
                        Notice that at local extrema (crests or troughs), the tangent slope is exactly <span className="font-bold text-white font-mono">0</span>.
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Integral Mode Controls */}
              {mode === "integral" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="flex justify-between text-xs font-semibold text-slate-400 mb-1.5 font-mono">
                        <span>Lower Limit (a)</span>
                        <span className="text-blue-300">{intA}</span>
                      </div>
                      <input
                        type="range"
                        min={rangeX[0]}
                        max={intB - 0.5}
                        step="0.1"
                        value={intA}
                        onChange={(e) => setIntA(parseFloat(e.target.value))}
                        className="w-full accent-blue-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-semibold text-slate-400 mb-1.5 font-mono">
                        <span>Upper Limit (b)</span>
                        <span className="text-blue-300">{intB}</span>
                      </div>
                      <input
                        type="range"
                        min={intA + 0.5}
                        max={rangeX[1]}
                        step="0.1"
                        value={intB}
                        onChange={(e) => setIntB(parseFloat(e.target.value))}
                        className="w-full accent-blue-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-400 mb-1.5 font-mono">
                      <span>Interval Divisions (N)</span>
                      <span className="text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 font-bold">N = {rectCount}</span>
                    </div>
                    <input
                      type="range"
                      min="4"
                      max="64"
                      step="2"
                      value={rectCount}
                      onChange={(e) => setRectCount(parseInt(e.target.value))}
                      className="w-full accent-amber-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
                    />
                  </div>

                  <div>
                    <span className="text-xs font-semibold text-slate-400 block mb-2 font-mono">Riemann Sum Method</span>
                    <div className="grid grid-cols-3 gap-2">
                      {(["left", "right", "midpoint"] as const).map((type) => (
                        <button
                          key={type}
                          onClick={() => setSumType(type)}
                          className={`text-xs py-1.5 rounded-lg border font-medium capitalize transition-all ${
                            sumType === type
                              ? "bg-amber-600 text-white border-amber-500 shadow-md"
                              : "bg-slate-950 text-slate-300 hover:bg-slate-850 border-white/[0.05]"
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {integrationResults && (
                    <div className="bg-slate-950 rounded-xl p-4 border border-white/[0.05] space-y-3 font-mono shadow-inner">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Accumulation Compare</div>

                      <div className="space-y-2 text-[11px]">
                        <div className="flex justify-between items-center py-1 border-b border-white/[0.04]">
                          <span className="text-slate-400 font-sans">🧮 Riemann Approx ({sumType}):</span>
                          <span className="font-bold text-amber-300">{integrationResults.approx}</span>
                        </div>
                        <div className="flex justify-between items-center py-1 border-b border-white/[0.04]">
                          <span className="text-slate-400 font-sans">📐 Analytical Integral F(b)-F(a):</span>
                          <span className="font-bold text-emerald-400">{integrationResults.exact}</span>
                        </div>
                        <div className="flex justify-between items-center py-1">
                          <span className="text-slate-400 font-sans">❌ Absolute Error:</span>
                          <span className="font-bold text-rose-400">
                            {integrationResults.error} ({integrationResults.errorPercent}%)
                          </span>
                        </div>
                      </div>
                      
                      <p className="text-[10px] text-slate-400 font-sans leading-relaxed pt-1.5 border-t border-white/[0.04]">
                        💡 <strong>B.Tech Insight:</strong> As division intervals (N) approach infinity (N → ∞), the error approaches zero, proving the limit-definition of integrals!
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
