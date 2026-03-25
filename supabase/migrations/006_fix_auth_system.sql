-- Fix authentication system to work with Supabase Auth
-- This migration removes password_hash and adds proper auth integration

-- Step 1: Add user_id column to link with auth.users
ALTER TABLE cms_users ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;

-- Step 2: Update role enum to include all roles
ALTER TABLE cms_users DROP CONSTRAINT IF EXISTS cms_users_role_check;
ALTER TABLE cms_users ADD CONSTRAINT cms_users_role_check 
  CHECK (role IN ('super_admin', 'admin', 'editor', 'viewer'));

-- Step 3: Make password_hash nullable (for demo/testing purposes)
ALTER TABLE cms_users ALTER COLUMN password_hash DROP NOT NULL;

-- Step 4: Make email nullable to support user_id based authentication
ALTER TABLE cms_users ALTER COLUMN email DROP NOT NULL;

-- Step 5: Drop unique constraint on email if exists (we'll use user_id as primary link)
ALTER TABLE cms_users DROP CONSTRAINT IF EXISTS cms_users_email_key;

-- Step 6: Add unique constraint on user_id
CREATE UNIQUE INDEX IF NOT EXISTS idx_cms_users_user_id ON cms_users(user_id) WHERE user_id IS NOT NULL;

-- Step 7: Add created_by field for audit trail
ALTER TABLE cms_users ADD COLUMN IF NOT EXISTS created_by UUID REFERENCES cms_users(id);

-- Step 8: Insert demo users that work without Supabase Auth
-- These users won't have user_id (for local testing)
INSERT INTO cms_users (id, email, name, role, is_active, created_at)
VALUES 
  ('00000000-0000-0000-0000-000000000001', 'superadmin@sofcore.com', 'المدير الأعلى', 'super_admin', true, NOW()),
  ('00000000-0000-0000-0000-000000000002', 'admin@sofcore.com', 'مدير النظام', 'admin', true, NOW()),
  ('00000000-0000-0000-0000-000000000003', 'editor@sofcore.com', 'محرر المحتوى', 'editor', true, NOW()),
  ('00000000-0000-0000-0000-000000000004', 'viewer@sofcore.com', 'مشاهد', 'viewer', true, NOW())
ON CONFLICT (id) DO UPDATE SET
  email = EXCLUDED.email,
  name = EXCLUDED.name,
  role = EXCLUDED.role,
  is_active = EXCLUDED.is_active;

-- Step 9: Create function to auto-create cms_user when auth.user is created
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.cms_users (user_id, email, name, role, is_active)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'name', NEW.email),
    COALESCE(NEW.raw_user_meta_data->>'role', 'editor'),
    true
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Step 10: Create trigger for auto-creating cms_user
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Step 11: Update RLS policies for cms_users
ALTER TABLE cms_users ENABLE ROW LEVEL SECURITY;

-- Allow users to read their own data
DROP POLICY IF EXISTS "Users can read their own data" ON cms_users;
CREATE POLICY "Users can read their own data" ON cms_users
  FOR SELECT
  USING (
    user_id = auth.uid() OR 
    id::text IN ('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000004')
  );

-- Allow admins to read all users
DROP POLICY IF EXISTS "Admins can read all users" ON cms_users;
CREATE POLICY "Admins can read all users" ON cms_users
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM cms_users 
      WHERE user_id = auth.uid() 
      AND role IN ('admin', 'super_admin')
    ) OR
    -- Allow demo mode
    auth.uid() IS NULL
  );

-- Allow super_admin to manage all users
DROP POLICY IF EXISTS "Super admins can manage all users" ON cms_users;
CREATE POLICY "Super admins can manage all users" ON cms_users
  FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM cms_users 
      WHERE user_id = auth.uid() 
      AND role = 'super_admin'
    )
  );

-- Step 12: Create index on role for performance
CREATE INDEX IF NOT EXISTS idx_cms_users_role ON cms_users(role);

-- Step 13: Add comments for documentation
COMMENT ON COLUMN cms_users.user_id IS 'References auth.users(id) for Supabase Auth integration';
COMMENT ON COLUMN cms_users.password_hash IS 'Deprecated: Only used for legacy/demo accounts';
COMMENT ON COLUMN cms_users.email IS 'Email address (can be null if using user_id from auth)';
