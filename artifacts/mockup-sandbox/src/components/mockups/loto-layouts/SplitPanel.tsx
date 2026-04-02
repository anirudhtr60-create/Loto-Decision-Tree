import { useState } from "react";

const questions = [
  { id: 1, text: "Does the task require the equipment to be energized while working in hazard zones?", sub: "Does any part of the work require the machine to be powered/running while in hazard zones?" },
  { id: 2, text: "Is this task routine, repetitive, or integral to the production process?", sub: "Is it part of regular scheduled operations that happen repeatedly?" },
  { id: 3, text: "Is there exposure to electrical hazards during this task?", sub: "Will any worker be in contact with or near live electrical components?" },
  { id: 4, text: "Does the work involve opening or entering a confined space?", sub: "Does the task require entering tanks, vessels, silos, or similar enclosed areas?" },
  { id: 5, text: "Is there a risk of uncontrolled energy release?", sub: "Could stored mechanical, hydraulic, or pneumatic energy pose a risk?" },
  { id: 6, text: "Does the task require full isolation of all energy sources?", sub: "Must all hazardous energy be locked out before starting work?" },
];

const TOTAL = questions.length;

export function SplitPanel() {
  const [step, setStep] = useState(0);
  const [history, setHistory] = useState<number[]>([]);

  const current = questions[step];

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
    <div className="min-h-screen bg-slate-100 flex flex-col" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Top bar */}
      <div className="bg-blue-700 text-white px-5 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          <span className="font-semibold text-sm">LOTO Decision Tree</span>
        </div>
        <button className="text-xs bg-blue-800 hover:bg-blue-900 rounded-md px-2.5 py-1 text-blue-200 transition-colors">
          हिंदी
        </button>
      </div>

      {/* Two-column layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* LEFT SIDEBAR — progress + steps */}
        <div className="w-52 bg-white border-r border-slate-200 flex flex-col flex-shrink-0">
          <div className="px-4 pt-4 pb-3 border-b border-slate-100">
            <div className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold mb-1">Progress</div>
            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-600 rounded-full transition-all"
                style={{ width: `${Math.round((step / TOTAL) * 100)}%` }}
              />
            </div>
            <div className="text-[10px] text-slate-400 mt-1">{step} of {TOTAL} questions</div>
          </div>

          <div className="flex-1 overflow-y-auto py-2">
            {questions.map((q, i) => {
              const done = i < step;
              const active = i === step;
              const upcoming = i > step;
              return (
                <div
                  key={i}
                  className={`flex items-start gap-2.5 px-4 py-2.5 border-l-2 transition-all ${
                    active
                      ? "border-l-blue-600 bg-blue-50"
                      : done
                      ? "border-l-emerald-400 bg-slate-50"
                      : "border-l-transparent"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px] font-bold ${
                      done
                        ? "bg-emerald-100 text-emerald-600"
                        : active
                        ? "bg-blue-600 text-white"
                        : "bg-slate-100 text-slate-400"
                    }`}
                  >
                    {done ? "✓" : i + 1}
                  </div>
                  <p
                    className={`text-[11px] leading-tight ${
                      active ? "text-blue-800 font-medium" : done ? "text-slate-400 line-through" : "text-slate-400"
                    }`}
                  >
                    {q.text.length > 55 ? q.text.slice(0, 55) + "…" : q.text}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="px-4 py-3 border-t border-slate-100">
            <div className="text-[9px] text-slate-300 leading-relaxed">Based on Appendix A — LOTO Decision Tree</div>
          </div>
        </div>

        {/* RIGHT PANEL — question + answers */}
        <div className="flex-1 flex flex-col p-5 min-w-0">
          <div className="flex-1 flex flex-col justify-center">
            <div className="text-[10px] uppercase tracking-widest text-blue-500 font-semibold mb-2">
              Question {step + 1} of {TOTAL}
            </div>
            <h2 className="text-slate-800 font-bold text-lg leading-snug mb-3">
              {current.text}
            </h2>
            {current.sub && (
              <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 mb-6">
                <p className="text-slate-500 text-xs leading-relaxed">{current.sub}</p>
              </div>
            )}
          </div>

          {/* Answers */}
          <div className="flex gap-3 mt-4">
            <button
              onClick={answer}
              className="flex-1 rounded-xl py-5 bg-emerald-500 hover:bg-emerald-600 active:scale-[0.98] transition-all text-white font-bold text-lg shadow-sm shadow-emerald-200 flex flex-col items-center gap-1"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              YES
              <span className="text-emerald-100 font-normal text-xs">Confirm</span>
            </button>
            <button
              onClick={answer}
              className="flex-1 rounded-xl py-5 bg-red-500 hover:bg-red-600 active:scale-[0.98] transition-all text-white font-bold text-lg shadow-sm shadow-red-200 flex flex-col items-center gap-1"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              NO
              <span className="text-red-100 font-normal text-xs">Deny</span>
            </button>
          </div>

          {history.length > 0 && (
            <button
              onClick={back}
              className="mt-3 py-2 text-slate-400 hover:text-slate-600 text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
              Back to previous question
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
