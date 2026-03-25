# 🚀 دليل إعداد Supabase الكامل - SOFCore Systems

## 📋 نظرة عامة

هذا الدليل الشامل لإعداد Supabase لموقع SOFCore Systems من الصفر.

### ما سيتم إعداده:
1. ✅ **قاعدة البيانات** - جداول المدونة (Categories + Posts)
2. ✅ **Storage** - رفع وتخزين الصور
3. ✅ **Authentication** - نظام تسجيل الدخول (اختياري)
4. ✅ **RLS Policies** - أمان البيانات

---

## 🎯 الجزء 1: إنشاء المشروع

### الخطوة 1: إنشاء حساب Supabase
1. اذهب إلى [supabase.com](https://supabase.com)
2. اضغط **Start your project**
3. سجّل دخول بـ GitHub أو Email

### الخطوة 2: إنشاء مشروع جديد
1. اضغط **New Project**
2. املأ البيانات:
   - **Name**: `sofcore-systems` (أو أي اسم تفضله)
   - **Database Password**: اختر كلمة مرور قوية واحفظها
   - **Region**: اختر أقرب منطقة (مثل: Frankfurt لأوروبا)
3. اضغط **Create new project**
4. انتظر 1-2 دقيقة حتى يكتمل الإنشاء

### الخطوة 3: الحصول على بيانات الاتصال
بعد اكتمال الإنشاء:
1. اذهب إلى **Settings** > **API**
2. ستجد:
   - **Project URL**: مثل `https://abcdefgh.supabase.co`
   - **anon public key**: نسخة طويلة تبدأ بـ `eyJ...`

---

## 🔐 الجزء 2: ربط المشروع

### الخطوة 1: إنشاء ملف .env
1. انسخ ملف `.env.example` إلى `.env`
2. عدّل القيم:

```env
VITE_SUPABASE_PROJECT_ID=abcdefgh.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

⚠️ **مهم**: لا تشارك ملف `.env` مع أحد!

### الخطوة 2: إعادة تشغيل السيرفر
```bash
# أوقف السيرفر (Ctrl+C)
# ثم شغّله مرة أخرى
npm run dev
```

---

## 📊 الجزء 3: إعداد قاعدة البيانات

### الخطوة 1: فتح SQL Editor
1. من لوحة تحكم Supabase
2. اختر **SQL Editor** من القائمة الجانبية

### الخطوة 2: تشغيل Blog Schema
1. افتح ملف `supabase-blog-schema.sql`
2. انسخ كل المحتوى
3. الصقه في SQL Editor
4. اضغط **Run** أو `Ctrl+Enter`

✅ **النتيجة المتوقعة:**
```
Success. No rows returned
```

### التحقق من نجاح الإنشاء:
```sql
-- شغّل هذا الاستعلام للتحقق
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN ('blog_categories', 'blog_posts');
```

يجب أن يظهر:
- `blog_categories`
- `blog_posts`

---

## 🖼️ الجزء 4: إعداد Storage

### الطريقة الأولى: SQL (الموصى بها)

1. في **SQL Editor**
2. افتح ملف `supabase-storage-setup.sql`
3. انسخ والصق المحتوى
4. اضغط **Run**

### الطريقة الثانية: من الواجهة الرسومية

1. اذهب إلى **Storage** من القائمة
2. اضغط **New bucket**
3. الإعدادات:
   - **Name**: `blog-images`
   - **Public bucket**: ✅ (مفعّل)
4. اضغط **Create bucket**

#### إضافة Policies يدوياً:
1. اختر `blog-images`
2. تبويب **Policies**
3. اضغط **New Policy**
4. أضف 4 policies حسب التفاصيل في `STORAGE_SETUP_GUIDE.md`

---

## ✅ الجزء 5: التحقق من التشغيل

### 1. اختبار قاعدة البيانات
```sql
-- يجب أن يظهر 3 فئات
SELECT * FROM blog_categories;

-- يجب أن يظهر 3 مقالات
SELECT * FROM blog_posts;
```

### 2. اختبار Storage
1. اذهب إلى **Storage** > `blog-images`
2. ارفع صورة تجريبية
3. إذا نجح الرفع → كل شيء يعمل! ✅

### 3. اختبار من الموقع
1. افتح الموقع `/admin/blog-posts`
2. أضف مقال جديد
3. جرب رفع صورة
4. احفظ المقال
5. تحقق من ظهوره في `/blog`

---

## 🐛 حل المشاكل الشائعة

### المشكلة 1: "Failed to fetch"
**السبب**: خطأ في بيانات الاتصال

**الحل:**
1. تحقق من ملف `.env`
2. تأكد من نسخ Project ID و Anon Key بشكل صحيح
3. أعد تشغيل السيرفر

### المشكلة 2: "must be owner of table objects"
**السبب**: محاولة تعديل جدول `storage.objects` مباشرة

**الحل:**
- ✅ استخدم `supabase-storage-setup.sql` المحدّث
- ❌ لا تستخدم `ALTER TABLE storage.objects`

### المشكلة 3: "Row Level Security policy violation"
**السبب**: RLS مفعّل ولا توجد policies

**الحل:**
```sql
-- تحقق من وجود Policies
SELECT * FROM pg_policies 
WHERE schemaname = 'public';

-- إذا كانت فارغة، شغّل blog-schema.sql مرة أخرى
```

### المشكلة 4: البيانات تُحفظ في localStorage فقط
**السبب**: الموقع لا يتصل بـ Supabase

**الحل:**
1. افتح Console في المتصفح (F12)
2. ابحث عن رسائل خطأ
3. إذا رأيت "Using localStorage fallback" → المشكلة في الاتصال
4. راجع `.env` والخطوات أعلاه

---

## 🔒 الجزء 6: الأمان (مهم للإنتاج!)

### 1. تفعيل RLS على جميع الجداول
تم تفعيله تلقائياً في `blog-schema.sql` ✅

### 2. مراجعة Policies
```sql
-- عرض جميع الـ Policies
SELECT schemaname, tablename, policyname, roles, cmd 
FROM pg_policies;
```

### 3. تقييد صلاحيات المدراء
حالياً: أي مستخدم مسجل يمكنه التعديل

للإنتاج: أنشئ جدول `admin_users` وعدّل Policies:
```sql
-- مثال: فقط المدراء يمكنهم الإضافة
CREATE POLICY "Only admins can insert"
ON blog_posts FOR INSERT
WITH CHECK (
  auth.uid() IN (SELECT user_id FROM admin_users)
);
```

---

## 📈 الجزء 7: الإنتاج (Production)

### قبل النشر:

#### 1. تحديث Environment Variables
```env
# في production (Netlify/Vercel)
VITE_SUPABASE_PROJECT_ID=your-real-project-id
VITE_SUPABASE_ANON_KEY=your-real-anon-key
```

#### 2. تفعيل Backup تلقائي
1. في Supabase Dashboard
2. اذهب إلى **Database** > **Backups**
3. فعّل **Daily backups**

#### 3. مراقبة الاستخدام
- **Storage**: 1 GB مجاناً
- **Database**: 500 MB مجاناً
- **Bandwidth**: 2 GB شهرياً مجاناً

راقب من: **Settings** > **Usage**

---

## 🎓 موارد إضافية

### الوثائق الرسمية:
- [Supabase Docs](https://supabase.com/docs)
- [Storage Guide](https://supabase.com/docs/guides/storage)
- [RLS Policies](https://supabase.com/docs/guides/auth/row-level-security)

### ملفات المشروع:
- `BLOG_SETUP_GUIDE.md` - دليل نظام المدونة
- `STORAGE_SETUP_GUIDE.md` - دليل تفصيلي للـ Storage
- `supabase-blog-schema.sql` - SQL لجداول المدونة
- `supabase-storage-setup.sql` - SQL لإعداد Storage

---

## ✨ الخلاصة

بعد إكمال هذه الخطوات، لديك:

✅ مشروع Supabase كامل  
✅ قاعدة بيانات للمدونة (3 فئات + 3 مقالات نموذجية)  
✅ نظام رفع صور آمن  
✅ RLS Policies للأمان  
✅ نظام هجين (Supabase + localStorage fallback)  

### الخطوات التالية:
1. ✏️ إضافة محتوى حقيقي في لوحة التحكم
2. 🎨 تخصيص التصميم حسب احتياجاتك
3. 🚀 نشر الموقع على الإنترنت
4. 📊 مراقبة الأداء والاستخدام

---

**تم بنجاح! 🎉**

إذا واجهت أي مشكلة، راجع قسم "حل المشاكل الشائعة" أو افتح Console للتحقق من رسائل الخطأ.

**نُفذ بواسطة SOFCore Systems** 🚀
