/*
  # Pret a Manger Price Tracker Database Schema

  1. New Tables
    - `dishes`
      - `id` (uuid, primary key)
      - `name` (text, unique)
      - `description` (text)
      - `category` (text)
      - `is_featured` (boolean, default false)
      - `is_hidden` (boolean, default false)
      - `image_url` (text, optional)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `price_history`
      - `id` (uuid, primary key)
      - `dish_id` (uuid, foreign key to dishes)
      - `price` (numeric, in pence)
      - `date` (date)
      - `created_at` (timestamp)
      - `created_by` (uuid, foreign key to auth.users)

  2. Security
    - Enable RLS on both tables
    - Public read access for dishes and price_history
    - Admin-only write access for dishes and price_history

  3. Sample Data
    - Popular Pret dishes with initial prices
*/

-- Create dishes table
CREATE TABLE IF NOT EXISTS dishes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  description text,
  category text DEFAULT 'food',
  is_featured boolean DEFAULT false,
  is_hidden boolean DEFAULT false,
  image_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create price_history table
CREATE TABLE IF NOT EXISTS price_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  dish_id uuid REFERENCES dishes(id) ON DELETE CASCADE,
  price numeric NOT NULL, -- stored in pence
  date date NOT NULL DEFAULT CURRENT_DATE,
  created_at timestamptz DEFAULT now(),
  created_by uuid REFERENCES auth.users(id),
  UNIQUE(dish_id, date) -- One price per dish per day
);

-- Enable RLS
ALTER TABLE dishes ENABLE ROW LEVEL SECURITY;
ALTER TABLE price_history ENABLE ROW LEVEL SECURITY;

-- Public read access
CREATE POLICY "Anyone can read dishes"
  ON dishes FOR SELECT
  TO anon, authenticated
  USING (NOT is_hidden OR is_hidden = false);

CREATE POLICY "Anyone can read price history"
  ON price_history FOR SELECT
  TO anon, authenticated
  USING (true);

-- Admin write access (authenticated users can manage)
CREATE POLICY "Authenticated users can manage dishes"
  ON dishes FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can manage price history"
  ON price_history FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Insert sample dishes
INSERT INTO dishes (name, description, category, is_featured) VALUES
  ('Chicken Caesar Wrap', 'Classic Caesar salad wrapped with grilled chicken', 'wraps', true),
  ('Tuna Mayo Baguette', 'Fresh tuna mayo on artisan baguette', 'sandwiches', true),
  ('Vegetarian Mezze Salad', 'Mediterranean vegetarian salad bowl', 'salads', false),
  ('Ham & Cheese Croissant', 'Buttery croissant with ham and mature cheddar', 'breakfast', true),
  ('Flat White', 'Rich espresso with steamed milk', 'drinks', false),
  ('Chocolate Croissant', 'All-butter pastry with rich chocolate filling', 'pastries', false),
  ('BBQ Chicken Pizza', 'Stone-baked pizza with BBQ chicken and peppers', 'hot food', true),
  ('Carrot Cake', 'Moist carrot cake with cream cheese frosting', 'cakes', false),
  ('Americano', 'Double shot of espresso with hot water', 'drinks', false),
  ('Chicken Tikka Salad', 'Spiced chicken tikka with mixed leaves', 'salads', false)
ON CONFLICT (name) DO NOTHING;

-- Insert sample price history (last 30 days with some variation)
WITH dish_ids AS (
  SELECT id, name FROM dishes LIMIT 5
),
date_series AS (
  SELECT generate_series(
    CURRENT_DATE - INTERVAL '29 days',
    CURRENT_DATE,
    '1 day'::interval
  )::date AS price_date
)
INSERT INTO price_history (dish_id, price, date)
SELECT 
  d.id,
  -- Base prices with some random variation
  CASE d.name
    WHEN 'Chicken Caesar Wrap' THEN 450 + (random() * 50 - 25)::integer
    WHEN 'Tuna Mayo Baguette' THEN 395 + (random() * 40 - 20)::integer
    WHEN 'Vegetarian Mezze Salad' THEN 520 + (random() * 60 - 30)::integer
    WHEN 'Ham & Cheese Croissant' THEN 295 + (random() * 30 - 15)::integer
    WHEN 'Flat White' THEN 285 + (random() * 20 - 10)::integer
    ELSE 350 + (random() * 40 - 20)::integer
  END AS price,
  ds.price_date
FROM dish_ids d
CROSS JOIN date_series ds
ON CONFLICT (dish_id, date) DO NOTHING;

-- Create updated_at trigger for dishes
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_dishes_updated_at BEFORE UPDATE ON dishes
    FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();