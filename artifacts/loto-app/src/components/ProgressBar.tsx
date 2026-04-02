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
      <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
        <span>{t.questionLabel} {current} {t.ofApprox}{total}</span>
        <span className="font-semibold text-primary">{pct}{t.complete}</span>
      </div>
      <div className="h-2.5 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full shimmer-bar rounded-full transition-all duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
      {/* Step dots */}
      <div className="flex justify-between mt-1.5 px-0.5">
        {Array.from({ length: total }).map((_, i) => (
          <div
            key={i}
            className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
              i < current ? "bg-primary scale-110" : "bg-muted-foreground/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
