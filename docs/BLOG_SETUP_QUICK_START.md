# 🚀 تشغيل نظام المدونة - دليل سريع

## ⚡ الخطوات السريعة (5 دقائق فقط!)

### 1️⃣ تشغيل SQL Migration

```bash
# افتح Supabase Dashboard > SQL Editor
# انسخ محتوى هذا الملف:
/database/migrations/blog-system.sql

# والصقه واضغط "Run"
```

✅ **النتيجة**: سيتم إنشاء جداول `blog_categories` و `blog_posts` مع بيانات تجريبية

---

### 2️⃣ إنشاء Storage Bucket

**في Supabase Dashboard:**

1. اذهب إلى **Storage**
2. اضغط **New bucket**
3. اسم الـ Bucket: `blog-images`
4. فعّل **Public bucket** ✅
5. اضغط **Create**

✅ **النتيجة**: مساحة تخزين جاهزة لرفع صور المدونة

---

### 3️⃣ إعداد Storage Policies

**في Supabase Dashboard > Storage > blog-images > Policies:**

انسخ هذه الـ Policies:

```sql
-- السماح للجميع بمشاهدة الصور
CREATE POLICY "Public read blog images"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'blog-images');

-- السماح للمستخدمين المسجلين بالرفع
CREATE POLICY "Auth upload blog images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'blog-images');

-- السماح للمستخدمين المسجلين بالحذف
CREATE POLICY "Auth delete blog images"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'blog-images');
```

✅ **النتيجة**: صلاحيات آمنة لرفع وعرض الصور

---

### 4️⃣ اختبار النظام

1. سجل دخول إلى `/admin/login`
2. اذهب إلى **Blog Posts**
3. اضغط **إضافة مقال جديد**
4. املأ البيانات وارفع صورة
5. اضغط **حفظ**

✅ **النتيجة**: مقال جديد محفوظ في قاعدة البيانات!

---

## 🎯 التحقق من نجاح التثبيت

### ✅ Checklist

- [ ] جدول `blog_categories` موجود في Database
- [ ] جدول `blog_posts` موجود في Database
- [ ] Bucket `blog-images` موجود في Storage
- [ ] يمكنك رفع صورة بنجاح
- [ ] يمكنك إنشاء مقال جديد
- [ ] المقال يظهر في `/blog`

---

## 🐛 حل المشاكل الشائعة

### ❌ خطأ "Bucket not found"
**الحل:** أنشئ bucket باسم `blog-images` في Storage

### ❌ خطأ "Permission denied" عند الرفع
**الحل:** أضف Storage Policies (الخطوة 3)

### ❌ خطأ "relation does not exist"
**الحل:** شغّل SQL Migration (الخطوة 1)

### ❌ الصور لا تظهر
**الحل:** تأكد من أن Bucket **Public** ✅

---

## 📚 المزيد من التفاصيل

للحصول على دليل شامل، اقرأ:
- `/docs/BLOG_SYSTEM_GUIDE.md` - دليل كامل للنظام

---

## 🎉 تهانينا!

نظام المدونة الآن يعمل بشكل كامل مع Supabase! 🚀

**ما تم إنجازه:**
✅ قاعدة بيانات احترافية
✅ نظام رفع صور آمن
✅ لوحة تحكم متكاملة
✅ موقع عرض جميل
✅ **لا localStorage - فقط Supabase!**
