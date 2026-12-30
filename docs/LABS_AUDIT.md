# VibeFit — Labs audit and local run

**Classification:** Backend-free frontend simulation; separate FastAPI sample API is not wired to browser.

**Safety/accuracy boundary:** Sample exercise and heart-rate metrics; no body sensing or exercise safety assessment.

## Changes
- Restored actual Tailwind compilation, pinned tested shared direct dependencies, explicit MotionConfig reduced motion and local-only Vite server.
- Fixed malformed JSX className that prevented parsing.
- Added accessible pause/resume control for synthetic live updates.
- Exercise controls now update or review a sample record without claiming tracked fitness.
- API uses localhost-only binding, explicit local CORS, and X-Vitharn-Demo synthetic marker; no external side effects.

## Run the demo locally

Frontend: `cd code/frontend && npm install && npm run dev` (Node 18+; local address 127.0.0.1:5173). Production build: `npm run build`. Frontend uses Tailwind compiled locally; no CDN or tracking needed.

Backend: `cd code/backend && python -m venv .venv`, activate the environment, install `pip install -r requirements.txt`, then `python main.py`. Local API has synthetic fixtures only. No auth, production database, verified external feeds, or operational service. No real data should be submitted. Frontend does not call this separate illustrative API.

## Verification

- Frontend: `npm run build` with pinned direct React/Vite/Tailwind dependencies, isolated shared dependency directory (not a production lockfile audit). **PASS**: Vite generated dist/index.html and bundled CSS/JS.
- Backend: `pip install -r tests/requirements.txt` from project root after backend deps, then `python tests/test_demo_api.py`. Verified **9 API cases + 2 CORS preflights** against installed Python 3.12 / FastAPI 0.141.1 / Pydantic 2.13.4 / httpx 0.28.1. Pinned legacy backend dependency environment not independently recreated. Test calls use ASGI, no external network or real transactions.
- Browser: **PASS** actual Chromium smoke at desktop 1280px and mobile 390px after targeted repair. Round synthetic BPM display, reduce mobile padding, and replace horizontal intro transforms with fade. Verified pause/resume verified; document width and scroll width both 390px, no page errors and no external requests. Physical devices, comprehensive interaction flows and production deployment remain unverified.

## Release readiness

Not production-ready. Real integrations, authentication where appropriate, dependency/security review, accessibility and comprehensive acceptance tests, persistence if intended, and domain-specific validation remain required. Do not deploy or expose this prototype as an operational service.
