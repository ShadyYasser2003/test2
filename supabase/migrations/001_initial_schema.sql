-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Drop existing tables if they exist (for fresh installation)
DROP TABLE IF EXISTS audit_logs CASCADE;
DROP TABLE IF EXISTS projects CASCADE;
DROP TABLE IF EXISTS categories CASCADE;
DROP TABLE IF EXISTS cms_pages CASCADE;
DROP TABLE IF EXISTS cms_settings CASCADE;
DROP TABLE IF EXISTS cms_users CASCADE;

-- Users table (for CMS authentication)
CREATE TABLE cms_users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255),
  name VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL DEFAULT 'editor' CHECK (role IN ('super_admin', 'admin', 'editor', 'viewer')),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Categories table
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name_ar VARCHAR(255) NOT NULL,
  name_en VARCHAR(255) NOT NULL,
  description_ar TEXT,
  description_en TEXT,
  slug VARCHAR(255) UNIQUE NOT NULL,
  icon VARCHAR(100),
  image_url TEXT,
  is_active BOOLEAN DEFAULT true,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Projects table
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  category_id UUID REFERENCES categories(id) ON DELETE CASCADE,
  name_ar VARCHAR(255) NOT NULL,
  name_en VARCHAR(255) NOT NULL,
  description_ar TEXT,
  description_en TEXT,
  image_url TEXT,
  images TEXT[], -- Array of image URLs
  demo_url TEXT,
  github_url TEXT,
  technologies TEXT[], -- Array of technology names
  tags TEXT[], -- Array of tags
  is_featured BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Pages/Content table (for managing page content)
CREATE TABLE cms_pages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  page_key VARCHAR(100) UNIQUE NOT NULL, -- e.g., 'home', 'about', 'services'
  title_ar VARCHAR(255),
  title_en VARCHAR(255),
  content_ar TEXT,
  content_en TEXT,
  meta_data JSONB, -- For storing additional structured data
  is_active BOOLEAN DEFAULT true,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES cms_users(id)
);

-- Settings table
CREATE TABLE cms_settings (
  key VARCHAR(100) PRIMARY KEY,
  value TEXT,
  description TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Audit logs table
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES cms_users(id) ON DELETE SET NULL,
  action VARCHAR(50) NOT NULL, -- 'create', 'update', 'delete'
  entity_type VARCHAR(50) NOT NULL, -- 'category', 'project', 'page', 'user'
  entity_id UUID,
  details JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_projects_category ON projects(category_id);
CREATE INDEX idx_projects_featured ON projects(is_featured);
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_categories_active ON categories(is_active);
CREATE INDEX idx_categories_slug ON categories(slug);
CREATE INDEX idx_cms_users_email ON cms_users(email);
CREATE INDEX idx_audit_logs_user ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_entity ON audit_logs(entity_type, entity_id);
CREATE INDEX idx_audit_logs_created ON audit_logs(created_at DESC);

-- Insert default admin user
-- Password: Admin@123456 (hashed with bcrypt)
INSERT INTO cms_users (email, password_hash, name, role, is_active)
VALUES (
  'admin@sofcoresystems.com',
  crypt('Admin@123456', gen_salt('bf')),
  'مدير النظام',
  'admin',
  true
)
ON CONFLICT (email) DO NOTHING;

-- Insert default categories
INSERT INTO categories (name_ar, name_en, slug, description_ar, description_en, icon, order_index, is_active) VALUES
  ('مواقع الشركات', 'Company Websites', 'company-websites', 'تطوير مواقع الشركات والمؤسسات', 'Developing company and corporate websites', 'building', 1, true),
  ('التجارة الإلكترونية', 'E-commerce', 'ecommerce', 'بناء المتاجر الإلكترونية وحلول البيع أونلاين', 'Building online stores and e-commerce solutions', 'shopping-cart', 2, true),
  ('التعليم', 'Education', 'education', 'منصات التعليم الإلكتروني والمواقع التعليمية', 'E-learning platforms and educational websites', 'graduation-cap', 3, true),
  ('السفر والسياحة', 'Travel', 'travel', 'حلول السفر والحجوزات السياحية', 'Travel and booking solutions', 'plane', 4, true),
  ('تطبيقات الجوال', 'Mobile Apps', 'mobile-apps', 'تطوير تطبيقات الجوال للأندرويد وآيفون', 'Developing mobile apps for Android and iOS', 'smartphone', 5, true)
ON CONFLICT (slug) DO NOTHING;

-- Insert default CMS pages
INSERT INTO cms_pages (page_key, title_ar, title_en, is_active) VALUES
  ('home', 'الصفحة الرئيسية', 'Home Page', true),
  ('about', 'من نحن', 'About Us', true),
  ('services', 'خدماتنا', 'Our Services', true),
  ('portfolio', 'أعمالنا', 'Our Portfolio', true),
  ('blog', 'المدونة', 'Blog', true),
  ('contact', 'اتصل بنا', 'Contact Us', true),
  ('testimonials', 'آراء العملاء', 'Testimonials', true),
  ('join-us', 'انضم إلينا', 'Join Us', true)
ON CONFLICT (page_key) DO NOTHING;

-- Insert default settings
INSERT INTO cms_settings (key, value, description) VALUES
  ('site_name_ar', 'قيمة تك', 'اسم الموقع بالعربية'),
  ('site_name_en', 'SOFCore Systems', 'Site name in English'),
  ('site_logo', '', 'Logo URL'),
  ('contact_email', 'info@sofcoresystems.com', 'Contact email'),
  ('contact_phone', '+966 XX XXX XXXX', 'Contact phone'),
  ('contact_address_ar', 'الرياض، المملكة العربية السعودية', 'Address in Arabic'),
  ('contact_address_en', 'Riyadh, Saudi Arabia', 'Address in English'),
  ('social_facebook', '#', 'Facebook URL'),
  ('social_twitter', '#', 'Twitter URL'),
  ('social_linkedin', '#', 'LinkedIn URL'),
  ('social_instagram', '#', 'Instagram URL'),
  ('social_youtube', '#', 'YouTube URL'),
  ('seo_title_ar', 'قيمة تك - حلول تقنية متكاملة', 'Default SEO title in Arabic'),
  ('seo_title_en', 'SOFCore Systems - Complete Technical Solutions', 'Default SEO title in English'),
  ('seo_description_ar', 'نقدم حلول تقنية متكاملة لتطوير المواقع والتطبيقات', 'Default SEO description in Arabic'),
  ('seo_description_en', 'We provide complete technical solutions for web and app development', 'Default SEO description in English'),
  ('default_language', 'ar', 'Default language (ar or en)'),
  ('rtl_enabled', 'true', 'Enable RTL support')
ON CONFLICT (key) DO NOTHING;

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for auto-updating updated_at
CREATE TRIGGER update_categories_updated_at BEFORE UPDATE ON categories
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_cms_pages_updated_at BEFORE UPDATE ON cms_pages
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_cms_users_updated_at BEFORE UPDATE ON cms_users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_cms_settings_updated_at BEFORE UPDATE ON cms_settings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security (RLS) - Optional for additional security
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE cms_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE cms_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE cms_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Create policies to allow service role full access
CREATE POLICY "Allow full access to service role" ON categories FOR ALL USING (true);
CREATE POLICY "Allow full access to service role" ON projects FOR ALL USING (true);
CREATE POLICY "Allow full access to service role" ON cms_pages FOR ALL USING (true);
CREATE POLICY "Allow full access to service role" ON cms_settings FOR ALL USING (true);
CREATE POLICY "Allow full access to service role" ON cms_users FOR ALL USING (true);
CREATE POLICY "Allow full access to service role" ON audit_logs FOR ALL USING (true);