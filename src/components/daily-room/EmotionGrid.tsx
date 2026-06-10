import { X } from "lucide-react";

export interface EmotionSelection {
  [emotion: string]: boolean;
}

interface EmotionGridProps {
  selected: EmotionSelection;
  onChange: (selected: EmotionSelection) => void;
}

interface EmotionWord {
  label: string;
  quadrant: "yellow" | "red" | "blue" | "green";
}

const EMOTIONS: EmotionWord[] = [
  // Yellow — High energy, pleasant
  { label: "Excited", quadrant: "yellow" },
  { label: "Joyful", quadrant: "yellow" },
  { label: "Hopeful", quadrant: "yellow" },
  { label: "Proud", quadrant: "yellow" },
  { label: "Playful", quadrant: "yellow" },
  { label: "Energized", quadrant: "yellow" },
  { label: "Inspired", quadrant: "yellow" },
  { label: "Amused", quadrant: "yellow" },

  // Red — High energy, unpleasant
  { label: "Angry", quadrant: "red" },
  { label: "Anxious", quadrant: "red" },
  { label: "Frustrated", quadrant: "red" },
  { label: "Stressed", quadrant: "red" },
  { label: "Overwhelmed", quadrant: "red" },
  { label: "Irritated", quadrant: "red" },
  { label: "Panicked", quadrant: "red" },
  { label: "Restless", quadrant: "red" },

  // Blue — Low energy, unpleasant
  { label: "Sad", quadrant: "blue" },
  { label: "Lonely", quadrant: "blue" },
  { label: "Tired", quadrant: "blue" },
  { label: "Ashamed", quadrant: "blue" },
  { label: "Hopeless", quadrant: "blue" },
  { label: "Numb", quadrant: "blue" },
  { label: "Guilty", quadrant: "blue" },
  { label: "Drained", quadrant: "blue" },

  // Green — Low energy, pleasant
  { label: "Calm", quadrant: "green" },
  { label: "Peaceful", quadrant: "green" },
  { label: "Content", quadrant: "green" },
  { label: "Grateful", quadrant: "green" },
  { label: "Relaxed", quadrant: "green" },
  { label: "Safe", quadrant: "green" },
  { label: "Tender", quadrant: "green" },
  { label: "Cozy", quadrant: "green" },
];

const QUADRANTS = [
  { key: "yellow" as const, label: "High energy · Pleasant" },
  { key: "red" as const, label: "High energy · Unpleasant" },
  { key: "blue" as const, label: "Low energy · Unpleasant" },
  { key: "green" as const, label: "Low energy · Pleasant" },
];

export function EmotionGrid({ selected, onChange }: EmotionGridProps) {
  const toggleEmotion = (label: string) => {
    onChange({ ...selected, [label]: !selected[label] });
  };

  const removeEmotion = (label: string) => {
    const next = { ...selected };
    delete next[label];
    onChange(next);
  };

  const selectedEmotions = Object.keys(selected).filter((k) => selected[k]);

  return (
    <div className="emotion-grid-container">
      <div className="emotion-quadrant-grid">
        {QUADRANTS.map(({ key, label }) => (
          <div className={`emotion-quadrant emotion-quadrant--${key}`} key={key}>
            <span className="emotion-quadrant-label">{label}</span>
            <div className="emotion-chips">
              {EMOTIONS.filter((e) => e.quadrant === key).map((e) => (
                <button
                  type="button"
                  key={e.label}
                  className={`emotion-chip emotion-chip--${e.quadrant} ${
                    selected[e.label] ? "emotion-chip--selected" : ""
                  }`}
                  onClick={() => toggleEmotion(e.label)}
                >
                  {e.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {selectedEmotions.length > 0 && (
        <div className="emotion-selected-summary">
          {selectedEmotions.map((label) => (
            <span className="emotion-selected-tag" key={label}>
              {label}
              <button type="button" onClick={() => removeEmotion(label)}>
                <X size={12} />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
