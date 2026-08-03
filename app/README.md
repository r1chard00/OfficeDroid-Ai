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
3. Deploy the edge function: `supabase functions deploy execute-agent-action`.
4. Copy `.env.example` to `.env` and fill in your project's URL and anon key.
5. `npm install && npm run dev`

## Structure

- `src/pages` — one file per app page/module (Dashboard, Agents, Clients,
  Bookings, Quotes, Invoices, plus stubs for Expenses, Documents, Messages,
  Reports, Team, Settings — sector-specific modules layer on top of these later)
- `src/context/AuthContext.tsx` — session + current business
- `src/types/db.ts` — hand-written types mirroring the SQL schema (regenerate
  with the Supabase CLI once a live project exists)
- `src/agents.ts` — AI agent registry (which agents exist, which are wired up)

## Agents (the "agentic" layer)

`../supabase/functions/execute-agent-action` runs every agent action through a
risk-scoring gate: low-risk actions (e.g. checking calendar availability)
execute immediately, anything above the threshold (e.g. sending an invoice)
is queued in `agent_approvals` and shows up on the **Agents** page for a
human to approve or reject. Approving re-invokes the same edge function with
`skip_approval: true`.

Implemented agents:
- **Receptionist** — `check_availability` (read-only, always auto-executes)
- **InvoiceBot** — `send_invoice` (always needs approval), `chase_invoice`
  (needs approval above ~£500)
- **BookingBot** — `create_booking` (low risk, auto-executes)
- **QuoteBot** — `send_quote` (always needs approval); accepted quotes get a
  "Convert to invoice" button that copies line items straight across

ReminderBot and ReviewBot are listed in the registry as roadmap items but
have no handlers yet. `chase_invoice` currently only logs the action (no
email provider is wired up) — swap in a real send once one is configured.
This pattern, and the Quotes feature's schema/lifecycle, were ported down
from a more complete system (Stripe-tiered agent unlocks, credits,
Twilio/Resend channels, autonomous cron jobs, shadcn/ui + a decorative
theme) explored in earlier prototyping; this is the trimmed, self-contained
version for this codebase's plain Tailwind UI.
