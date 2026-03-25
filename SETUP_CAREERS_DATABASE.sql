-- ============================================
-- SOFCore Systems - Careers Database Setup
-- ============================================
-- INSTRUCTIONS:
-- 1. Go to your Supabase Dashboard
-- 2. Click on "SQL Editor" in the left sidebar
-- 3. Click "New Query"
-- 4. Copy and paste this ENTIRE file
-- 5. Click "Run" or press Ctrl+Enter
-- 
-- NOTE: This script will automatically:
-- - Create all necessary tables
-- - Create the storage bucket "job-applications"
-- - Set up all security policies
-- - Insert sample data
-- 
-- You don't need to create the storage bucket manually!
-- ============================================

-- Careers/Jobs Management Schema
-- This schema supports multi-language careers page with CMS management

-- Jobs table for career listings
CREATE TABLE IF NOT EXISTS jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title_ar TEXT NOT NULL,
  title_en TEXT NOT NULL,
  type_ar TEXT NOT NULL, -- دوام كامل، دوام جزئي، عن بعد
  type_en TEXT NOT NULL, -- Full-time, Part-time, Remote
  location_ar TEXT NOT NULL,
  location_en TEXT NOT NULL,
  description_ar TEXT NOT NULL,
  description_en TEXT NOT NULL,
  requirements_ar JSONB NOT NULL DEFAULT '[]'::jsonb, -- Array of requirements in Arabic
  requirements_en JSONB NOT NULL DEFAULT '[]'::jsonb, -- Array of requirements in English
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'closed')),
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Career benefits/perks table
CREATE TABLE IF NOT EXISTS career_benefits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  icon TEXT NOT NULL, -- lucide-react icon name (e.g., 'TrendingUp', 'Users', 'Heart')
  title_ar TEXT NOT NULL,
  title_en TEXT NOT NULL,
  description_ar TEXT NOT NULL,
  description_en TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Additional benefits/perks (like salary, insurance, etc.)
CREATE TABLE IF NOT EXISTS career_perks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title_ar TEXT NOT NULL,
  title_en TEXT NOT NULL,
  description_ar TEXT NOT NULL,
  description_en TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Job applications table
CREATE TABLE IF NOT EXISTS job_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id UUID REFERENCES jobs(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  location TEXT,
  linkedin TEXT,
  portfolio TEXT,
  experience_years INTEGER,
  cover_letter TEXT,
  resume_url TEXT, -- URL to uploaded resume file
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'reviewing', 'shortlisted', 'rejected', 'hired')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Add missing columns if they don't exist (for existing tables)
DO $$ 
BEGIN
  -- Add experience_years column if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'job_applications' AND column_name = 'experience_years'
  ) THEN
    ALTER TABLE job_applications ADD COLUMN experience_years INTEGER;
  END IF;

  -- Add cover_letter column if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'job_applications' AND column_name = 'cover_letter'
  ) THEN
    ALTER TABLE job_applications ADD COLUMN cover_letter TEXT;
  END IF;

  -- Add resume_url column if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'job_applications' AND column_name = 'resume_url'
  ) THEN
    ALTER TABLE job_applications ADD COLUMN resume_url TEXT;
  END IF;

  -- Add location column if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'job_applications' AND column_name = 'location'
  ) THEN
    ALTER TABLE job_applications ADD COLUMN location TEXT;
  END IF;

  -- Add linkedin column if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'job_applications' AND column_name = 'linkedin'
  ) THEN
    ALTER TABLE job_applications ADD COLUMN linkedin TEXT;
  END IF;

  -- Add portfolio column if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'job_applications' AND column_name = 'portfolio'
  ) THEN
    ALTER TABLE job_applications ADD COLUMN portfolio TEXT;
  END IF;
END $$;

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_jobs_status ON jobs(status);
CREATE INDEX IF NOT EXISTS idx_jobs_display_order ON jobs(display_order);
CREATE INDEX IF NOT EXISTS idx_career_benefits_status ON career_benefits(status);
CREATE INDEX IF NOT EXISTS idx_career_benefits_display_order ON career_benefits(display_order);
CREATE INDEX IF NOT EXISTS idx_career_perks_status ON career_perks(status);
CREATE INDEX IF NOT EXISTS idx_career_perks_display_order ON career_perks(display_order);
CREATE INDEX IF NOT EXISTS idx_job_applications_job_id ON job_applications(job_id);
CREATE INDEX IF NOT EXISTS idx_job_applications_status ON job_applications(status);

-- Enable Row Level Security
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE career_benefits ENABLE ROW LEVEL SECURITY;
ALTER TABLE career_perks ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_applications ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (to avoid conflicts)
DROP POLICY IF EXISTS "Anyone can view active jobs" ON jobs;
DROP POLICY IF EXISTS "Authenticated users can manage jobs" ON jobs;
DROP POLICY IF EXISTS "Anyone can view active benefits" ON career_benefits;
DROP POLICY IF EXISTS "Authenticated users can manage benefits" ON career_benefits;
DROP POLICY IF EXISTS "Anyone can view active perks" ON career_perks;
DROP POLICY IF EXISTS "Authenticated users can manage perks" ON career_perks;
DROP POLICY IF EXISTS "Anyone can submit applications" ON job_applications;
DROP POLICY IF EXISTS "Authenticated users can view all applications" ON job_applications;
DROP POLICY IF EXISTS "Authenticated users can update applications" ON job_applications;

-- RLS Policies for jobs (public can read active jobs)
CREATE POLICY "Anyone can view active jobs"
  ON jobs FOR SELECT
  USING (status = 'active');

CREATE POLICY "Authenticated users can manage jobs"
  ON jobs FOR ALL
  USING (auth.role() = 'authenticated');

-- RLS Policies for career_benefits
CREATE POLICY "Anyone can view active benefits"
  ON career_benefits FOR SELECT
  USING (status = 'active');

CREATE POLICY "Authenticated users can manage benefits"
  ON career_benefits FOR ALL
  USING (auth.role() = 'authenticated');

-- RLS Policies for career_perks
CREATE POLICY "Anyone can view active perks"
  ON career_perks FOR SELECT
  USING (status = 'active');

CREATE POLICY "Authenticated users can manage perks"
  ON career_perks FOR ALL
  USING (auth.role() = 'authenticated');

-- RLS Policies for job_applications
CREATE POLICY "Anyone can submit applications"
  ON job_applications FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view all applications"
  ON job_applications FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update applications"
  ON job_applications FOR UPDATE
  USING (auth.role() = 'authenticated');

-- Insert default career benefits
INSERT INTO career_benefits (icon, title_ar, title_en, description_ar, description_en, display_order) VALUES
('TrendingUp', 'فرص النمو والتطور', 'Growth Opportunities', 'نوفر بيئة عمل محفزة تساعدك على تطوير مهاراتك والنمو المهني', 'We provide a stimulating work environment that helps you develop your skills and professional growth', 1),
('Users', 'فريق عمل متميز', 'Distinguished Team', 'انضم إلى فريق محترف من أفضل المواهب في المجال التقني', 'Join a professional team of the best talents in the technology field', 2),
('Briefcase', 'مشاريع متنوعة', 'Diverse Projects', 'اعمل على مشاريع مميزة ومتنوعة تثري خبرتك العملية', 'Work on distinctive and diverse projects that enrich your practical experience', 3),
('Heart', 'بيئة عمل إيجابية', 'Positive Work Environment', 'بيئة عمل مرنة وداعمة تحقق التوازن بين العمل والحياة', 'Flexible and supportive work environment that achieves work-life balance', 4)
ON CONFLICT DO NOTHING;

-- Insert default career perks
INSERT INTO career_perks (title_ar, title_en, description_ar, description_en, display_order) VALUES
('رواتب تنافسية', 'Competitive Salaries', 'رواتب ومكافآت تنافسية تتناسب مع الخبرة والكفاءة', 'Competitive salaries and bonuses commensurate with experience and competence', 1),
('تأمين طبي', 'Medical Insurance', 'تأمين صحي شامل للموظف وعائلته', 'Comprehensive health insurance for the employee and family', 2),
('مرونة في العمل', 'Work Flexibility', 'إمكانية العمل عن بعد وساعات عمل مرنة', 'Remote work options and flexible working hours', 3),
('تدريب مستمر', 'Continuous Training', 'دورات تدريبية ومؤتمرات لتطوير المهارات', 'Training courses and conferences for skill development', 4),
('بيئة عمل حديثة', 'Modern Work Environment', 'مكاتب عصرية مجهزة بأحدث التقنيات', 'Modern offices equipped with the latest technologies', 5),
('فريق متميز', 'Distinguished Team', 'العمل مع نخبة من المحترفين في المجال', 'Work with elite professionals in the field', 6)
ON CONFLICT DO NOTHING;

-- Insert sample jobs
INSERT INTO jobs (title_ar, title_en, type_ar, type_en, location_ar, location_en, description_ar, description_en, requirements_ar, requirements_en, display_order) VALUES
('مطور Full Stack', 'Full Stack Developer', 'دوام كامل', 'Full-time', 'الرياض', 'Riyadh', 
'نبحث عن مطور Full Stack ذو خبرة في React و Node.js للانضمام إلى فريقنا', 
'We are looking for an experienced Full Stack developer in React and Node.js to join our team',
'["خبرة 3+ سنوات في تطوير الويب", "إتقان React و Node.js", "خبرة في قواعد البيانات SQL و NoSQL", "معرفة بأنظمة Git"]'::jsonb,
'["3+ years experience in web development", "Proficiency in React and Node.js", "Experience with SQL and NoSQL databases", "Knowledge of Git systems"]'::jsonb,
1),

('مصمم UI/UX', 'UI/UX Designer', 'دوام كامل', 'Full-time', 'جدة', 'Jeddah',
'نبحث عن مصمم UI/UX مبدع للعمل على تصميم واجهات مستخدم مميزة',
'We are looking for a creative UI/UX designer to work on distinctive user interface design',
'["خبرة 2+ سنوات في تصميم UI/UX", "إتقان Figma و Adobe XD", "معرفة بمبادئ التصميم المتجاوب", "محفظة أعمال قوية"]'::jsonb,
'["2+ years experience in UI/UX design", "Proficiency in Figma and Adobe XD", "Knowledge of responsive design principles", "Strong portfolio"]'::jsonb,
2),

('مطور تطبيقات جوال', 'Mobile App Developer', 'دوام كامل', 'Full-time', 'الرياض', 'Riyadh',
'نبحث عن مطور تطبيقات جوال محترف للعمل على مشاريع iOS و Android',
'We are looking for a professional mobile app developer to work on iOS and Android projects',
'["خبرة 3+ سنوات في تطوير تطبيقات الجوال", "إتقان Flutter أو React Native", "خبرة في نشر التطبيقات على المتاجر", "معرفة بـ REST APIs"]'::jsonb,
'["3+ years experience in mobile app development", "Proficiency in Flutter or React Native", "Experience in publishing apps to stores", "Knowledge of REST APIs"]'::jsonb,
3),

('مدير مشاريع تقنية', 'Technical Project Manager', 'دوام كامل', 'Full-time', 'الرياض', 'Riyadh',
'نبحث عن مدير مشاريع ذو خبرة لإدارة مشاريعنا التقنية',
'We are looking for an experienced project manager to manage our technical projects',
'["خبرة 5+ سنوات في إدارة المشاريع التقنية", "شهادة PMP أو ما يعادلها", "مهارات تواصل وقيادة قوية", "خلفية تقنية في تطوير البرمجيات"]'::jsonb,
'["5+ years experience in technical project management", "PMP certification or equivalent", "Strong communication and leadership skills", "Technical background in software development"]'::jsonb,
4),

('أخصائي تسويق رقمي', 'Digital Marketing Specialist', 'دوام كامل', 'Full-time', 'جدة', 'Jeddah',
'نبحث عن أخصائي تسويق رقمي لإدارة حملاتنا التسويقية',
'We are looking for a digital marketing specialist to manage our marketing campaigns',
'["خبرة 2+ سنوات في التسويق الرقمي", "معرفة بـ SEO و SEM", "خبرة في إدارة وسائل التواصل الاجتماعي", "مهارات تحليلية قوية"]'::jsonb,
'["2+ years experience in digital marketing", "Knowledge of SEO and SEM", "Experience in social media management", "Strong analytical skills"]'::jsonb,
5),

('مطور Laravel', 'Laravel Developer', 'دوام جزئي', 'Part-time', 'عن بعد', 'Remote',
'نبحث عن مطور Laravel للعمل على مشاريع متنوعة',
'We are looking for a Laravel developer to work on various projects',
'["خبرة 2+ سنوات في Laravel", "معرفة بـ MySQL و APIs", "القدرة على العمل بشكل مستقل", "مهارات حل المشكلات"]'::jsonb,
'["2+ years experience in Laravel", "Knowledge of MySQL and APIs", "Ability to work independently", "Problem-solving skills"]'::jsonb,
6)
ON CONFLICT DO NOTHING;

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Drop existing triggers if they exist (to avoid conflicts)
DROP TRIGGER IF EXISTS update_jobs_updated_at ON jobs;
DROP TRIGGER IF EXISTS update_career_benefits_updated_at ON career_benefits;
DROP TRIGGER IF EXISTS update_career_perks_updated_at ON career_perks;
DROP TRIGGER IF EXISTS update_job_applications_updated_at ON job_applications;

-- Triggers for updated_at
CREATE TRIGGER update_jobs_updated_at BEFORE UPDATE ON jobs
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_career_benefits_updated_at BEFORE UPDATE ON career_benefits
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_career_perks_updated_at BEFORE UPDATE ON career_perks
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_job_applications_updated_at BEFORE UPDATE ON job_applications
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- SETUP COMPLETE!
-- ============================================
-- After running this script:
-- 1. You should see "Success. No rows returned" message
-- 2. Check the "Table Editor" to verify tables are created:
--    - jobs
--    - career_benefits
--    - career_perks
--    - job_applications
-- 3. Your SOFCore Systems careers page is now ready!
-- ============================================

-- ============================================
-- STORAGE BUCKET POLICIES
-- ============================================
-- Important: These policies allow file uploads to the job-applications bucket
-- Note: The bucket will be created automatically by the script

-- Allow anyone to upload files to job-applications bucket
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('job-applications', 'job-applications', true, 5242880, ARRAY['application/pdf'])
ON CONFLICT (id) DO UPDATE SET
  public = true,
  file_size_limit = 5242880,
  allowed_mime_types = ARRAY['application/pdf'];

-- Drop existing storage policies if they exist
DROP POLICY IF EXISTS "Anyone can upload CVs" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can view CVs" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete CVs" ON storage.objects;

-- Allow anyone to upload files to the resumes folder
CREATE POLICY "Anyone can upload CVs"
ON storage.objects FOR INSERT
TO public
WITH CHECK (bucket_id = 'job-applications' AND (storage.foldername(name))[1] = 'resumes');

-- Allow anyone to view/download files (since bucket is public)
CREATE POLICY "Anyone can view CVs"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'job-applications');

-- Allow authenticated users to delete files
CREATE POLICY "Authenticated users can delete CVs"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'job-applications');

-- ============================================
-- SETUP TRULY COMPLETE NOW!
-- ============================================