use rusqlite::Connection;
use std::path::PathBuf;
use std::sync::Mutex;

pub struct Database {
    pub connection: Connection,
}

impl Database {
    pub fn new(app_data_dir: &PathBuf) -> Result<Self, Box<dyn std::error::Error>> {
        let db_path = app_data_dir.join("observatory.db");
        let connection = Connection::open(&db_path)?;

        // Enable WAL mode for better concurrent read performance
        connection.execute_batch("PRAGMA journal_mode=WAL;")?;
        connection.execute_batch("PRAGMA foreign_keys=ON;")?;

        // Create tables on first run
        connection.execute_batch(
            "CREATE TABLE IF NOT EXISTS entries (
                id TEXT PRIMARY KEY,
                created_at TEXT NOT NULL DEFAULT (datetime('now')),
                updated_at TEXT NOT NULL DEFAULT (datetime('now')),
                raw_text TEXT NOT NULL,
                source TEXT NOT NULL DEFAULT 'typed',

                -- Structured CBT fields
                situation_what TEXT,
                automatic_thought TEXT,
                core_belief TEXT,
                evidence_for TEXT,
                evidence_against TEXT,
                alternative_thought TEXT,

                -- Emotion snapshot (0.0 to 1.0)
                emotion_joy REAL DEFAULT 0,
                emotion_anger REAL DEFAULT 0,
                emotion_fear REAL DEFAULT 0,
                emotion_sadness REAL DEFAULT 0,
                emotion_shame REAL DEFAULT 0,
                emotion_confidence REAL DEFAULT 0,
                emotion_energy REAL DEFAULT 0,

                -- Tags and metadata
                themes TEXT,
                distortions TEXT,
                life_events TEXT,

                -- AI-generated fields
                ai_reflection TEXT,
                ai_dominant_emotion TEXT,
                ai_pattern TEXT,
                ai_question TEXT
            );

            CREATE TABLE IF NOT EXISTS letters (
                id TEXT PRIMARY KEY,
                created_at TEXT NOT NULL DEFAULT (datetime('now')),
                title TEXT NOT NULL,
                content TEXT NOT NULL,
                letter_type TEXT NOT NULL,
                period_start TEXT,
                period_end TEXT,
                related_entry_ids TEXT,
                is_read INTEGER DEFAULT 0
            );",
        )?;

        Ok(Database { connection })
    }
}

pub struct DatabaseState {
    pub db: Mutex<Database>,
}
