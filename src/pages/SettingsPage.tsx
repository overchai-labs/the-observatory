import { Settings } from "lucide-react";

export function SettingsPage() {
  return (
    <div className="placeholder-page">
      <div className="empty-state fade-in">
        <Settings />
        <h2 className="page-title">Settings</h2>
        <p className="empty-state-text">
          Configure your Observatory. Encryption, Ollama connection,
          data export, and preferences.
        </p>
        <p className="placeholder-coming">Coming soon</p>
      </div>
    </div>
  );
}
