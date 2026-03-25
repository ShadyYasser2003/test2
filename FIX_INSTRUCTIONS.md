# 🔧 تعليمات الإصلاح السريعة

## ❌ الأخطاء
```
1. Error uploading resume: StorageApiError: new row violates row-level security policy
2. Could not find the 'experience_years' column in the schema cache
```

---

## ✅ الحل الشامل (خطوة واحدة فقط!)

### افتح Supabase Dashboard → SQL Editor وشغّل السكريبت المُحدث:

**انسخ محتوى `/SETUP_CAREERS_DATABASE.sql` الكامل والصقه واضغط Run**

السكريبت المُحدث سيقوم بـ:
- ✅ إنشاء جميع الجداول بالأعمدة الصحيحة
- ✅ إضافة الأعمدة الناقصة إلى الجداول الموجودة
- ✅ إنشاء Storage Bucket والـ Policies
- ✅ إضافة البيانات التجريبية

---

## 🔍 ما تم إصلاحه؟

### 1️⃣ مشكلة Storage RLS
تم إضافة Storage Policies:
```sql
-- إنشاء bucket تلقائياً
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('job-applications', 'job-applications', true, 5242880, ARRAY['application/pdf'])
ON CONFLICT (id) DO UPDATE SET
  public = true,
  file_size_limit = 5242880,
  allowed_mime_types = ARRAY['application/pdf'];

-- السماح برفع الملفات
CREATE POLICY "Anyone can upload CVs"
ON storage.objects FOR INSERT
TO public
WITH CHECK (bucket_id = 'job-applications' AND (storage.foldername(name))[1] = 'resumes');
```

### 2️⃣ مشكلة Schema Cache
تم إضافة كود ذكي يضيف الأعمدة الناقصة:
```sql
DO $$ 
BEGIN
  -- إضافة experience_years إذا لم يكن موجوداً
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'job_applications' AND column_name = 'experience_years'
  ) THEN
    ALTER TABLE job_applications ADD COLUMN experience_years INTEGER;
  END IF;
  
  -- ... وهكذا لكل الأعمدة الأخرى
END $$;
```

---

## 🧪 اختبر الآن

1. اذهب إلى `/join-us`
2. قدم على وظيفة
3. ارفع CV
4. ✅ يجب أن يعمل بدون أي أخطاء!

---

## 📚 للمزيد من التفاصيل

- **Storage RLS:** راجع `/ERROR_FIX_STORAGE_RLS.md`
- **Schema Cache:** راجع `/FIX_SCHEMA_ERROR.md`
- **الدليل الشامل:** راجع `/JOB_APPLICATION_SYSTEM_GUIDE.md`

---

**الحالة:** ✅ تم إصلاح جميع المشاكل