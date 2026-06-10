import { Search } from "lucide-react";

export function SearchPage() {
  return (
    <div className="placeholder-page">
      <div className="empty-state fade-in">
        <Search />
        <h2 className="page-title">Time Machine</h2>
        <p className="empty-state-text">
          Search through your past entries using natural language.
          Find patterns across time.
        </p>
        <p className="placeholder-coming">Coming soon</p>
      </div>
    </div>
  );
}
