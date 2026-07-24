# Waypoint — AI Learning Pathway Generator

Tell Waypoint what you want to learn. It calls Claude to plot a route of
concrete waypoints — from foundation to mastery — with realistic time
estimates and real resources for each step.

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4
- Google Gemini API (`gemini-2.5-flash`) called from a server route, so your
  API key never reaches the browser

## Project structure

```
src/
  app/
    page.tsx                     Hero, form, and results (client component)
    layout.tsx                   Fonts (Fraunces / Inter / IBM Plex Mono) + metadata
    globals.css                  Design tokens + the trail-map visual language
    api/generate-pathway/
      route.ts                   Server route: prompts Gemini, returns JSON
  components/
    PathwayForm.tsx               Goal / experience / pace inputs
    TrailMap.tsx                  Winding path + waypoint list
    WaypointCard.tsx               A single milestone card
  lib/
    types.ts                     Shared Pathway / Waypoint / GenerateRequest types
```

## Run locally

```bash
npm install
cp .env.example .env.local   # then paste your key into .env.local
npm run dev
```

Open http://localhost:3000.

Get a free API key at https://aistudio.google.com/apikey.

## Deploy to Vercel

1. Push this project to a GitHub repo.
2. In Vercel, "Add New… → Project" and import the repo. Framework preset
   `Next.js` is auto-detected — no build settings to change.
3. Before the first deploy (or any time after, under
   **Settings → Environment Variables**), add:
   - `GEMINI_API_KEY` = your key from Google AI Studio
4. Deploy. The `/api/generate-pathway` route runs as a serverless function,
   so the key stays server-side.

## Notes

- The generator asks Gemini for strict JSON (via `responseMimeType:
  "application/json"`) and validates the shape before returning it to the
  client; if parsing fails it returns a friendly error instead of crashing
  the UI.
- Swap `model = "gemini-2.5-flash"` in
  `src/app/api/generate-pathway/route.ts` for a different Gemini model if
  you want (e.g. `gemini-2.5-pro` for higher quality, at higher cost/latency).
- Reduced-motion is respected: the trail-draw and card-rise animations turn
  off automatically for users with that OS preference set.
