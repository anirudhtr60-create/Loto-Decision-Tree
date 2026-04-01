import { lotoModes } from "../data/lotoModes";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import type { LotoMode } from "../types/loto";
import { useLanguage } from "../context/LanguageContext";
import { translations, modeTranslations } from "../data/translations";

export function ModesReferencePage() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const { lang } = useLanguage();
  const t = translations[lang];

  const displayModeKeys = ["mode0", "mode1", "mode2", "mode3", "mode3_routine", "mode4"] as const;

  return (
    <div className="space-y-4" data-testid="modes-reference-page">
      <div className="text-center py-2">
        <h2 className="text-lg font-bold text-foreground">{t.referenceTitle}</h2>
        <p className="text-sm text-muted-foreground mt-1">{t.referenceSubtitle}</p>
      </div>

      <div className="space-y-3">
        {displayModeKeys.map((key) => {
          const mode: LotoMode = lotoModes[key];
          const trans = modeTranslations[lang][key as keyof typeof modeTranslations.en];

          const label = trans?.label ?? mode.label;
          const shortDescription = trans?.shortDescription ?? mode.shortDescription;
          const description = trans?.description ?? mode.description;
          const requirements = trans?.requirements ?? mode.requirements;
          const examples = trans?.examples ?? mode.examples;
          const warningNote = trans?.warningNote ?? mode.warningNote;

          const isOpen = expanded === key;

          return (
            <div
              key={key}
              className={`rounded-xl border-2 overflow-hidden transition-all ${mode.bgColor} ${mode.borderColor}`}
              data-testid={`mode-ref-${key}`}
            >
              <button
                className="w-full flex items-center gap-3 p-4 text-left"
                onClick={() => setExpanded(isOpen ? null : key)}
                data-testid={`mode-toggle-${key}`}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${mode.badgeColor}`}>
                      {label}
                    </span>
                  </div>
                  <p className={`font-semibold text-sm mt-1 ${mode.color}`}>{shortDescription}</p>
                </div>
                {isOpen
                  ? <ChevronUp className={`w-4 h-4 ${mode.color} shrink-0`} />
                  : <ChevronDown className={`w-4 h-4 ${mode.color} shrink-0`} />
                }
              </button>

              {isOpen && (
                <div className="px-4 pb-4 space-y-3 border-t border-current/10">
                  <p className="text-sm text-foreground/80 pt-3">{description}</p>

                  {warningNote && (
                    <div className="p-2.5 bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-300 dark:border-yellow-700 rounded-lg">
                      <p className="text-xs font-medium text-yellow-800 dark:text-yellow-300">
                        ⚠ {warningNote}
                      </p>
                    </div>
                  )}

                  <div>
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                      {t.requirements}
                    </h4>
                    <ul className="space-y-1.5">
                      {requirements.map((req, i) => (
                        <li key={i} className="flex gap-2 text-xs text-foreground/80">
                          <span className="text-primary mt-0.5 shrink-0">›</span>
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                      {t.examples}
                    </h4>
                    <ul className="space-y-1.5">
                      {examples.map((ex, i) => (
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
