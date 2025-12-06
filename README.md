# NeonMoon Frontend (Vite + React)

Features:
- Orbitron neon theme
- Auth UI and floating AI assistant
- Environment-aware config (dev vs prod)
- Netlify/Vercel rewrites for API, health, metrics

Deploy:
- Vercel: build `vite build`, output `dist`
- Netlify: build `vite build`, publish `dist`
- Use provided rewrites or env CFG

Config:
- src/config.js uses localhost in dev, empty base in prod (rewrites handle API).
