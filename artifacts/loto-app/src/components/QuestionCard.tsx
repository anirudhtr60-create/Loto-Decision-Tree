import { ChevronLeft, HelpCircle, ClipboardList } from "lucide-react";
import type { DecisionNode } from "../types/loto";
import { ProgressBar } from "./ProgressBar";
import { useLanguage } from "../context/LanguageContext";
import { translations, decisionTreeTranslations } from "../data/translations";

interface QuestionCardProps {
  node: DecisionNode;
  stepNumber: number;
  totalSteps: number;
  activity: string;
  onAnswer: (answer: "yes" | "no") => void;
  onBack: () => void;
  canGoBack: boolean;
  onChangeActivity: () => void;
}

export function QuestionCard({ node, stepNumber, totalSteps, activity, onAnswer, onBack, canGoBack, onChangeActivity }: QuestionCardProps) {
  const { lang } = useLanguage();
  const t = translations[lang];
  const tNode = decisionTreeTranslations[lang][node.id as keyof typeof decisionTreeTranslations.en];

  const question = tNode?.question ?? node.question;
  const subtext = tNode?.subtext ?? node.subtext;

  return (
    <div className="space-y-5" data-testid="question-card">
      {/* Activity banner */}
      <div className="flex items-start gap-2.5 bg-primary/5 border border-primary/20 rounded-xl px-4 py-3">
        <ClipboardList className="w-4 h-4 text-primary shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          <span className="text-xs font-semibold text-primary uppercase tracking-wide">{t.activityLabel}</span>
          <p className="text-sm text-foreground/80 mt-0.5 leading-snug break-words">{activity}</p>
        </div>
        <button
          onClick={onChangeActivity}
          className="text-xs text-muted-foreground hover:text-primary transition-colors shrink-0 mt-0.5"
        >
          {t.activityChangeLink}
        </button>
      </div>

      <ProgressBar current={stepNumber} total={totalSteps} />

      <div className="bg-card border rounded-2xl p-6 shadow-sm">
        <div className="flex items-start gap-3 mb-4">
          <div className="p-2 rounded-lg bg-primary/10 shrink-0">
            <HelpCircle className="w-5 h-5 text-primary" />
          </div>
          <div>
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              {t.questionLabel} {stepNumber}
            </span>
            <h2 className="text-lg font-semibold text-foreground mt-1 leading-snug">
              {question}
            </h2>
          </div>
        </div>

        {subtext && (
          <div className="ml-11 p-3 bg-muted/50 rounded-lg border text-sm text-muted-foreground leading-relaxed">
            {subtext}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          data-testid="button-yes"
          onClick={() => onAnswer("yes")}
          className="flex flex-col items-center justify-center gap-1.5 py-5 px-4 rounded-xl border-2 border-green-400 bg-green-50 dark:bg-green-950 dark:border-green-600 text-green-700 dark:text-green-400 font-bold text-base hover:bg-green-100 dark:hover:bg-green-900 transition-all active:scale-[0.97] shadow-sm"
        >
          <span className="text-2xl font-black">{t.yes}</span>
          <span className="text-xs font-normal opacity-70">{t.confirm}</span>
        </button>
        <button
          data-testid="button-no"
          onClick={() => onAnswer("no")}
          className="flex flex-col items-center justify-center gap-1.5 py-5 px-4 rounded-xl border-2 border-red-400 bg-red-50 dark:bg-red-950 dark:border-red-600 text-red-700 dark:text-red-400 font-bold text-base hover:bg-red-100 dark:hover:bg-red-900 transition-all active:scale-[0.97] shadow-sm"
        >
          <span className="text-2xl font-black">{t.no}</span>
          <span className="text-xs font-normal opacity-70">{t.deny}</span>
        </button>
      </div>

      {canGoBack && (
        <button
          data-testid="button-back"
          onClick={onBack}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mx-auto"
        >
          <ChevronLeft className="w-4 h-4" />
          {t.goBack}
        </button>
      )}
    </div>
  );
}
