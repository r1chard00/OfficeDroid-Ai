# OfficeDroid app

Multi-tenant business management app: bookings, invoicing, CRM, and more,
in one place for local businesses.

## Stack

- React + Vite + TypeScript, Tailwind CSS v4
- Supabase (Postgres + Auth), tenant isolation via Row-Level Security
- React Router

## Getting started

1. Create a Supabase project.
2. Run the SQL in `../supabase/migrations` (in order) against it, either via
   the SQL editor or `supabase db push`.
3. Copy `.env.example` to `.env` and fill in your project's URL and anon key.
4. `npm install && npm run dev`

## Structure

- `src/pages` — one file per app page/module (Dashboard, Clients, Bookings,
  Invoices, plus stubs for Estimates, Expenses, Documents, Messages, Reports,
  Team, Settings — sector-specific modules layer on top of these later)
- `src/context/AuthContext.tsx` — session + current business
- `src/types/db.ts` — hand-written types mirroring the SQL schema (regenerate
  with the Supabase CLI once a live project exists)
