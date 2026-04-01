import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";

interface ProgressBarProps {
  current: number;
  total: number;
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  const { lang } = useLanguage();
  const t = translations[lang];
  const pct = Math.min(100, Math.round((current / total) * 100));

  return (
    <div className="w-full" data-testid="progress-bar">
      <div className="flex justify-between text-xs text-muted-foreground mb-1">
        <span>{t.questionLabel} {current} {t.ofApprox}{total}</span>
        <span>{pct}{t.complete}</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
