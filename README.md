# The Observatory

A private journaling app built around cognitive behavioral therapy. It runs entirely on your machine. No accounts, no cloud, no data leaving your computer. Just you and your thoughts.

## What is this

The Observatory is a desktop app for people who want to journal with some structure. It uses CBT techniques (identifying automatic thoughts, weighing evidence, reframing) but wraps them in a calm, minimal UI that doesn't feel like a clinical worksheet.

The idea: write freely first, then reflect. Over time, the app will help you spot patterns in how you think and feel, powered by local AI models that never phone home.

Think of it as a private biographer that watches you grow. Not a therapy chatbot.

## Where it's at right now

This is early. The core journaling flow works end to end, and the foundation is solid. Here's what's built and what's coming:

### Working

- **Daily Room** - Full writing flow: prompt, free-write, structured CBT reflection, save
- **Emotion grid** - 32 emotions across 4 quadrants (How We Feel style), pick as many as fit
- **SQLite storage** - All entries persisted locally via rusqlite with WAL mode
- **Calendar view** - Month navigation, click any day to see entries from that date
- **Timestamps everywhere** - Live clock on home screen, timestamps on entries and saves
- **Sidebar navigation** - Lucide icons, routes for all planned features
- **Design system** - DM Sans body text, Cormorant Garamond headings, warm color palette

### Planned

- **The Mirror** - After you save an entry, a local LLM (via Ollama) reflects back what it noticed. Not advice. Just a mirror. Uses qwen2.5:7b.
- **Time Machine** - Vector search over your entries. Ask "what was I worried about last winter?" and get actual results. Uses nomic-embed-text embeddings stored in sqlite-vec.
- **Letters** - AI-generated letters from your past self, future self, or summaries of a period. Based on your actual entries, not generic prompts.
- **Handwritten import** - Take a photo of a handwritten journal page, OCR it with PaddleOCR, edit the text, save as an entry.
- **Analytics** - Not a dashboard. A scrollable annual report showing your emotional landscape, recurring patterns, and growth moments.
- **Encryption** - SQLCipher for the database, lock screen on launch, network isolation (only localhost:11434 for Ollama).

## Stack

| Layer | Tech |
|-------|------|
| Desktop shell | Tauri 2 |
| Frontend | React 19, TypeScript, Vite |
| Styling | Plain CSS with design tokens |
| Icons | Lucide React |
| Database | SQLite via rusqlite (bundled), WAL mode |
| Backend | Rust (Tauri commands) |
| Local AI (planned) | Ollama (qwen2.5:7b, gemma3:4b, nomic-embed-text) |
| Vector search (planned) | sqlite-vec |
| OCR (planned) | PaddleOCR via Rust bindings |

## Project structure

```
src/
  components/
    daily-room/     # Emotion grid, writing components
    layout/         # AppShell, Sidebar
  hooks/            # useEntry (create), useEntries (read/query)
  lib/
    ai/             # CBT prompts and questions
    db/             # SQL execution wrapper over Tauri IPC
  pages/            # HomePage, DailyRoomPage, CalendarPage, + placeholders

src-tauri/src/
  commands/         # execute_sql Tauri command
  db/               # SQLite connection manager, schema, migrations
  lib.rs            # Tauri setup, DB init, command registration
```

## Running it

You need Rust (1.77+) and Node.js (18+).

```bash
# install dependencies
npm install

# run in dev mode (starts both Vite and Tauri)
npm run tauri dev

# build for production
npm run tauri build
```

For the AI features (not built yet), you'll also need Ollama:

```bash
ollama pull qwen2.5:7b
ollama pull gemma3:4b
ollama pull nomic-embed-text
```

## Design choices

**Local-first, always.** Your journal is the most private thing you own. Everything runs on your hardware. The AI models run locally through Ollama. There is no telemetry, no analytics, no network calls except to localhost.

**Structure without pressure.** The CBT fields are all optional. You can just free-write and skip reflection entirely. The emotion grid lets you tap what fits instead of forcing you to rate things on a scale.

**Calm over clever.** The UI is intentionally quiet. Warm whites, sage greens, serif headings, lots of whitespace. No gamification, no streaks, no notifications telling you to journal.

---

Built by [@overchai-labs](https://github.com/overchai-labs)
