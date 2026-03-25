# 📝 دليل نظام المدونة الكامل - SOFCore Systems

## 📋 نظرة عامة

نظام المدونة في SOFCore Systems هو نظام متكامل 100% مع Supabase، يوفر:
- ✅ إدارة كاملة للمقالات والفئات من لوحة التحكم
- ✅ رفع الصور مباشرة إلى Supabase Storage
- ✅ دعم كامل للغتين (العربية والإنجليزية)
- ✅ SEO optimization لكل مقال
- ✅ نظام Tags متقدم
- ✅ معلومات الكاتب والصورة الشخصية
- ✅ حساب وقت القراءة تلقائياً
- ✅ **لا يعتمد على localStorage نهائياً**

---

## 🚀 الخطوات المطلوبة للتشغيل

### 1️⃣ تشغيل SQL Migration

1. افتح **Supabase Dashboard** → **SQL Editor**
2. انسخ محتوى ملف `/database/migrations/blog-system.sql`
3. الصق الكود واضغط **Run**
4. تأكد من ظهور رسالة نجاح

هذا سيقوم بـ:
- ✅ إنشاء جداول `blog_categories` و `blog_posts`
- ✅ إنشاء Indexes للأداء
- ✅ إعداد Row Level Security (RLS)
- ✅ إضافة بيانات تجريبية

### 2️⃣ إنشاء Supabase Storage Bucket

1. افتح **Supabase Dashboard** → **Storage**
2. اضغط **Create bucket**
3. اسم الـ Bucket: `blog-images`
4. اختر **Public bucket** ✅
5. اضغط **Create bucket**

### 3️⃣ إعداد Storage Policies

بعد إنشاء الـ bucket، قم بإعداد الصلاحيات:

```sql
-- Policy 1: السماح بالقراءة للجميع
CREATE POLICY "Public can view blog images"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'blog-images');

-- Policy 2: السماح للمستخدمين المصادق عليهم بالرفع
CREATE POLICY "Authenticated users can upload blog images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'blog-images');

-- Policy 3: السماح للمستخدمين المصادق عليهم بالحذف
CREATE POLICY "Authenticated users can delete blog images"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'blog-images');
```

### 4️⃣ اختبار النظام

1. سجل دخول إلى لوحة التحكم
2. اذهب إلى **Blog Posts**
3. جرب إنشاء مقال جديد
4. جرب رفع صورة
5. انشر المقال وشاهده في الموقع الرئيسي

---

## 📂 هيكل النظام

### Database Tables

#### `blog_categories`
```sql
- id (UUID)
- name_ar (TEXT)
- name_en (TEXT)
- slug (TEXT UNIQUE)
- sort_order (INTEGER)
- is_active (BOOLEAN)
- created_at (TIMESTAMPTZ)
- updated_at (TIMESTAMPTZ)
```

#### `blog_posts`
```sql
- id (UUID)
- category_id (UUID FK)
- title_ar (TEXT)
- title_en (TEXT)
- slug (TEXT UNIQUE)
- excerpt_ar (TEXT)
- excerpt_en (TEXT)
- content_ar (TEXT)
- content_en (TEXT)
- cover_image_url (TEXT)
- tags (TEXT[])
- author_name_ar (TEXT)
- author_name_en (TEXT)
- author_title_ar (TEXT)
- author_title_en (TEXT)
- author_avatar_url (TEXT)
- published_at (TIMESTAMPTZ)
- reading_time (INTEGER)
- status ('draft' | 'published')
- seo_title_ar (TEXT)
- seo_title_en (TEXT)
- seo_description_ar (TEXT)
- seo_description_en (TEXT)
- created_at (TIMESTAMPTZ)
- updated_at (TIMESTAMPTZ)
```

### Storage Structure

```
blog-images/
├── covers/           # صور غلاف المقالات
├── avatars/          # صور الكتّاب
└── uploads/          # رفوعات أخرى
```

---

## 🔧 API Reference

### Blog Categories API

```typescript
import { blogCategoriesApi } from './api/blogApi';

// Get all categories
const categories = await blogCategoriesApi.getAll();

// Get by ID
const category = await blogCategoriesApi.getById(id);

// Create
const newCategory = await blogCategoriesApi.create({
  nameAr: "التصميم",
  nameEn: "Design",
  slug: "design",
  sortOrder: 1,
  isActive: true
});

// Update
const updated = await blogCategoriesApi.update(id, { nameAr: "تصميم UI/UX" });

// Delete
await blogCategoriesApi.delete(id);
```

### Blog Posts API

```typescript
import { blogPostsApi } from './api/blogApi';

// Get all posts
const posts = await blogPostsApi.getAll();

// Get with filters
const publishedPosts = await blogPostsApi.getAll({ 
  status: 'published',
  categoryId: 'cat-id-123',
  search: 'react'
});

// Get by ID
const post = await blogPostsApi.getById(id);

// Get by slug
const post = await blogPostsApi.getBySlug('my-article-slug');

// Create
const newPost = await blogPostsApi.create({
  categoryId: "cat-id",
  titleAr: "عنوان المقال",
  titleEn: "Article Title",
  slug: "article-title",
  contentAr: "المحتوى...",
  contentEn: "Content...",
  status: "published"
});

// Update
const updated = await blogPostsApi.update(id, { 
  status: 'published' 
});

// Delete
await blogPostsApi.delete(id);
```

### Upload API

```typescript
import { uploadImage, deleteImage } from './api/uploadApi';

// Upload image
const imageUrl = await uploadImage(file, 'covers');

// Delete image
await deleteImage(imageUrl);

// Multiple uploads
import { uploadMultipleImages } from './api/uploadApi';
const urls = await uploadMultipleImages([file1, file2], 'uploads');
```

---

## 🎨 صفحات لوحة التحكم

### Blog Categories (`/admin/blog-categories`)
- عرض جميع الفئات
- إضافة/تعديل/حذف فئات
- ترتيب الفئات
- تفعيل/إلغاء تفعيل

### Blog Posts (`/admin/blog-posts`)
- عرض جميع المقالات
- فلترة حسب الفئة والحالة
- البحث في المقالات
- عرض عدد المقالات لكل فئة

### Blog Post Form (`/admin/blog-posts/new` أو `/edit/:id`)
- نموذج شامل لإنشاء/تعديل المقال
- رفع صورة الغلاف
- رفع صورة الكاتب
- محرر نصوص غني (يمكن تطويره لاحقاً)
- إدارة Tags
- معلومات SEO
- معاينة قبل النشر

---

## 🌐 صفحات الموقع الرئيسي

### Blog Page (`/blog`)
- عرض جميع المقالات المنشورة
- فلترة حسب الفئة
- البحث في المقالات
- Pagination
- Cards جذابة مع صور

### Blog Details (`/blog/:slug`)
- عرض المقال كاملاً
- معلومات الكاتب
- التصنيف والتاريخ
- وقت القراءة
- مقالات ذات صلة
- مشاركة عبر وسائل التواصل
- SEO Meta Tags ديناميكية
- Structured Data للمقالات

---

## 🔒 الأمان (Security)

### Row Level Security (RLS)

#### Blog Categories
- ✅ الجميع يمكنهم قراءة الفئات النشطة
- ✅ المستخدمون المصادق عليهم يمكنهم رؤية جميع الفئات
- ✅ المستخدمون المصادق عليهم يمكنهم إضافة/تعديل/حذف

#### Blog Posts
- ✅ الجميع يمكنهم قراءة المقالات المنشورة فقط
- ✅ المستخدمون المصادق عليهم يمكنهم رؤية جميع المقالات (drafts + published)
- ✅ المستخدمون المصادق عليهم يمكنهم إضافة/تعديل/حذف

### Storage Security
- ✅ القراءة: مسموحة للجميع (public bucket)
- ✅ الرفع: مسموحة للمستخدمين المصادق عليهم فقط
- ✅ الحذف: مسموحة للمستخدمين المصادق عليهم فقط

---

## ⚡ الأداء (Performance)

### Database Optimization
- ✅ Indexes على `slug`, `status`, `category_id`, `published_at`
- ✅ GIN Index على `tags` للبحث السريع
- ✅ Auto-update `updated_at` عبر Trigger

### Caching Strategy
- يمكن إضافة React Query لاحقاً للـ caching
- الصور محملة من CDN (Supabase Storage)

### Image Optimization
- ✅ التحقق من نوع الملف
- ✅ التحقق من حجم الملف (max 5MB)
- ✅ أسماء ملفات unique
- ✅ Cache-Control headers

---

## 🐛 معالجة الأخطاء

### Upload Errors
```typescript
// Bucket not found
"خطأ في الإعداد: لم يتم العثور على مساحة التخزين"

// Permission denied
"خطأ في الصلاحيات: لا توجد صلاحية للرفع"

// File too large
"حجم الصورة كبير جداً. الحد الأقصى 5 ميجابايت"

// Invalid file type
"نوع الملف غير مدعوم"
```

### Database Errors
```typescript
// Duplicate slug
"الرابط (Slug) مستخدم بالفعل"

// Missing required fields
"الرجاء إدخال جميع الحقول المطلوبة"

// Category has posts
"لا يمكن حذف هذه الفئة لأنها مرتبطة بمقالات موجودة"

// Post not found
"المقال غير موجود"
```

---

## ✅ الميزات المكتملة

- [x] إنشاء/تعديل/حذف فئات المدونة
- [x] إنشاء/تعديل/حذف مقالات المدونة
- [x] رفع الصور إلى Supabase Storage
- [x] دعم اللغتين (عربي/إنجليزي)
- [x] نظام Tags
- [x] معلومات الكاتب
- [x] حساب وقت القراءة تلقائياً
- [x] SEO Meta Tags
- [x] Structured Data
- [x] Slug-based URLs
- [x] فلترة وبحث
- [x] Row Level Security
- [x] Error Handling شامل
- [x] Loading States
- [x] Toast Notifications
- [x] Responsive Design

---

## 🎯 التحسينات المستقبلية (Optional)

- [ ] محرر نصوص WYSIWYG متقدم (مثل TinyMCE أو Quill)
- [ ] تحميل الصور عبر Drag & Drop
- [ ] معاينة المقال قبل النشر
- [ ] نظام تعليقات
- [ ] إحصائيات المقالات (views, likes)
- [ ] نظام نشر مجدول
- [ ] Multi-author support
- [ ] Image gallery داخل المقال
- [ ] نسخ تلقائي (Auto-save drafts)
- [ ] Version history
- [ ] Rich media embeds (YouTube, Twitter, etc.)
- [ ] Related posts algorithm محسّن
- [ ] Newsletter integration

---

## 📞 الدعم والمساعدة

إذا واجهت أي مشكلة:

1. **تحقق من SQL Migration**: تأكد من تشغيل الـ migration كاملاً
2. **تحقق من Storage Bucket**: تأكد من إنشاء `blog-images` bucket
3. **تحقق من Storage Policies**: تأكد من إعداد الصلاحيات
4. **افحص Console**: ابحث عن أخطاء في Browser Console
5. **افحص Supabase Logs**: ابحث عن أخطاء في Supabase Dashboard

---

## 🎉 تم بنجاح!

نظام المدونة الآن جاهز للاستخدام وmتصل بالكامل مع Supabase! 

- ✅ **لا localStorage**
- ✅ **إنتاج-ready**
- ✅ **آمن ومحسّن**
- ✅ **قابل للتوسع**

Happy blogging! 🚀
