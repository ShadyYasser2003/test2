# خطوات سريعة - تشغيل السكربت في Supabase

## الخطأ: "must be owner of relation users"
هذا الخطأ يحدث لأن السكربت القديم كان يحاول إنشاء Trigger على جدول `auth.users` وهو جدول محمي.

## الحل: استخدام السكربت المحدث

### الخطوة 1: افتح لوحة تحكم Supabase
```
https://app.supabase.com
```

### الخطوة 2: اذهب إلى SQL Editor
1. اختر مشروعك
2. من القائمة الجانبية: **SQL Editor**
3. انقر على **New query**

### الخطوة 3: نسخ ولصق السكربت المحدث

انسخ المحتوى التالي والصقه في SQL Editor:

```sql
-- Migration: User Management System
-- Description: Setup for user management with proper RLS policies
-- Date: 2024-03-07

-- Enable RLS on cms_users if not already enabled
ALTER TABLE public.cms_users ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Users can view all cms_users" ON public.cms_users;
DROP POLICY IF EXISTS "Admin can insert cms_users" ON public.cms_users;
DROP POLICY IF EXISTS "Admin can update cms_users" ON public.cms_users;
DROP POLICY IF EXISTS "Super admin can delete cms_users" ON public.cms_users;
DROP POLICY IF EXISTS "Service role can manage users" ON public.cms_users;

-- Policy 1: Allow authenticated users to view all cms_users
CREATE POLICY "Users can view all cms_users" 
ON public.cms_users
FOR SELECT
TO authenticated
USING (true);

-- Policy 2: Allow service role and new signups to insert
CREATE POLICY "Service role can manage users" 
ON public.cms_users
FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

-- Policy 3: Allow users to insert their own record (for signup)
CREATE POLICY "Users can insert own record" 
ON public.cms_users
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = id);

-- Policy 4: Allow super_admin and admin to insert users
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

-- Policy 5: Allow super_admin and admin to update users (excluding password)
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

-- Policy 6: Allow users to update their own profile
CREATE POLICY "Users can update own profile" 
ON public.cms_users
FOR UPDATE
TO authenticated
USING (auth.uid() = id)
WITH CHECK (auth.uid() = id AND role = (SELECT role FROM public.cms_users WHERE id = auth.uid()));

-- Policy 7: Only super_admin can delete users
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

-- Create a function to handle user signup and auto-create cms_users record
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
  -- Get the current authenticated user's ID
  new_user_id := auth.uid();
  
  IF new_user_id IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;
  
  -- Insert into cms_users
  INSERT INTO public.cms_users (id, email, name, role, is_active, created_at, updated_at)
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

-- Grant execute permission on the function
GRANT EXECUTE ON FUNCTION public.handle_new_user_signup TO authenticated;

-- Create admin function to create users (to be called after auth.signUp)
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
  -- Check if the current user is admin or super_admin
  SELECT role INTO current_user_role
  FROM public.cms_users
  WHERE id = auth.uid();
  
  IF current_user_role NOT IN ('admin', 'super_admin') THEN
    RAISE EXCEPTION 'Insufficient permissions';
  END IF;
  
  -- Insert the new user record
  INSERT INTO public.cms_users (id, email, name, role, is_active, created_at, updated_at)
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

-- Grant execute permission
GRANT EXECUTE ON FUNCTION public.admin_create_user_record TO authenticated;

-- Add helpful comments
COMMENT ON FUNCTION public.handle_new_user_signup IS 'Called after user signup to create cms_users record';
COMMENT ON FUNCTION public.admin_create_user_record IS 'Admin function to create user records after auth signup';
COMMENT ON TABLE public.cms_users IS 'User management table with RLS policies for secure access';
```

### الخطوة 4: تشغيل السكربت
انقر على زر **Run** أو اضغط `Ctrl+Enter`

### الخطوة 5: التحقق من النجاح
يجب أن تظهر رسالة: **Success. No rows returned**

## ماذا تم إصلاحه؟

✅ **إزالة Trigger على auth.users** - لم نعد نحاول الوصول إلى جدول Auth المحمي  
✅ **إضافة RLS Policies** - سياسات أمان على مستوى الصف  
✅ **إنشاء Functions آمنة** - دوال يمكن استدعاؤها من التطبيق  
✅ **دعم كامل لإدارة المستخدمين** - إضافة، تعديل، حذف  

## اختبار النظام

### 1. سجل دخول إلى لوحة التحكم
```
البريد: admin@sofcore.com
كلمة المرور: admin123
```

### 2. اذهب إلى صفحة المستخدمين
```
/admin/users
```

### 3. جرب إضافة مستخدم جديد
- انقر على "إضافة مستخدم"
- املأ البيانات
- احفظ

## إذا واجهت مشكلة

### المشكلة: "function admin_create_user_record does not exist"
**الحل:** تأكد من تشغيل السكربت كاملاً

### المشكلة: "Insufficient permissions"
**الحل:** تأكد من تسجيل الدخول كـ Super Admin أو Admin

### المشكلة: "Policy already exists"
**الحل:** السكربت يحتوي على `DROP POLICY IF EXISTS` - قم بتشغيله مرة أخرى

## ملاحظة مهمة

📌 هذا السكربت **لا يحتاج** إلى صلاحيات خاصة لأنه يعمل على جدول `public.cms_users` فقط  
📌 لا يحاول الوصول إلى جدول `auth.users` المحمي  
📌 يستخدم Supabase Auth API من خلال التطبيق  

## نجح التشغيل؟

بعد تشغيل السكربت بنجاح:
1. ارجع إلى لوحة التحكم
2. اذهب إلى صفحة المستخدمين
3. جرب إضافة مستخدم جديد
4. يجب أن يعمل بدون أي مشاكل! ✅

---

**للمزيد من التفاصيل:** راجع `/docs/USER_MANAGEMENT_SETUP.md`
