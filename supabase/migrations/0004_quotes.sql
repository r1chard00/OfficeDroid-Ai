-- Quotes/estimates: draft -> sent -> accepted/rejected/expired lifecycle,
-- with a convert-to-invoice step once accepted. Schema shape and lifecycle
-- ported from a proven-working quotes feature explored in earlier
-- prototyping; mirrors this app's existing invoices/invoice_items pattern
-- rather than that prototype's single jsonb line_items column, for
-- consistency with the rest of this schema.

create table quotes (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses(id) on delete cascade,
  client_id uuid references clients(id) on delete set null,
  number text not null,
  status text not null default 'draft' check (status in ('draft', 'sent', 'accepted', 'rejected', 'expired')),
  notes text,
  valid_until date,
  created_at timestamptz not null default now(),
  unique (business_id, number)
);

alter table quotes enable row level security;

create policy "members can manage quotes"
  on quotes for all
  using (is_member_of(business_id))
  with check (is_member_of(business_id));

create table quote_items (
  id uuid primary key default gen_random_uuid(),
  quote_id uuid not null references quotes(id) on delete cascade,
  description text not null,
  quantity numeric not null default 1,
  unit_price_cents integer not null default 0
);

alter table quote_items enable row level security;

create policy "members can manage quote items"
  on quote_items for all
  using (is_member_of((select business_id from quotes where quotes.id = quote_items.quote_id)))
  with check (is_member_of((select business_id from quotes where quotes.id = quote_items.quote_id)));
