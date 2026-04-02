import { useState } from "react";
import { decisionTree, isDecisionResult, startNodeId } from "../data/decisionTree";
import type { HistoryEntry, DecisionResult } from "../types/loto";
import { QuestionCard } from "../components/QuestionCard";
import { ResultPanel } from "../components/ResultPanel";
import { ActivityInput } from "../components/ActivityInput";

export function DecisionTreePage() {
  const [activity, setActivity] = useState<string | null>(null);
  const [currentNodeId, setCurrentNodeId] = useState<string>(startNodeId);
  const [history, setHistory] = useState<Array<{ nodeId: string; answer: "yes" | "no" }>>([]);
  const [result, setResult] = useState<{ data: DecisionResult; nodeId: string } | null>(null);

  const currentNode = decisionTree[currentNodeId];

  const historyEntries: HistoryEntry[] = history.map((h) => {
    const node = decisionTree[h.nodeId];
    return {
      nodeId: h.nodeId,
      question: isDecisionResult(node) ? "" : node.question,
      answer: h.answer,
    };
  });

  const handleStart = (enteredActivity: string) => {
    setActivity(enteredActivity);
  };

  const handleAnswer = (answer: "yes" | "no") => {
    if (!currentNode || isDecisionResult(currentNode)) return;

    const nextId = answer === "yes" ? currentNode.yesNext : currentNode.noNext;
    const nextNode = decisionTree[nextId];

    setHistory((prev) => [...prev, { nodeId: currentNodeId, answer }]);

    if (isDecisionResult(nextNode)) {
      setResult({ data: nextNode, nodeId: nextId });
    } else {
      setCurrentNodeId(nextId);
    }
  };

  const handleBack = () => {
    if (history.length === 0) return;

    const prev = [...history];
    const last = prev.pop()!;
    setHistory(prev);
    setResult(null);
    setCurrentNodeId(last.nodeId);
  };

  const handleRestart = () => {
    setCurrentNodeId(startNodeId);
    setHistory([]);
    setResult(null);
    setActivity(null);
  };

  const stepNumber = history.length + 1;
  const estimatedTotal = 6;

  if (!activity) {
    return <ActivityInput onStart={handleStart} />;
  }

  if (result) {
    return (
      <ResultPanel
        result={result.data}
        resultNodeId={result.nodeId}
        history={historyEntries}
        activity={activity}
        onRestart={handleRestart}
      />
    );
  }

  if (!currentNode || isDecisionResult(currentNode)) return null;

  return (
    <QuestionCard
      node={currentNode}
      stepNumber={stepNumber}
      totalSteps={estimatedTotal}
      activity={activity}
      onAnswer={handleAnswer}
      onBack={handleBack}
      canGoBack={history.length > 0}
      onChangeActivity={() => setActivity(null)}
    />
  );
}
