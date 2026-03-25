-- ==========================================
-- نظام إدارة المستخدمين - SOFCore Systems
-- الإصدار: 2.0 | التاريخ: 2024-03-07
-- ==========================================
-- 
-- التعليمات:
-- 1. افتح Supabase Dashboard > SQL Editor
-- 2. انسخ هذا الملف كاملاً
-- 3. الصقه في المحرر
-- 4. اضغط Run (أو Ctrl+Enter)
-- 
-- ==========================================

-- إضافة عمود password_hash إلى جدول cms_users إن لم يكن موجوداً
ALTER TABLE public.cms_users 
ADD COLUMN IF NOT EXISTS password_hash TEXT;

-- إضافة index على البريد الإلكتروني لتسريع البحث
CREATE INDEX IF NOT EXISTS idx_cms_users_email ON public.cms_users(email);

-- حذف constraint القديم على role إن وجد
ALTER TABLE public.cms_users DROP CONSTRAINT IF EXISTS cms_users_role_check;

-- إضافة constraint جديد يسمح بجميع الأدوار
ALTER TABLE public.cms_users 
ADD CONSTRAINT cms_users_role_check 
CHECK (role IN ('super_admin', 'admin', 'editor', 'viewer'));

-- تحديث الأدوار القديمة لتتوافق مع النظام الجديد
-- (في حال كانت هناك بيانات قديمة)
UPDATE public.cms_users 
SET role = 'admin' 
WHERE role NOT IN ('super_admin', 'admin', 'editor', 'viewer');

-- تفعيل Row Level Security
ALTER TABLE public.cms_users ENABLE ROW LEVEL SECURITY;

-- حذف Policies القديمة إن وجدت
DROP POLICY IF EXISTS "Users can view all cms_users" ON public.cms_users;
DROP POLICY IF EXISTS "Admin can insert cms_users" ON public.cms_users;
DROP POLICY IF EXISTS "Admin can update cms_users" ON public.cms_users;
DROP POLICY IF EXISTS "Super admin can delete cms_users" ON public.cms_users;
DROP POLICY IF EXISTS "Service role can manage users" ON public.cms_users;
DROP POLICY IF EXISTS "Users can insert own record" ON public.cms_users;
DROP POLICY IF EXISTS "Users can update own profile" ON public.cms_users;

-- ==========================================
-- RLS Policies
-- ==========================================

-- 1. السماح لجميع المستخدمين بعرض قائمة المستخدمين
CREATE POLICY "Users can view all cms_users" 
ON public.cms_users
FOR SELECT
TO authenticated
USING (true);

-- 2. السماح لـ service role بإدارة كل شيء (للنظام)
CREATE POLICY "Service role can manage users" 
ON public.cms_users
FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

-- 3. السماح للمستخدم بإنشاء سجله الخاص عند التسجيل
CREATE POLICY "Users can insert own record" 
ON public.cms_users
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = id);

-- 4. السماح لـ Admin و Super Admin بإضافة مستخدمين
CREATE POLICY "Admin can insert cms_users" 
ON public.cms_users
FOR INSERT
TO authenticated
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.cms_users
    WHERE id = auth.uid()
    AND role IN ('super_admin', 'admin')
  )
);

-- 5. السماح لـ Admin و Super Admin بتحديث المستخدمين
CREATE POLICY "Admin can update cms_users" 
ON public.cms_users
FOR UPDATE
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.cms_users
    WHERE id = auth.uid()
    AND role IN ('super_admin', 'admin')
  )
)
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.cms_users
    WHERE id = auth.uid()
    AND role IN ('super_admin', 'admin')
  )
);

-- 6. السماح للمستخدمين بتحديث ملفهم الشخصي فقط
CREATE POLICY "Users can update own profile" 
ON public.cms_users
FOR UPDATE
TO authenticated
USING (auth.uid() = id)
WITH CHECK (
  auth.uid() = id 
  AND role = (SELECT role FROM public.cms_users WHERE id = auth.uid())
);

-- 7. السماح لـ Super Admin فقط بحذف المستخدمين
CREATE POLICY "Super admin can delete cms_users" 
ON public.cms_users
FOR DELETE
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.cms_users
    WHERE id = auth.uid()
    AND role = 'super_admin'
  )
);

-- ==========================================
-- Database Functions
-- ==========================================

-- دالة لإنشاء سجل cms_users بعد تسجيل المستخدم
CREATE OR REPLACE FUNCTION public.handle_new_user_signup(
  user_email TEXT,
  user_name TEXT,
  user_role TEXT DEFAULT 'viewer'
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  new_user_id uuid;
BEGIN
  new_user_id := auth.uid();
  
  IF new_user_id IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;
  
  INSERT INTO public.cms_users (
    id, 
    email, 
    name, 
    role, 
    is_active, 
    created_at, 
    updated_at
  )
  VALUES (
    new_user_id,
    user_email,
    user_name,
    user_role::user_role,
    true,
    NOW(),
    NOW()
  )
  ON CONFLICT (id) DO NOTHING;
  
  RETURN new_user_id;
END;
$$;

-- دالة Admin لإنشاء مستخدمين (تُستدعى من التطبيق)
CREATE OR REPLACE FUNCTION public.admin_create_user_record(
  p_user_id uuid,
  p_email TEXT,
  p_name TEXT,
  p_role TEXT,
  p_is_active BOOLEAN DEFAULT true
)
RETURNS json
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  current_user_role user_role;
  result json;
BEGIN
  -- التحقق من صلاحيات المستخدم الحالي
  SELECT role INTO current_user_role
  FROM public.cms_users
  WHERE id = auth.uid();
  
  IF current_user_role NOT IN ('admin', 'super_admin') THEN
    RAISE EXCEPTION 'Insufficient permissions';
  END IF;
  
  -- إنشاء أو تحديث سجل المستخدم
  INSERT INTO public.cms_users (
    id, 
    email, 
    name, 
    role, 
    is_active, 
    created_at, 
    updated_at
  )
  VALUES (
    p_user_id,
    p_email,
    p_name,
    p_role::user_role,
    p_is_active,
    NOW(),
    NOW()
  )
  ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    name = EXCLUDED.name,
    role = EXCLUDED.role,
    is_active = EXCLUDED.is_active,
    updated_at = NOW()
  RETURNING to_json(cms_users.*) INTO result;
  
  RETURN result;
END;
$$;

-- ==========================================
-- Permissions
-- ==========================================

GRANT EXECUTE ON FUNCTION public.handle_new_user_signup TO authenticated;
GRANT EXECUTE ON FUNCTION public.admin_create_user_record TO authenticated;

-- ==========================================
-- Comments (للتوثيق)
-- ==========================================

COMMENT ON FUNCTION public.handle_new_user_signup IS 
  'يُستدعى بعد تسجيل مستخدم جديد لإنشاء سجل في cms_users';

COMMENT ON FUNCTION public.admin_create_user_record IS 
  'دالة Admin لإنشاء سجلات المستخدمين بعد التسجيل في Auth';

COMMENT ON TABLE public.cms_users IS 
  'جدول المستخدمين مع RLS policies للأمان';

-- ==========================================
-- انتهى! ✅
-- ==========================================
-- 
-- الخطوة التالية:
-- - سجل دخول إلى الموقع بحساب Admin
-- - اذهب إلى صفحة المستخدمين
-- - جرب إضافة مستخدم جديد
-- 
-- الحسابات التجريبية:
-- admin@sofcore.com / admin123
-- 
-- ==========================================