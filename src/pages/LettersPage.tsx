import { BookOpen } from "lucide-react";

export function LettersPage() {
  return (
    <div className="placeholder-page">
      <div className="empty-state fade-in">
        <BookOpen />
        <h2 className="page-title">Letters</h2>
        <p className="empty-state-text">
          AI-generated letters from your past self, future self,
          and reflections on your growth over time.
        </p>
        <p className="placeholder-coming">Coming soon</p>
      </div>
    </div>
  );
}
