-- =====================================================
-- Supabase Storage Policies for Blog Images
-- =====================================================
-- Run this after creating the 'blog-images' bucket
-- Bucket Settings: Public bucket = Yes

-- =====================================================
-- IMPORTANT: Create the bucket first!
-- =====================================================
-- 1. Go to Supabase Dashboard > Storage
-- 2. Click "Create new bucket"
-- 3. Name: blog-images
-- 4. Public bucket: Yes ✅
-- 5. Click "Create bucket"

-- =====================================================
-- 1. PUBLIC READ ACCESS
-- =====================================================
-- Allow everyone to view/download images
CREATE POLICY "Public can view blog images"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'blog-images');

-- =====================================================
-- 2. PUBLIC UPLOAD ACCESS (for demo mode)
-- =====================================================
-- Allow anyone to upload images (needed for demo mode without Supabase Auth)
-- Note: In production, you should restrict this to authenticated users only
CREATE POLICY "Anyone can upload blog images"
ON storage.objects FOR INSERT
TO public
WITH CHECK (
  bucket_id = 'blog-images' AND
  -- Optional: Limit file size (e.g., 5MB = 5242880 bytes)
  (storage.foldername(name))[1] IN ('covers', 'avatars', 'uploads')
);

-- =====================================================
-- 3. PUBLIC UPDATE ACCESS (for demo mode)
-- =====================================================
-- Allow anyone to update/replace images
CREATE POLICY "Anyone can update blog images"
ON storage.objects FOR UPDATE
TO public
USING (bucket_id = 'blog-images')
WITH CHECK (bucket_id = 'blog-images');

-- =====================================================
-- 4. PUBLIC DELETE ACCESS (for demo mode)
-- =====================================================
-- Allow anyone to delete images
CREATE POLICY "Anyone can delete blog images"
ON storage.objects FOR DELETE
TO public
USING (bucket_id = 'blog-images');

-- =====================================================
-- VERIFY POLICIES
-- =====================================================
-- Check if policies are created successfully
SELECT 
  policyname, 
  cmd, 
  qual,
  with_check
FROM pg_policies 
WHERE schemaname = 'storage' 
  AND tablename = 'objects'
  AND policyname LIKE '%blog%';

-- =====================================================
-- FOLDER STRUCTURE RECOMMENDATION
-- =====================================================
-- After creating policies, organize uploads in folders:
-- 
-- blog-images/
-- ├── covers/          (مقال cover images)
-- ├── avatars/         (author profile pictures)
-- └── uploads/         (other uploads)
--
-- This structure is automatically created when you upload
-- images using the uploadImage() function in uploadApi.ts

-- =====================================================
-- TESTING
-- =====================================================
-- Test upload from your app:
-- 1. Login to admin panel
-- 2. Go to Blog Posts > New Post
-- 3. Try uploading a cover image
-- 4. Should succeed with message "تم رفع الصورة بنجاح"
--
-- Test public access:
-- 1. Open the uploaded image URL in a new tab
-- 2. Should display the image without authentication

-- =====================================================
-- TROUBLESHOOTING
-- =====================================================
-- If you get "new row violates row-level security policy":
-- - Make sure you're logged in (authenticated)
-- - Check that policies are created (run VERIFY query above)
-- - Check that bucket_id = 'blog-images' exactly
--
-- If images don't display publicly:
-- - Make sure bucket is set to "Public" in dashboard
-- - Check PUBLIC READ policy is active
-- - Try accessing: https://[project].supabase.co/storage/v1/object/public/blog-images/[path]