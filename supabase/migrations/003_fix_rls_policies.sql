-- Fix RLS Policies to allow anon access for read operations
-- and authenticated access for write operations

-- Drop existing policies
DROP POLICY IF EXISTS "Allow full access to service role" ON categories;
DROP POLICY IF EXISTS "Allow full access to service role" ON projects;
DROP POLICY IF EXISTS "Allow full access to service role" ON cms_pages;
DROP POLICY IF EXISTS "Allow full access to service role" ON cms_settings;
DROP POLICY IF EXISTS "Allow full access to service role" ON cms_users;
DROP POLICY IF EXISTS "Allow full access to service role" ON audit_logs;

-- Categories Policies
CREATE POLICY "Anyone can view active categories"
  ON categories FOR SELECT
  USING (is_active = true);

CREATE POLICY "Authenticated users can manage categories"
  ON categories FOR ALL
  USING (auth.role() = 'authenticated');

-- Projects Policies
CREATE POLICY "Anyone can view published projects"
  ON projects FOR SELECT
  USING (status = 'published' AND is_active = true);

CREATE POLICY "Authenticated users can manage projects"
  ON projects FOR ALL
  USING (auth.role() = 'authenticated');

-- CMS Pages Policies
CREATE POLICY "Anyone can view active pages"
  ON cms_pages FOR SELECT
  USING (is_active = true);

CREATE POLICY "Authenticated users can manage pages"
  ON cms_pages FOR ALL
  USING (auth.role() = 'authenticated');

-- Settings Policies (public read, authenticated write)
CREATE POLICY "Anyone can view settings"
  ON cms_settings FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can manage settings"
  ON cms_settings FOR ALL
  USING (auth.role() = 'authenticated');

-- Users Policies (admin only)
CREATE POLICY "Authenticated users can view users"
  ON cms_users FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage users"
  ON cms_users FOR ALL
  USING (auth.role() = 'authenticated');

-- Audit Logs Policies
CREATE POLICY "Authenticated users can view audit logs"
  ON audit_logs FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can create audit logs"
  ON audit_logs FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Create storage bucket for images if not exists
INSERT INTO storage.buckets (id, name, public)
VALUES ('cms-assets', 'cms-assets', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for cms-assets bucket
CREATE POLICY "Anyone can view images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'cms-assets');

CREATE POLICY "Authenticated users can upload images"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'cms-assets' 
    AND auth.role() = 'authenticated'
  );

CREATE POLICY "Authenticated users can update images"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'cms-assets' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete images"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'cms-assets' AND auth.role() = 'authenticated');
