import { useState } from "react";

const questions = [
  { id: 1, text: "Does the task require the equipment to be energized while working in or around equipment hazard zones?", sub: "Does any part of the work require the machine to be powered/running while you are in the vicinity of hazard zones?" },
  { id: 2, text: "Is this task classified as routine, repetitive, or integral to the production process?", sub: "Is it part of regular scheduled operations that happen repeatedly?" },
  { id: 3, text: "Is there exposure to electrical hazards during this task?", sub: "Will any worker be in contact with or near live electrical components?" },
  { id: 4, text: "Does the work involve opening or entering a confined space?", sub: "Does the task require entering tanks, vessels, silos, or similar enclosed areas?" },
  { id: 5, text: "Is there a risk of uncontrolled energy release?", sub: "Could stored mechanical, hydraulic, or pneumatic energy pose a risk?" },
  { id: 6, text: "Does the task require full isolation of all energy sources?", sub: "Must all hazardous energy be locked out before starting work?" },
];

const TOTAL = questions.length;

const accentColors = [
  "border-blue-500",
  "border-violet-500",
  "border-orange-500",
  "border-teal-500",
  "border-rose-500",
  "border-indigo-500",
];

const bgColors = [
  "bg-blue-50",
  "bg-violet-50",
  "bg-orange-50",
  "bg-teal-50",
  "bg-rose-50",
  "bg-indigo-50",
];

export function BottomAction() {
  const [step, setStep] = useState(0);
  const [history, setHistory] = useState<number[]>([]);

  const current = questions[step];
  const accent = accentColors[step % accentColors.length];
  const bg = bgColors[step % bgColors.length];
  const pct = Math.round((step / TOTAL) * 100);

  function answer() {
    if (step < TOTAL - 1) {
      setHistory([...history, step]);
      setStep(step + 1);
    }
  }

  function back() {
    if (!history.length) return;
    const prev = history[history.length - 1];
    setHistory(history.slice(0, -1));
    setStep(prev);
  }

  return (
    <div className="min-h-screen bg-white flex flex-col" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Compact top bar */}
      <div className="px-5 pt-4 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-blue-600 flex items-center justify-center">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <span className="text-slate-700 font-semibold text-sm">LOTO Decision Tree</span>
        </div>
        <button className="text-[10px] border border-slate-200 rounded-md px-2 py-0.5 text-slate-400 hover:bg-slate-50">
          हिंदी
        </button>
      </div>

      {/* Slim progress bar */}
      <div className="px-5 pb-3">
        <div className="flex items-center gap-2">
          <div className="flex-1 h-1 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 rounded-full transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="text-[10px] text-slate-400 tabular-nums">{step + 1}/{TOTAL}</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-5 pb-4 flex gap-4 border-b border-slate-100">
        <button className="text-xs font-medium text-blue-600 pb-1 border-b-2 border-blue-600">Decision Tree</button>
        <button className="text-xs text-slate-400 pb-1 border-b-2 border-transparent">Mode Reference</button>
      </div>

      {/* Question — dominant center area */}
      <div className="flex-1 flex flex-col justify-center px-5 py-6">
        {/* Accent card */}
        <div className={`rounded-2xl border-l-4 ${accent} ${bg} px-5 py-5 mb-5 transition-all duration-300`}>
          <div className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold mb-3">
            Question {step + 1}
          </div>
          <h2 className="text-slate-800 font-bold text-base leading-snug">
            {current.text}
          </h2>
        </div>

        {current.sub && (
          <p className="text-slate-400 text-xs leading-relaxed px-1">
            {current.sub}
          </p>
        )}
      </div>

      {/* Bottom action area */}
      <div className="px-5 pb-6 pt-2 flex flex-col gap-2.5 border-t border-slate-100 bg-slate-50/50">
        <div className="flex gap-3">
          <button
            onClick={answer}
            className="flex-1 rounded-2xl py-4 bg-emerald-500 hover:bg-emerald-600 active:scale-[0.98] text-white font-bold text-base transition-all shadow-lg shadow-emerald-100"
          >
            YES
          </button>
          <button
            onClick={answer}
            className="flex-1 rounded-2xl py-4 bg-red-500 hover:bg-red-600 active:scale-[0.98] text-white font-bold text-base transition-all shadow-lg shadow-red-100"
          >
            NO
          </button>
        </div>

        {history.length > 0 ? (
          <button
            onClick={back}
            className="py-1.5 text-slate-400 hover:text-slate-600 text-xs flex items-center justify-center gap-1.5 transition-colors"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
            Back
          </button>
        ) : (
          <div className="text-center text-[10px] text-slate-300">Based on Appendix A — LOTO Decision Tree</div>
        )}
      </div>
    </div>
  );
}
