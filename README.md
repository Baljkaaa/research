# Cognitive Research Game

A bilingual (Mongolian / English), responsive web application starter for a research-oriented cognitive task prototype.

## Tech stack
- React + TypeScript
- Vite
- Plain CSS with responsive layouts (no UI framework required)

## Run locally
1. Install Node.js (LTS).
2. Clone this repository.
3. In the project folder run:
   `npm install`
   `npm run dev`
4. Open the local URL printed by Vite.

## Build
`npm run build`

## Current prototype
- English / Mongolian interface toggle
- Participant and researcher entry points
- Responsive clinical-style dashboard
- Five task-domain cards based on the research proposal
- A small memory-task demonstration using sample stimuli only

## Research and safety notes
This is a software prototype, not a validated screening instrument or diagnostic tool. Do not use its results to diagnose MCI or make clinical decisions. Before collecting participant data, obtain the required ethics approval, informed consent, privacy/security review, and any required permissions for standardized instruments. The current prototype does not send or persist participant data.

## Deployment
Import this GitHub repository into Vercel and use the default Vite settings:
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
