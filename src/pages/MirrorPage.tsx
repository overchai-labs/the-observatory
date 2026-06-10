import { Sparkles } from "lucide-react";

export function MirrorPage() {
  return (
    <div className="placeholder-page">
      <div className="empty-state fade-in">
        <Sparkles />
        <h2 className="page-title">The Mirror</h2>
        <p className="empty-state-text">
          AI-powered reflections on your journal entries. This feature will use
          local Ollama models to offer gentle insights.
        </p>
        <p className="placeholder-coming">Coming soon</p>
      </div>
    </div>
  );
}
