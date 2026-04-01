import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DecisionTreePage } from "@/pages/DecisionTreePage";
import { ModesReferencePage } from "@/pages/ModesReferencePage";
import { GitBranch, BookOpen, ShieldAlert } from "lucide-react";

type Tab = "tree" | "reference";

function App() {
  const [activeTab, setActiveTab] = useState<Tab>("tree");

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background flex flex-col">
        <header className="sticky top-0 z-10 bg-card border-b shadow-sm">
          <div className="max-w-lg mx-auto px-4 py-3">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 bg-primary/10 rounded-lg">
                <ShieldAlert className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1 className="text-base font-bold text-foreground leading-tight">LOTO Decision Tree</h1>
                <p className="text-xs text-muted-foreground">Lockout / Tagout Mode Selector</p>
              </div>
            </div>
          </div>
          <div className="max-w-lg mx-auto px-4">
            <div className="flex">
              <button
                data-testid="tab-tree"
                onClick={() => setActiveTab("tree")}
                className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === "tree"
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <GitBranch className="w-4 h-4" />
                Decision Tree
              </button>
              <button
                data-testid="tab-reference"
                onClick={() => setActiveTab("reference")}
                className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === "reference"
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <BookOpen className="w-4 h-4" />
                Mode Reference
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 max-w-lg mx-auto w-full px-4 py-5">
          {activeTab === "tree" ? <DecisionTreePage /> : <ModesReferencePage />}
        </main>

        <footer className="border-t py-3 text-center text-xs text-muted-foreground">
          <p>Based on Appendix A — LOTO Decision Tree</p>
        </footer>
      </div>
      <Toaster />
    </TooltipProvider>
  );
}

export default App;
