-- =====================================================
-- Blog System Database Migration for SOFCore Systems
-- =====================================================
-- Run this SQL in Supabase SQL Editor to create all required tables and storage

-- =====================================================
-- 1. CREATE TABLES
-- =====================================================

-- Blog Categories Table
CREATE TABLE IF NOT EXISTS public.blog_categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name_ar TEXT NOT NULL,
    name_en TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    sort_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Blog Posts Table
CREATE TABLE IF NOT EXISTS public.blog_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category_id UUID REFERENCES public.blog_categories(id) ON DELETE SET NULL,
    title_ar TEXT NOT NULL,
    title_en TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    excerpt_ar TEXT,
    excerpt_en TEXT,
    content_ar TEXT NOT NULL,
    content_en TEXT NOT NULL,
    cover_image_url TEXT,
    tags TEXT[] DEFAULT '{}',
    author_name_ar TEXT,
    author_name_en TEXT,
    author_title_ar TEXT,
    author_title_en TEXT,
    author_avatar_url TEXT,
    published_at TIMESTAMPTZ,
    reading_time INTEGER,
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
    seo_title_ar TEXT,
    seo_title_en TEXT,
    seo_description_ar TEXT,
    seo_description_en TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- 2. CREATE INDEXES FOR PERFORMANCE
-- =====================================================

CREATE INDEX IF NOT EXISTS idx_blog_categories_slug ON public.blog_categories(slug);
CREATE INDEX IF NOT EXISTS idx_blog_categories_active ON public.blog_categories(is_active);
CREATE INDEX IF NOT EXISTS idx_blog_categories_sort ON public.blog_categories(sort_order);

CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON public.blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_status ON public.blog_posts(status);
CREATE INDEX IF NOT EXISTS idx_blog_posts_category ON public.blog_posts(category_id);
CREATE INDEX IF NOT EXISTS idx_blog_posts_published ON public.blog_posts(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_blog_posts_tags ON public.blog_posts USING GIN(tags);

-- =====================================================
-- 3. CREATE UPDATED_AT TRIGGER FUNCTION
-- =====================================================

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply trigger to blog_categories
DROP TRIGGER IF EXISTS update_blog_categories_updated_at ON public.blog_categories;
CREATE TRIGGER update_blog_categories_updated_at
    BEFORE UPDATE ON public.blog_categories
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

-- Apply trigger to blog_posts
DROP TRIGGER IF EXISTS update_blog_posts_updated_at ON public.blog_posts;
CREATE TRIGGER update_blog_posts_updated_at
    BEFORE UPDATE ON public.blog_posts
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

-- =====================================================
-- 4. ROW LEVEL SECURITY (RLS) POLICIES
-- =====================================================

-- Enable RLS on tables
ALTER TABLE public.blog_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- IMPORTANT: These policies allow public access for Demo Mode
-- For production, replace with authenticated-only policies
-- =====================================================

-- Blog Categories - Allow all operations (for Demo Mode)
DROP POLICY IF EXISTS "Allow all operations on blog_categories" ON public.blog_categories;
CREATE POLICY "Allow all operations on blog_categories"
    ON public.blog_categories
    FOR ALL
    TO public
    USING (true)
    WITH CHECK (true);

-- Blog Posts - Allow all operations (for Demo Mode)
DROP POLICY IF EXISTS "Allow all operations on blog_posts" ON public.blog_posts;
CREATE POLICY "Allow all operations on blog_posts"
    ON public.blog_posts
    FOR ALL
    TO public
    USING (true)
    WITH CHECK (true);

-- =====================================================
-- 5. INSERT SAMPLE DATA (OPTIONAL)
-- =====================================================

-- Insert sample blog categories
INSERT INTO public.blog_categories (name_ar, name_en, slug, sort_order, is_active)
VALUES 
    ('تطوير البرمجيات', 'Software Development', 'software-development', 1, true),
    ('تصميم المواقع', 'Web Design', 'web-design', 2, true),
    ('الأمن السيبراني', 'Cybersecurity', 'cybersecurity', 3, true),
    ('الذكاء الاصطناعي', 'Artificial Intelligence', 'artificial-intelligence', 4, true),
    ('التسويق الرقمي', 'Digital Marketing', 'digital-marketing', 5, true)
ON CONFLICT (slug) DO NOTHING;

-- Insert sample blog posts
INSERT INTO public.blog_posts (
    category_id, 
    title_ar, 
    title_en, 
    slug, 
    excerpt_ar, 
    excerpt_en, 
    content_ar, 
    content_en,
    cover_image_url,
    tags,
    author_name_ar,
    author_name_en,
    author_title_ar,
    author_title_en,
    published_at,
    reading_time,
    status
)
SELECT 
    (SELECT id FROM public.blog_categories WHERE slug = 'software-development' LIMIT 1),
    'أفضل الممارسات في تطوير البرمجيات الحديثة',
    'Best Practices in Modern Software Development',
    'best-practices-modern-software-development',
    'تعرف على أهم الممارسات والأساليب المتبعة في تطوير البرمجيات الحديثة لضمان الجودة والكفاءة',
    'Learn about the most important practices and methods used in modern software development to ensure quality and efficiency',
    '<h2>مقدمة</h2><p>تطوير البرمجيات الحديثة يتطلب اتباع أفضل الممارسات لضمان جودة المنتج النهائي...</p><h3>1. كتابة كود نظيف</h3><p>الكود النظيف هو أساس أي مشروع ناجح...</p>',
    '<h2>Introduction</h2><p>Modern software development requires following best practices to ensure the quality of the final product...</p><h3>1. Writing Clean Code</h3><p>Clean code is the foundation of any successful project...</p>',
    'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop',
    ARRAY['برمجة', 'تطوير', 'أفضل الممارسات'],
    'أحمد محمد',
    'Ahmed Mohamed',
    'مهندس برمجيات رئيسي',
    'Senior Software Engineer',
    NOW() - INTERVAL '5 days',
    8,
    'published'
WHERE NOT EXISTS (SELECT 1 FROM public.blog_posts WHERE slug = 'best-practices-modern-software-development');

INSERT INTO public.blog_posts (
    category_id, 
    title_ar, 
    title_en, 
    slug, 
    excerpt_ar, 
    excerpt_en, 
    content_ar, 
    content_en,
    cover_image_url,
    tags,
    author_name_ar,
    author_name_en,
    author_title_ar,
    author_title_en,
    published_at,
    reading_time,
    status
)
SELECT 
    (SELECT id FROM public.blog_categories WHERE slug = 'artificial-intelligence' LIMIT 1),
    'الذكاء الاصطناعي وتأثيره على مستقبل التكنولوجيا',
    'Artificial Intelligence and Its Impact on the Future of Technology',
    'ai-impact-future-technology',
    'استكشاف كيف يشكل الذكاء الاصطناعي مستقبل التكنولوجيا والأعمال في العالم',
    'Exploring how artificial intelligence is shaping the future of technology and business worldwide',
    '<h2>الذكاء الاصطناعي</h2><p>الذكاء الاصطناعي أصبح جزءاً لا يتجزأ من حياتنا اليومية...</p>',
    '<h2>Artificial Intelligence</h2><p>AI has become an integral part of our daily lives...</p>',
    'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop',
    ARRAY['ذكاء اصطناعي', 'تكنولوجيا', 'مستقبل'],
    'سارة العلي',
    'Sara Al-Ali',
    'باحثة في الذكاء الاصطناعي',
    'AI Researcher',
    NOW() - INTERVAL '3 days',
    12,
    'published'
WHERE NOT EXISTS (SELECT 1 FROM public.blog_posts WHERE slug = 'ai-impact-future-technology');

-- =====================================================
-- 6. STORAGE BUCKET SETUP
-- =====================================================
-- Note: Storage buckets must be created via Supabase Dashboard
-- Go to Storage > Create new bucket > Name: "blog-images" > Public bucket: Yes
-- 
-- After creating the bucket, set these policies in the Dashboard:
-- 1. Allow public read access
-- 2. Allow authenticated users to upload
-- 3. Allow authenticated users to delete their uploads

-- =====================================================
-- MIGRATION COMPLETE
-- =====================================================
-- Next Steps:
-- 1. Run this SQL in Supabase SQL Editor
-- 2. Create "blog-images" storage bucket in Supabase Dashboard
-- 3. Set storage policies for authenticated uploads
-- 4. Test the blog system in the application