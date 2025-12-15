# OfficeDroid AI - Supabase Database Schema

This directory contains the Supabase database schema and migrations for the OfficeDroid AI platform.

## Overview

OfficeDroid AI uses Supabase as its backend database and authentication provider. The schema supports:

- User management with tiered subscriptions (Starter, Pro, Complete)
- Stripe payment integration
- AI employee assignment based on subscription tier
- Task tracking and execution logging
- Document generation and storage

## Schema Structure

### Tables

#### `users`
Core user accounts with subscription information.
- Stores user profile, business details, and subscription tier
- Integrates with Stripe via `stripe_customer_id`

#### `subscriptions`
Tracks Stripe subscription status and billing periods.
- Links to users via `user_id`
- Monitors subscription status (active, canceled, past_due)

#### `ai_employees`
Defines available AI employees and their tier requirements.
- Pre-seeded with default employees: trades_pa, quotebot, invoice_master, etc.
- Each employee requires a specific tier (starter/pro/complete)

#### `user_employees`
Junction table managing user-to-employee relationships.
- Tracks which AI employees are activated for each user
- Maintains activation timestamps

#### `tasks`
Logs all task executions with input/output data.
- Stores task type, status, and JSONB data
- Automatically timestamps completion

#### `documents`
Generated documents (quotes, invoices, contracts).
- Links to tasks and users
- Stores file URLs and metadata

### Functions

#### `get_active_employees(user_id)`
Returns AI employees available to a user based on their subscription tier.
- **Tier Hierarchy**: starter < pro < complete
- **Returns**: Employee details with activation status

#### `log_task(user_id, employee_id, task_type, input_data)`
Creates a new task record with automatic access validation.
- **Validates**: User has tier access to the employee
- **Returns**: New task UUID

#### `check_tier_access(user_id, employee_name)`
Validates if a user's tier allows access to a specific employee.
- **Returns**: Boolean indicating access permission

## Security

### Row Level Security (RLS)

All tables have RLS enabled with the following policies:

- **Users can only access their own data** across all tables
- **Service role has full access** for backend operations
- **AI employees table is readable** by all authenticated users

## Usage

### Running Migrations

If using Supabase CLI:

```bash
# Initialize Supabase in your project
supabase init

# Link to your Supabase project
supabase link --project-ref your-project-ref

# Run migrations
supabase db push
```

Alternatively, you can run the migration SQL directly in your Supabase dashboard:
1. Go to SQL Editor in your Supabase project
2. Copy the contents of `migrations/20250101000000_initial_schema.sql`
3. Execute the SQL

### Querying Active Employees

```sql
-- Get all available employees for a user
SELECT * FROM get_active_employees('user-uuid-here');
```

### Creating a Task

```sql
-- Log a new task
SELECT log_task(
    'user-uuid-here',
    'employee-uuid-here',
    'quote',
    '{"customer": "ABC Company", "items": [...]}'::jsonb
);
```

### Checking Access

```sql
-- Check if user can access an employee
SELECT check_tier_access('user-uuid-here', 'invoice_master');
```

## Default AI Employees

| Name | Tier Required | Description |
|------|--------------|-------------|
| trades_pa | starter | Personal assistant for trades businesses |
| quotebot | starter | Automated quote generation |
| invoice_master | pro | Advanced invoicing system |
| email_assistant | pro | AI-powered email management |
| contract_wizard | complete | Intelligent contract generation |
| project_manager | complete | Complete project management |
| customer_insights | complete | Advanced customer analytics |

## Subscription Tiers

- **Starter**: Access to trades_pa, quotebot
- **Pro**: Access to starter + invoice_master, email_assistant
- **Complete**: Access to all employees

## Indexes

All tables include optimized indexes for:
- Foreign key relationships
- Frequently queried fields (email, status, dates)
- Performance-critical lookups

## Triggers

- `task_completed_trigger`: Automatically sets `completed_at` timestamp when task status changes to 'completed'

## Next Steps

1. Set up Supabase authentication
2. Configure Stripe webhook integration for subscription management
3. Implement storage buckets for document files
4. Set up real-time subscriptions for task status updates
