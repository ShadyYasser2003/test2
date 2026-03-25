# ⚡ حل سريع لمشكلة RLS

## 🎯 الحل في 3 خطوات (دقيقة واحدة!)

### 1️⃣ افتح Supabase SQL Editor
```
Dashboard > SQL Editor > New query
```

### 2️⃣ انسخ هذا الكود والصقه:

```sql
-- Fix RLS Policies for Demo Mode
DROP POLICY IF EXISTS "Allow all operations on blog_categories" ON public.blog_categories;
DROP POLICY IF EXISTS "Allow all operations on blog_posts" ON public.blog_posts;

CREATE POLICY "Allow all operations on blog_categories"
    ON public.blog_categories FOR ALL TO public
    USING (true) WITH CHECK (true);

CREATE POLICY "Allow all operations on blog_posts"
    ON public.blog_posts FOR ALL TO public
    USING (true) WITH CHECK (true);

-- Fix Storage Policies
DROP POLICY IF EXISTS "Public read blog images" ON storage.objects;
DROP POLICY IF EXISTS "Public insert blog images" ON storage.objects;
DROP POLICY IF EXISTS "Public update blog images" ON storage.objects;
DROP POLICY IF EXISTS "Public delete blog images" ON storage.objects;

CREATE POLICY "Public read blog images"
    ON storage.objects FOR SELECT TO public
    USING (bucket_id = 'blog-images');

CREATE POLICY "Public insert blog images"
    ON storage.objects FOR INSERT TO public
    WITH CHECK (bucket_id = 'blog-images');

CREATE POLICY "Public update blog images"
    ON storage.objects FOR UPDATE TO public
    USING (bucket_id = 'blog-images')
    WITH CHECK (bucket_id = 'blog-images');

CREATE POLICY "Public delete blog images"
    ON storage.objects FOR DELETE TO public
    USING (bucket_id = 'blog-images');
```

### 3️⃣ اضغط Run
```
▶️ اضغط زر Run
```

## ✅ تم! الآن:
- ✅ يمكنك إنشاء مقالات
- ✅ يمكنك رفع صور
- ✅ كل شيء يعمل بدون أخطاء

---

## 📝 للمزيد من التفاصيل:
- [`/RLS_FIX_GUIDE.md`](/RLS_FIX_GUIDE.md) - دليل شامل
- [`/database/fix-rls-policies.sql`](/database/fix-rls-policies.sql) - الملف الكامل
