# Sweety

A simple blood sugar tracker. Sign up, log in, and record up to four glucose readings a day (fasting, after breakfast, after lunch, after dinner). You can edit or delete entries, see daily, month-to-date and previous-month summaries, and switch between light and dark mode.

**Stack:** Express 5, TypeScript and PostgreSQL in `server/`; React 19, Vite, Redux Toolkit and Tailwind in `web/`.

## Getting started

You'll need Node 18+ and a running PostgreSQL.

```bash
cd server && npm install && cp .env.example .env
cd ../web && npm install
```

Fill in `server/.env`: `DATABASE_URL`, `JWT_SECRET`, and optionally `PORT` (4000) and `APP_TIMEZONE` (Asia/Kolkata).

```bash
cd server
npm run db:setup   # create tables
npm run db:seed    # demo data
npm run dev        # API on :4000
```

In a second terminal, run `cd web && npm run dev` and open http://localhost:5173.

Demo login: `demo@sweety.app` / `Password123!`

## Checks

Server: `npm run typecheck`, `npm test`. Web: `npm run lint`, `npm run build`.

## Assumptions and reasoning

- **Four fixed slots a day.** I assumed the usual routine (fasting plus after each meal). Fixed slots keep readings comparable and validation simple.
- **One person per account.** This is personal tracking, so there are no doctor or family-sharing roles.
- **A single timezone.** "Today" and month boundaries need one reference, so dates follow `APP_TIMEZONE`.
- **Three reports only.** Daily, month-to-date and previous month show trends without a heavy filter UI. The exact calculations should be confirmed with whoever owns the requirements.
- **JWT auth and PostgreSQL.** Stateless tokens suit a separate frontend, and users with readings are naturally relational data.
- **RTK Query.** It refetches after edits and deletes, so the UI stays in sync without manual state juggling.
- **Left for later.** Password reset, 2FA and filters matter, but the core job is logging and viewing readings, so that came first.

## With more time

- Forgot-password flow
- Date filters on reports, once the requirements are clear
- Success messages after saving or deleting
- Two-factor authentication
