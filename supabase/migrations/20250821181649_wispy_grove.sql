/*
  # Update Categories and Schema for Pret Tracker

  1. Schema Updates
    - Update category enum to match new categories
    - Add indexes for better performance
    - Update sample data with new categories

  2. New Categories
    - drinks, wraps, sandwiches, soups, salads, desserts, snacks

  3. Performance
    - Add indexes on commonly queried fields
    - Optimize price history queries
*/

-- Update existing dishes with new category names
UPDATE dishes SET category = 'drinks' WHERE category IN ('drink', 'beverages');
UPDATE dishes SET category = 'wraps' WHERE category = 'wrap';
UPDATE dishes SET category = 'sandwiches' WHERE category IN ('sandwich', 'baguette');
UPDATE dishes SET category = 'soups' WHERE category = 'soup';
UPDATE dishes SET category = 'salads' WHERE category = 'salad';
UPDATE dishes SET category = 'desserts' WHERE category IN ('dessert', 'cakes', 'pastries');
UPDATE dishes SET category = 'snacks' WHERE category IN ('snack', 'breakfast');

-- Add indexes for better performance
CREATE INDEX IF NOT EXISTS idx_dishes_category ON dishes(category);
CREATE INDEX IF NOT EXISTS idx_dishes_featured ON dishes(is_featured) WHERE is_featured = true;
CREATE INDEX IF NOT EXISTS idx_dishes_visible ON dishes(is_hidden) WHERE is_hidden = false;
CREATE INDEX IF NOT EXISTS idx_price_history_dish_date ON price_history(dish_id, date DESC);
CREATE INDEX IF NOT EXISTS idx_price_history_date ON price_history(date DESC);

-- Insert additional sample dishes with new categories
INSERT INTO dishes (name, description, category, is_featured) VALUES
  ('Tomato Soup', 'Rich tomato soup with fresh basil', 'soups', true),
  ('Chicken Noodle Soup', 'Hearty chicken soup with egg noodles', 'soups', false),
  ('Chocolate Brownie', 'Fudgy chocolate brownie with walnuts', 'desserts', true),
  ('Banana Bread', 'Moist banana bread slice', 'snacks', false),
  ('Crisps - Sea Salt', 'Kettle cooked sea salt crisps', 'snacks', false)
ON CONFLICT (name) DO NOTHING;

-- Add price history for new dishes
WITH new_dishes AS (
  SELECT id, name FROM dishes 
  WHERE name IN ('Tomato Soup', 'Chicken Noodle Soup', 'Chocolate Brownie', 'Banana Bread', 'Crisps - Sea Salt')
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
  CASE d.name
    WHEN 'Tomato Soup' THEN 320 + (random() * 30 - 15)::integer
    WHEN 'Chicken Noodle Soup' THEN 380 + (random() * 40 - 20)::integer
    WHEN 'Chocolate Brownie' THEN 275 + (random() * 25 - 12)::integer
    WHEN 'Banana Bread' THEN 245 + (random() * 20 - 10)::integer
    WHEN 'Crisps - Sea Salt' THEN 165 + (random() * 15 - 7)::integer
    ELSE 300 + (random() * 30 - 15)::integer
  END AS price,
  ds.price_date
FROM new_dishes d
CROSS JOIN date_series ds
ON CONFLICT (dish_id, date) DO NOTHING;