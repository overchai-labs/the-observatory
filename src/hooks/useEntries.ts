import { useState, useEffect, useCallback } from "react";
import { executeSql } from "@/lib/db";

export interface EntryRow {
  id: string;
  created_at: string;
  raw_text: string;
  source: string;
  automatic_thought: string | null;
  evidence_for: string | null;
  evidence_against: string | null;
  alternative_thought: string | null;
  emotion_joy: number;
  emotion_anger: number;
  emotion_fear: number;
  emotion_sadness: number;
  emotion_shame: number;
  emotion_confidence: number;
  emotion_energy: number;
}

function rowToEntry(row: unknown[]): EntryRow {
  return {
    id: row[0] as string,
    created_at: row[1] as string,
    raw_text: row[2] as string,
    source: row[3] as string,
    automatic_thought: row[4] as string | null,
    evidence_for: row[5] as string | null,
    evidence_against: row[6] as string | null,
    alternative_thought: row[7] as string | null,
    emotion_joy: row[8] as number,
    emotion_anger: row[9] as number,
    emotion_fear: row[10] as number,
    emotion_sadness: row[11] as number,
    emotion_shame: row[12] as number,
    emotion_confidence: row[13] as number,
    emotion_energy: row[14] as number,
  };
}

export function useEntries() {
  const [entries, setEntries] = useState<EntryRow[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchEntries = useCallback(async () => {
    setLoading(true);
    try {
      const result = await executeSql(
        `SELECT id, created_at, raw_text, source,
                automatic_thought, evidence_for, evidence_against, alternative_thought,
                emotion_joy, emotion_anger, emotion_fear, emotion_sadness,
                emotion_shame, emotion_confidence, emotion_energy
         FROM entries ORDER BY created_at DESC`,
        [],
        "all",
      );
      setEntries(result.rows.map(rowToEntry));
    } catch (err) {
      console.error("Failed to fetch entries:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEntries();
  }, [fetchEntries]);

  return { entries, loading, refetch: fetchEntries };
}

export function useEntriesForDate(dateStr: string) {
  const [entries, setEntries] = useState<EntryRow[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!dateStr) {
      setEntries([]);
      return;
    }
    setLoading(true);
    executeSql(
      `SELECT id, created_at, raw_text, source,
              automatic_thought, evidence_for, evidence_against, alternative_thought,
              emotion_joy, emotion_anger, emotion_fear, emotion_sadness,
              emotion_shame, emotion_confidence, emotion_energy
       FROM entries
       WHERE date(created_at) = ?
       ORDER BY created_at DESC`,
      [dateStr],
      "all",
    )
      .then((result) => setEntries(result.rows.map(rowToEntry)))
      .catch((err) => console.error("Failed to fetch entries for date:", err))
      .finally(() => setLoading(false));
  }, [dateStr]);

  return { entries, loading };
}

export function useEntryDates() {
  const [dates, setDates] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  const fetchDates = useCallback(async () => {
    setLoading(true);
    try {
      const result = await executeSql(
        `SELECT DISTINCT date(created_at) as entry_date FROM entries`,
        [],
        "all",
      );
      setDates(new Set(result.rows.map((r) => r[0] as string)));
    } catch (err) {
      console.error("Failed to fetch entry dates:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDates();
  }, [fetchDates]);

  return { dates, loading, refetch: fetchDates };
}
