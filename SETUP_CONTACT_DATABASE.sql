-- ============================================
-- SOFCore Systems - Contact Messages Setup
-- ============================================
-- INSTRUCTIONS:
-- 1. Go to your Supabase Dashboard
-- 2. Click on "SQL Editor" in the left sidebar
-- 3. Click "New Query"
-- 4. Copy and paste this ENTIRE file
-- 5. Click "Run" or press Ctrl+Enter
-- 
-- NOTE: This script will automatically:
-- - Create contact_messages table
-- - Set up all security policies
-- - Insert sample data for testing
-- ============================================

-- Contact Messages table
CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  company_name TEXT,
  service_required TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'unread' CHECK (status IN ('unread', 'read', 'replied', 'archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Add missing columns if they don't exist (for existing tables)
DO $$ 
BEGIN
  -- Add status column if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'contact_messages' AND column_name = 'status'
  ) THEN
    ALTER TABLE contact_messages ADD COLUMN status TEXT NOT NULL DEFAULT 'unread' CHECK (status IN ('unread', 'read', 'replied', 'archived'));
  END IF;
END $$;

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_contact_messages_status ON contact_messages(status);
CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at ON contact_messages(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contact_messages_email ON contact_messages(email);

-- Enable Row Level Security
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Anyone can insert contact messages" ON contact_messages;
DROP POLICY IF EXISTS "Authenticated users can view all contact messages" ON contact_messages;
DROP POLICY IF EXISTS "Authenticated users can update contact messages" ON contact_messages;
DROP POLICY IF EXISTS "Authenticated users can delete contact messages" ON contact_messages;

-- RLS Policies

-- Allow anyone to submit contact messages (public form)
CREATE POLICY "Anyone can insert contact messages"
ON contact_messages FOR INSERT
TO public
WITH CHECK (true);

-- Only authenticated users (admins) can view contact messages
CREATE POLICY "Authenticated users can view all contact messages"
ON contact_messages FOR SELECT
TO authenticated
USING (true);

-- Only authenticated users can update contact messages (mark as read, etc.)
CREATE POLICY "Authenticated users can update contact messages"
ON contact_messages FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

-- Only authenticated users can delete contact messages
CREATE POLICY "Authenticated users can delete contact messages"
ON contact_messages FOR DELETE
TO authenticated
USING (true);

-- Create trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

DROP TRIGGER IF EXISTS update_contact_messages_updated_at ON contact_messages;

CREATE TRIGGER update_contact_messages_updated_at
    BEFORE UPDATE ON contact_messages
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- SAMPLE DATA (for testing)
-- ============================================

-- Insert sample contact messages
INSERT INTO contact_messages (name, email, phone, company_name, service_required, message, status) VALUES
('Ahmed Hassan', 'ahmed.hassan@example.com', '+201234567890', 'Tech Solutions Ltd', 'Web Development', 'نحتاج إلى تطوير موقع إلكتروني جديد لشركتنا مع تصميم عصري وواجهة سهلة الاستخدام. نريد نظام إدارة محتوى كامل.', 'unread'),
('Sarah Johnson', 'sarah.j@company.com', '+1234567890', 'Global Ventures', 'Mobile App Development', 'We need a cross-platform mobile app for our e-commerce business. Looking for experienced developers.', 'read'),
('Mohamed Ali', 'mohamed@email.com', '+966501234567', NULL, 'UI/UX Design', 'أحتاج إلى تصميم واجهة مستخدم احترافية لتطبيق جوال. لدي فكرة المشروع وأحتاج مصمم محترف.', 'unread'),
('Lisa Chen', 'lisa.chen@startup.io', '+8612345678', 'InnovateTech', 'DevOps & Cloud', 'Looking for DevOps consultation to migrate our infrastructure to AWS. Need expert guidance.', 'replied'),
('Khaled Ibrahim', 'khaled@business.com', '+971501234567', 'Emirates Trading Co', 'Consultation', 'نريد استشارة تقنية لتحديد أفضل الحلول لتطوير نظام إدارة داخلي لشركتنا. الميزانية مفتوحة للمشروع المناسب.', 'unread');

-- ============================================
-- SETUP COMPLETE!
-- ============================================
-- After running this script:
-- 1. You should see "Success. No rows returned" message
-- 2. Check the "Table Editor" to verify table is created:
--    - contact_messages
-- 3. Your SOFCore Systems contact page is now ready!
-- ============================================
