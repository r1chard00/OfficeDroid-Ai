-- OfficeDroid AI Database Schema
-- Migration: Initial Schema Setup
-- Created: 2025-01-01

-- =====================================================
-- EXTENSIONS
-- =====================================================
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =====================================================
-- TABLES
-- =====================================================

-- Users Table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email TEXT UNIQUE NOT NULL,
    business_name TEXT,
    trade_type TEXT,
    subscription_tier TEXT NOT NULL DEFAULT 'starter' CHECK (subscription_tier IN ('starter', 'pro', 'complete')),
    stripe_customer_id TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- Create index on email for faster lookups
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_subscription_tier ON users(subscription_tier);

-- Subscriptions Table
CREATE TABLE subscriptions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    stripe_subscription_id TEXT UNIQUE,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'canceled', 'past_due')),
    current_period_end TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- Create indexes for subscriptions
CREATE INDEX idx_subscriptions_user_id ON subscriptions(user_id);
CREATE INDEX idx_subscriptions_status ON subscriptions(status);
CREATE INDEX idx_subscriptions_stripe_id ON subscriptions(stripe_subscription_id);

-- AI Employees Table
CREATE TABLE ai_employees (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT UNIQUE NOT NULL,
    tier_required TEXT NOT NULL CHECK (tier_required IN ('starter', 'pro', 'complete')),
    description TEXT
);

-- Create index on name for faster lookups
CREATE INDEX idx_ai_employees_name ON ai_employees(name);
CREATE INDEX idx_ai_employees_tier ON ai_employees(tier_required);

-- User Employees Junction Table
CREATE TABLE user_employees (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    employee_id UUID NOT NULL REFERENCES ai_employees(id) ON DELETE CASCADE,
    is_active BOOLEAN DEFAULT true NOT NULL,
    activated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    UNIQUE(user_id, employee_id)
);

-- Create indexes for user_employees
CREATE INDEX idx_user_employees_user_id ON user_employees(user_id);
CREATE INDEX idx_user_employees_employee_id ON user_employees(employee_id);
CREATE INDEX idx_user_employees_active ON user_employees(is_active);

-- Tasks Table
CREATE TABLE tasks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    employee_id UUID NOT NULL REFERENCES ai_employees(id) ON DELETE CASCADE,
    task_type TEXT NOT NULL,
    input_data JSONB,
    output_data JSONB,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    completed_at TIMESTAMP WITH TIME ZONE
);

-- Create indexes for tasks
CREATE INDEX idx_tasks_user_id ON tasks(user_id);
CREATE INDEX idx_tasks_employee_id ON tasks(employee_id);
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_tasks_created_at ON tasks(created_at DESC);
CREATE INDEX idx_tasks_task_type ON tasks(task_type);

-- Documents Table
CREATE TABLE documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    task_id UUID NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type TEXT NOT NULL,
    file_url TEXT NOT NULL,
    metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- Create indexes for documents
CREATE INDEX idx_documents_task_id ON documents(task_id);
CREATE INDEX idx_documents_user_id ON documents(user_id);
CREATE INDEX idx_documents_type ON documents(type);
CREATE INDEX idx_documents_created_at ON documents(created_at DESC);

-- =====================================================
-- ROW LEVEL SECURITY (RLS)
-- =====================================================

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;

-- Users Policies
CREATE POLICY "Users can view own profile"
    ON users FOR SELECT
    USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
    ON users FOR UPDATE
    USING (auth.uid() = id);

CREATE POLICY "Service role has full access to users"
    ON users FOR ALL
    USING (auth.jwt()->>'role' = 'service_role');

-- Subscriptions Policies
CREATE POLICY "Users can view own subscriptions"
    ON subscriptions FOR SELECT
    USING (user_id = auth.uid());

CREATE POLICY "Service role has full access to subscriptions"
    ON subscriptions FOR ALL
    USING (auth.jwt()->>'role' = 'service_role');

-- AI Employees Policies (readable by all authenticated users)
CREATE POLICY "Authenticated users can view AI employees"
    ON ai_employees FOR SELECT
    USING (auth.role() = 'authenticated');

CREATE POLICY "Service role has full access to ai_employees"
    ON ai_employees FOR ALL
    USING (auth.jwt()->>'role' = 'service_role');

-- User Employees Policies
CREATE POLICY "Users can view own employees"
    ON user_employees FOR SELECT
    USING (user_id = auth.uid());

CREATE POLICY "Users can manage own employees"
    ON user_employees FOR ALL
    USING (user_id = auth.uid());

CREATE POLICY "Service role has full access to user_employees"
    ON user_employees FOR ALL
    USING (auth.jwt()->>'role' = 'service_role');

-- Tasks Policies
CREATE POLICY "Users can view own tasks"
    ON tasks FOR SELECT
    USING (user_id = auth.uid());

CREATE POLICY "Users can create own tasks"
    ON tasks FOR INSERT
    WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own tasks"
    ON tasks FOR UPDATE
    USING (user_id = auth.uid());

CREATE POLICY "Service role has full access to tasks"
    ON tasks FOR ALL
    USING (auth.jwt()->>'role' = 'service_role');

-- Documents Policies
CREATE POLICY "Users can view own documents"
    ON documents FOR SELECT
    USING (user_id = auth.uid());

CREATE POLICY "Users can create own documents"
    ON documents FOR INSERT
    WITH CHECK (user_id = auth.uid());

CREATE POLICY "Service role has full access to documents"
    ON documents FOR ALL
    USING (auth.jwt()->>'role' = 'service_role');

-- =====================================================
-- FUNCTIONS
-- =====================================================

-- Function: Get Active Employees for User
-- Returns list of AI employees available based on user's subscription tier
CREATE OR REPLACE FUNCTION get_active_employees(p_user_id UUID)
RETURNS TABLE (
    employee_id UUID,
    employee_name TEXT,
    description TEXT,
    tier_required TEXT,
    is_active BOOLEAN
) AS $$
DECLARE
    user_tier TEXT;
BEGIN
    -- Get user's subscription tier
    SELECT subscription_tier INTO user_tier
    FROM users
    WHERE id = p_user_id;

    -- Return employees based on tier hierarchy
    -- starter < pro < complete
    RETURN QUERY
    SELECT
        ae.id AS employee_id,
        ae.name AS employee_name,
        ae.description,
        ae.tier_required,
        COALESCE(ue.is_active, false) AS is_active
    FROM ai_employees ae
    LEFT JOIN user_employees ue ON ue.employee_id = ae.id AND ue.user_id = p_user_id
    WHERE
        CASE
            WHEN user_tier = 'complete' THEN true
            WHEN user_tier = 'pro' THEN ae.tier_required IN ('starter', 'pro')
            WHEN user_tier = 'starter' THEN ae.tier_required = 'starter'
            ELSE false
        END
    ORDER BY ae.tier_required, ae.name;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function: Log Task
-- Creates a new task record
CREATE OR REPLACE FUNCTION log_task(
    p_user_id UUID,
    p_employee_id UUID,
    p_task_type TEXT,
    p_input_data JSONB DEFAULT NULL
)
RETURNS UUID AS $$
DECLARE
    new_task_id UUID;
BEGIN
    -- Verify user has access to this employee
    IF NOT check_tier_access(p_user_id, (SELECT name FROM ai_employees WHERE id = p_employee_id)) THEN
        RAISE EXCEPTION 'User does not have access to this employee';
    END IF;

    -- Create task
    INSERT INTO tasks (user_id, employee_id, task_type, input_data, status)
    VALUES (p_user_id, p_employee_id, p_task_type, p_input_data, 'pending')
    RETURNING id INTO new_task_id;

    RETURN new_task_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function: Check Tier Access
-- Returns true if user's tier allows access to specified employee
CREATE OR REPLACE FUNCTION check_tier_access(
    p_user_id UUID,
    p_employee_name TEXT
)
RETURNS BOOLEAN AS $$
DECLARE
    user_tier TEXT;
    required_tier TEXT;
    has_access BOOLEAN := false;
BEGIN
    -- Get user's subscription tier
    SELECT subscription_tier INTO user_tier
    FROM users
    WHERE id = p_user_id;

    -- Get required tier for employee
    SELECT tier_required INTO required_tier
    FROM ai_employees
    WHERE name = p_employee_name;

    -- If employee doesn't exist, return false
    IF required_tier IS NULL THEN
        RETURN false;
    END IF;

    -- Check tier hierarchy
    IF user_tier = 'complete' THEN
        has_access := true;
    ELSIF user_tier = 'pro' AND required_tier IN ('starter', 'pro') THEN
        has_access := true;
    ELSIF user_tier = 'starter' AND required_tier = 'starter' THEN
        has_access := true;
    END IF;

    RETURN has_access;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- =====================================================
-- SEED DATA
-- =====================================================

-- Insert default AI employees
INSERT INTO ai_employees (name, tier_required, description) VALUES
    ('trades_pa', 'starter', 'Personal assistant for trades businesses - handles scheduling, reminders, and basic administrative tasks'),
    ('quotebot', 'starter', 'Automated quote generation for services and materials'),
    ('invoice_master', 'pro', 'Advanced invoicing system with payment tracking and reminders'),
    ('email_assistant', 'pro', 'AI-powered email management and response system'),
    ('contract_wizard', 'complete', 'Intelligent contract generation and management'),
    ('project_manager', 'complete', 'Complete project management and coordination'),
    ('customer_insights', 'complete', 'Advanced customer analytics and insights');

-- =====================================================
-- TRIGGERS
-- =====================================================

-- Trigger to update completed_at when task status changes to completed
CREATE OR REPLACE FUNCTION update_task_completed_at()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.status = 'completed' AND OLD.status != 'completed' THEN
        NEW.completed_at = TIMEZONE('utc', NOW());
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER task_completed_trigger
    BEFORE UPDATE ON tasks
    FOR EACH ROW
    EXECUTE FUNCTION update_task_completed_at();

-- =====================================================
-- COMMENTS
-- =====================================================

COMMENT ON TABLE users IS 'Core user accounts with subscription information';
COMMENT ON TABLE subscriptions IS 'Stripe subscription tracking';
COMMENT ON TABLE ai_employees IS 'Available AI employee types';
COMMENT ON TABLE user_employees IS 'User-to-employee relationships and activation status';
COMMENT ON TABLE tasks IS 'Task execution log with input/output data';
COMMENT ON TABLE documents IS 'Generated documents (quotes, invoices, contracts)';

COMMENT ON FUNCTION get_active_employees(UUID) IS 'Returns AI employees available to user based on subscription tier';
COMMENT ON FUNCTION log_task(UUID, UUID, TEXT, JSONB) IS 'Creates a new task record with access validation';
COMMENT ON FUNCTION check_tier_access(UUID, TEXT) IS 'Validates if user tier allows access to specified employee';
