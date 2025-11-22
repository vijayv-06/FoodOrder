-- ============================================
-- SUPABASE SETUP FOR FIGMA MAKE INTEGRATION
-- Project: zkyfnaucmuxzncrzoesu
-- Currency: Indian Rupees (₹)
-- Run this in your Supabase SQL Editor
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- 1. DROP EXISTING TABLES (Clean Start)
-- ============================================

DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS foods CASCADE;
DROP TABLE IF EXISTS admins CASCADE;

-- ============================================
-- 2. CREATE TABLES
-- ============================================

-- Create admins table
CREATE TABLE admins (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    name TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create foods table
CREATE TABLE foods (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    image_url TEXT NOT NULL,
    price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
    category TEXT,
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create orders table
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_name TEXT NOT NULL,
    customer_mobile TEXT NOT NULL,
    customer_address TEXT NOT NULL,
    items JSONB NOT NULL,
    total_amount NUMERIC(10, 2) NOT NULL CHECK (total_amount >= 0),
    payment_status TEXT NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'completed', 'failed')),
    order_status TEXT NOT NULL DEFAULT 'pending' CHECK (order_status IN ('pending', 'preparing', 'on-the-way', 'delivered')),
    transaction_id TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 3. CREATE INDEXES FOR PERFORMANCE
-- ============================================

CREATE INDEX idx_foods_category ON foods(category);
CREATE INDEX idx_foods_created_at ON foods(created_at DESC);
CREATE INDEX idx_foods_available ON foods(is_available);
CREATE INDEX idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX idx_orders_order_status ON orders(order_status);
CREATE INDEX idx_orders_payment_status ON orders(payment_status);
CREATE INDEX idx_admins_email ON admins(email);

-- ============================================
-- 4. ENABLE ROW LEVEL SECURITY
-- ============================================

ALTER TABLE admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE foods ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- ============================================
-- 5. CREATE RLS POLICIES (Demo - Open Access)
-- ============================================

-- Foods Policies - Anyone can access (for demo)
CREATE POLICY "Allow public read access to foods" 
    ON foods FOR SELECT 
    USING (true);

CREATE POLICY "Allow public insert to foods" 
    ON foods FOR INSERT 
    WITH CHECK (true);

CREATE POLICY "Allow public update to foods" 
    ON foods FOR UPDATE 
    USING (true);

CREATE POLICY "Allow public delete from foods" 
    ON foods FOR DELETE 
    USING (true);

-- Orders Policies - Anyone can access (for demo)
CREATE POLICY "Allow public read access to orders" 
    ON orders FOR SELECT 
    USING (true);

CREATE POLICY "Allow public insert to orders" 
    ON orders FOR INSERT 
    WITH CHECK (true);

CREATE POLICY "Allow public update to orders" 
    ON orders FOR UPDATE 
    USING (true);

-- Admins Policies - Anyone can read (for demo login)
CREATE POLICY "Allow public read access to admins" 
    ON admins FOR SELECT 
    USING (true);

-- ============================================
-- 6. INSERT SAMPLE DATA (Prices in INR ₹)
-- ============================================

-- Insert Admin User
-- Email: admin@foodapp.com
-- Password: admin123 (SHA-256 hashed)
INSERT INTO admins (email, password, name) 
VALUES (
    'admin@foodapp.com',
    '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9',
    'Admin User'
);

-- Insert Sample Food Items (10 items with INR prices)
INSERT INTO foods (name, description, image_url, price, category, is_available) VALUES
    ('Margherita Pizza', 'Classic pizza with tomato sauce, mozzarella, and fresh basil', 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=500', 499.00, 'Pizza', true),
    ('Chicken Burger', 'Juicy grilled chicken burger with lettuce, tomato, and special sauce', 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500', 299.00, 'Burgers', true),
    ('Caesar Salad', 'Fresh romaine lettuce with caesar dressing, croutons, and parmesan', 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500', 249.00, 'Salads', true),
    ('Pasta Carbonara', 'Creamy pasta with bacon, eggs, and parmesan cheese', 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=500', 399.00, 'Pasta', true),
    ('Sushi Platter', 'Assorted fresh sushi rolls with wasabi and soy sauce', 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=500', 799.00, 'Sushi', true),
    ('Chocolate Cake', 'Rich chocolate cake with chocolate ganache frosting', 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500', 199.00, 'Desserts', true),
    ('Pepperoni Pizza', 'Classic pepperoni pizza with extra cheese', 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500', 549.00, 'Pizza', true),
    ('Beef Burger', 'Premium beef burger with caramelized onions and cheddar cheese', 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=500', 349.00, 'Burgers', true),
    ('Greek Salad', 'Fresh vegetables with feta cheese and olives', 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=500', 229.00, 'Salads', true),
    ('Cheesecake', 'Creamy New York style cheesecake with berry compote', 'https://images.unsplash.com/photo-1533134486753-c833f0ed4866?w=500', 219.00, 'Desserts', true);

-- ============================================
-- 7. VERIFY INSTALLATION
-- ============================================

-- Check row counts
SELECT 
    'Admins' AS table_name, 
    COUNT(*) AS row_count 
FROM admins
UNION ALL
SELECT 
    'Foods', 
    COUNT(*) 
FROM foods
UNION ALL
SELECT 
    'Orders', 
    COUNT(*) 
FROM orders;

-- ============================================
-- SETUP COMPLETE! ✅
-- ============================================
-- 
-- Expected Results:
-- Admins: 1 row
-- Foods: 10 rows (prices in INR)
-- Orders: 0 rows
-- 
-- Your Figma Make Supabase Project:
-- Project ID: zkyfnaucmuxzncrzoesu
-- URL: https://zkyfnaucmuxzncrzoesu.supabase.co
-- 
-- Admin Login Credentials:
-- Email: admin@foodapp.com
-- Password: admin123
-- 
-- Food Prices Range:
-- ₹199 - ₹799 INR
-- 
-- Next Steps:
-- 1. Your app is already configured to use this database
-- 2. Just restart your dev server: npm run dev
-- 3. Test the app at http://localhost:5173/
-- 4. Use UPI payment option for Indian payments
-- ============================================
