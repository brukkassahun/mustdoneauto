-- ============================================
-- MustDone Auto — Supabase Schema
-- Run this in Supabase SQL Editor
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- CARS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS cars (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  make TEXT NOT NULL,
  model TEXT NOT NULL,
  year INTEGER NOT NULL,
  price NUMERIC NOT NULL,
  currency TEXT DEFAULT 'USD',
  status TEXT DEFAULT 'available' CHECK (status IN ('available', 'sold', 'in_transit', 'reserved')),
  mileage INTEGER DEFAULT 0,
  transmission TEXT DEFAULT 'Automatic',
  fuel_type TEXT DEFAULT 'Petrol',
  color TEXT,
  body_type TEXT DEFAULT 'SUV',
  engine_size TEXT,
  vin TEXT,
  description TEXT,
  features TEXT[] DEFAULT '{}',
  images TEXT[] DEFAULT '{}',
  thumbnail TEXT,
  video_url TEXT,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for slug lookups (shareable links)
CREATE INDEX IF NOT EXISTS idx_cars_slug ON cars(slug);
CREATE INDEX IF NOT EXISTS idx_cars_status ON cars(status);
CREATE INDEX IF NOT EXISTS idx_cars_make ON cars(make);

-- ============================================
-- ORDERS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_number TEXT UNIQUE NOT NULL,
  car_id UUID REFERENCES cars(id) ON DELETE SET NULL,
  client_name TEXT,
  client_country TEXT,
  client_phone TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'preparing_docs', 'exported', 'shipped', 'delivered')),
  container_number TEXT,
  bl_number TEXT,
  shipping_line TEXT,
  port_of_loading TEXT DEFAULT 'Shanghai',
  port_of_destination TEXT,
  eta DATE,
  total_price NUMERIC,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_container ON orders(container_number);
CREATE INDEX IF NOT EXISTS idx_orders_order_number ON orders(order_number);

-- ============================================
-- TRACKING EVENTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS tracking_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  stage TEXT NOT NULL CHECK (stage IN ('pending', 'paid', 'preparing_docs', 'exported', 'shipped', 'delivered')),
  status TEXT DEFAULT 'completed' CHECK (status IN ('completed', 'current', 'pending')),
  location TEXT,
  description TEXT,
  event_date TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_tracking_order ON tracking_events(order_id);

-- ============================================
-- LOADING VIDEOS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS loading_videos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  video_url TEXT,
  thumbnail TEXT,
  description TEXT,
  car_name TEXT,
  destination TEXT,
  order_id UUID REFERENCES orders(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_videos_created ON loading_videos(created_at DESC);

-- ============================================
-- QUOTES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS quotes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  phone TEXT,
  email TEXT,
  country TEXT,
  vehicle_type TEXT,
  budget_range TEXT,
  requirements TEXT,
  preferred_port TEXT,
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'quoted', 'closed')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_quotes_status ON quotes(status);

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================
-- Public can read available cars, orders (limited), and videos
ALTER TABLE cars ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE tracking_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE loading_videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE quotes ENABLE ROW LEVEL SECURITY;

-- Public read access for cars (only available ones)
CREATE POLICY "Public can view available cars" ON cars FOR SELECT USING (status = 'available' OR status = 'in_transit' OR status = 'reserved');

-- Public read access for orders (limited info for tracking)
CREATE POLICY "Public can view orders" ON orders FOR SELECT USING (true);

-- Public read access for tracking events
CREATE POLICY "Public can view tracking" ON tracking_events FOR SELECT USING (true);

-- Public read access for loading videos
CREATE POLICY "Public can view videos" ON loading_videos FOR SELECT USING (true);

-- Public can create quotes
CREATE POLICY "Public can submit quotes" ON quotes FOR INSERT WITH CHECK (true);

-- ============================================
-- STORAGE BUCKET for car images
-- ============================================
INSERT INTO storage.buckets (id, name, public) VALUES ('car-images', 'car-images', true) ON CONFLICT DO NOTHING;

-- Storage policies
CREATE POLICY "Public can view car images" ON storage.objects FOR SELECT USING (bucket_id = 'car-images');
CREATE POLICY "Authenticated can upload car images" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'car-images');
CREATE POLICY "Authenticated can update car images" ON storage.objects FOR UPDATE USING (bucket_id = 'car-images');

-- ============================================
-- TRIGGER for updated_at
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER cars_updated_at BEFORE UPDATE ON cars FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER orders_updated_at BEFORE UPDATE ON orders FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ============================================
-- DEMO DATA (optional — for testing)
-- ============================================
INSERT INTO cars (slug, make, model, year, price, status, mileage, transmission, fuel_type, color, body_type, engine_size, vin, description, features, images, thumbnail)
VALUES
  ('jetour-t2-2024', 'Jetour', 'T2', 2024, 18500, 'available', 0, 'Automatic', 'Petrol', 'White', 'SUV', '1.5T', 'LJT12345678901234', 'Brand new Jetour T2 SUV, direct from factory. Full options, LHD, ready for export.', ARRAY['Panoramic Sunroof', '360 Camera', 'Leather Seats', 'Apple CarPlay', 'Lane Assist', 'Adaptive Cruise'], ARRAY['https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200'], 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800'),
  ('toyota-rav4-2023', 'Toyota', 'RAV4', 2023, 22500, 'available', 15000, 'Automatic', 'Hybrid', 'Black', 'SUV', '2.5L', 'JTMBFREV30D012345', 'Toyota RAV4 Hybrid, excellent condition. Low mileage.', ARRAY['Hybrid Engine', 'AWD', 'Safety Sense 2.0', 'Heated Seats', 'Power Tailgate'], ARRAY['https://images.unsplash.com/photo-1581540222194-0def2dda95b8?w=1200'], 'https://images.unsplash.com/photo-1581540222194-0def2dda95b8?w=800'),
  ('jetour-t1-2024', 'Jetour', 'T1', 2024, 14200, 'available', 0, 'Manual', 'Petrol', 'Silver', 'SUV', '1.6L', 'LJTT12345678901234', 'Jetour T1, brand new, direct from factory.', ARRAY['Touchscreen Display', 'Reverse Camera', 'Bluetooth', 'USB Ports', 'ABS', 'Airbags'], ARRAY['https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200'], 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800')
ON CONFLICT (slug) DO NOTHING;

-- Demo order
INSERT INTO orders (order_number, car_id, client_name, client_country, status, container_number, bl_number, shipping_line, port_of_destination, eta)
SELECT 'ORD-001', c.id, 'Customer in Lagos, Nigeria', 'Nigeria', 'shipped', 'MSCU1234567', 'MSCU-LG-2024-001', 'MSC', 'Lagos, Nigeria', '2024-12-15'
FROM cars c WHERE c.slug = 'jetour-t2-2024' AND NOT EXISTS (SELECT 1 FROM orders WHERE order_number = 'ORD-001');

-- Demo tracking events
INSERT INTO tracking_events (order_id, stage, status, location, description)
SELECT o.id, 'pending', 'completed', 'China', 'Order placed and confirmed'
FROM orders o WHERE o.order_number = 'ORD-001' AND NOT EXISTS (SELECT 1 FROM tracking_events WHERE order_id = o.id AND stage = 'pending');

INSERT INTO tracking_events (order_id, stage, status, location, description)
SELECT o.id, 'paid', 'completed', 'China', 'Payment received and confirmed'
FROM orders o WHERE o.order_number = 'ORD-001' AND NOT EXISTS (SELECT 1 FROM tracking_events WHERE order_id = o.id AND stage = 'paid');

INSERT INTO tracking_events (order_id, stage, status, location, description)
SELECT o.id, 'preparing_docs', 'completed', 'China', 'All export documents prepared'
FROM orders o WHERE o.order_number = 'ORD-001' AND NOT EXISTS (SELECT 1 FROM tracking_events WHERE order_id = o.id AND stage = 'preparing_docs');

INSERT INTO tracking_events (order_id, stage, status, location, description)
SELECT o.id, 'exported', 'completed', 'Shanghai Port', 'Export clearance completed'
FROM orders o WHERE o.order_number = 'ORD-001' AND NOT EXISTS (SELECT 1 FROM tracking_events WHERE order_id = o.id AND stage = 'exported');

INSERT INTO tracking_events (order_id, stage, status, location, description)
SELECT o.id, 'shipped', 'current', 'Pacific Ocean', 'Container in transit to Lagos'
FROM orders o WHERE o.order_number = 'ORD-001' AND NOT EXISTS (SELECT 1 FROM tracking_events WHERE order_id = o.id AND stage = 'shipped');
