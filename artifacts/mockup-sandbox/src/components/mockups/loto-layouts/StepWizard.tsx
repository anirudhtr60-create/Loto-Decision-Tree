import { useState } from "react";

const questions = [
  { id: 1, text: "Does the task require the equipment to be energized while working in or around equipment hazard zones?", sub: "i.e. Does any part of the work require the machine to be powered/running while you are in the vicinity of hazard zones?" },
  { id: 2, text: "Is this task classified as routine, repetitive, or integral to the production process?", sub: "i.e. Is it part of regular scheduled operations that happen repeatedly?" },
  { id: 3, text: "Is there exposure to electrical hazards during this task?", sub: "i.e. Will any worker be in contact with or near live electrical components?" },
  { id: 4, text: "Does the work involve opening or entering a confined space?", sub: "i.e. Does the task require entering tanks, vessels, silos, or similar enclosed areas?" },
  { id: 5, text: "Is there a risk of uncontrolled energy release?", sub: "i.e. Could stored mechanical, hydraulic, or pneumatic energy pose a risk?" },
  { id: 6, text: "Does the task require full isolation of all energy sources?", sub: "i.e. Must all hazardous energy be locked out before starting work?" },
];

const TOTAL = questions.length;

export function StepWizard() {
  const [step, setStep] = useState(0);
  const [history, setHistory] = useState<number[]>([]);

  const current = questions[step];

  function answer(yes: boolean) {
    if (step < TOTAL - 1) {
      setHistory([...history, step]);
      setStep(step + 1);
    }
  }

  function back() {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setHistory(history.slice(0, -1));
    setStep(prev);
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <div>
            <div className="font-semibold text-slate-800 text-sm leading-none">LOTO Decision Tree</div>
            <div className="text-slate-400 text-[10px] mt-0.5">Lockout / Tagout Mode Selector</div>
          </div>
        </div>
        <button className="text-xs border border-slate-200 rounded-md px-2.5 py-1 text-slate-500 hover:bg-slate-50">
          हिंदी
        </button>
      </div>

      {/* Step indicators */}
      <div className="bg-white border-b border-slate-100 px-5 py-3">
        <div className="flex items-center gap-1.5">
          {questions.map((q, i) => {
            const done = i < step;
            const active = i === step;
            return (
              <div key={i} className="flex items-center gap-1.5">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    done
                      ? "bg-blue-600 text-white"
                      : active
                      ? "bg-blue-600 text-white ring-4 ring-blue-100"
                      : "bg-slate-100 text-slate-400"
                  }`}
                >
                  {done ? (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                  ) : (
                    i + 1
                  )}
                </div>
                {i < TOTAL - 1 && (
                  <div className={`h-0.5 flex-1 w-5 rounded ${done ? "bg-blue-600" : "bg-slate-200"}`} />
                )}
              </div>
            );
          })}
          <span className="ml-auto text-xs text-slate-400">{Math.round(((step) / TOTAL) * 100)}% complete</span>
        </div>
      </div>

      {/* Question content */}
      <div className="flex-1 flex flex-col px-5 py-6">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0">
            <span className="text-blue-600 font-bold text-sm">{step + 1}</span>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-widest text-blue-500 font-semibold mb-1">Question {step + 1}</div>
            <h2 className="text-slate-800 font-semibold text-base leading-snug">{current.text}</h2>
          </div>
        </div>

        {current.sub && (
          <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 mb-6 ml-13">
            <p className="text-slate-600 text-xs leading-relaxed">{current.sub}</p>
          </div>
        )}

        {/* YES / NO stacked vertically */}
        <div className="flex flex-col gap-3 mt-auto">
          <button
            onClick={() => answer(true)}
            className="w-full rounded-xl py-4 bg-emerald-500 hover:bg-emerald-600 active:scale-[0.98] transition-all flex items-center gap-3 px-5 text-white shadow-sm shadow-emerald-200"
          >
            <div className="w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <div className="text-left">
              <div className="font-bold text-base">YES</div>
              <div className="text-emerald-100 text-xs">Confirm this applies</div>
            </div>
          </button>

          <button
            onClick={() => answer(false)}
            className="w-full rounded-xl py-4 bg-red-500 hover:bg-red-600 active:scale-[0.98] transition-all flex items-center gap-3 px-5 text-white shadow-sm shadow-red-200"
          >
            <div className="w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </div>
            <div className="text-left">
              <div className="font-bold text-base">NO</div>
              <div className="text-red-100 text-xs">This does not apply</div>
            </div>
          </button>

          {history.length > 0 && (
            <button
              onClick={back}
              className="w-full mt-1 py-2 text-slate-400 hover:text-slate-600 text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
              Go back
            </button>
          )}
        </div>
      </div>

      <div className="text-center text-[10px] text-slate-300 py-2 border-t border-slate-100">
        Based on Appendix A — LOTO Decision Tree
      </div>
    </div>
  );
}
