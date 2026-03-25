-- =====================================================
-- Fix RLS Policies for Demo Mode
-- =====================================================
-- This script fixes RLS policies to work with Demo Mode
-- (localStorage authentication instead of Supabase Auth)
-- 
-- Run this in Supabase SQL Editor to fix the policies

-- =====================================================
-- 1. DROP OLD POLICIES
-- =====================================================

-- Drop old blog_categories policies
DROP POLICY IF EXISTS "Public can view active blog categories" ON public.blog_categories;
DROP POLICY IF EXISTS "Authenticated users can view all blog categories" ON public.blog_categories;
DROP POLICY IF EXISTS "Authenticated users can manage blog categories" ON public.blog_categories;
DROP POLICY IF EXISTS "Service role can view all blog categories" ON public.blog_categories;
DROP POLICY IF EXISTS "Service role can manage blog categories" ON public.blog_categories;

-- Drop old blog_posts policies
DROP POLICY IF EXISTS "Public can view published blog posts" ON public.blog_posts;
DROP POLICY IF EXISTS "Authenticated users can view all blog posts" ON public.blog_posts;
DROP POLICY IF EXISTS "Authenticated users can manage blog posts" ON public.blog_posts;
DROP POLICY IF EXISTS "Service role can view all blog posts" ON public.blog_posts;
DROP POLICY IF EXISTS "Service role can manage blog posts" ON public.blog_posts;

-- =====================================================
-- 2. CREATE NEW PERMISSIVE POLICIES (for Demo Mode)
-- =====================================================

-- Blog Categories - Allow all operations
CREATE POLICY "Allow all operations on blog_categories"
    ON public.blog_categories
    FOR ALL
    TO public
    USING (true)
    WITH CHECK (true);

-- Blog Posts - Allow all operations
CREATE POLICY "Allow all operations on blog_posts"
    ON public.blog_posts
    FOR ALL
    TO public
    USING (true)
    WITH CHECK (true);

-- =====================================================
-- 3. VERIFY POLICIES
-- =====================================================

-- Check blog_categories policies
SELECT 
    schemaname,
    tablename,
    policyname,
    cmd,
    roles
FROM pg_policies 
WHERE tablename IN ('blog_categories', 'blog_posts')
ORDER BY tablename, policyname;

-- =====================================================
-- 4. FIX STORAGE POLICIES (for demo mode)
-- =====================================================

-- Drop old storage policies
DROP POLICY IF EXISTS "Public can view blog images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can upload blog images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update blog images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete blog images" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can upload blog images" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can update blog images" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can delete blog images" ON storage.objects;

-- Create new permissive storage policies
CREATE POLICY "Public read blog images"
    ON storage.objects FOR SELECT
    TO public
    USING (bucket_id = 'blog-images');

CREATE POLICY "Public insert blog images"
    ON storage.objects FOR INSERT
    TO public
    WITH CHECK (bucket_id = 'blog-images');

CREATE POLICY "Public update blog images"
    ON storage.objects FOR UPDATE
    TO public
    USING (bucket_id = 'blog-images')
    WITH CHECK (bucket_id = 'blog-images');

CREATE POLICY "Public delete blog images"
    ON storage.objects FOR DELETE
    TO public
    USING (bucket_id = 'blog-images');

-- =====================================================
-- 5. VERIFY STORAGE POLICIES
-- =====================================================

-- Check storage policies
SELECT 
    policyname,
    cmd,
    roles
FROM pg_policies 
WHERE schemaname = 'storage' 
  AND tablename = 'objects'
  AND bucket_id = 'blog-images'
ORDER BY policyname;

-- =====================================================
-- DONE!
-- =====================================================
-- RLS policies are now fixed to work with Demo Mode
-- You should now be able to:
-- ✅ Create/edit/delete blog posts
-- ✅ Upload/delete images
-- ✅ View all data in admin panel
-- ✅ View published posts on public website

-- =====================================================
-- SECURITY NOTE
-- =====================================================
-- ⚠️ WARNING: These policies allow unrestricted access
-- This is OK for demo/development but NOT for production!
-- 
-- For production, you should:
-- 1. Implement Supabase Auth properly
-- 2. Replace these policies with authenticated-only policies
-- 3. Use JWT tokens for authorization
-- 
-- Example production policy:
-- CREATE POLICY "Authenticated users can manage posts"
--     ON public.blog_posts
--     FOR ALL
--     TO authenticated
--     USING (true)
--     WITH CHECK (true);
