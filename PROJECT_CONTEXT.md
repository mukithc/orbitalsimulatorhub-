# Orbital Simulator Hub — project context

Updated 2026-11-28.

Mission: a public classroom for orbits, spacecraft ideas, and space research notes at https://www.orbitalsimulatorhub.com/.

The live app is a Vite 6 + React 19 + TypeScript + Wouter site on Netlify. It is not a Next.js or FastAPI stack. Two-body RK4 and Kepler on Orbit Bench are classroom models, not ephemerides.

Grok text answers exist in server code only when `XAI_API_KEY` is set. Production Netlify has no `astrobot-chat` function, so the public AstroBot page uses the local tutor. Image generation and page publishing are not connected. Admin drafts stay in the browser until a reviewed server exists.

Eight research divisions are listed at `/research/program`. Each page states what is live and what is still a note.
