import { lotoModes } from "../data/lotoModes";
import { ModeCard } from "../components/ModeCard";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import type { LotoMode } from "../types/loto";

export function ModesReferencePage() {
  const [expanded, setExpanded] = useState<string | null>(null);

  const displayModes: LotoMode[] = [
    lotoModes.mode0,
    lotoModes.mode1,
    lotoModes.mode2,
    lotoModes.mode3,
    lotoModes.mode3_routine,
    lotoModes.mode4,
  ];

  return (
    <div className="space-y-4" data-testid="modes-reference-page">
      <div className="text-center py-2">
        <h2 className="text-lg font-bold text-foreground">Mode Reference Guide</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Tap any mode to expand details, requirements, and examples.
        </p>
      </div>

      <div className="space-y-3">
        {displayModes.map((mode) => {
          const key = mode.id + mode.shortDescription;
          const isOpen = expanded === key;

          return (
            <div
              key={key}
              className={`rounded-xl border-2 overflow-hidden transition-all ${mode.bgColor} ${mode.borderColor}`}
              data-testid={`mode-ref-${mode.id}`}
            >
              <button
                className="w-full flex items-center gap-3 p-4 text-left"
                onClick={() => setExpanded(isOpen ? null : key)}
                data-testid={`mode-toggle-${mode.id}`}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${mode.badgeColor}`}>
                      {mode.label}
                    </span>
                  </div>
                  <p className={`font-semibold text-sm mt-1 ${mode.color}`}>{mode.shortDescription}</p>
                </div>
                {isOpen
                  ? <ChevronUp className={`w-4 h-4 ${mode.color} shrink-0`} />
                  : <ChevronDown className={`w-4 h-4 ${mode.color} shrink-0`} />
                }
              </button>

              {isOpen && (
                <div className="px-4 pb-4 space-y-3 border-t border-current/10">
                  <p className="text-sm text-foreground/80 pt-3">{mode.description}</p>

                  {mode.warningNote && (
                    <div className="p-2.5 bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-300 dark:border-yellow-700 rounded-lg">
                      <p className="text-xs font-medium text-yellow-800 dark:text-yellow-300">
                        ⚠ {mode.warningNote}
                      </p>
                    </div>
                  )}

                  <div>
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                      Requirements
                    </h4>
                    <ul className="space-y-1.5">
                      {mode.requirements.map((req, i) => (
                        <li key={i} className="flex gap-2 text-xs text-foreground/80">
                          <span className="text-primary mt-0.5 shrink-0">›</span>
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                      Examples
                    </h4>
                    <ul className="space-y-1.5">
                      {mode.examples.map((ex, i) => (
                        <li key={i} className="flex gap-2 text-xs text-foreground/80">
                          <span className="text-muted-foreground mt-0.5 shrink-0">•</span>
                          {ex}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
