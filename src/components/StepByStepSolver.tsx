import React, { useState, useMemo } from "react";
import { Calculator, Sparkles } from "lucide-react";

export default function StepByStepSolver() {
  const [solverType, setSolverType] = useState<"euler" | "jacobian" | "leibnitz">("euler");

  // 1. Euler's states
  const [eulerP, setEulerP] = useState<number>(3);
  const [eulerQ, setEulerQ] = useState<number>(1);
  const [eulerFuncType, setEulerFuncType] = useState<"sin" | "tan" | "cos">("sin");

  // 2. Jacobian states
  const [jacobA, setJacobA] = useState<number>(2);
  const [jacobB, setJacobB] = useState<number>(3);
  const [jacobPower, setJacobPower] = useState<number>(1);

  // 3. Leibnitz states
  const [leibN, setLeibN] = useState<number>(5);
  const [leibP, setLeibP] = useState<number>(2);
  const [leibA, setLeibA] = useState<number>(2);

  // -- 1. Euler's theorem calculations
  const eulerSolution = useMemo(() => {
    const degree = eulerP - eulerQ;
    let inverseFunc = "";
    let derivativeFunc = "";
    let finalExpr = "";

    if (eulerFuncType === "sin") {
      inverseFunc = "sin(u)";
      derivativeFunc = "cos(u)";
      finalExpr = `${degree} * tan(u)`;
    } else if (eulerFuncType === "tan") {
      inverseFunc = "tan(u)";
      derivativeFunc = "sec²(u)";
      finalExpr = `${degree} * sin(u)cos(u) = ${degree / 2} * sin(2u)`;
    } else {
      inverseFunc = "cos(u)";
      derivativeFunc = "-sin(u)";
      finalExpr = `${-degree} * cot(u)`;
    }

    return {
      degree,
      inverseFunc,
      derivativeFunc,
      finalExpr,
    };
  }, [eulerP, eulerQ, eulerFuncType]);

  // -- 2. Jacobian calculations
  const jacobianSolution = useMemo(() => {
    const coeff = jacobA * jacobB * jacobPower;
    const vTerm = jacobPower > 1 ? `v^${jacobPower - 1}` : "";
    const finalVal = `${coeff} * u ${vTerm}`.trim();

    return {
      dx_du: `${jacobA} * cos(v${jacobPower > 1 ? "^" + jacobPower : ""})`,
      dx_dv: `-${jacobA * jacobPower} * u * ${jacobPower > 1 ? "v^" + (jacobPower - 1) : ""} * sin(v${jacobPower > 1 ? "^" + jacobPower : ""})`,
      dy_du: `${jacobB} * sin(v${jacobPower > 1 ? "^" + jacobPower : ""})`,
      dy_dv: `${jacobB * jacobPower} * u * ${jacobPower > 1 ? "v^" + (jacobPower - 1) : ""} * cos(v${jacobPower > 1 ? "^" + jacobPower : ""})`,
      coeff,
      finalVal,
    };
  }, [jacobA, jacobB, jacobPower]);

  // -- 3. Leibnitz calculations
  const leibnitzSolution = useMemo(() => {
    const steps = [];
    let termStrs = [];

    for (let r = 0; r <= leibP; r++) {
      if (r > leibN) break;
      let nCr = 1;
      for (let i = 0; i < r; i++) {
        nCr *= (leibN - i) / (i + 1);
      }
      nCr = Math.round(nCr);

      let v_r = "";
      let coeff_v = 1;
      for (let i = 0; i < r; i++) {
        coeff_v *= (leibP - i);
      }
      if (leibP - r > 0) {
        v_r = `${coeff_v === 1 ? "" : coeff_v}x^${leibP - r}`;
      } else if (leibP - r === 0) {
        v_r = `${coeff_v}`;
      } else {
        v_r = "0";
      }

      const uExp = leibN - r;
      const uCoeff = Math.pow(leibA, uExp);
      
      const termCoeff = nCr * coeff_v * uCoeff;
      const xPowerStr = leibP - r > 0 ? `x^${leibP - r}` : "";
      
      steps.push({
        termIdx: r,
        nCr,
        uDeriv: `u_{${leibN - r}} = ${leibA}^{${leibN - r}} e^{${leibA}x} = ${uCoeff} e^{${leibA}x}`,
        vDeriv: `v_{${r}} = [x^${leibP}]^{(${r})} = ${v_r}`,
        fullTerm: `${nCr} * (${uCoeff} e^{${leibA}x}) * (${v_r}) = ${termCoeff} * ${xPowerStr ? xPowerStr + " * " : ""}e^{${leibA}x}`
      });

      termStrs.push(`${termCoeff}${xPowerStr ? "x^" + (leibP - r) : ""}`);
    }

    const finalSum = `${termStrs.join(" + ")} * e^{${leibA}x}`;

    return {
      steps,
      finalSum
    };
  }, [leibN, leibP, leibA]);

  return (
    <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl border border-white/[0.06] shadow-2xl p-6 overflow-hidden">
      {/* Upper header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-6 border-b border-white/[0.06]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-indigo-500/10 text-indigo-300 text-xs font-semibold px-2.5 py-1 rounded-md flex items-center gap-1 border border-indigo-500/20">
              <Calculator className="w-3.5 h-3.5" />
              Dynamic Math Solver
            </span>
            <span className="text-slate-400 text-xs font-mono">Algebraic Proof Engine</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            Step-by-Step Derivation Solver
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Input parameters and watch the mathematical theorems expand, substitute values, and solve step-by-step.
          </p>
        </div>

        {/* Solver selection pills */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-white/[0.06] shrink-0">
          <button
            onClick={() => setSolverType("euler")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              solverType === "euler" ? "bg-indigo-600 text-white shadow-md shadow-indigo-950/40" : "text-slate-400 hover:text-white"
            }`}
          >
            Euler's Homogeneity
          </button>
          <button
            onClick={() => setSolverType("jacobian")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              solverType === "jacobian" ? "bg-indigo-600 text-white shadow-md shadow-indigo-950/40" : "text-slate-400 hover:text-white"
            }`}
          >
            Jacobians
          </button>
          <button
            onClick={() => setSolverType("leibnitz")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              solverType === "leibnitz" ? "bg-indigo-600 text-white shadow-md shadow-indigo-950/40" : "text-slate-400 hover:text-white"
            }`}
          >
            Leibnitz Product
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left column: Parameters control panel */}
        <div className="lg:col-span-4 bg-slate-950/60 p-5 rounded-2xl border border-white/[0.05] space-y-5 shadow-inner">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 font-mono">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            Set Problem Variables
          </div>

          {/* 1. Euler parameters */}
          {solverType === "euler" && (
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2 font-mono">Composite Function Outer Form</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(["sin", "tan", "cos"] as const).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setEulerFuncType(mode)}
                      className={`text-xs py-1.5 border font-semibold uppercase rounded-lg transition-all ${
                        eulerFuncType === mode 
                          ? "bg-indigo-600 border-indigo-500 text-white" 
                          : "bg-slate-900 border-white/[0.05] text-slate-300 hover:bg-slate-800"
                      }`}
                    >
                      {mode}⁻¹(z)
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-slate-300 mb-1 font-mono">
                  <span>Numerator Power (p)</span>
                  <span className="text-indigo-300 bg-indigo-500/10 px-2 rounded border border-indigo-500/20">p = {eulerP}</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="6"
                  step="1"
                  value={eulerP}
                  onChange={(e) => setEulerP(parseInt(e.target.value))}
                  className="w-full accent-indigo-500 h-1 bg-slate-800 rounded-lg cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-slate-300 mb-1 font-mono">
                  <span>Denominator Power (q)</span>
                  <span className="text-indigo-300 bg-indigo-500/10 px-2 rounded border border-indigo-500/20">q = {eulerQ}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max={eulerP - 1}
                  step="1"
                  value={eulerQ}
                  onChange={(e) => setEulerQ(parseInt(e.target.value))}
                  className="w-full accent-indigo-500 h-1 bg-slate-800 rounded-lg cursor-pointer"
                />
              </div>

              <div className="bg-slate-900/60 p-3.5 rounded-xl border border-white/[0.04] leading-relaxed">
                <div className="text-[10px] font-mono font-bold text-slate-500 uppercase">Interactive Function</div>
                <div className="font-bold font-mono text-xs text-indigo-300 mt-1 select-all">
                  u = {eulerFuncType}⁻¹( (x^{eulerP} + y^{eulerP}) / (x^{eulerQ} + y^{eulerQ}) )
                </div>
              </div>
            </div>
          )}

          {/* 2. Jacobian parameters */}
          {solverType === "jacobian" && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-300 mb-1.5 font-mono">
                  <span>X Coefficient (a)</span>
                  <span className="text-indigo-300 bg-indigo-500/10 px-2 rounded border border-indigo-500/20">a = {jacobA}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="5"
                  step="1"
                  value={jacobA}
                  onChange={(e) => setJacobA(parseInt(e.target.value))}
                  className="w-full accent-indigo-500 h-1 bg-slate-800 rounded-lg cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-slate-300 mb-1.5 font-mono">
                  <span>Y Coefficient (b)</span>
                  <span className="text-indigo-300 bg-indigo-500/10 px-2 rounded border border-indigo-500/20">b = {jacobB}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="5"
                  step="1"
                  value={jacobB}
                  onChange={(e) => setJacobB(parseInt(e.target.value))}
                  className="w-full accent-indigo-500 h-1 bg-slate-800 rounded-lg cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-slate-300 mb-1.5 font-mono">
                  <span>Angle Exponent (k)</span>
                  <span className="text-indigo-300 bg-indigo-500/10 px-2 rounded border border-indigo-500/20">v^{jacobPower}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="3"
                  step="1"
                  value={jacobPower}
                  onChange={(e) => setJacobPower(parseInt(e.target.value))}
                  className="w-full accent-indigo-500 h-1 bg-slate-800 rounded-lg cursor-pointer"
                />
              </div>

              <div className="bg-slate-900/60 p-3.5 rounded-xl border border-white/[0.04] font-mono space-y-1.5 text-xs text-slate-300 leading-relaxed">
                <div className="text-[10px] font-mono font-bold text-slate-500 uppercase">Transformation Equations</div>
                <div>x = {jacobA} * u * cos(v{jacobPower > 1 ? "^" + jacobPower : ""})</div>
                <div>y = {jacobB} * u * sin(v{jacobPower > 1 ? "^" + jacobPower : ""})</div>
              </div>
            </div>
          )}

          {/* 3. Leibnitz parameters */}
          {solverType === "leibnitz" && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-300 mb-1.5 font-mono">
                  <span>Syllabus Derivative Order (n)</span>
                  <span className="text-indigo-300 bg-indigo-500/10 px-2 rounded border border-indigo-500/20">n = {leibN}</span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="6"
                  step="1"
                  value={leibN}
                  onChange={(e) => setLeibN(parseInt(e.target.value))}
                  className="w-full accent-indigo-500 h-1 bg-slate-800 rounded-lg cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-slate-300 mb-1.5 font-mono">
                  <span>Polynomial Power (p)</span>
                  <span className="text-indigo-300 bg-indigo-500/10 px-2 rounded border border-indigo-500/20">x^{leibP}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="3"
                  step="1"
                  value={leibP}
                  onChange={(e) => setLeibP(parseInt(e.target.value))}
                  className="w-full accent-indigo-500 h-1 bg-slate-800 rounded-lg cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-slate-300 mb-1.5 font-mono">
                  <span>Exponential Multiplier (a)</span>
                  <span className="text-indigo-300 bg-indigo-500/10 px-2 rounded border border-indigo-500/20">e^({leibA}x)</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="4"
                  step="1"
                  value={leibA}
                  onChange={(e) => setLeibA(parseInt(e.target.value))}
                  className="w-full accent-indigo-500 h-1 bg-slate-800 rounded-lg cursor-pointer"
                />
              </div>

              <div className="bg-slate-900/60 p-3.5 rounded-xl border border-white/[0.04] font-mono text-xs text-slate-300 leading-relaxed">
                <div className="text-[10px] font-mono font-bold text-slate-500 uppercase">Product Derivative</div>
                <div className="font-bold mt-1">
                  y = x^{leibP} * e^{leibA}x
                </div>
                <div className="text-slate-500 text-[10px] mt-0.5">Solve for the {leibN}th derivative (y_n)</div>
              </div>
            </div>
          )}
        </div>

        {/* Right column: Dynamic proof step presentation */}
        <div className="lg:col-span-8 space-y-5">
          
          {/* 1. Euler's proof presentation */}
          {solverType === "euler" && (
            <div className="space-y-4 animate-fadeIn">
              <div className="bg-slate-950 text-slate-100 rounded-2xl p-6 border border-white/[0.06] font-mono space-y-3.5 shadow-2xl">
                <div className="text-[10px] font-bold text-indigo-400 tracking-wide uppercase">THEORY AND DERIVATION VIEW</div>
                <h3 className="font-bold text-xs text-slate-200 border-b border-white/[0.06] pb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
                  Proving x * ∂u/∂x + y * ∂u/∂y = n * f(u)/f'(u)
                </h3>
                
                <p className="text-xs text-slate-300 leading-relaxed">
                  Let z = {eulerFuncType}(u) = (x^{eulerP} + y^{eulerP}) / (x^{eulerQ} + y^{eulerQ}).
                </p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Substituting x → tx, y → ty into z:<br />
                  z(tx, ty) = ( (tx)^{eulerP} + (ty)^{eulerP} ) / ( (tx)^{eulerQ} + (ty)^{eulerQ} )<br />
                  = [ t^{eulerP} * (x^{eulerP} + y^{eulerP}) ] / [ t^{eulerQ} * (x^{eulerQ} + y^{eulerQ}) ]<br />
                  = t^{eulerP - eulerQ} * z(x,y).<br />
                  Hence, z is a homogeneous function of degree <strong>n = {eulerSolution.degree}</strong>.
                </p>
                
                <div className="p-3 bg-slate-900 border border-white/[0.05] rounded-xl text-xs">
                  <span className="text-indigo-300 font-semibold block mb-1">Applying Euler's Theorem on Homogeneous Function z:</span>
                  x * ∂z/∂x + y * ∂z/∂y = {eulerSolution.degree} * z
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  Since z = {eulerSolution.inverseFunc}, we apply the chain rule:<br />
                  ∂z/∂x = {eulerSolution.derivativeFunc} * ∂u/∂x<br />
                  ∂z/∂y = {eulerSolution.derivativeFunc} * ∂u/∂y
                </p>

                <p className="text-xs text-slate-300 leading-relaxed">
                  Substitute these derivative expressions back into the primary equation:<br />
                  x * ( {eulerSolution.derivativeFunc} * ∂u/∂x ) + y * ( {eulerSolution.derivativeFunc} * ∂u/∂y ) = {eulerSolution.degree} * {eulerSolution.inverseFunc}
                </p>

                <p className="text-xs text-slate-300 leading-relaxed border-t border-white/[0.06] pt-3">
                  Divide both sides by {eulerSolution.derivativeFunc} to isolate the partials:<br />
                  x * ∂u/∂x + y * ∂u/∂y = {eulerSolution.degree} * [ {eulerSolution.inverseFunc} / {eulerSolution.derivativeFunc} ]
                </p>
              </div>

              {/* Verified highlight box */}
              <div className="bg-emerald-500/[0.04] rounded-xl p-4 border border-emerald-500/20 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider font-mono">Deduced Output</div>
                  <div className="font-mono font-bold text-sm text-white mt-1">
                    x * ∂u/∂x + y * ∂u/∂y = <span className="text-emerald-300">{eulerSolution.finalExpr}</span>
                  </div>
                </div>
                <div className="bg-slate-900 px-3 py-1.5 border border-white/[0.08] rounded-lg text-xs font-semibold text-emerald-400 font-mono">
                  Q.E.D. Verified
                </div>
              </div>
            </div>
          )}

          {/* 2. Jacobian matrix proof presentation */}
          {solverType === "jacobian" && (
            <div className="space-y-4 animate-fadeIn">
              <div className="bg-slate-950 text-slate-100 rounded-2xl p-6 border border-white/[0.06] font-mono space-y-3.5 shadow-2xl">
                <div className="text-[10px] font-bold text-indigo-400 tracking-wide uppercase">DETERMINANT EVALUATION LOG</div>
                <h3 className="font-bold text-xs text-slate-200 border-b border-white/[0.06] pb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
                  Setting up 2x2 Jacobian Matrix
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed">
                  We are calculating J = ∂(x, y) / ∂(u, v) representing the rate of grid scaling:
                </p>

                <div className="bg-slate-900 border border-white/[0.05] p-3.5 rounded-xl grid grid-cols-2 gap-4 text-xs font-mono">
                  <div>
                    <div className="text-slate-400 font-bold mb-1">PARTIALS OF X:</div>
                    <div className="text-indigo-200">∂x/∂u = {jacobianSolution.dx_du}</div>
                    <div className="text-slate-400">∂x/∂v = {jacobianSolution.dx_dv}</div>
                  </div>
                  <div>
                    <div className="text-slate-400 font-bold mb-1">PARTIALS OF Y:</div>
                    <div className="text-indigo-200">∂y/∂u = {jacobianSolution.dy_du}</div>
                    <div className="text-slate-400">∂y/∂v = {jacobianSolution.dy_dv}</div>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  Determinant formulation:<br />
                  J = [ (∂x/∂u * ∂y/∂v) - (∂x/∂v * ∂y/∂u) ]
                </p>

                <div className="p-3 bg-slate-900 rounded-xl border border-white/[0.05] text-xs text-slate-200">
                  J = [ ({jacobianSolution.dx_du}) * ({jacobianSolution.dy_dv}) ] - [ ({jacobianSolution.dx_dv}) * ({jacobianSolution.dy_du}) ]
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  Simplifying product coefficients:<br />
                  J = {jacobA * jacobB * jacobPower} * u * {jacobPower > 1 ? "v^" + (jacobPower - 1) + " * " : ""}[ cos²(v{jacobPower > 1 ? "^" + jacobPower : ""}) + sin²(v{jacobPower > 1 ? "^" + jacobPower : ""}) ]
                </p>

                <p className="text-xs text-slate-500 italic">
                  * Note: By the trigonometric identity cos²(θ) + sin²(θ) = 1, the bracket reduces to 1.
                </p>
              </div>

              {/* Verified output */}
              <div className="bg-emerald-500/[0.04] rounded-xl p-4 border border-emerald-500/20 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider font-mono">Determinant Result</div>
                  <div className="font-mono font-bold text-sm text-white mt-1">
                    J = <span className="text-emerald-300">{jacobianSolution.finalVal}</span>
                  </div>
                </div>
                <div className="bg-slate-900 px-3 py-1.5 border border-white/[0.08] rounded-lg text-xs font-semibold text-emerald-400 font-mono">
                  Determinant Solved
                </div>
              </div>
            </div>
          )}

          {/* 3. Leibnitz expansion log */}
          {solverType === "leibnitz" && (
            <div className="space-y-4 animate-fadeIn">
              <div className="bg-slate-950 text-slate-100 rounded-2xl p-6 border border-white/[0.06] font-mono space-y-4 shadow-2xl">
                <div className="text-[10px] font-bold text-indigo-400 tracking-wide uppercase">PRODUCT RULE EXPANSION</div>
                <h3 className="font-bold text-xs text-slate-200 border-b border-white/[0.06] pb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
                  Leibnitz Expansion of order n = {leibN}
                </h3>

                <p className="text-xs text-slate-300">
                  Assigning functions: <strong>u = e^({leibA}x)</strong> and <strong>v = x^{leibP}</strong>.<br />
                  Expansion: y_n = ∑ (nCr * u_&#123;n-r&#125; * v_r) from r=0 to {leibP} (as further derivatives of v become 0).
                </p>

                <div className="space-y-2.5">
                  {leibnitzSolution.steps.map((step) => (
                    <div key={step.termIdx} className="bg-slate-900 p-3 rounded-xl border border-white/[0.04] text-xs">
                      <div className="font-bold text-indigo-300 mb-1 font-mono">r = {step.termIdx} Term (nC{step.termIdx} = {step.nCr})</div>
                      <div className="grid grid-cols-2 gap-2 text-slate-400 text-[11px] mb-1">
                        <div>{step.uDeriv}</div>
                        <div>{step.vDeriv}</div>
                      </div>
                      <div className="text-slate-200 font-bold">
                        Term: {step.fullTerm}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Result highlights */}
              <div className="bg-emerald-500/[0.04] rounded-xl p-4 border border-emerald-500/20">
                <div className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider font-mono font-sans">Summed Order Derivative (y_{leibN})</div>
                <div className="font-mono font-bold text-xs text-white mt-2 leading-relaxed whitespace-pre-wrap select-all bg-slate-900 border border-white/[0.05] p-3 rounded-lg">
                  y_{leibN} = <span className="text-emerald-300">{leibnitzSolution.finalSum}</span>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
