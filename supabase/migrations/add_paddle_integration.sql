-- Paddle Integration Database Setup
-- Run this in your Supabase SQL Editor to set up the required tables

-- 1. Add Paddle customer ID to users table
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS paddle_customer_id TEXT UNIQUE,
ADD COLUMN IF NOT EXISTS paddle_customer_email TEXT;

-- 2. Create paddle_subscriptions table
CREATE TABLE IF NOT EXISTS paddle_subscriptions (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  paddle_customer_id TEXT NOT NULL,
  paddle_subscription_id TEXT UNIQUE NOT NULL,
  status TEXT NOT NULL DEFAULT 'active',
  current_period_start TIMESTAMPTZ,
  current_period_end TIMESTAMPTZ,
  canceled_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT unique_subscription_per_user UNIQUE(user_id, paddle_subscription_id)
);

-- 3. Create paddle_transactions table for tracking all transactions
CREATE TABLE IF NOT EXISTS paddle_transactions (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  paddle_customer_id TEXT NOT NULL,
  paddle_transaction_id TEXT UNIQUE NOT NULL,
  status TEXT NOT NULL,
  credits_added INTEGER DEFAULT 0,
  amount DECIMAL(10, 2),
  currency TEXT,
  items JSONB,
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_paddle_subscriptions_customer 
  ON paddle_subscriptions(paddle_customer_id);

CREATE INDEX IF NOT EXISTS idx_paddle_subscriptions_user_id 
  ON paddle_subscriptions(user_id);

CREATE INDEX IF NOT EXISTS idx_paddle_transactions_customer 
  ON paddle_transactions(paddle_customer_id);

CREATE INDEX IF NOT EXISTS idx_paddle_transactions_user_id 
  ON paddle_transactions(user_id);

CREATE INDEX IF NOT EXISTS idx_paddle_transactions_status 
  ON paddle_transactions(status);

-- 5. Enable RLS (Row Level Security) on new tables
ALTER TABLE paddle_subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE paddle_transactions ENABLE ROW LEVEL SECURITY;

-- 6. Create RLS policies for paddle_subscriptions
CREATE POLICY "Users can view own subscriptions" 
  ON paddle_subscriptions FOR SELECT 
  USING (user_id = auth.uid());

CREATE POLICY "Service role can insert subscriptions" 
  ON paddle_subscriptions FOR INSERT 
  WITH CHECK (true);

CREATE POLICY "Service role can update subscriptions" 
  ON paddle_subscriptions FOR UPDATE 
  USING (true);

-- 7. Create RLS policies for paddle_transactions
CREATE POLICY "Users can view own transactions" 
  ON paddle_transactions FOR SELECT 
  USING (user_id = auth.uid());

CREATE POLICY "Service role can insert transactions" 
  ON paddle_transactions FOR INSERT 
  WITH CHECK (true);

CREATE POLICY "Service role can update transactions" 
  ON paddle_transactions FOR UPDATE 
  USING (true);

-- 8. Create function to update user credits when transaction is completed
CREATE OR REPLACE FUNCTION update_credits_on_transaction()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'completed' AND OLD.status != 'completed' THEN
    UPDATE users 
    SET credits = COALESCE(credits, 0) + NEW.credits_added
    WHERE id = NEW.user_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 9. Create trigger for automatic credit updates
DROP TRIGGER IF EXISTS paddle_transaction_trigger ON paddle_transactions;
CREATE TRIGGER paddle_transaction_trigger
AFTER UPDATE ON paddle_transactions
FOR EACH ROW
EXECUTE FUNCTION update_credits_on_transaction();

-- 10. Create function to sync subscription status to user
CREATE OR REPLACE FUNCTION sync_paddle_subscription_status()
RETURNS TRIGGER AS $$
BEGIN
  -- Update user status based on subscription
  UPDATE users 
  SET updated_at = NOW()
  WHERE id = NEW.user_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 11. Create trigger for subscription syncing
DROP TRIGGER IF EXISTS paddle_subscription_trigger ON paddle_subscriptions;
CREATE TRIGGER paddle_subscription_trigger
AFTER INSERT OR UPDATE ON paddle_subscriptions
FOR EACH ROW
EXECUTE FUNCTION sync_paddle_subscription_status();

-- Verify setup
-- Run these queries to verify everything is set up correctly:
-- SELECT column_name FROM information_schema.columns WHERE table_name='users' AND column_name LIKE 'paddle%';
-- SELECT table_name FROM information_schema.tables WHERE table_name IN ('paddle_subscriptions', 'paddle_transactions');
