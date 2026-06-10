import { useState } from "react";
import { executeSql } from "@/lib/db";

export interface EmotionState {
  joy: number;
  anger: number;
  fear: number;
  sadness: number;
  shame: number;
  confidence: number;
  energy: number;
}

export interface EntryInput {
  rawText: string;
  source?: "typed" | "handwritten" | "audio";
  automaticThought?: string;
  evidenceFor?: string;
  evidenceAgainst?: string;
  alternativeThought?: string;
  emotions: EmotionState;
}

function generateId(): string {
  return crypto.randomUUID();
}

export function useEntry() {
  const [saving, setSaving] = useState(false);

  const createEntry = async (input: EntryInput): Promise<string> => {
    setSaving(true);
    const id = generateId();
    try {
      await executeSql(
        `INSERT INTO entries (
          id, raw_text, source,
          automatic_thought, evidence_for, evidence_against, alternative_thought,
          emotion_joy, emotion_anger, emotion_fear, emotion_sadness,
          emotion_shame, emotion_confidence, emotion_energy
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          input.rawText,
          input.source ?? "typed",
          input.automaticThought ?? null,
          input.evidenceFor ?? null,
          input.evidenceAgainst ?? null,
          input.alternativeThought ?? null,
          input.emotions.joy,
          input.emotions.anger,
          input.emotions.fear,
          input.emotions.sadness,
          input.emotions.shame,
          input.emotions.confidence,
          input.emotions.energy,
        ],
        "run",
      );
      return id;
    } finally {
      setSaving(false);
    }
  };

  return { createEntry, saving };
}
