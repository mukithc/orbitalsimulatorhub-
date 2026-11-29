# API integration

Privileged Grok routes are not deployed. Planned names such as `/api/ai/grok/chat` must stay server-side, read `XAI_API_KEY` from the environment, and require an admin session before any write. The browser must not receive the key. AstroBot’s existing server path is `server/astrobot-api.ts`. Production Netlify does not ship `netlify/functions`.
