import { useState, useEffect } from "react";
import { getRandomPrompt, cbtStructuredQuestions } from "@/lib/ai/prompts";
import { useEntry } from "@/hooks/useEntry";
import { EmotionGrid, type EmotionSelection } from "@/components/daily-room/EmotionGrid";
import {
  PenLine, ArrowRight, Check, RotateCcw, Clock,
  Brain, ShieldCheck, ShieldX, Lightbulb, Heart,
} from "lucide-react";

type Stage = "prompt" | "writing" | "reflection" | "saved";

function useLiveClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

function formatTimestamp(date: Date): string {
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export function DailyRoomPage() {
  const [stage, setStage] = useState<Stage>("prompt");
  const [prompt] = useState(getRandomPrompt);
  const [rawText, setRawText] = useState("");
  const [automaticThought, setAutomaticThought] = useState("");
  const [evidenceFor, setEvidenceFor] = useState("");
  const [evidenceAgainst, setEvidenceAgainst] = useState("");
  const [alternativeThought, setAlternativeThought] = useState("");
  const [selectedEmotions, setSelectedEmotions] = useState<EmotionSelection>({});
  const [fadeIn, setFadeIn] = useState(false);
  const [savedAt, setSavedAt] = useState<Date | null>(null);
  const { createEntry, saving } = useEntry();
  const now = useLiveClock();

  useEffect(() => {
    requestAnimationFrame(() => setFadeIn(true));
  }, [stage]);

  const handleSave = async () => {
    if (!rawText.trim()) return;

    // Convert selected emotions to the EmotionState format for storage
    // Map the new emotion words to the 7 base dimensions
    const emotionMap: Record<string, string> = {
      Excited: "joy", Joyful: "joy", Hopeful: "joy", Proud: "confidence",
      Playful: "joy", Energized: "energy", Inspired: "confidence", Amused: "joy",
      Angry: "anger", Anxious: "fear", Frustrated: "anger", Stressed: "fear",
      Overwhelmed: "fear", Irritated: "anger", Panicked: "fear", Restless: "energy",
      Sad: "sadness", Lonely: "sadness", Tired: "energy", Ashamed: "shame",
      Hopeless: "sadness", Numb: "sadness", Guilty: "shame", Drained: "energy",
      Calm: "joy", Peaceful: "joy", Content: "confidence", Grateful: "joy",
      Relaxed: "confidence", Safe: "confidence", Tender: "joy", Cozy: "joy",
    };

    const emotions = { joy: 0, anger: 0, fear: 0, sadness: 0, shame: 0, confidence: 0, energy: 0 };
    const counts = { joy: 0, anger: 0, fear: 0, sadness: 0, shame: 0, confidence: 0, energy: 0 };

    for (const [word, isSelected] of Object.entries(selectedEmotions)) {
      if (isSelected && emotionMap[word]) {
        const dim = emotionMap[word] as keyof typeof emotions;
        emotions[dim] += 1;
        counts[dim] += 1;
      }
    }

    // Normalize to 0-1
    for (const key of Object.keys(emotions) as (keyof typeof emotions)[]) {
      if (counts[key] > 0) {
        emotions[key] = Math.min(emotions[key] / 3, 1); // 3 selections = max
      }
    }

    await createEntry({
      rawText,
      automaticThought: automaticThought || undefined,
      evidenceFor: evidenceFor || undefined,
      evidenceAgainst: evidenceAgainst || undefined,
      alternativeThought: alternativeThought || undefined,
      emotions,
    });
    setSavedAt(new Date());
    setStage("saved");
  };

  const handleNewEntry = () => {
    setRawText("");
    setAutomaticThought("");
    setEvidenceFor("");
    setEvidenceAgainst("");
    setAlternativeThought("");
    setSelectedEmotions({});
    setStage("prompt");
  };

  return (
    <div className="daily-room">
      <div
        className={`daily-room-content ${fadeIn ? "fade-in" : ""}`}
        key={stage}
        ref={() => setFadeIn(false)}
      >
        {stage === "prompt" && (
          <>
            <p className="daily-room-greeting">{prompt}</p>
            <button
              className="btn btn-primary"
              onClick={() => setStage("writing")}
            >
              <PenLine />
              Begin writing
            </button>
          </>
        )}

        {stage === "writing" && (
          <>
            <div className="daily-room-writing-header">
              <p className="daily-room-prompt-small">{prompt}</p>
              <span className="timestamp">
                <Clock size={12} />
                {formatTimestamp(now)}
              </span>
            </div>
            <textarea
              className="daily-room-textarea"
              placeholder="Begin writing..."
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              autoFocus
            />
            {rawText.trim().length > 0 && (
              <button
                className="btn btn-ghost"
                onClick={() => setStage("reflection")}
              >
                <ArrowRight size={16} />
                Continue to reflection
              </button>
            )}
          </>
        )}

        {stage === "reflection" && (
          <div className="reflection-form">
            <h2 className="reflection-title">Reflect</h2>

            <div className="reflection-field">
              <label className="reflection-label">
                <Brain />
                {cbtStructuredQuestions.automaticThought}
              </label>
              <textarea
                className="reflection-textarea"
                placeholder="The thought that kept surfacing..."
                value={automaticThought}
                onChange={(e) => setAutomaticThought(e.target.value)}
                rows={2}
              />
            </div>

            <div className="reflection-field">
              <label className="reflection-label">
                <ShieldCheck />
                {cbtStructuredQuestions.evidenceFor}
              </label>
              <textarea
                className="reflection-textarea"
                placeholder="What makes you believe this is true..."
                value={evidenceFor}
                onChange={(e) => setEvidenceFor(e.target.value)}
                rows={2}
              />
            </div>

            <div className="reflection-field">
              <label className="reflection-label">
                <ShieldX />
                {cbtStructuredQuestions.evidenceAgainst}
              </label>
              <textarea
                className="reflection-textarea"
                placeholder="What suggests otherwise..."
                value={evidenceAgainst}
                onChange={(e) => setEvidenceAgainst(e.target.value)}
                rows={2}
              />
            </div>

            <div className="reflection-field">
              <label className="reflection-label">
                <Lightbulb />
                {cbtStructuredQuestions.alternative}
              </label>
              <textarea
                className="reflection-textarea"
                placeholder="A more balanced perspective..."
                value={alternativeThought}
                onChange={(e) => setAlternativeThought(e.target.value)}
                rows={2}
              />
            </div>

            <div className="emotion-section">
              <p className="reflection-label">
                <Heart />
                How are you feeling?
              </p>
              <EmotionGrid
                selected={selectedEmotions}
                onChange={setSelectedEmotions}
              />
            </div>

            <button
              className="btn btn-accent"
              onClick={handleSave}
              disabled={saving}
            >
              {saving ? (
                "Saving..."
              ) : (
                <>
                  <Check />
                  Save entry
                </>
              )}
            </button>
          </div>
        )}

        {stage === "saved" && (
          <div className="saved-message">
            <div className="saved-icon">
              <Check />
            </div>
            <p className="saved-title">Saved</p>
            {savedAt && (
              <span className="timestamp">
                <Clock size={12} />
                {savedAt.toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}{" "}
                at {formatTimestamp(savedAt)}
              </span>
            )}
            <p className="saved-subtitle">Your thoughts have been archived.</p>
            <button className="btn btn-secondary" onClick={handleNewEntry}>
              <RotateCcw />
              Write another
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
