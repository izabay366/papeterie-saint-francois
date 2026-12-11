-- ====================================================================
-- SAINT FRANÇOIS BUSINESS GROUP - SUPABASE DATABASE SCHEMA
-- Matches Milestone 7 & Technical Architecture (Roadmap Page 11)
-- ====================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Businesses Table (The two subsidiaries under the group)
CREATE TABLE IF NOT EXISTS businesses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug VARCHAR(50) UNIQUE NOT NULL, -- 'papeterie' | 'joyful-advisor'
    name VARCHAR(255) NOT NULL,
    tagline TEXT,
    description TEXT,
    phone TEXT,
    whatsapp VARCHAR(50),
    email VARCHAR(100),
    address TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Profiles Table (Authorized owner/staff roles)
CREATE TABLE IF NOT EXISTS profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email VARCHAR(255) NOT NULL,
    full_name VARCHAR(255),
    role VARCHAR(50) DEFAULT 'staff', -- 'owner' | 'admin' | 'staff'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Categories Table (Linked to relevant business)
CREATE TABLE IF NOT EXISTS categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL,
    category_type VARCHAR(50) DEFAULT 'product', -- 'product' | 'service'
    display_order INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Products Table (Papeterie Saint François inventory & catalogue)
CREATE TABLE IF NOT EXISTS products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price_rwf NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    price_usd NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
    unit VARCHAR(50) DEFAULT 'per unit',
    image_url TEXT,
    is_quote_only BOOLEAN DEFAULT FALSE,
    is_published BOOLEAN DEFAULT TRUE,
    in_stock BOOLEAN DEFAULT TRUE,
    featured BOOLEAN DEFAULT FALSE,
    specifications JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Services Table (Papeterie & Joyful Advisor service offerings)
CREATE TABLE IF NOT EXISTS services (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    category_key VARCHAR(100),
    badge VARCHAR(100),
    description TEXT,
    image_url TEXT,
    deliverables JSONB DEFAULT '[]'::jsonb,
    partner_logos JSONB DEFAULT '[]'::jsonb,
    is_published BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. Inquiries Table (Customer contact & order inquiries)
CREATE TABLE IF NOT EXISTS inquiries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    business_id UUID REFERENCES businesses(id) ON DELETE SET NULL,
    customer_name VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    email VARCHAR(100),
    service_or_product_name VARCHAR(255),
    message TEXT NOT NULL,
    status VARCHAR(50) DEFAULT 'new', -- 'new' | 'in_progress' | 'resolved'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. Idea Submissions Table ("Share Your Ideas & Suggestions" form)
CREATE TABLE IF NOT EXISTS idea_submissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    author_name VARCHAR(255) NOT NULL,
    contact_phone VARCHAR(50) NOT NULL,
    contact_email VARCHAR(100),
    idea_category VARCHAR(100),
    idea_text TEXT NOT NULL,
    attachment_url TEXT,
    status VARCHAR(50) DEFAULT 'new', -- 'new' | 'reviewed' | 'adopted' | 'archived'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 8. Site Content Table (Editable mission, vision, slogans, announcements)
CREATE TABLE IF NOT EXISTS site_content (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    key VARCHAR(100) UNIQUE NOT NULL,
    content_en TEXT NOT NULL,
    content_rw TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 9. Audit Logs Table (Selected administrative activity history)
CREATE TABLE IF NOT EXISTS audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    action VARCHAR(100) NOT NULL,
    details JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Server-owned application state used by the Express API.
CREATE TABLE IF NOT EXISTS app_state (
    id TEXT PRIMARY KEY CHECK (id = 'main'),
    payload JSONB NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- ====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- Strict adherence to Roadmap Security Rules (Page 11):
-- 1. Public can only read published content.
-- 2. Public can submit forms but CANNOT read other customer submissions.
-- 3. Only authenticated owners can create/update/delete content.
-- ====================================================================

ALTER TABLE businesses ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE idea_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE app_state ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON app_state FROM PUBLIC, anon, authenticated;
GRANT ALL ON app_state TO service_role;

-- Check owner/admin access without querying the RLS-protected profiles table
-- from each policy (which would otherwise block the lookup itself).
CREATE OR REPLACE FUNCTION public.is_owner_or_admin()
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM public.profiles
        WHERE profiles.id = (SELECT auth.uid())
          AND profiles.role IN ('owner', 'admin')
    );
$$;

REVOKE ALL ON FUNCTION public.is_owner_or_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_owner_or_admin() TO authenticated;

-- Public READ policies
DROP POLICY IF EXISTS "Public can view businesses" ON businesses;
CREATE POLICY "Public can view businesses" ON businesses FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public can view categories" ON categories;
CREATE POLICY "Public can view categories" ON categories FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public can view published products" ON products;
CREATE POLICY "Public can view published products" ON products FOR SELECT USING (is_published = true);
DROP POLICY IF EXISTS "Public can view published services" ON services;
CREATE POLICY "Public can view published services" ON services FOR SELECT USING (is_published = true);
DROP POLICY IF EXISTS "Public can view site content" ON site_content;
CREATE POLICY "Public can view site content" ON site_content FOR SELECT USING (true);

-- Public INSERT policies (Submissions allowed without read permissions)
DROP POLICY IF EXISTS "Public can submit inquiries" ON inquiries;
CREATE POLICY "Public can submit inquiries" ON inquiries FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "Public can submit ideas" ON idea_submissions;
CREATE POLICY "Public can submit ideas" ON idea_submissions FOR INSERT WITH CHECK (true);

-- Owner FULL ACCESS policies (Authenticated users with owner role)
DROP POLICY IF EXISTS "Owner can manage products" ON products;
CREATE POLICY "Owner can manage products" ON products FOR ALL TO authenticated
USING (public.is_owner_or_admin())
WITH CHECK (public.is_owner_or_admin());

DROP POLICY IF EXISTS "Owner can manage services" ON services;
CREATE POLICY "Owner can manage services" ON services FOR ALL TO authenticated
USING (public.is_owner_or_admin())
WITH CHECK (public.is_owner_or_admin());

DROP POLICY IF EXISTS "Owner can view inquiries" ON inquiries;
CREATE POLICY "Owner can view inquiries" ON inquiries FOR ALL TO authenticated
USING (public.is_owner_or_admin())
WITH CHECK (public.is_owner_or_admin());

DROP POLICY IF EXISTS "Owner can view ideas" ON idea_submissions;
CREATE POLICY "Owner can view ideas" ON idea_submissions FOR ALL TO authenticated
USING (public.is_owner_or_admin())
WITH CHECK (public.is_owner_or_admin());

DROP POLICY IF EXISTS "Owner can manage content" ON site_content;
CREATE POLICY "Owner can manage content" ON site_content FOR ALL TO authenticated
USING (public.is_owner_or_admin())
WITH CHECK (public.is_owner_or_admin());

-- Explicit grants are required when automatic Data API exposure is disabled.
GRANT SELECT ON businesses, categories, products, services, site_content TO anon, authenticated;
GRANT INSERT ON inquiries, idea_submissions TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON inquiries, idea_submissions TO authenticated;
GRANT INSERT, UPDATE, DELETE ON products, services, site_content TO authenticated;

-- ====================================================================
-- INITIAL SEED DATA
-- ====================================================================

INSERT INTO businesses (slug, name, tagline, description, phone, whatsapp, email, address)
VALUES 
('papeterie', 'Papeterie Saint François Co Ltd', 'Supplying Education, Equipping Business', 'Stationery, school and office materials, printing, computer training and administrative secretariat.', '+250 788 247 068 / +250 788 793 776 / +250 785 974 312', '250788247068', 'vedastechristine@gmail.com', 'Muhanga, Rwanda'),
('joyful-advisor', 'Joyful Advisor Ltd', 'Empowering Businesses, Creating Opportunities', 'Accounting and finance consultancy, bankable project proposals, project management, and entrepreneurship training.', '+250 788 247 068 / +250 788 793 776 / +250 785 974 312', '250788247068', 'vedastechristine@gmail.com', 'Muhanga, Rwanda')
ON CONFLICT (slug) DO NOTHING;
