# نظام الفئات الديناميكي - دليل الإعداد

## ✅ تم الانتهاء من الإعداد!

نظام فئات الخدمات الآن **ديناميكي بالكامل** ومتصل بقاعدة بيانات Supabase. يمكنك الآن إدارة جميع الفئات من لوحة التحكم بدون الحاجة لكتابة كود.

---

## 📋 ما تم إنجازه

### 1. ✅ قاعدة البيانات
- جدول `categories` موجود في Supabase ويحتوي على:
  - `id` - معرف فريد
  - `name_ar` - الاسم بالعربية
  - `name_en` - الاسم بالإنجليزية
  - `description_ar` - الوصف بالعربية
  - `description_en` - الوصف بالإنجليزية
  - `highlights_ar` - النقاط الرئيسية بالعربية (جديد)
  - `highlights_en` - النقاط الرئيسية بالإنجليزية (جديد)
  - `slug` - الرابط الفريد
  - `icon` - أيقونة الفئة
  - `image_url` - رابط صورة الفئة
  - `is_active` - حالة النشر
  - `order_index` - ترتيب العرض
  - `created_at` - تاريخ الإنشاء
  - `updated_at` - تاريخ التحديث

### 2. ✅ صفحة إدارة الفئات
- الموقع: `/admin/categories`
- الميزات:
  - ✅ عرض جميع الفئات في شبكة cards جميلة
  - ✅ بحث في الفئات
  - ✅ إضافة فئة جديدة (نموذج شامل مع scroll)
  - ✅ تعديل فئة موجودة
  - ✅ حذف فئة (مع تأكيد)
  - ✅ إخفاء/إظهار الفئات
  - ✅ التحكم في ترتيب العرض

### 3. ✅ صفحة الخدمات العامة
- الموقع: `/services`
- الميزات:
  - ✅ عرض الفئات النشطة فقط من قاعدة البيانات
  - ✅ عرض المشاريع المرتبطة بكل فئة
  - ✅ دعم كامل للغتين (العربية والإنجليزية)
  - ✅ تصميم responsive وجميل

### 4. ✅ API Services
- الموقع: `/src/lib/api.ts`
- الميزات:
  - ✅ `categoriesApi.getAll()` - جلب جميع الفئات
  - ✅ `categoriesApi.getById(id)` - جلب فئة بالمعرف
  - ✅ `categoriesApi.getBySlug(slug)` - جلب فئة بالـ slug
  - ✅ `categoriesApi.create(data)` - إنشاء فئة جديدة
  - ✅ `categoriesApi.update(id, data)` - تحديث فئة
  - ✅ `categoriesApi.delete(id)` - حذف فئة

---

## 🚀 خطوات التشغيل

### الخطوة 1: تطبيق Migration لإضافة الحقول الجديدة

قم بتطبيق السكربت التالي في Supabase SQL Editor:

```sql
-- نسخ من ملف: /database/migrations/add-highlights-to-categories.sql
ALTER TABLE categories 
ADD COLUMN IF NOT EXISTS highlights_ar TEXT;

ALTER TABLE categories 
ADD COLUMN IF NOT EXISTS highlights_en TEXT;
```

### الخطوة 2: التأكد من RLS Policies

تأكد من أن لديك الصلاحيات المناسبة على جدول categories:

```sql
-- السماح بالقراءة للجميع (للفئات النشطة فقط)
CREATE POLICY "Enable read access for active categories" ON categories
FOR SELECT USING (is_active = true);

-- السماح بجميع العمليات للمستخدمين المصادق عليهم (Admin)
CREATE POLICY "Enable all access for authenticated users" ON categories
FOR ALL USING (auth.role() = 'authenticated');
```

### الخطوة 3: الوصول إلى لوحة التحكم

1. سجل الدخول إلى لوحة التحكم: `/admin`
2. استخدم أحد الحسابات التجريبية:
   - **Admin**: `admin@sofcoresystems.com` / `Admin@123456`
   - **Super Admin**: `super@sofcoresystems.com` / `Super@123456`

3. انتقل إلى صفحة الفئات: `/admin/categories`

---

## 📝 كيفية الاستخدام

### إضافة فئة جديدة

1. اضغط على زر "إضافة تصنيف"
2. املأ الحقول المطلوبة:
   - **الاسم بالعربية** (مطلوب)
   - **الاسم بالإنجليزية** (مطلوب)
   - **Slug** (سيتم إنشاؤه تلقائياً من الاسم العربي)
   - **الوصف** (اختياري، بالعربية والإنجليزية)
   - **النقاط الرئيسية** (اختياري، كل نقطة في سطر منفصل)
   - **رابط الصورة** (اختياري)
   - **الترتيب** (رقم لتحديد ترتيب العرض)
   - **الحالة** (نشط/مخفي)
3. اضغط "إضافة التصنيف"

### تعديل فئة

1. اضغط على أيقونة التعديل (القلم الأزرق) للفئة المراد تعديلها
2. قم بتعديل الحقول المطلوبة
3. اضغط "حفظ التعديلات"

### حذف فئة

1. اضغط على أيقونة الحذف (سلة المهملات الحمراء)
2. أكد عملية الحذف
3. ⚠️ تحذير: سيتم حذف جميع المشاريع المرتبطة بهذه الفئة

---

## 🔄 كيف يعمل النظام

### في لوحة التحكم (`/admin/categories`)
```typescript
// عند الضغط على "إضافة تصنيف"
categoriesApi.create({
  name_ar: "التجارة الإلكترونية",
  name_en: "E-commerce",
  slug: "ecommerce",
  description_ar: "متاجر إلكترونية احترافية",
  description_en: "Professional online stores",
  highlights_ar: "دفع آمن\nشحن متعدد\nإدارة شاملة",
  highlights_en: "Secure payment\nMultiple shipping\nComprehensive management",
  image_url: "https://...",
  is_active: true,
  order_index: 1
})
```

### في صفحة الخدمات العامة (`/services`)
```typescript
// جلب الفئات النشطة فقط
const categories = await categoriesApi.getAll();
const activeCategories = categories.filter(c => c.is_active);

// عرض الفئات مع المشاريع
activeCategories.map(category => (
  <CategoryCard 
    category={category}
    projects={projects.filter(p => p.category_id === category.id)}
  />
))
```

---

## 📊 البيانات الافتراضية

النظام يأتي مع 5 فئات افتراضية:

1. **مواقع الشركات** (Company Websites)
2. **التجارة الإلكترونية** (E-commerce)
3. **التعليم** (Education)
4. **السفر والسياحة** (Travel)
5. **تطبيقات الجوال** (Mobile Apps)

يمكنك تعديلها أو حذفها أو إضافة فئات جديدة من لوحة التحكم.

---

## 🎨 التخصيص

### تغيير شكل الكاردات

الكاردات معرّفة في: `/src/app/components/AnimatedCards.tsx`

### تغيير ترتيب العرض

استخدم حقل `order_index` في النموذج. الفئات ستُعرض بترتيب تصاعدي حسب هذا الرقم.

### إخفاء فئة بدون حذفها

قم بتغيير حالة الفئة إلى "مخفي" بدلاً من حذفها. بهذه الطريقة ستبقى البيانات في قاعدة البيانات ولكن لن تظهر للزوار.

---

## 🐛 استكشاف الأخطاء

### المشكلة: لا تظهر الفئات في الصفحة العامة
**الحل**: تأكد من أن الفئات منشورة (is_active = true) في لوحة التحكم

### المشكلة: لا يمكن إضافة فئة جديدة
**الحل**: 
1. تأكد من اتصال Supabase
2. تأكد من تطبيق RLS policies
3. تحقق من صلاحيات المستخدم (يجب أن يكون admin)

### المشكلة: خطأ في حقل highlights
**الحل**: 
1. تأكد من تطبيق migration: `/database/migrations/add-highlights-to-categories.sql`
2. أعد تحميل الصفحة

---

## 📁 الملفات المهمة

```
/src/app/pages/admin/Categories.tsx     → صفحة إدارة الفئات
/src/app/pages/Services.tsx             → صفحة عرض الخدمات
/src/lib/api.ts                         → API services
/src/lib/supabase.ts                    → إعدادات Supabase
/database/migrations/                   → SQL migrations
/supabase/migrations/001_initial_schema.sql → الجدول الأساسي
```

---

## ✨ الميزات المتقدمة

### 1. Fallback Data
إذا فشل الاتصال بـ Supabase، سيستخدم النظام بيانات احتياطية من: `/src/lib/fallbackData.ts`

### 2. التحقق من الصلاحيات
فقط المستخدمين بصلاحية `admin` أو `super_admin` يمكنهم إدارة الفئات

### 3. Toast Notifications
رسائل نجاح/فشل تلقائية لكل عملية

### 4. Loading States
مؤشرات تحميل أثناء جلب البيانات أو حفظها

---

## 🎯 الخطوات التالية

بعد إعداد نظام الفئات، يمكنك:

1. ✅ إضافة فئات جديدة حسب احتياجاتك
2. ✅ ربط المشاريع بالفئات من صفحة `/admin/projects`
3. ✅ تخصيص صفحة عرض كل فئة في `/category/:slug`
4. ✅ إضافة صور للفئات لتحسين المظهر

---

## 💡 نصائح مهمة

- استخدم slugs واضحة وسهلة القراءة (مثل: `web-development` بدلاً من `wd-123`)
- احفظ نسخة احتياطية قبل حذف أي فئة
- استخدم النقاط الرئيسية (highlights) لتحسين عرض الكاردات
- رتب الفئات حسب الأهمية باستخدام order_index

---

**تم إنشاء هذا الدليل بواسطة Figma Make**  
**آخر تحديث: 25 مارس 2026**
