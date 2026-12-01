# legalite-dashboard

The Legalite application (workspace, cases, documents, Legalite AI, Deadline Engine, billing, settings) as a standalone React + Vite single-page app. It talks to the existing Legalite API and AI service; the public website lives in `legalite-app` (Next.js).

## Develop

```bash
pnpm install
cp .env.example .env.local   # then fill in values
pnpm dev                     # http://localhost:5173
pnpm typecheck && pnpm test && pnpm build
```

All configuration is `VITE_*` and therefore public. Never put secrets in it.

## Authentication

Sign-in, refresh, firm switch and sign-out call the API directly (`POST {API}/api/auth/{login|register|accept-invite|google|refresh|logout|switch-firm|accept-invitation}`).
The API keeps the refresh token in an HttpOnly cookie (path `/api/auth`) and returns only the 15-minute access token, which this app holds in memory. There is no server in this project.

API environment required for this to work (see `legalite-backend`):

| Variable | Purpose |
|---|---|
| `FRONTEND_URL` | Must include this app's origin (CORS and the cookie-route origin check). |
| `AUTH_COOKIE_SAMESITE` | `strict` (default) when the dashboard and API share a registrable domain, e.g. `app.example.com` and `api.example.com`; `none` if they do not (cookie becomes Secure). |
| `AUTH_COOKIE_DOMAIN` | Optional. |

The legalite-ai service must also allow this app's origin in its CORS settings.

## Layout

`src/app` pages (mirrors the previous Next.js route groups; the route table is `src/routes.tsx`), `src/lib/router` thin wrappers over react-router that replace `next/link`, `next/navigation` and `next/image`, `src/lib/graphql` operations, `src/hooks`, `src/stores`.
