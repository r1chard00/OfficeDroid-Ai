# OfficeDroid-Ai — Project Interface Definition

This document defines the **external interfaces** (how humans and other systems interact with OfficeDroid-Ai) and the **internal module boundaries** (how subsystems interact with each other). It is intentionally implementation-agnostic so the project can evolve while keeping stable contracts.

## 1) Product surface area (external interfaces)

### 1.1 End-user interface (Business Owner / Staff)
- **Primary outcomes**
  - Configure “virtual employees” (AI agents) with roles, permissions, and workflows
  - Automate bookings, documents, customer communication, and admin tasks
  - Review activity, approvals, and audit logs
- **Interaction modes**
  - Web app UI (default)
  - Email and SMS notifications (outbound)
  - Optional chat UI (web widget / WhatsApp / Slack-style) as a channel

### 1.2 Customer interface (Business Customers)
- **Entry points**
  - Booking links, web forms, chat widget, inbound email/SMS
- **Capabilities**
  - Make/modify/cancel bookings (where policy allows)
  - Receive confirmations, reminders, and documents
  - Ask questions routed to an agent workflow

### 1.3 Admin/operator interface (platform operator)
- **Capabilities**
  - Tenant management (create/suspend, plan limits)
  - Observability (usage, costs, error rates)
  - Safety controls (policy toggles, escalation rules)

### 1.4 Third-party integrations (system-to-system)
- **Common integration classes**
  - Calendar: Google Calendar, Microsoft 365
  - Email: SMTP/IMAP, Google Workspace, Microsoft
  - Messaging: Twilio (SMS), WhatsApp, Slack
  - Documents: Google Drive, Dropbox
  - Payments: Stripe (optional)
- **Integration contract**
  - All integrations must expose a uniform connector interface (see §4.4)
  - All external calls must be traceable and auditable per tenant

## 2) Core domain model (canonical objects)

These objects are the “shared language” across modules and APIs. Field sets below are minimal; implementations may add internal-only fields.

### 2.1 Tenant
- **Purpose**: isolates data/configuration for a business
- **Key fields**
  - `id`, `name`, `timezone`, `plan`, `createdAt`, `status`

### 2.2 User (human)
- **Purpose**: authenticates to manage a tenant
- **Key fields**
  - `id`, `tenantId`, `email`, `name`, `role` (`owner|admin|staff`), `createdAt`, `status`

### 2.3 Agent (virtual employee)
- **Purpose**: an AI “role” with instructions, tools, and permissions
- **Key fields**
  - `id`, `tenantId`, `name`, `description`
  - `persona`: system instructions / style / boundaries
  - `permissions`: allowed tools/actions
  - `channels`: where the agent can operate (email, sms, web-chat, etc.)
  - `createdAt`, `status`

### 2.4 Workflow
- **Purpose**: automates tasks with defined steps, triggers, and approvals
- **Key fields**
  - `id`, `tenantId`, `name`, `trigger`, `steps[]`, `policy`, `createdAt`, `status`

### 2.5 Conversation
- **Purpose**: a thread of messages between customer and business/agent
- **Key fields**
  - `id`, `tenantId`, `channel`, `participants[]`, `messages[]`, `createdAt`, `status`

### 2.6 Booking
- **Purpose**: reservation/appointment record (calendaring)
- **Key fields**
  - `id`, `tenantId`, `customer`, `service`, `startAt`, `endAt`, `location`, `status`

### 2.7 Document
- **Purpose**: generated/managed docs (invoices, forms, letters)
- **Key fields**
  - `id`, `tenantId`, `type`, `title`, `storageRef`, `createdAt`, `status`

### 2.8 AuditEvent
- **Purpose**: immutable trace of actions and decisions
- **Key fields**
  - `id`, `tenantId`, `actor` (`user|agent|system`), `action`, `resourceRef`, `timestamp`, `metadata`

## 3) API surface (public contract)

The API is expressed here as **resource-oriented** endpoints (REST-like). If the implementation is GraphQL or event-driven, these resources still define the canonical contract.

### 3.1 Authentication & authorization
- **Authn**: email/password + magic link or OAuth (implementation choice)
- **Authz**: RBAC for humans; explicit permissions for agents
- **Tenant isolation**: all requests are scoped to a `tenantId` derived from auth context

### 3.2 Resource endpoints (minimum set)
- **Tenants**
  - `GET /tenants/me`
  - `PATCH /tenants/me`
- **Users**
  - `GET /users`
  - `POST /users` (invite)
  - `PATCH /users/{id}`
- **Agents**
  - `GET /agents`
  - `POST /agents`
  - `GET /agents/{id}`
  - `PATCH /agents/{id}`
  - `POST /agents/{id}:test` (dry-run on sample input)
- **Workflows**
  - `GET /workflows`
  - `POST /workflows`
  - `PATCH /workflows/{id}`
  - `POST /workflows/{id}:enable|disable`
- **Conversations**
  - `GET /conversations`
  - `GET /conversations/{id}`
  - `POST /conversations/{id}/messages`
- **Bookings**
  - `GET /bookings`
  - `POST /bookings`
  - `PATCH /bookings/{id}`
- **Documents**
  - `GET /documents`
  - `POST /documents:generate`
  - `GET /documents/{id}`
- **Audit**
  - `GET /audit-events` (filterable by time, actor, resource)

### 3.3 API invariants
- **Idempotency**: create endpoints that can be triggered via webhooks must support idempotency keys.
- **Pagination**: list endpoints must support cursor pagination.
- **Error shape**: errors must include stable codes and human-readable messages.
- **Versioning**: support a single explicit version mechanism (`/v1` path prefix or header).

## 4) Internal architecture (module interfaces)

Implementation can vary, but these boundaries should remain stable.

### 4.1 Modules
- **UI**: web app for tenant users; consumes `API Gateway`
- **API Gateway**: auth, request validation, routing, rate limits
- **Orchestrator**: runs workflows, schedules jobs, handles retries
- **Agent Runtime**: prompts, tool selection, safety/policy enforcement
- **Connector Layer**: integrations (calendar, email, SMS, docs, payments)
- **Data Layer**: persistence + tenant isolation
- **Observability**: logs, traces, metrics; cost/usage accounting

### 4.2 Agent Runtime interface (contract)
The Agent Runtime exposes:
- `run(input, context) -> output`
- `plan(input, context) -> steps`
- `act(step, context) -> toolResult`

**Context must include**: `tenantId`, `actor`, `channel`, `policy`, `correlationId`.

### 4.3 Orchestrator interface (contract)
- `trigger(event)`: start workflows from external or internal events
- `enqueue(job)`: schedule asynchronous work
- `approve(request)`: human-in-the-loop approval state transitions

### 4.4 Connector interface (contract)
Each connector implements a consistent shape:
- `capabilities() -> { scopes, actions }`
- `authorize(tenantId) -> authUrl | tokenExchange`
- `call(action, params, context) -> result`
- `webhook(event) -> normalizedEvent`

All connector outputs must normalize into canonical objects (e.g., calendars into `Booking`).

## 5) Events (cross-module contract)

Define a small set of normalized events for decoupling:
- `conversation.message.received`
- `booking.created|updated|cancelled`
- `document.generated`
- `workflow.triggered|step.completed|failed`
- `integration.connected|disconnected`

Event payloads must include `tenantId`, `timestamp`, and `correlationId`.

## 6) Safety, policy, and approvals (contract)

### 6.1 Policy engine
Policy checks must be applied **before** tool execution:
- PII access controls
- Allowed channels/actions per agent
- Spending/cost limits per tenant
- “No external send” mode for testing

### 6.2 Human-in-the-loop approvals
Workflows can require approvals for:
- Sending outbound communications
- Booking changes/cancellations
- Document generation/distribution

Approval requests are first-class records and must be logged as `AuditEvent`s.

## 7) Non-functional requirements (interfaces with the environment)
- **Privacy**: tenant data isolation; least-privilege tools; redact logs by default
- **Reliability**: retries with backoff; dead-lettering for failed jobs
- **Observability**: every external call and agent tool use must emit an `AuditEvent`
- **Internationalization**: tenant-level timezone and locale; channels must support UTF-8

## 8) Definition of done for interface changes

Any change to an interface must include:
- Updated this document (or a versioned successor)
- Migration/compat notes if any contracts change
- Tests or examples covering the new/changed behavior

