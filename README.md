# Primus React Example

This repository is a small Vite + React starter that integrates with the Primus platform (Authentication, RBAC, Logging). It follows the guide you provided and includes the example services, context provider, protected route and pages.

## Quick start

1. Copy `.env.example` to `.env` and fill in values (Tenant ID, Project ID, API Key).

2. Install dependencies:

```powershell
npm install
```

3. Run development server:

```powershell
npm run dev
```

Your app should run on http://localhost:5173 by default.

## What is included

- `src/config/primus.config.js` — Primus configuration
- `src/services/primusAuth.js` — Auth service (login/logout/refresh)
- `src/services/primusRBAC.js` — RBAC helper
- `src/services/primusLogging.js` — Logging helper
- `src/contexts/PrimusContext.jsx` — React context provider for auth/permissions
- `src/components/ProtectedRoute.jsx` — Route guard
- `src/pages/LoginPage.jsx` and `src/pages/DashboardPage.jsx` — example pages
- `README.md` — this file with quick start steps

## Notes and assumptions

- The Primus backend must be running on `http://localhost:5000` and modules enabled (Auth, RBAC, Logging).
- The example uses `localStorage` for tokens for simplicity. Consider a more secure storage strategy for production.
- CORS must be enabled on the backend for the dev origin.

For the full integration guide and code examples, see the `docs` folder in the original guide (not included here).