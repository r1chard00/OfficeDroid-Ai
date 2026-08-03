-- Agentic layer: AI "employees" that act on business data with a
-- risk-scored, human-in-the-loop approval gate for anything above a
-- safety threshold. Modeled on the agent orchestration pattern proven
-- out in the officedroid-full Lovable project (see AGENT_REGISTRY /
-- execute-agent-action there) — ported down to the agents this app
-- actually implements: Receptionist, InvoiceBot, BookingBot.

create table agent_allocations (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses(id) on delete cascade,
  agent_id text not null,
  is_enabled boolean not null default true,
  config jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  unique (business_id, agent_id)
);

alter table agent_allocations enable row level security;

create policy "members can manage agent allocations"
  on agent_allocations for all
  using (is_member_of(business_id))
  with check (is_member_of(business_id));

-- Human-in-the-loop approval queue. Anything with risk_score > 0.5 lands
-- here instead of executing immediately (see execute-agent-action).
create table agent_approvals (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses(id) on delete cascade,
  agent_id text not null,
  action_type text not null,
  action_data jsonb not null default '{}'::jsonb,
  reasoning text,
  risk_score numeric not null default 0,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected', 'expired')),
  expires_at timestamptz not null default (now() + interval '24 hours'),
  created_at timestamptz not null default now(),
  resolved_at timestamptz
);

alter table agent_approvals enable row level security;

create policy "members can manage approvals"
  on agent_approvals for all
  using (is_member_of(business_id))
  with check (is_member_of(business_id));

create index agent_approvals_business_status_idx on agent_approvals (business_id, status);

-- Activity feed: every agent action (auto-executed or approved) and every
-- approval request emits one of these, so the dashboard has one place to
-- show "what your AI team has been doing".
create table orchestrator_events (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses(id) on delete cascade,
  event_type text not null,
  severity text not null default 'info' check (severity in ('info', 'warning', 'critical')),
  title text not null,
  agent_id text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  read_at timestamptz
);

alter table orchestrator_events enable row level security;

create policy "members can view and update events"
  on orchestrator_events for all
  using (is_member_of(business_id))
  with check (is_member_of(business_id));

create index orchestrator_events_business_created_idx on orchestrator_events (business_id, created_at desc);

-- Audit trail. Written by the execute-agent-action edge function using the
-- service role key (which bypasses RLS), so the only policy members need is
-- read access.
create table audit_logs (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses(id) on delete cascade,
  actor_user_id uuid references auth.users(id) on delete set null,
  action text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table audit_logs enable row level security;

create policy "members can view audit logs"
  on audit_logs for select
  using (is_member_of(business_id));

create index audit_logs_business_created_idx on audit_logs (business_id, created_at desc);

-- ---------------------------------------------------------------------
-- Event-driven triggers: invoices emit events the agent dashboard and
-- (eventually) autonomous chase jobs can react to.
-- ---------------------------------------------------------------------
create or replace function emit_invoice_status_event()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.status = 'overdue' and (old.status is distinct from 'overdue') then
    insert into orchestrator_events (business_id, event_type, severity, title, metadata)
    values (
      new.business_id,
      'invoice_overdue',
      'warning',
      'Invoice #' || new.number || ' is overdue',
      jsonb_build_object('invoice_id', new.id)
    );
  elsif new.status = 'paid' and (old.status is distinct from 'paid') then
    insert into orchestrator_events (business_id, event_type, severity, title, metadata)
    values (
      new.business_id,
      'invoice_paid',
      'info',
      'Invoice #' || new.number || ' was paid',
      jsonb_build_object('invoice_id', new.id)
    );
  end if;
  return new;
end;
$$;

create trigger invoices_emit_status_event
  after update of status on invoices
  for each row
  execute function emit_invoice_status_event();
