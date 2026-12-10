# Munshi-Agent — The Chief of Staff That Works While You Sleep

DevFest 2026 project. A five-agent AI system that runs your life overnight: it pays what's safe,
drafts what's reversible, watches your prices — and parks only the irreversible decisions for a
60-second morning approval.

## Pages

| Route | What it is |
|---|---|
| `/` | Landing — hero, the overnight story, agent mesh, honest stack labels |
| `/demo` | **The live demo** — 11 PM → 7 AM night compressed to 30 seconds, approval queue, morning digest, "Ask the agent" live Gemini calls |
| `/video` | Backup-video player + chapter sheet + 10-minute recording guide |
| `/architecture` | Agent mesh, pipeline, governance rules, real-vs-simulated honesty panel |
| `/pitch` | Two-minute beat sheet + Q&A answers + contingency playbooks |

## Run it

```powershell
npm install
npm run dev
# → http://localhost:3000
```

Production:

```powershell
npm run build
npm start
```

## Real AI (Gemini)

The demo works with **zero setup** — every agent has a professionally written fallback so the night
never breaks on stage.

To make the "Ask the agent" buttons call **real Gemini 2.0 Flash** live:

- create a key at https://aistudio.google.com/apikey
- either set `GEMINI_API_KEY` in your environment (e.g. `.env.local`), **or**
  drop the key in `public/gemini-key.txt` (simplest for a pitch laptop — just don't commit it).

The demo page footer badge tells you which mode is live.

## Recording the backup video

1. Open `/demo`, press **Activate Munshi**, let the night run, approve all 4 decisions.
2. Screen-record it (target 30–40 s), export H.264 MP4 < 30 MB.
3. Save it as `public/demo-recording.mp4`.
4. The `/video` page picks it up automatically.

## API

- `POST /api/simulate-night` — returns the full ordered overnight event stream.
- `POST /api/approve` — `{ eventId, choice }` records a human approval decision (audit-trail handoff).

## What's real, what's simulated (say this out loud if asked)

- **Real:** the five agent reasonings (Gemini calls), orchestration, governance rules, the
  time-compression engine, the approval queue, the audit trail.
- **Simulated:** the overnight *world* — banks, telcos, email, booking rails are mock services.
  Those APIs are restricted in a competition sandbox; the service layer is defined so real
  integrations drop in without touching the agent logic.
