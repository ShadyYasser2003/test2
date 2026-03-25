# دليل إعداد المصادقة - SOFCore Systems CMS

## الوضع الحالي: الحسابات التجريبية (Demo Mode)

النظام حالياً يعمل بحسابات تجريبية محلية بدون الحاجة لـ Supabase:

### الحسابات التجريبية المتاحة:

1. **Super Admin (المدير الأعلى)**
   - Email: `superadmin@sofcore.com`
   - Password: `super123`
   - الصلاحيات: وصول كامل لجميع أقسام النظام

2. **Admin (مدير النظام)**
   - Email: `admin@sofcore.com`
   - Password: `admin123`
   - الصلاحيات: إدارة المحتوى والمستخدمين

3. **Editor (محرر المحتوى)**
   - Email: `editor@sofcore.com`
   - Password: `editor123`
   - الصلاحيات: تحرير المحتوى فقط

4. **Viewer (مشاهد)**
   - Email: `viewer@sofcore.com`
   - Password: `viewer123`
   - الصلاحيات: عرض المحتوى فقط

---

## إعداد Supabase Auth (للإنتاج)

### الخطوة 1: إنشاء مشروع Supabase

1. اذهب إلى [Supabase Dashboard](https://app.supabase.com)
2. أنشئ مشروع جديد
3. احصل على API Keys من Settings > API

### الخطوة 2: تحديث ملف البيئة

أنشئ ملف `.env.local` في جذر المشروع:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### الخطوة 3: تشغيل الـ Migrations

في Supabase Dashboard:
1. اذهب إلى SQL Editor
2. شغّل الملفات في `/supabase/migrations` بالترتيب:
   - `001_initial_schema.sql`
   - `002_cms_pages_content.sql`
   - `003_fix_rls_policies.sql`
   - `004_add_project_details_fields.sql`
   - `005_careers_schema.sql`
   - `006_fix_auth_system.sql` ← **مهم: يصلح نظام المصادقة**

### الخطوة 4: إنشاء مستخدمين في Supabase

#### طريقة 1: من Dashboard
1. اذهب إلى Authentication > Users
2. اضغط "Add User"
3. أدخل البيانات:
   - Email: البريد الإلكتروني
   - Password: كلمة المرور
   - User Metadata (اختياري):
     ```json
     {
       "name": "اسم المستخدم",
       "role": "admin"
     }
     ```

#### طريقة 2: باستخدام SQL
```sql
-- إنشاء مستخدم super admin
INSERT INTO auth.users (
  instance_id,
  id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  raw_user_meta_data,
  created_at,
  updated_at
)
VALUES (
  '00000000-0000-0000-0000-000000000000',
  gen_random_uuid(),
  'authenticated',
  'authenticated',
  'admin@sofcoresystems.com',
  crypt('YourSecurePassword123', gen_salt('bf')),
  NOW(),
  '{"name": "مدير النظام", "role": "super_admin"}'::jsonb,
  NOW(),
  NOW()
);
```

**ملاحظة**: سيتم تلقائياً إنشاء سجل في `cms_users` بفضل الـ trigger.

### الخطوة 5: تمكين Email Confirmation (اختياري)

في Settings > Authentication:
- **Disable** "Enable email confirmations" للتطوير
- **Enable** للإنتاج مع إعداد Email Templates

---

## بنية النظام

### الجداول

#### `auth.users` (جدول Supabase الافتراضي)
- يحتوي على بيانات المصادقة الأساسية
- **لا يحتوي على password بشكل مباشر** (مُشفّر)

#### `cms_users` (جدول مخصص)
- `user_id`: يربط بـ `auth.users(id)`
- `email`: البريد الإلكتروني
- `name`: الاسم
- `role`: الدور (super_admin, admin, editor, viewer)
- `is_active`: حالة التفعيل
- `password_hash`: **محذوف/ملغي** - لا يُستخدم مع Supabase Auth

### تدفق المصادقة

1. المستخدم يدخل email وpassword
2. النظام يتحقق أولاً من DEMO_USERS المحلية
3. إذا لم يُعثر عليه، يحاول `supabase.auth.signInWithPassword()`
4. عند النجاح، يُجلب بيانات المستخدم من `cms_users` باستخدام `user_id`

---

## الصلاحيات (Permissions)

كل دور له صلاحيات محددة:

### Super Admin
- ✅ جميع الصلاحيات

### Admin
- ✅ إدارة المستخدمين (بدون super_admin)
- ✅ إدارة المحتوى
- ✅ إدارة المشاريع والفئات
- ✅ الإعدادات العامة

### Editor
- ✅ تحرير المحتوى
- ✅ إدارة المشاريع والفئات
- ❌ إدارة المستخدمين
- ❌ الإعدادات الحرجة

### Viewer
- ✅ عرض المحتوى فقط
- ❌ لا يمكن التعديل

---

## الأمان (Security)

### Row Level Security (RLS)

جميع الجداول محمية بـ RLS:

```sql
-- مثال: المستخدمون يمكنهم قراءة بياناتهم فقط
CREATE POLICY "Users can read their own data" ON cms_users
  FOR SELECT
  USING (user_id = auth.uid());
```

### أفضل الممارسات

1. **لا تخزن passwords في cms_users**
   - استخدم Supabase Auth دائماً
   - password_hash موجود للتوافق مع الإصدارات القديمة فقط

2. **استخدم Environment Variables**
   - لا تكتب API Keys في الكود
   - استخدم `.env.local`

3. **فعّل Email Confirmation في الإنتاج**
   - يمنع إنشاء حسابات وهمية

4. **استخدم HTTPS في الإنتاج**
   - لا تستخدم HTTP للمصادقة

---

## استكشاف الأخطاء

### خطأ: "Could not find the 'password' column"

**السبب**: النظام يحاول قراءة عمود `password` غير موجود.

**الحل**: 
- ✅ تم الإصلاح في `006_fix_auth_system.sql`
- ✅ تم تعديل `AuthContext.tsx` لعدم الاستعلام عن password

### خطأ: "Invalid login credentials"

**الحلول**:
1. تأكد من أنك تستخدم الحسابات التجريبية الصحيحة
2. إذا كنت تستخدم Supabase، تأكد من:
   - المستخدم موجود في `auth.users`
   - Email confirmed (أو معطّل Email confirmation)
   - السجل موجود في `cms_users` ومربوط بـ `user_id`

### خطأ: "Supabase not connected"

**الحلول**:
1. تأكد من `.env.local` موجود ويحتوي على Keys صحيحة
2. أعد تشغيل السيرفر بعد تعديل `.env`
3. النظام سيستخدم الحسابات التجريبية تلقائياً

---

## ملاحظات مهمة

### للتطوير (Development)
- استخدم الحسابات التجريبية بدون Supabase
- النظام يعمل بالكامل offline

### للإنتاج (Production)
- يجب ربط Supabase
- يجب تشغيل جميع الـ migrations
- يجب تفعيل Email confirmation
- يجب استخدام passwords قوية

---

## تواصل

للمزيد من المساعدة:
- راجع `/src/app/context/AuthContext.tsx`
- راجع `/supabase/migrations/006_fix_auth_system.sql`
- افحص console في المتصفح للأخطاء
