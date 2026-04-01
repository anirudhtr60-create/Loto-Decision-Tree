export type ModeId = "mode0" | "mode1" | "mode2" | "mode3" | "mode4";

export interface LotoMode {
  id: ModeId;
  label: string;
  shortDescription: string;
  color: string;
  bgColor: string;
  borderColor: string;
  badgeColor: string;
  icon: string;
  description: string;
  requirements: string[];
  examples: string[];
  warningNote?: string;
}

export interface DecisionNode {
  id: string;
  question: string;
  subtext?: string;
  yesNext: string;
  noNext: string;
}

export interface DecisionResult {
  mode: ModeId;
  requiresRiskAssessment?: boolean;
  additionalInfo?: string;
}

export type DecisionStep = DecisionNode | DecisionResult;

export function isResult(step: DecisionStep): step is DecisionResult {
  return "mode" in step;
}

export interface HistoryEntry {
  nodeId: string;
  question: string;
  answer: "yes" | "no";
}
