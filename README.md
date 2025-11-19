# Team Pulse Dashboard — Advanced (Option B: Dashboard Professional)

This upgraded version includes:
- LocalStorage persistence (role, members, tasks, UI theme)
- Dark mode with Tailwind (toggle in header)
- Improved UI (responsive layout, framer-motion micro-interactions)
- Auto-reset: members become 'Offline' after 10 minutes of inactivity
- Unit tests (Vitest + Testing Library)
- Deployment helpers for Vercel/Netlify

## Run locally
1. npm install
2. npm run dev
3. Open http://localhost:5173

## Tests
Run `npm run test` (uses Vitest)

## Deployment
- Vercel: Connect repo and deploy (build command `npm run build`, output dir `dist`)
- Netlify: Same build command, drag & drop or connect repo

