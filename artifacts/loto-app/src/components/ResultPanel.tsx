import { CheckCircle, Shield, Lock, AlertTriangle, FileWarning, ClipboardList, RotateCcw, ChevronRight } from "lucide-react";
import type { DecisionResult, HistoryEntry } from "../types/loto";
import { lotoModes } from "../data/lotoModes";
import { useLanguage } from "../context/LanguageContext";
import { translations, modeTranslations, decisionTreeTranslations, resultInfoTranslations } from "../data/translations";

interface ResultPanelProps {
  result: DecisionResult;
  resultNodeId: string;
  history: HistoryEntry[];
  activity: string;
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

const confettiColors = [
  "bg-yellow-400", "bg-blue-400", "bg-green-400",
  "bg-pink-400",  "bg-purple-400", "bg-orange-400",
];
const confettiPositions = [
  { left: "8%",  top: "0%" },
  { left: "22%", top: "0%" },
  { left: "38%", top: "0%" },
  { left: "52%", top: "0%" },
  { left: "66%", top: "0%" },
  { left: "80%", top: "0%" },
  { left: "15%", top: "2%" },
  { left: "45%", top: "1%" },
  { left: "72%", top: "2%" },
  { left: "92%", top: "1%" },
];

export function ResultPanel({ result, resultNodeId, history, activity, onRestart }: ResultPanelProps) {
  const { lang } = useLanguage();
  const t = translations[lang];

  const translatedAdditionalInfo = resultInfoTranslations[lang][resultNodeId];

  const modeKey = result.mode === "mode3" && result.additionalInfo?.includes("SOP")
    ? "mode3_routine"
    : result.mode;

  const modeBase = lotoModes[modeKey] || lotoModes[result.mode];
  const modeTrans = modeTranslations[lang][modeKey as keyof typeof modeTranslations.en];

  const label = modeTrans?.label ?? modeBase.label;
  const shortDescription = modeTrans?.shortDescription ?? modeBase.shortDescription;
  const description = modeTrans?.description ?? modeBase.description;
  const requirements = modeTrans?.requirements ?? modeBase.requirements;
  const examples = modeTrans?.examples ?? modeBase.examples;
  const warningNote = modeTrans?.warningNote ?? modeBase.warningNote;

  const Icon = iconMap[modeBase.icon as keyof typeof iconMap] || CheckCircle;

  return (
    <div className="space-y-5" data-testid="result-panel">

      {/* Activity banner */}
      <div className="flex items-start gap-2.5 bg-primary/5 border border-primary/20 rounded-xl px-4 py-2.5 animate-fade-slide-up">
        <ClipboardList className="w-4 h-4 text-primary shrink-0 mt-0.5" />
        <div>
          <span className="text-xs font-semibold text-primary uppercase tracking-wide">{t.activityLabel}</span>
          <p className="text-sm text-foreground/80 mt-0.5 leading-snug break-words">{activity}</p>
        </div>
      </div>

      {/* Result hero card */}
      <div className={`relative overflow-hidden rounded-2xl border-2 p-6 ${modeBase.bgColor} ${modeBase.borderColor} animate-bounce-in`}>
        {/* Confetti burst */}
        {confettiPositions.map((pos, i) => (
          <span
            key={i}
            className={`absolute w-2 h-2 rounded-sm ${confettiColors[i % confettiColors.length]} pointer-events-none`}
            style={{
              left: pos.left,
              top: pos.top,
              animation: `confettiFall ${0.8 + i * 0.07}s ease-out ${i * 0.06}s both`,
              transform: `rotate(${i * 37}deg)`,
            }}
          />
        ))}

        {/* Mode icon — big + animated */}
        <div className="flex flex-col items-center text-center mb-5">
          <div className="relative mb-3">
            <div className={`absolute inset-0 rounded-full blur-xl opacity-30 ${modeBase.bgColor}`} />
            <div className="relative p-4 rounded-2xl bg-white/70 dark:bg-black/25 shadow-md animate-bounce-in stagger-1">
              <Icon className={`w-10 h-10 ${modeBase.color}`} />
            </div>
            {/* Sparkle dots */}
            <span className="absolute -top-1 -right-1 text-lg animate-bounce" style={{ animationDelay: "0.3s" }}>✨</span>
          </div>

          <span className={`text-xs font-bold px-3 py-1 rounded-full ${modeBase.badgeColor} mb-2 animate-pop-in stagger-2`}>
            {t.result}
          </span>
          <h2 className={`text-2xl font-bold ${modeBase.color} animate-pop-in stagger-3`}>
            {label}
          </h2>
          <p className={`text-base font-semibold ${modeBase.color} opacity-80 animate-pop-in stagger-4`}>
            {shortDescription}
          </p>
        </div>

        <p className="text-sm text-foreground/80 leading-relaxed mb-4 animate-fade-slide-up stagger-3">{description}</p>

        {(translatedAdditionalInfo || result.additionalInfo) && (
          <div className="p-3 bg-white/55 dark:bg-black/20 rounded-xl border border-white/50 dark:border-white/10 animate-fade-slide-up stagger-4">
            <p className="text-sm font-medium text-foreground/90">
              {translatedAdditionalInfo || result.additionalInfo}
            </p>
          </div>
        )}

        {warningNote && (
          <div className="mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-300 dark:border-yellow-700 rounded-xl animate-fade-slide-up stagger-5">
            <p className="text-sm text-yellow-800 dark:text-yellow-300 font-medium">
              ⚠️ {warningNote}
            </p>
          </div>
        )}
      </div>

      {/* Requirements */}
      <div className="bg-card border rounded-2xl p-5 animate-fade-slide-up stagger-2">
        <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-3 flex items-center gap-2">
          <span>📋</span> {t.requirements}
        </h3>
        <ul className="space-y-2">
          {requirements.map((req, i) => (
            <li
              key={i}
              className={`flex gap-2 text-sm animate-fade-slide-up stagger-${Math.min(i + 1, 6)}`}
              data-testid={`requirement-${i}`}
            >
              <ChevronRight className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
              <span>{req}</span>
            </li>
          ))}
        </ul>
      </div>

      {examples.length > 0 && (
        <div className="bg-card border rounded-2xl p-5 animate-fade-slide-up stagger-3">
          <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-3 flex items-center gap-2">
            <span>💼</span> {t.examples}
          </h3>
          <ul className="space-y-2">
            {examples.map((ex, i) => (
              <li key={i} className="flex gap-2 text-sm" data-testid={`example-${i}`}>
                <span className="text-muted-foreground mt-0.5">•</span>
                <span className="text-foreground/80">{ex}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Decision path */}
      <div className="bg-card border rounded-2xl p-5 animate-fade-slide-up stagger-4">
        <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-3 flex items-center gap-2">
          <span>🗺️</span> {t.decisionPath}
        </h3>
        <ol className="space-y-2">
          {history.map((entry, i) => {
            const nodeT = decisionTreeTranslations[lang][entry.nodeId as keyof typeof decisionTreeTranslations.en];
            const questionText = nodeT?.question ?? entry.question;
            return (
              <li key={i} className="flex gap-3 text-sm" data-testid={`path-entry-${i}`}>
                <span className="w-5 h-5 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-xs shrink-0 font-medium">
                  {i + 1}
                </span>
                <div className="flex-1">
                  <p className="text-foreground/80 leading-tight">{questionText}</p>
                  <span className={`inline-flex items-center mt-1 text-xs font-semibold px-2 py-0.5 rounded-full ${
                    entry.answer === "yes"
                      ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                      : "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
                  }`}>
                    {entry.answer === "yes" ? `✅ ${t.yes}` : `❌ ${t.no}`}
                  </span>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <button
        data-testid="button-restart"
        onClick={onRestart}
        className="w-full flex items-center justify-center gap-2 py-3.5 px-6 bg-primary text-primary-foreground rounded-2xl font-semibold text-sm hover:opacity-90 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30 transition-all duration-200 active:scale-[0.97] animate-fade-slide-up stagger-5"
      >
        <RotateCcw className="w-4 h-4" />
        {t.startOver}
      </button>
    </div>
  );
}
