# دليل Supabase Migrations

هذا المجلد يحتوي على جميع migrations لقاعدة البيانات الخاصة بـ SOFCore Systems CMS.

## 📁 الملفات

### 1. `001_initial_schema.sql`
- إنشاء الجداول الأساسية
- إنشاء الـ indexes
- إضافة بيانات افتراضية

### 2. `002_cms_pages_content.sql`
- محتوى صفحات CMS

### 3. `003_fix_rls_policies.sql`
- إصلاح سياسات Row Level Security

### 4. `004_add_project_details_fields.sql`
- إضافة حقول تفصيلية للمشاريع

### 5. `005_careers_schema.sql`
- schema للوظائف والتقديمات

### 6. `006_fix_auth_system.sql` ⭐ **مهم**
- إصلاح نظام المصادقة ليعمل مع Supabase Auth
- إزالة الاعتماد على password_hash
- إضافة user_id للربط مع auth.users
- إضافة triggers لإنشاء المستخدمين تلقائياً

## 🚀 كيفية تشغيل Migrations

### الطريقة 1: من Supabase Dashboard (موصى به)

1. اذهب إلى [Supabase Dashboard](https://app.supabase.com)
2. افتح مشروعك
3. اذهب إلى **SQL Editor**
4. شغّل كل ملف بالترتيب (من 001 إلى 006)
5. تأكد من عدم وجود أخطاء

### الطريقة 2: باستخدام Supabase CLI

```bash
# تثبيت Supabase CLI
npm install -g supabase

# تسجيل الدخول
supabase login

# ربط المشروع
supabase link --project-ref your-project-ref

# تشغيل الـ migrations
supabase db push
```

## ⚠️ ملاحظات مهمة

### قبل تشغيل Migrations:

1. **احتفظ بنسخة احتياطية**
   - إذا كان لديك بيانات موجودة، احتفظ بنسخة احتياطية
   - في Supabase Dashboard: Database > Backups

2. **التأكد من الصلاحيات**
   - تأكد من أن لديك صلاحيات Super Admin
   - بعض migrations تحتاج صلاحيات عالية

3. **الترتيب مهم**
   - يجب تشغيل الملفات بالترتيب
   - كل migration يعتمد على السابق

### بعد تشغيل Migration 006:

- ✅ سيتم إصلاح مشكلة password column
- ✅ سيتم إضافة user_id للربط مع Supabase Auth
- ✅ سيتم إضافة الحسابات التجريبية
- ✅ سيتم إنشاء triggers للمستخدمين الجدد

## 🔧 حل المشاكل

### مشكلة: "password column not found"

**السبب**: النظام يحاول الوصول لعمود password غير موجود.

**الحل**:
1. شغّل `006_fix_auth_system.sql`
2. تأكد من تحديث `AuthContext.tsx` (تم بالفعل)
3. أعد تشغيل التطبيق

### مشكلة: "permission denied for table cms_users"

**السبب**: سياسات RLS صارمة جداً.

**الحل**:
1. في Supabase Dashboard، اذهب إلى Authentication > Policies
2. تحقق من policies جدول cms_users
3. تأكد من أن policy "Admins can read all users" موجودة

### مشكلة: "function handle_new_user does not exist"

**السبب**: لم يتم تشغيل `006_fix_auth_system.sql` بشكل صحيح.

**الحل**:
1. احذف الـ function والـ trigger القديمة:
   ```sql
   DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
   DROP FUNCTION IF EXISTS public.handle_new_user();
   ```
2. شغّل `006_fix_auth_system.sql` مرة أخرى

## 📚 المزيد من المعلومات

- راجع `/docs/AUTH_SETUP.md` لمعلومات كاملة عن نظام المصادقة
- راجع [Supabase Docs](https://supabase.com/docs) للمزيد عن Migrations

## 🆘 الدعم

إذا واجهت أي مشاكل:

1. تحقق من console المتصفح للأخطاء
2. تحقق من Supabase logs في Dashboard
3. راجع ملف `/docs/AUTH_SETUP.md`
4. تحقق من أن `.env.local` يحتوي على Keys الصحيحة

---

**ملاحظة**: النظام حالياً يعمل بالحسابات التجريبية المحلية بدون الحاجة لـ Supabase. الـ migrations مطلوبة فقط عند الانتقال للإنتاج.
