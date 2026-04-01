import { CheckCircle, Shield, Lock, AlertTriangle, FileWarning, ClipboardList } from "lucide-react";
import type { LotoMode } from "../types/loto";

interface ModeCardProps {
  mode: LotoMode;
  compact?: boolean;
  onClick?: () => void;
  selected?: boolean;
}

const iconMap = {
  CheckCircle,
  Shield,
  Lock,
  AlertTriangle,
  FileWarning,
  ClipboardList,
};

export function ModeCard({ mode, compact = false, onClick, selected = false }: ModeCardProps) {
  const Icon = iconMap[mode.icon as keyof typeof iconMap] || CheckCircle;

  if (compact) {
    return (
      <div
        data-testid={`mode-card-compact-${mode.id}`}
        className={`flex items-center gap-2 px-3 py-2 rounded-lg border-2 cursor-pointer transition-all ${mode.bgColor} ${mode.borderColor} ${selected ? "ring-2 ring-offset-2 ring-primary" : ""}`}
        onClick={onClick}
      >
        <Icon className={`w-4 h-4 ${mode.color}`} />
        <div>
          <span className={`text-xs font-bold ${mode.color}`}>{mode.label}</span>
          <p className="text-xs text-muted-foreground leading-tight">{mode.shortDescription}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      data-testid={`mode-card-${mode.id}`}
      className={`rounded-xl border-2 p-5 transition-all ${mode.bgColor} ${mode.borderColor} ${onClick ? "cursor-pointer hover:shadow-md" : ""} ${selected ? "ring-2 ring-offset-2 ring-primary shadow-lg" : ""}`}
      onClick={onClick}
    >
      <div className="flex items-start gap-3">
        <div className={`mt-0.5 p-2 rounded-lg bg-white/60 dark:bg-black/20`}>
          <Icon className={`w-5 h-5 ${mode.color}`} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-sm font-bold px-2 py-0.5 rounded-full ${mode.badgeColor}`}>
              {mode.label}
            </span>
          </div>
          <h3 className={`font-semibold text-base mb-2 ${mode.color}`}>{mode.shortDescription}</h3>
          <p className="text-sm text-foreground/80 leading-relaxed">{mode.description}</p>

          {mode.warningNote && (
            <div className="mt-3 p-2 bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-700 rounded-lg">
              <p className="text-xs text-yellow-800 dark:text-yellow-300 font-medium">{mode.warningNote}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
