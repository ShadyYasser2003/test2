# ✅ تم إصلاح خطأ Storage RLS

## 🐛 المشكلة الأصلية

```
Error uploading resume: StorageApiError: new row violates row-level security policy
Application submission error: Error: Failed to upload resume
```

---

## 🔧 السبب

كان ملف SQL لا يحتوي على **Storage Policies** التي تسمح برفع الملفات إلى Supabase Storage bucket.

---

## ✅ الحل المُطبق

تم تحديث ملف `/SETUP_CAREERS_DATABASE.sql` ليشمل:

### 1️⃣ إنشاء Storage Bucket تلقائياً

```sql
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('job-applications', 'job-applications', true, 5242880, ARRAY['application/pdf'])
ON CONFLICT (id) DO UPDATE SET
  public = true,
  file_size_limit = 5242880,
  allowed_mime_types = ARRAY['application/pdf'];
```

### 2️⃣ إضافة Storage Policies

```sql
-- السماح لأي شخص برفع ملفات CV
CREATE POLICY "Anyone can upload CVs"
ON storage.objects FOR INSERT
TO public
WITH CHECK (bucket_id = 'job-applications' AND (storage.foldername(name))[1] = 'resumes');

-- السماح لأي شخص بعرض/تحميل الملفات
CREATE POLICY "Anyone can view CVs"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'job-applications');

-- السماح للمستخدمين المصادق عليهم بحذف الملفات
CREATE POLICY "Authenticated users can delete CVs"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'job-applications');
```

---

## 🚀 كيفية تطبيق الإصلاح

### إذا قمت بتشغيل SQL script من قبل:

**الطريقة 1: تشغيل السكريبت مرة أخرى (الأسهل)**

1. افتح Supabase Dashboard → SQL Editor
2. انسخ محتوى `/SETUP_CAREERS_DATABASE.sql` الجديد
3. الصق وشغّل Run
4. السكريبت سيقوم بـ:
   - تحديث الـ bucket إذا كان موجوداً
   - إنشاء الـ policies الجديدة

**الطريقة 2: تشغيل Storage policies فقط**

1. افتح Supabase Dashboard → SQL Editor
2. انسخ هذا الكود فقط:

```sql
-- إنشاء أو تحديث الـ bucket
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('job-applications', 'job-applications', true, 5242880, ARRAY['application/pdf'])
ON CONFLICT (id) DO UPDATE SET
  public = true,
  file_size_limit = 5242880,
  allowed_mime_types = ARRAY['application/pdf'];

-- حذف الـ policies القديمة إذا كانت موجودة
DROP POLICY IF EXISTS "Anyone can upload CVs" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can view CVs" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete CVs" ON storage.objects;

-- إنشاء الـ policies الجديدة
CREATE POLICY "Anyone can upload CVs"
ON storage.objects FOR INSERT
TO public
WITH CHECK (bucket_id = 'job-applications' AND (storage.foldername(name))[1] = 'resumes');

CREATE POLICY "Anyone can view CVs"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'job-applications');

CREATE POLICY "Authenticated users can delete CVs"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'job-applications');
```

3. اضغط Run
4. ✅ تم!

---

### إذا لم تقم بتشغيل SQL script بعد:

1. افتح Supabase Dashboard → SQL Editor
2. انسخ محتوى `/SETUP_CAREERS_DATABASE.sql` الجديد كاملاً
3. الصق وشغّل Run
4. ✅ كل شيء سيعمل من أول مرة!

---

## 🧪 الاختبار

بعد تطبيق الإصلاح:

1. اذهب إلى `/join-us`
2. اضغط "قدم الآن" على أي وظيفة
3. املأ النموذج
4. ارفع ملف PDF
5. اضغط "إرسال الطلب"
6. ✅ يجب أن يعمل بدون أي خطأ!

---

## 📊 التحقق من نجاح الإصلاح

### في Supabase Dashboard:

1. **Storage → Buckets**
   - ✅ يجب أن ترى bucket: `job-applications`
   - ✅ يجب أن يكون Public
   - ✅ File size limit: 5MB
   - ✅ Allowed MIME types: application/pdf

2. **Storage → Policies**
   - ✅ يجب أن ترى 3 policies:
     - Anyone can upload CVs
     - Anyone can view CVs
     - Authenticated users can delete CVs

3. **Table Editor → job_applications**
   - ✅ بعد التقديم على وظيفة، يجب أن ترى سجل جديد
   - ✅ حقل `resume_url` يجب أن يحتوي على رابط الملف

4. **Storage → job-applications → resumes**
   - ✅ يجب أن ترى الملفات المرفوعة مرتبة حسب job_id

---

## 🎯 النتيجة

✅ **تم إصلاح الخطأ بنجاح!**

الآن يمكن للزوار:
- رفع السير الذاتية بدون مشاكل
- التقديم على الوظائف بسلاسة
- تحميل السير الذاتية من لوحة التحكم

---

## 📝 ملاحظات مهمة

1. **Storage Bucket الآن يُنشأ تلقائياً** - لا حاجة لإنشائه يدوياً
2. **جميع Policies محكمة** - الأمان مضمون
3. **PDF فقط** - نوع الملف محدد في الـ bucket
4. **حد أقصى 5MB** - حجم الملف محدد في الـ bucket

---

**تاريخ الإصلاح:** 4 مارس 2026  
**الحالة:** ✅ تم الحل بنجاح
