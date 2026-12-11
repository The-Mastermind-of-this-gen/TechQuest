# Team 20 — 3D Smart Safe Simulator

Interactive 3D smart-safe simulator (PIN keypad, LDR light sensor, tamper/shake alarm, auto-relock).

## Deploy to Vercel
1. Push this folder to a GitHub repo.
2. In Vercel: **Add New → Project → Import** the repo.
3. Leave the defaults (settings come from `vercel.json`) and click **Deploy**.

## Local
```
npm install
npm run dev     # builds, then serves http://localhost:3000
```

## Structure
- `src/index.html` – the app (edit this)
- `src/styles.css` + `tailwind.config.js` – Tailwind build input
- `scripts/build.js` – compiles CSS into `public/`
- `public/` – generated output served by Vercel
