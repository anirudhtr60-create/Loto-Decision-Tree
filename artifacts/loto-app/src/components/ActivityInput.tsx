import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";

interface ActivityInputProps {
  onStart: (activity: string) => void;
}

function SafetyIllustration() {
  return (
    <div className="relative flex items-center justify-center">
      {/* Outer glow ring */}
      <div className="absolute w-28 h-28 rounded-full bg-primary/10 animate-pulse-ring" />
      {/* Floating shield SVG */}
      <div className="animate-float">
        <svg width="90" height="90" viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="shieldGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
            <linearGradient id="lockGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#bfdbfe" stopOpacity="0.85" />
            </linearGradient>
          </defs>
          {/* Shield body */}
          <path
            d="M45 8 L75 20 L75 45 C75 62 62 74 45 82 C28 74 15 62 15 45 L15 20 Z"
            fill="url(#shieldGrad)"
            opacity="0.95"
          />
          {/* Shield highlight */}
          <path
            d="M45 14 L70 24 L70 45 C70 59 59 70 45 77"
            stroke="white"
            strokeWidth="1.5"
            strokeOpacity="0.25"
            fill="none"
            strokeLinecap="round"
          />
          {/* Lock body */}
          <rect x="33" y="46" width="24" height="18" rx="3" fill="url(#lockGrad)" />
          {/* Lock shackle */}
          <path
            d="M36 46 L36 40 C36 33.4 54 33.4 54 40 L54 46"
            stroke="white"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
            strokeOpacity="0.9"
          />
          {/* Lock keyhole */}
          <circle cx="45" cy="54" r="3.5" fill="#1d4ed8" opacity="0.6" />
          <rect x="43.5" y="54" width="3" height="5" rx="1.5" fill="#1d4ed8" opacity="0.6" />
        </svg>
      </div>
      {/* Decorative dots */}
      <div className="absolute top-1 right-0 w-3 h-3 rounded-full bg-yellow-400 opacity-80 animate-bounce" style={{ animationDelay: "0.2s", animationDuration: "1.5s" }} />
      <div className="absolute bottom-2 left-1 w-2 h-2 rounded-full bg-green-400 opacity-80 animate-bounce" style={{ animationDelay: "0.6s", animationDuration: "1.8s" }} />
      <div className="absolute top-6 left-0 w-2 h-2 rounded-full bg-blue-300 opacity-70 animate-bounce" style={{ animationDelay: "1s", animationDuration: "2s" }} />
    </div>
  );
}

export function ActivityInput({ onStart }: ActivityInputProps) {
  const { lang } = useLanguage();
  const t = translations[lang];
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (trimmed) onStart(trimmed);
  };

  return (
    <div className="space-y-5 animate-fade-slide-up" data-testid="activity-input">
      {/* Hero illustration card */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary/90 to-blue-700 rounded-2xl px-6 pt-6 pb-8 text-white shadow-lg">
        {/* Background circles decoration */}
        <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-white/5" />
        <div className="absolute -bottom-10 -left-8 w-40 h-40 rounded-full bg-white/5" />
        <div className="absolute top-4 right-16 w-4 h-4 rounded-full bg-white/10" />

        <div className="relative flex flex-col items-center text-center gap-4">
          <SafetyIllustration />

          <div>
            <div className="inline-flex items-center gap-1.5 bg-white/15 rounded-full px-3 py-1 text-xs font-semibold mb-2 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              LOTO Safety Assessment
            </div>
            <h1 className="text-xl font-bold leading-tight">
              {t.activityTitle}
            </h1>
            <p className="text-sm text-blue-100 mt-1.5 leading-relaxed max-w-xs">
              {t.activitySubtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Input card */}
      <div className="bg-card border rounded-2xl p-5 shadow-sm animate-fade-slide-up stagger-2">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className={`relative rounded-xl border-2 transition-all duration-200 ${focused ? "border-primary shadow-[0_0_0_3px_rgba(37,99,235,0.12)]" : "border-border"}`}>
            <textarea
              data-testid="activity-textarea"
              className="w-full rounded-xl bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none resize-none"
              rows={3}
              placeholder={t.activityPlaceholder}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              autoFocus
            />
          </div>

          <button
            data-testid="button-start-assessment"
            type="submit"
            disabled={!value.trim()}
            className={`w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-semibold text-sm transition-all duration-200 active:scale-[0.97] ${
              value.trim()
                ? "bg-primary text-primary-foreground shadow-md shadow-primary/30 hover:shadow-lg hover:shadow-primary/40 hover:-translate-y-0.5 animate-pulse-ring"
                : "bg-muted text-muted-foreground cursor-not-allowed"
            }`}
          >
            {t.activityStart}
            <ArrowRight className={`w-4 h-4 transition-transform duration-200 ${value.trim() ? "translate-x-0.5" : ""}`} />
          </button>
        </form>
      </div>

      {/* Tip chips */}
      <div className="animate-fade-slide-up stagger-3">
        <p className="text-xs text-muted-foreground text-center mb-2">Common activities:</p>
        <div className="flex flex-wrap gap-2 justify-center">
          {["Machine maintenance", "Belt replacement", "Electrical work", "Cleaning"].map((tip) => (
            <button
              key={tip}
              type="button"
              onClick={() => setValue(tip)}
              className="text-xs px-3 py-1.5 rounded-full border bg-card hover:bg-primary/5 hover:border-primary/40 hover:text-primary transition-all duration-150 active:scale-[0.96]"
            >
              {tip}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
