-- ==========================================
-- TESTIMONIALS TABLE SCHEMA
-- ==========================================
-- This SQL creates the testimonials table for the CMS
-- Run this in your Supabase SQL Editor

-- Create testimonials table
CREATE TABLE IF NOT EXISTS public.testimonials (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name_ar TEXT NOT NULL,
    name_en TEXT NOT NULL,
    role_ar TEXT NOT NULL,
    role_en TEXT NOT NULL,
    company_ar TEXT,
    company_en TEXT,
    comment_ar TEXT NOT NULL,
    comment_en TEXT NOT NULL,
    avatar_url TEXT,
    rating INTEGER NOT NULL DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
    is_featured BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::TEXT, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::TEXT, NOW()) NOT NULL
);

-- Create index for better query performance
CREATE INDEX IF NOT EXISTS idx_testimonials_active ON public.testimonials(is_active);
CREATE INDEX IF NOT EXISTS idx_testimonials_order ON public.testimonials(order_index);
CREATE INDEX IF NOT EXISTS idx_testimonials_featured ON public.testimonials(is_featured);

-- Enable Row Level Security (RLS)
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;

-- RLS Policy: Allow public read access to active testimonials
CREATE POLICY "Allow public read access to active testimonials"
ON public.testimonials
FOR SELECT
USING (is_active = true);

-- RLS Policy: Allow authenticated admin users to do everything
CREATE POLICY "Allow admin full access to testimonials"
ON public.testimonials
FOR ALL
USING (
    auth.role() = 'authenticated'
);

-- Create trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_testimonials_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = TIMEZONE('utc'::TEXT, NOW());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_testimonials_timestamp
    BEFORE UPDATE ON public.testimonials
    FOR EACH ROW
    EXECUTE FUNCTION public.update_testimonials_updated_at();

-- ==========================================
-- SAMPLE DATA (Optional - for testing)
-- ==========================================
-- Uncomment below to insert sample testimonials

/*
INSERT INTO public.testimonials (name_ar, name_en, role_ar, role_en, company_ar, company_en, comment_ar, comment_en, avatar_url, rating, is_active, order_index) VALUES
('أحمد السعيد', 'Ahmed Al-Saeed', 'مدير تنفيذي', 'CEO', 'شركة التقنية المتقدمة', 'Advanced Tech Company', 'تجربة رائعة مع الشركة. فريق محترف وملتزم بالمواعيد، والنتيجة تجاوزت توقعاتنا. أنصح بشدة بالتعامل معهم.', 'Amazing experience with the company. Professional team committed to deadlines, and the results exceeded our expectations. Highly recommended.', 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400', 5, true, 1),

('فاطمة محمد', 'Fatima Mohammed', 'مالكة متجر', 'Store Owner', 'بوتيك الموضة', 'Fashion Boutique', 'أفضل قرار اتخذته لمتجري الإلكتروني! المبيعات زادت بشكل ملحوظ بعد إطلاق المتجر الجديد. شكراً لفريق العمل المتميز.', 'Best decision for my online store! Sales increased significantly after launching the new store. Thanks to the outstanding team.', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400', 5, true, 2),

('خالد عبدالله', 'Khaled Abdullah', 'مؤسس', 'Founder', 'أكاديمية المعرفة', 'Knowledge Academy', 'منصة التعليم الإلكتروني التي طوروها لنا ممتازة وسهلة الاستخدام. الطلاب والمدرسون راضون جداً عن النظام.', 'The e-learning platform they developed for us is excellent and easy to use. Students and teachers are very satisfied with the system.', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400', 5, true, 3);
*/

-- ==========================================
-- DONE! 🎉
-- ==========================================
-- Your testimonials table is ready to use!
-- You can now manage testimonials from the admin dashboard.
