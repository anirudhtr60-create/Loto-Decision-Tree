import { useState } from "react";
import { ClipboardList, ArrowRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";

interface ActivityInputProps {
  onStart: (activity: string) => void;
}

export function ActivityInput({ onStart }: ActivityInputProps) {
  const { lang } = useLanguage();
  const t = translations[lang];
  const [value, setValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (trimmed) onStart(trimmed);
  };

  return (
    <div className="space-y-6" data-testid="activity-input">
      <div className="bg-card border rounded-2xl p-6 shadow-sm">
        <div className="flex items-start gap-3 mb-5">
          <div className="p-2 rounded-lg bg-primary/10 shrink-0">
            <ClipboardList className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground leading-snug">
              {t.activityTitle}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              {t.activitySubtitle}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <textarea
            data-testid="activity-textarea"
            className="w-full rounded-xl border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none transition-shadow"
            rows={4}
            placeholder={t.activityPlaceholder}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            autoFocus
          />

          <button
            data-testid="button-start-assessment"
            type="submit"
            disabled={!value.trim()}
            className="w-full flex items-center justify-center gap-2 py-3.5 px-6 bg-primary text-primary-foreground rounded-xl font-semibold text-sm hover:opacity-90 transition-all active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100"
          >
            {t.activityStart}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
