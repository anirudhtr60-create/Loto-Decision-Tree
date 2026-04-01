import { CheckCircle, Shield, Lock, AlertTriangle, FileWarning, ClipboardList, RotateCcw, ChevronRight } from "lucide-react";
import type { DecisionResult } from "../types/loto";
import type { HistoryEntry } from "../types/loto";
import { lotoModes } from "../data/lotoModes";

interface ResultPanelProps {
  result: DecisionResult;
  history: HistoryEntry[];
  onRestart: () => void;
}

const iconMap = {
  CheckCircle,
  Shield,
  Lock,
  AlertTriangle,
  FileWarning,
  ClipboardList,
};

export function ResultPanel({ result, history, onRestart }: ResultPanelProps) {
  const modeKey = result.mode === "mode3" && result.additionalInfo?.includes("SOP")
    ? "mode3_routine"
    : result.mode;

  const mode = lotoModes[modeKey] || lotoModes[result.mode];
  const Icon = iconMap[mode.icon as keyof typeof iconMap] || CheckCircle;

  return (
    <div className="space-y-6" data-testid="result-panel">
      <div className={`rounded-2xl border-2 p-6 ${mode.bgColor} ${mode.borderColor}`}>
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-xl bg-white/60 dark:bg-black/20 shadow-sm">
            <Icon className={`w-7 h-7 ${mode.color}`} />
          </div>
          <div>
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${mode.badgeColor}`}>
              RESULT
            </span>
            <h2 className={`text-2xl font-bold mt-1 ${mode.color}`}>
              {mode.label} — {mode.shortDescription}
            </h2>
          </div>
        </div>

        <p className="text-sm text-foreground/80 leading-relaxed mb-4">{mode.description}</p>

        {result.additionalInfo && (
          <div className="p-3 bg-white/50 dark:bg-black/20 rounded-xl border border-white/50 dark:border-white/10">
            <p className="text-sm font-medium text-foreground/90">{result.additionalInfo}</p>
          </div>
        )}

        {mode.warningNote && (
          <div className="mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-300 dark:border-yellow-700 rounded-xl">
            <p className="text-sm text-yellow-800 dark:text-yellow-300 font-medium">
              ⚠ {mode.warningNote}
            </p>
          </div>
        )}
      </div>

      <div className="bg-card border rounded-xl p-5">
        <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-3">
          Requirements
        </h3>
        <ul className="space-y-2">
          {mode.requirements.map((req, i) => (
            <li key={i} className="flex gap-2 text-sm" data-testid={`requirement-${i}`}>
              <ChevronRight className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
              <span>{req}</span>
            </li>
          ))}
        </ul>
      </div>

      {mode.examples.length > 0 && (
        <div className="bg-card border rounded-xl p-5">
          <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-3">
            Examples
          </h3>
          <ul className="space-y-2">
            {mode.examples.map((ex, i) => (
              <li key={i} className="flex gap-2 text-sm" data-testid={`example-${i}`}>
                <span className="text-muted-foreground mt-0.5">•</span>
                <span className="text-foreground/80">{ex}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="bg-card border rounded-xl p-5">
        <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-3">
          Decision Path
        </h3>
        <ol className="space-y-2">
          {history.map((entry, i) => (
            <li key={i} className="flex gap-3 text-sm" data-testid={`path-entry-${i}`}>
              <span className="w-5 h-5 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-xs shrink-0 font-medium">
                {i + 1}
              </span>
              <div className="flex-1">
                <p className="text-foreground/80 leading-tight">{entry.question}</p>
                <span className={`inline-flex items-center mt-1 text-xs font-semibold px-2 py-0.5 rounded-full ${
                  entry.answer === "yes"
                    ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                    : "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
                }`}>
                  {entry.answer === "yes" ? "Yes" : "No"}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <button
        data-testid="button-restart"
        onClick={onRestart}
        className="w-full flex items-center justify-center gap-2 py-3 px-6 bg-primary text-primary-foreground rounded-xl font-semibold text-sm hover:opacity-90 transition-all active:scale-[0.98]"
      >
        <RotateCcw className="w-4 h-4" />
        Start Over
      </button>
    </div>
  );
}
