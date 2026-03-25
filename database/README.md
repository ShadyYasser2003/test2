# 🗄️ Database Setup - SOFCore Systems Blog

## 📂 الملفات

### 1. `migrations/blog-system.sql`
**الوصف**: SQL Migration كامل لإنشاء جداول المدونة

**المحتوى**:
- ✅ جدول `blog_categories` (فئات المدونة)
- ✅ جدول `blog_posts` (مقالات المدونة)
- ✅ Indexes للأداء
- ✅ Row Level Security (RLS) Policies
- ✅ Triggers للـ updated_at
- ✅ بيانات تجريبية (5 فئات + 2 مقال)

**كيفية الاستخدام**:
1. افتح **Supabase Dashboard**
2. اذهب إلى **SQL Editor**
3. انسخ محتوى الملف
4. الصق والصق **Run**
5. تأكد من رسالة النجاح

---

### 2. `storage-policies.sql`
**الوصف**: Storage Policies لـ bucket الصور

**المحتوى**:
- ✅ Public read policy (الجميع يمكنهم المشاهدة)
- ✅ Authenticated upload policy (المصادق عليهم يمكنهم الرفع)
- ✅ Authenticated delete policy (المصادق عليهم يمكنهم الحذف)
- ✅ شرح تفصيلي وأمثلة

**كيفية الاستخدام**:
1. أنشئ bucket باسم `blog-images` أولاً
2. اذهب إلى **Storage** > `blog-images` > **Policies**
3. انسخ والصق الـ policies
4. اضغط **Save**

---

## 🚀 خطوات التثبيت السريعة

### الخطوة 1: تشغيل Migration
```bash
# في Supabase SQL Editor
# انسخ والصق محتوى: migrations/blog-system.sql
```

**النتيجة المتوقعة**:
```
✅ Table "blog_categories" created
✅ Table "blog_posts" created
✅ 7 indexes created
✅ 6 policies created
✅ 2 triggers created
✅ 5 categories inserted
✅ 2 sample posts inserted
```

---

### الخطوة 2: إنشاء Storage Bucket

**في Supabase Dashboard > Storage:**
1. Click **New bucket**
2. Name: `blog-images`
3. Public bucket: **Yes** ✅
4. Click **Create bucket**

---

### الخطوة 3: تطبيق Storage Policies

```bash
# في Supabase SQL Editor أو Storage Policies UI
# انسخ والصق محتوى: storage-policies.sql
```

**النتيجة المتوقعة**:
```
✅ Public read policy created
✅ Authenticated upload policy created
✅ Authenticated delete policy created
```

---

## ✅ التحقق من التثبيت

### تحقق من الجداول

```sql
-- في SQL Editor
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
  AND table_name LIKE 'blog_%';
```

**النتيجة المتوقعة**:
```
blog_categories
blog_posts
```

---

### تحقق من البيانات التجريبية

```sql
-- تحقق من الفئات
SELECT name_ar, name_en, slug 
FROM blog_categories 
ORDER BY sort_order;

-- تحقق من المقالات
SELECT title_ar, title_en, status 
FROM blog_posts;
```

**النتيجة المتوقعة**:
- 5 فئات
- 2 مقال منشور

---

### تحقق من Storage Bucket

1. اذهب إلى **Storage**
2. يجب أن ترى bucket باسم `blog-images`
3. Public badge ✅

---

### تحقق من Policies

```sql
-- تحقق من RLS Policies
SELECT schemaname, tablename, policyname 
FROM pg_policies 
WHERE tablename IN ('blog_categories', 'blog_posts');
```

**النتيجة المتوقعة**:
- 6 policies (3 لكل جدول)

---

## 📊 هيكل الجداول

### blog_categories
```sql
id                UUID PRIMARY KEY
name_ar           TEXT NOT NULL
name_en           TEXT NOT NULL
slug              TEXT UNIQUE NOT NULL
sort_order        INTEGER
is_active         BOOLEAN
created_at        TIMESTAMPTZ
updated_at        TIMESTAMPTZ
```

### blog_posts
```sql
id                    UUID PRIMARY KEY
category_id           UUID FOREIGN KEY
title_ar              TEXT NOT NULL
title_en              TEXT NOT NULL
slug                  TEXT UNIQUE NOT NULL
excerpt_ar            TEXT
excerpt_en            TEXT
content_ar            TEXT NOT NULL
content_en            TEXT NOT NULL
cover_image_url       TEXT
tags                  TEXT[]
author_name_ar        TEXT
author_name_en        TEXT
author_title_ar       TEXT
author_title_en       TEXT
author_avatar_url     TEXT
published_at          TIMESTAMPTZ
reading_time          INTEGER
status                TEXT (draft/published)
seo_title_ar          TEXT
seo_title_en          TEXT
seo_description_ar    TEXT
seo_description_en    TEXT
created_at            TIMESTAMPTZ
updated_at            TIMESTAMPTZ
```

---

## 🔒 الأمان (Security)

### Row Level Security (RLS)

**blog_categories**:
- ✅ Public: قراءة الفئات النشطة فقط
- ✅ Authenticated: قراءة جميع الفئات
- ✅ Authenticated: إضافة/تعديل/حذف

**blog_posts**:
- ✅ Public: قراءة المقالات المنشورة فقط
- ✅ Authenticated: قراءة جميع المقالات
- ✅ Authenticated: إضافة/تعديل/حذف

**blog-images storage**:
- ✅ Public: مشاهدة جميع الصور
- ✅ Authenticated: رفع صور جديدة
- ✅ Authenticated: حذف الصور

---

## 🐛 حل المشاكل الشائعة

### ❌ خطأ: "relation already exists"
**السبب**: الجداول موجودة مسبقاً

**الحل**: 
```sql
-- احذف الجداول القديمة أولاً (احذر: سيحذف البيانات!)
DROP TABLE IF EXISTS blog_posts CASCADE;
DROP TABLE IF EXISTS blog_categories CASCADE;

-- ثم شغل Migration من جديد
```

---

### ❌ خطأ: "Bucket not found" عند رفع صورة
**السبب**: bucket غير موجود

**الحل**:
1. اذهب إلى Storage
2. أنشئ bucket باسم `blog-images`
3. فعّل Public bucket

---

### ❌ خطأ: "new row violates row-level security policy"
**السبب**: RLS Policies غير مفعلة أو خاطئة

**الحل**:
```sql
-- تحقق من Policies
SELECT * FROM pg_policies 
WHERE tablename = 'blog_posts';

-- إذا كانت مفقودة، شغل Migration من جديد
```

---

### ❌ خطأ: "permission denied for storage"
**السبب**: Storage Policies غير موجودة

**الحل**:
1. شغل `storage-policies.sql`
2. أو أضف Policies من Dashboard UI

---

## 📈 الأداء (Performance)

### Indexes المطبقة

```sql
-- Blog Categories
idx_blog_categories_slug     (slug)
idx_blog_categories_active   (is_active)
idx_blog_categories_sort     (sort_order)

-- Blog Posts
idx_blog_posts_slug          (slug)
idx_blog_posts_status        (status)
idx_blog_posts_category      (category_id)
idx_blog_posts_published     (published_at DESC)
idx_blog_posts_tags          (tags) GIN
```

**الفائدة**:
- ⚡ بحث سريع بالـ slug
- ⚡ فلترة سريعة بالحالة
- ⚡ فلترة سريعة بالفئة
- ⚡ ترتيب سريع بالتا��يخ
- ⚡ بحث سريع في Tags

---

## 🔄 الصيانة

### تحديث البيانات

```sql
-- تحديث فئة
UPDATE blog_categories 
SET name_ar = 'اسم جديد' 
WHERE slug = 'category-slug';

-- تحديث مقال
UPDATE blog_posts 
SET status = 'published' 
WHERE id = 'post-id';
```

**ملاحظة**: `updated_at` يتم تحديثه تلقائياً!

---

### حذف البيانات

```sql
-- حذف مقال
DELETE FROM blog_posts WHERE id = 'post-id';

-- حذف فئة (فقط إذا لم تكن مرتبطة بمقالات)
DELETE FROM blog_categories WHERE id = 'category-id';
```

---

### النسخ الاحتياطي

**من Supabase Dashboard**:
1. اذهب إلى **Database** > **Backups**
2. اضغط **Create backup**
3. انتظر اكتمال النسخ

**عبر SQL**:
```sql
-- تصدير البيانات
COPY (SELECT * FROM blog_posts) TO '/path/backup.csv' CSV HEADER;
```

---

## 📞 الدعم

إذا واجهت مشاكل:
1. راجع `/docs/BLOG_SETUP_QUICK_START.md`
2. راجع `/docs/BLOG_SYSTEM_GUIDE.md`
3. افحص Supabase Dashboard Logs
4. افحص Browser Console للأخطاء

---

## ✅ Checklist النهائي

قبل البدء باستخدام النظام:

- [ ] تشغيل `migrations/blog-system.sql`
- [ ] إنشاء bucket `blog-images`
- [ ] تطبيق `storage-policies.sql`
- [ ] التحقق من وجود الجداول
- [ ] التحقق من وجود البيانات التجريبية
- [ ] التحقق من RLS Policies
- [ ] التحقق من Storage Policies
- [ ] اختبار رفع صورة
- [ ] اختبار إنشاء مقال

---

**تم بنجاح! قاعدة البيانات جاهزة 🎉**
