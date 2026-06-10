import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  PenLine,
  Calendar,
  Sparkles,
  BookOpen,
  Telescope,
} from "lucide-react";

function useCurrentTime() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return now;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function HomePage() {
  const navigate = useNavigate();
  const now = useCurrentTime();

  return (
    <div className="home-page">
      <div className="home-content fade-in">
        <div className="home-icon">
          <Telescope />
        </div>

        <h1 className="home-title">The Observatory</h1>

        <div className="home-clock">
          <span className="home-clock-time">{formatTime(now)}</span>
          <span className="home-clock-date">{formatDate(now)}</span>
        </div>

        <p className="home-subtitle">
          A quiet space to observe your thoughts, reflect on patterns,
          and grow at your own pace.
        </p>

        <div className="home-actions">
          <button
            className="btn btn-primary"
            onClick={() => navigate("/write")}
          >
            <PenLine />
            Start writing
          </button>
        </div>

        <div className="home-nav-cards">
          <button className="nav-card" onClick={() => navigate("/write")}>
            <PenLine />
            <span className="nav-card-label">Daily Room</span>
          </button>
          <button className="nav-card" onClick={() => navigate("/calendar")}>
            <Calendar />
            <span className="nav-card-label">Calendar</span>
          </button>
          <button className="nav-card" onClick={() => navigate("/mirror")}>
            <Sparkles />
            <span className="nav-card-label">The Mirror</span>
          </button>
          <button className="nav-card" onClick={() => navigate("/letters")}>
            <BookOpen />
            <span className="nav-card-label">Letters</span>
          </button>
        </div>
      </div>
    </div>
  );
}
