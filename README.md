# AirGames — Play. Think. Master.

AirGames is the main gaming portal. **AirBrain** is its cognitive arena (100 existing catalogue games), and **AirPuzzle** is its puzzle universe, featuring the supplied Bloxorz 33-stage + endless edition. AirStrategy and AirArcade are planned divisions, not playable releases.

- Main portal: `index.html`
- Cognitive arena: `cognitive.html` (supports `?category=working_memory` and `?game=13` links)
- Bloxorz: `play/bloxorz.html` (original standalone source in `play/bloxorz-game.html`)
- Existing browser storage identifiers and Android app ID are retained to preserve compatibility.

## AirBrain — Complete Brain Training Platform

**Tagline:** Train Your Brain. Master Your Memory.  
**Branding:** Made with ❤️ by Air.

## Overview
AirBrain is an offline-first, scientifically informed cognitive training and real-world learning platform combining:
- **100 Playable Cognitive Games** across 8 domains (Working Memory, Visual Memory & Observation, Verbal & Auditory Memory, Attention & Concentration, Processing Speed, Logical Reasoning & Executive Function, Competitive Memory Training, and Creativity & Language) powered by 22 specialized modular engines.
- **Adaptive Difficulty Engine** (`src/core/adaptive.js`) adjusting parameters dynamically from accuracy, reaction time, streaks, and history across Beginner, Intermediate, Advanced, Expert, and Custom modes.
- **Memory Techniques Academy** (`src/data/academyData.js`) covering 20 classical & competitive memory systems with history, science, tutorials, demos, exercises, and mastery tracking.
- **Interactive Memory Palace Builder** with 6 prebuilt environments, custom loci placement, and Forward / Backward / Random recall testing.
- **19 Scientific Learning Tools** featuring an **FSRS-4.5 Spaced Repetition Scheduler** (`src/core/fsrs.js`), Leitner boxes, Blurting, Feynman, Dual Coding Sketchpad, Generation Effect, and Error Analysis.
- **Verified Scientific Research Library** (`src/data/researchData.js`) with 16 peer-reviewed studies (real DOIs & PubMed/publisher URLs), evidence classifications, and a Brain-Training Myths guide.
- **10 Personalised Training Programmes**, **8-Domain Cognitive Baseline Assessment** (alternating Form A / Form B every 30 days, clearly marked non-clinical), **13 Real-World Brain Exercises**, **Chart.js Analytics Dashboard**, **Local-First IndexedDB Persistence**, and **Admin Console**.

## Quick Start
1. Open `index.html` via any local static server (or open the legacy standalone bundled `dist/airbrain-standalone.html` directly in any modern browser):
   ```bash
   npx serve .
   ```
2. Run the automated test suite (Node.js 18+):
   ```bash
   npm test
   ```

## Optional Cloud Sync (Supabase / PostgreSQL)
Apply `database/schema.sql` to your PostgreSQL or Supabase project to enable opt-in cloud synchronization with Row-Level Security (RLS) enabled. By default, AirBrain works 100% locally without an account.

## Android Packaging (Capacitor)
```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap add android
npx cap copy android
npx cap open android
```
