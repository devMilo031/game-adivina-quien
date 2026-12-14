# AGENTS.md

## Project

- Client-only SPA: **Vite 8 + React 19**, JavaScript/JSX. No TypeScript, backend, router, or test runner.
- Entry point: `src/main.jsx` → `src/App.jsx`.
- The app is a functional “Adivina Quién” anime game; see **Current state**.

## Commands

- `npm run dev` — Vite dev server.
- `npm run build` — production build.
- `npm run preview` — serve the build.
- `npm run lint` — ESLint on `js,jsx`; **warnings fail** because of `--max-warnings 0`.
- `npm run lint:fix` — same as `lint` but applies fixes.
- `npm test` is not configured; do not assume a test runner exists.

Verify changes with `npm run lint` and `npm run build`.

## Source layout and quirks

- `src/components/` — UI components; component CSS lives in `src/components/styles/`.
- `src/game/` — pure game logic (`logic.js`), anime datasets (`characters.js`), and safe `localStorage` helpers (`storage.js`).
- `src/hooks/` — React state wrappers; `useGame.js` owns a match.
- `src/mooks/` — misspelling of “mocks”; static character JSON. Keep the name unless you update every import. The JSONs are imported as default in `src/game/characters.js`; the named properties are `charactersOnePiece` and `charactersKimetsu`.
- `src/index.css` — global water.css base (~1690 lines; `body` is capped at `max-width: 1200px`). `src/App.css` stores the app-shell layout and is imported by `src/App.jsx` and `src/main.jsx`.
- `public/` — local logos `logo.png`, `logo-op.png`, `logo-kny.png`. Discarded cards use `logo-op.png` / `logo-kny.png`; character images still hotlink remote URLs.
- Some character images in JSON are base64; prefer `public/` or a CDN for new assets to avoid bundle bloat.
- `index.html` declares `lang="es"` and includes a meta description.

## Tooling

- Effective ESLint config is `eslint.config.js` (ESLint 9 flat config). There is no `.eslintrc.cjs` or `eslintConfig` block; edit only `eslint.config.js`.
- ESLint stays on 9.x because `eslint-plugin-react@7.37.5` does not declare support for ESLint 10 yet.
- `react/prop-types` is disabled; do not add prop-types.
- Lint treats warnings as errors, including `react-refresh/only-export-components` when a component file exports non-components.
- No formatter, CI, TypeScript config, or alternate lockfile; only `package-lock.json` exists.

## Current state

- Phase 1 (dependencies/tooling) and Phase 3 (game logic) are complete: `npm run lint` and `npm run build` pass.
- A match creates a shuffled board of 10 unique characters, picks the secret from that board, and allows 3 guesses. The board starts face-up; clicking a card flips it to the logo and discards it, and a candidate can be selected from the non-discarded cards. The game ends in victory or defeat with the secret revealed.
- Both One Piece and Kimetsu are playable through `AnimeSelector`. Changing anime starts a new match.
- `useGame.js` exposes `game`, `secret`, `onToggle`, `onSelect`, `onGuess`, and `onReset`. Keep new rules in `src/game/logic.js` so they stay testable.
- Player name and selected anime persist in `localStorage`; no game secrets are persisted.
- `confetti` and `standard` were removed. Victory confetti is not implemented; re-add `confetti@5` only if that feature is added.

## Security

- `.env` is tracked in Git and contains a `KEY_API` value that the app never reads. Never add secrets or rename it to `VITE_*` (Vite bundles those into the client).
- The Git remote is a GitHub repository with that secret in history; treat the key as compromised. See `docs/01-fase-0-seguridad.md`.
- `npm audit` is currently clean after Phase 1. Do not run `npm audit fix --force` blindly; see `docs/02-fase-1-dependencias-y-tooling.md`.

## Plan and documentation

- The reviewed findings and phased plan live in `docs/`. Read `docs/README.md` and `docs/00-resumen-y-hallazgos.md` before restructuring the app.
- Phase docs 01–06 cover security, dependencies/tooling, lint/bugs, game logic, UI/accessibility, and tests/deployment.
- `README.md` is still the default Vite template; do not treat it as project documentation.
