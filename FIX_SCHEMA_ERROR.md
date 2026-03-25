# 🔧 إصلاح خطأ Schema Cache

## ❌ الخطأ
```
Could not find the 'experience_years' column of 'job_applications' in the schema cache
```

---

## 🔍 السبب

هذا الخطأ يحدث عندما:
1. الجدول `job_applications` تم إنشاؤه بدون عمود `experience_years`
2. Schema cache في Supabase لم يتم تحديثه

---

## ✅ الحل (خطوة واحدة!)

### شغّل SQL Script المُحدث:

1. **افتح** Supabase Dashboard → SQL Editor
2. **انسخ** محتوى `/SETUP_CAREERS_DATABASE.sql` الجديد
3. **الصق** واضغط **Run**
4. ✅ **تم!**

السكريبت الجديد سيقوم بـ:
- ✅ إنشاء الجداول بالأعمدة الصحيحة
- ✅ إضافة الأعمدة الناقصة إلى الجداول الموجودة
- ✅ إنشاء Storage bucket والـ policies
- ✅ إضافة البيانات التجريبية

---

## 📊 ما تم تحديثه؟

تم إضافة كود ذكي يتحقق من وجود الأعمدة ويضيفها إذا كانت ناقصة:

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

  -- إضافة cover_letter إذا لم يكن موجوداً
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'job_applications' AND column_name = 'cover_letter'
  ) THEN
    ALTER TABLE job_applications ADD COLUMN cover_letter TEXT;
  END IF;

  -- ... وهكذا لكل الأعمدة الأخرى
END $$;
```

---

## 🧪 اختبر الآن

بعد تشغيل SQL script:

1. اذهب إلى `/join-us`
2. اضغط "قدم الآن" على وظيفة
3. املأ النموذج (بما فيها سنوات الخبرة)
4. ارفع CV
5. اضغط "إرسال الطلب"
6. ✅ **يجب أن يعمل!**

---

## 🔍 التحقق من الإصلاح

### في Supabase Dashboard:

1. **Table Editor → job_applications**
2. تأكد من وجود الأعمدة التالية:
   - ✅ `experience_years` (int4)
   - ✅ `cover_letter` (text)
   - ✅ `resume_url` (text)
   - ✅ `location` (text)
   - ✅ `linkedin` (text)
   - ✅ `portfolio` (text)

---

## ⚠️ إذا استمرت المشكلة

### الحل البديل 1: إعادة إنشاء الجدول

```sql
-- احذف الجدول القديم (حذف تحذيري: سيحذف جميع البيانات!)
DROP TABLE IF EXISTS job_applications CASCADE;

-- ثم شغّل السكريبت الكامل مرة أخرى
```

### الحل البديل 2: تحديث يدوي

```sql
-- أضف الأعمدة الناقصة يدوياً
ALTER TABLE job_applications ADD COLUMN IF NOT EXISTS experience_years INTEGER;
ALTER TABLE job_applications ADD COLUMN IF NOT EXISTS cover_letter TEXT;
ALTER TABLE job_applications ADD COLUMN IF NOT EXISTS resume_url TEXT;
ALTER TABLE job_applications ADD COLUMN IF NOT EXISTS location TEXT;
ALTER TABLE job_applications ADD COLUMN IF NOT EXISTS linkedin TEXT;
ALTER TABLE job_applications ADD COLUMN IF NOT EXISTS portfolio TEXT;
```

---

## 🎯 النتيجة

بعد تطبيق الإصلاح:

✅ جميع الأعمدة موجودة  
✅ Schema cache محدث  
✅ النموذج يعمل بشكل كامل  
✅ لا أخطاء عند الإرسال  

---

**تاريخ الإصلاح:** 4 مارس 2026  
**الحالة:** ✅ تم الحل
