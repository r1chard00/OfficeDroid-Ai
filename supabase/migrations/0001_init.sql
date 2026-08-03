-- OfficeDroid core schema: multi-tenant business management app.
-- Tenancy model: every business-owned row carries business_id and is
-- gated by RLS through the memberships table (a user only sees rows for
-- businesses they belong to).

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------
-- Tenants
-- ---------------------------------------------------------------------
create table businesses (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  sector text not null default 'general',
  created_at timestamptz not null default now()
);

create table memberships (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'owner' check (role in ('owner', 'admin', 'staff')),
  created_at timestamptz not null default now(),
  unique (business_id, user_id)
);

-- Membership check used by every tenant-scoped policy below.
create or replace function is_member_of(target_business_id uuid)
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from memberships m
    where m.business_id = target_business_id
      and m.user_id = auth.uid()
  );
$$;

alter table businesses enable row level security;
alter table memberships enable row level security;

create policy "members can view their business"
  on businesses for select
  using (is_member_of(id));

create policy "members can view their memberships"
  on memberships for select
  using (is_member_of(business_id));

create policy "owners can manage memberships"
  on memberships for all
  using (
    exists (
      select 1 from memberships m
      where m.business_id = memberships.business_id
        and m.user_id = auth.uid()
        and m.role in ('owner', 'admin')
    )
  );

-- ---------------------------------------------------------------------
-- Clients (CRM)
-- ---------------------------------------------------------------------
create table clients (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses(id) on delete cascade,
  name text not null,
  email text,
  phone text,
  notes text,
  created_at timestamptz not null default now()
);

alter table clients enable row level security;

create policy "members can manage clients"
  on clients for all
  using (is_member_of(business_id))
  with check (is_member_of(business_id));

-- ---------------------------------------------------------------------
-- Bookings (calendar / appointments)
-- ---------------------------------------------------------------------
create table bookings (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses(id) on delete cascade,
  client_id uuid references clients(id) on delete set null,
  staff_user_id uuid references auth.users(id) on delete set null,
  title text not null,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  status text not null default 'confirmed' check (status in ('confirmed', 'pending', 'cancelled', 'completed')),
  notes text,
  created_at timestamptz not null default now()
);

alter table bookings enable row level security;

create policy "members can manage bookings"
  on bookings for all
  using (is_member_of(business_id))
  with check (is_member_of(business_id));

create index bookings_business_starts_idx on bookings (business_id, starts_at);

-- ---------------------------------------------------------------------
-- Invoices
-- ---------------------------------------------------------------------
create table invoices (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses(id) on delete cascade,
  client_id uuid references clients(id) on delete set null,
  number text not null,
  status text not null default 'draft' check (status in ('draft', 'sent', 'paid', 'overdue', 'void')),
  issue_date date not null default current_date,
  due_date date,
  created_at timestamptz not null default now(),
  unique (business_id, number)
);

alter table invoices enable row level security;

create policy "members can manage invoices"
  on invoices for all
  using (is_member_of(business_id))
  with check (is_member_of(business_id));

create table invoice_items (
  id uuid primary key default gen_random_uuid(),
  invoice_id uuid not null references invoices(id) on delete cascade,
  description text not null,
  quantity numeric not null default 1,
  unit_price_cents integer not null default 0
);

alter table invoice_items enable row level security;

create policy "members can manage invoice items"
  on invoice_items for all
  using (is_member_of((select business_id from invoices where invoices.id = invoice_items.invoice_id)))
  with check (is_member_of((select business_id from invoices where invoices.id = invoice_items.invoice_id)));
