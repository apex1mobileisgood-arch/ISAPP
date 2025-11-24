/*
  # Budget Buddy Prototype Schema

  1. New Tables
    - `expenses` - Track user expenses with categories and dates
    - `goals` - Store user savings goals
    - `tips` - Daily financial tips and education content
    - `achievements` - User badges and achievements
    - `user_achievements` - Track which achievements user has earned

  2. Security
    - Enable RLS on all tables
    - Policies allow anonymous access for prototype testing
    - All data is demo/prototype data

  3. Indexes
    - Added for frequently queried columns
*/

CREATE TABLE IF NOT EXISTS expenses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL,
  amount decimal(10, 2) NOT NULL,
  description text,
  date timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS goals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  target_amount decimal(10, 2) NOT NULL,
  current_amount decimal(10, 2) DEFAULT 0,
  emoji text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS tips (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  content text NOT NULL,
  icon text,
  category text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS achievements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  icon text,
  requirement text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS user_achievements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  achievement_id uuid NOT NULL REFERENCES achievements(id),
  earned_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE expenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE goals ENABLE ROW LEVEL SECURITY;
ALTER TABLE tips ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read on expenses"
  ON expenses FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public insert on expenses"
  ON expenses FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public read on goals"
  ON goals FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public insert on goals"
  ON goals FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public update on goals"
  ON goals FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public read on tips"
  ON tips FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public read on achievements"
  ON achievements FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public read on user_achievements"
  ON user_achievements FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public insert on user_achievements"
  ON user_achievements FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE INDEX idx_expenses_date ON expenses(date);
CREATE INDEX idx_expenses_category ON expenses(category);
CREATE INDEX idx_goals_created_at ON goals(created_at);
CREATE INDEX idx_achievements_created_at ON achievements(created_at);
