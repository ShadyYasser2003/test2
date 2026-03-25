-- ============================================
-- SOFCore Systems Blog Database Schema
-- Supabase Migration Script
-- ============================================

-- Create blog_categories table
CREATE TABLE IF NOT EXISTS blog_categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name_ar TEXT NOT NULL,
  name_en TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for slug lookups
CREATE INDEX IF NOT EXISTS idx_blog_categories_slug ON blog_categories(slug);
CREATE INDEX IF NOT EXISTS idx_blog_categories_active ON blog_categories(is_active);

-- Create blog_posts table
CREATE TABLE IF NOT EXISTS blog_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  category_id UUID REFERENCES blog_categories(id) ON DELETE RESTRICT,
  title_ar TEXT NOT NULL,
  title_en TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  excerpt_ar TEXT,
  excerpt_en TEXT,
  content_ar TEXT,
  content_en TEXT,
  cover_image_url TEXT,
  tags TEXT[] DEFAULT '{}',
  author_name_ar TEXT,
  author_name_en TEXT,
  author_title_ar TEXT,
  author_title_en TEXT,
  author_avatar_url TEXT,
  published_at TIMESTAMPTZ DEFAULT NOW(),
  reading_time INTEGER,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  seo_title_ar TEXT,
  seo_title_en TEXT,
  seo_description_ar TEXT,
  seo_description_en TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for blog_posts
CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_category ON blog_posts(category_id);
CREATE INDEX IF NOT EXISTS idx_blog_posts_status ON blog_posts(status);
CREATE INDEX IF NOT EXISTS idx_blog_posts_published ON blog_posts(published_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE blog_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

-- Public read access for published content
CREATE POLICY "Public can view active categories"
  ON blog_categories FOR SELECT
  USING (is_active = true);

CREATE POLICY "Public can view published posts"
  ON blog_posts FOR SELECT
  USING (status = 'published');

-- Admin full access (requires authentication)
CREATE POLICY "Authenticated users can manage categories"
  ON blog_categories FOR ALL
  USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage posts"
  ON blog_posts FOR ALL
  USING (auth.role() = 'authenticated');

-- Insert sample data
INSERT INTO blog_categories (name_ar, name_en, slug, sort_order, is_active) VALUES
  ('تقنية', 'Technology', 'technology', 1, true),
  ('تطوير البرمجيات', 'Software Development', 'software-development', 2, true),
  ('تصميم', 'Design', 'design', 3, true)
ON CONFLICT (slug) DO NOTHING;

-- Insert sample blog posts
INSERT INTO blog_posts (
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
  author_avatar_url,
  published_at,
  reading_time,
  status,
  seo_title_ar,
  seo_title_en,
  seo_description_ar,
  seo_description_en
) VALUES
(
  (SELECT id FROM blog_categories WHERE slug = 'technology' LIMIT 1),
  'مستقبل الذكاء الاصطناعي في تطوير البرمجيات',
  'The Future of AI in Software Development',
  'future-of-ai-in-software-development',
  'اكتشف كيف يغير الذكاء الاصطناعي طريقة تطوير البرمجيات والتطبيقات الحديثة',
  'Discover how AI is transforming the way we develop modern software and applications',
  E'# مستقبل الذكاء الاصطناعي في تطوير البرمجيات\n\nيعد الذكاء الاصطناعي من أهم التقنيات التي تشكل مستقبل تطوير البرمجيات. في هذا المقال، سنستكشف كيف يمكن للذكاء الاصطناعي أن يساعد المطورين في كتابة كود أفضل وأكثر كفاءة.\n\n## التطبيقات الرئيسية\n\n1. **إكمال الكود التلقائي**: أدوات مثل GitHub Copilot تساعد في كتابة الكود بسرعة أكبر\n2. **اكتشاف الأخطاء**: تحليل الكود للعثور على الأخطاء المحتملة قبل حدوثها\n3. **تحسين الأداء**: اقتراحات لتحسين أداء الكود\n\n## الخلاصة\n\nالذكاء الاصطناعي ليس مجرد أداة، بل هو شريك في عملية التطوير يساعدنا على بناء تطبيقات أفضل.',
  E'# The Future of AI in Software Development\n\nArtificial Intelligence is one of the most important technologies shaping the future of software development. In this article, we\'ll explore how AI can help developers write better and more efficient code.\n\n## Key Applications\n\n1. **Auto-completion**: Tools like GitHub Copilot help write code faster\n2. **Bug Detection**: Analyzing code to find potential errors before they occur\n3. **Performance Optimization**: Suggestions to improve code performance\n\n## Conclusion\n\nAI is not just a tool, but a partner in the development process that helps us build better applications.',
  'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop',
  ARRAY['ذكاء اصطناعي', 'تطوير', 'تقنية', 'AI', 'Development'],
  'أحمد محمد',
  'Ahmed Mohammed',
  'مهندس برمجيات',
  'Software Engineer',
  'https://i.pravatar.cc/150?img=12',
  NOW(),
  5,
  'published',
  'مستقبل الذكاء الاصطناعي في تطوير البرمجيات | SOFCore Systems',
  'The Future of AI in Software Development | SOFCore Systems',
  'اكتشف كيف يغير الذكاء الاصطناعي طريقة تطوير البرمجيات والتطبيقات الحديثة',
  'Discover how AI is transforming the way we develop modern software and applications'
),
(
  (SELECT id FROM blog_categories WHERE slug = 'software-development' LIMIT 1),
  'أفضل الممارسات في React 2024',
  'Best Practices in React 2024',
  'best-practices-react-2024',
  'دليل شامل لأفضل الممارسات في تطوير تطبيقات React الحديثة',
  'A comprehensive guide to best practices in modern React development',
  E'# أفضل الممارسات في React 2024\n\nفي عام 2024، تطورت React بشكل كبير وأصبحت أكثر قوة. دعونا نستعرض أفضل الممارسات.\n\n## Hooks الحديثة\n\n- استخدام useState و useEffect بشكل صحيح\n- التعامل مع useContext بكفاءة\n- أهمية useMemo و useCallback\n\n## إدارة الحالة\n\nتعرف على أفضل طرق إدارة الحالة في React باستخدام Context API و Redux Toolkit.',
  E'# Best Practices in React 2024\n\nIn 2024, React has evolved significantly and become more powerful. Let\'s review the best practices.\n\n## Modern Hooks\n\n- Using useState and useEffect correctly\n- Efficiently handling useContext\n- The importance of useMemo and useCallback\n\n## State Management\n\nLearn about the best ways to manage state in React using Context API and Redux Toolkit.',
  'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop',
  ARRAY['React', 'جافاسكريبت', 'تطوير ويب', 'JavaScript', 'Web Development'],
  'سارة أحمد',
  'Sara Ahmed',
  'مطورة فرونت إند',
  'Frontend Developer',
  'https://i.pravatar.cc/150?img=25',
  NOW() - INTERVAL '1 day',
  8,
  'published',
  'أفضل الممارسات في React 2024 | SOFCore Systems',
  'Best Practices in React 2024 | SOFCore Systems',
  'دليل شامل لأفضل الممارسات في تطوير تطبيقات React الحديثة',
  'A comprehensive guide to best practices in modern React development'
),
(
  (SELECT id FROM blog_categories WHERE slug = 'design' LIMIT 1),
  'مبادئ تصميم واجهات المستخدم الحديثة',
  'Modern UI Design Principles',
  'modern-ui-design-principles',
  'تعلم أساسيات تصميم واجهات مستخدم جميلة وسهلة الاستخدام',
  'Learn the fundamentals of designing beautiful and user-friendly interfaces',
  E'# مبادئ تصميم واجهات المستخدم الحديثة\n\nالتصميم الجيد ليس فقط عن الجمال، بل عن تجربة المستخدم الكاملة.\n\n## المبادئ الأساسية\n\n1. **البساطة**: اجعل التصميم بسيطاً وواضحاً\n2. **التناسق**: استخدم أنماطاً متسقة في جميع أنحاء التطبيق\n3. **التسلسل الهرمي**: اجعل العناصر المهمة أكثر وضوحاً\n\n## الألوان والخطوط\n\nاختيار الألوان والخطوط المناسبة يمكن أن يحدث فرقاً كبيراً في تجربة المستخدم.',
  E'# Modern UI Design Principles\n\nGood design is not just about beauty, but about the complete user experience.\n\n## Core Principles\n\n1. **Simplicity**: Keep the design simple and clear\n2. **Consistency**: Use consistent patterns throughout the application\n3. **Hierarchy**: Make important elements more prominent\n\n## Colors and Fonts\n\nChoosing the right colors and fonts can make a big difference in user experience.',
  'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=400&fit=crop',
  ARRAY['تصميم', 'UI', 'UX', 'Design', 'واجهات المستخدم'],
  'خالد العتيبي',
  'Khaled Al-Otaibi',
  'مصمم واجهات مستخدم',
  'UI Designer',
  'https://i.pravatar.cc/150?img=33',
  NOW() - INTERVAL '2 days',
  6,
  'published',
  'مبادئ تصميم واجهات المستخدم الحديثة | SOFCore Systems',
  'Modern UI Design Principles | SOFCore Systems',
  'تعلم أساسيات تصميم واجهات مستخدم جميلة وسهلة الاستخدام',
  'Learn the fundamentals of designing beautiful and user-friendly interfaces'
)
ON CONFLICT (slug) DO NOTHING;

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers to auto-update updated_at
CREATE TRIGGER update_blog_categories_updated_at
  BEFORE UPDATE ON blog_categories
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_blog_posts_updated_at
  BEFORE UPDATE ON blog_posts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Grant permissions
GRANT SELECT ON blog_categories TO anon, authenticated;
GRANT SELECT ON blog_posts TO anon, authenticated;
GRANT ALL ON blog_categories TO authenticated;
GRANT ALL ON blog_posts TO authenticated;
