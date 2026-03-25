# دليل إعداد واستخدام نظام إدارة الوظائف (Careers CMS)

## 📋 نظرة عامة

تم تحويل صفحة "انضم إلينا" من صفحة ثابتة إلى نظام CMS ديناميكي بنسبة 100% مع دعم كامل للغتين العربية والإنجليزية.

## 🎯 الميزات

### ✅ ما تم إنجازه:

1. **نظام CMS متكامل للوظائف** مع 3 أقسام قابلة للإدارة:
   - **الوظائف المتاحة (Jobs)**: إدارة الوظائف الشاغرة بالكامل
   - **مزايا الانضمام (Benefits)**: 4 مزايا رئيسية مع أيقونات مخصصة
   - **الامتيازات (Perks)**: قائمة مفصلة بالامتيازات والمزايا الإضافية

2. **دعم متعدد اللغات كامل**:
   - كل البيانات تُخزن بالعربية والإنجليزية
   - التبديل التلقائي حسب اللغة المختارة
   - دعم RTL/LTR كامل

3. **تأثيرات حركية احترافية**:
   - تأثيرات Motion/Framer Motion متطورة
   - Hover effects جذابة
   - Animations متدرجة وسلسة
   - تأثيرات 3D خفيفة

4. **لوحة تحكم إدارية شاملة**:
   - إضافة/تعديل/حذف الوظائف
   - إدارة المزايا والأيقونات
   - إدارة الامتيازات
   - التحكم في ترتيب العرض
   - إدارة حالة النشر (نشط/غير نشط/مغلق)

## 🗄️ قاعدة البيانات

### الجداول المُنشأة:

#### 1. جدول `jobs` - الوظائف
```sql
- id: UUID (Primary Key)
- title_ar: نص (عنوان الوظيفة بالعربي)
- title_en: نص (عنوان الوظيفة بالإنجليزي)
- type_ar: نص (نوع الدوام بالعربي: دوام كامل، دوام جزئي، عن بعد)
- type_en: نص (نوع الدوام بالإنجليزي: Full-time, Part-time, Remote)
- location_ar: نص (الموقع بالعربي)
- location_en: نص (الموقع بالإنجليزي)
- description_ar: نص (الوصف بالعربي)
- description_en: نص (الوصف بالإنجليزي)
- requirements_ar: JSONB (مصفوفة المتطلبات بالعربي)
- requirements_en: JSONB (مصفوفة المتطلبات بالإنجليزي)
- status: نص (الحالة: active, inactive, closed)
- display_order: رقم (ترتيب العرض)
- created_at: تاريخ ووقت
- updated_at: تاريخ ووقت
```

#### 2. جدول `career_benefits` - مزايا الانضمام
```sql
- id: UUID (Primary Key)
- icon: نص (اسم الأيقونة من Lucide React)
- title_ar: نص (العنوان بالعربي)
- title_en: نص (العنوان بالإنجليزي)
- description_ar: نص (الوصف بالعربي)
- description_en: نص (الوصف بالإنجليزي)
- status: نص (الحالة: active, inactive)
- display_order: رقم (ترتيب العرض)
- created_at: تاريخ ووقت
- updated_at: تاريخ ووقت
```

#### 3. جدول `career_perks` - الامتيازات
```sql
- id: UUID (Primary Key)
- title_ar: نص (العنوان بالعربي)
- title_en: نص (العنوان بالإنجليزي)
- description_ar: نص (الوصف بالعربي)
- description_en: نص (الوصف بالإنجليزي)
- status: نص (الحالة: active, inactive)
- display_order: رقم (ترتيب العرض)
- created_at: تاريخ ووقت
- updated_at: تاريخ ووقت
```

#### 4. جدول `job_applications` - طلبات التوظيف
```sql
- id: UUID (Primary Key)
- job_id: UUID (Foreign Key -> jobs.id)
- full_name: نص (الاسم الكامل)
- email: نص (البريد الإلكتروني)
- phone: نص (رقم الهاتف)
- cover_letter: نص (نبذة عن المتقدم)
- resume_url: نص (رابط السيرة الذاتية)
- status: نص (الحالة: pending, reviewing, shortlisted, rejected, hired)
- created_at: تاريخ ووقت
- updated_at: تاريخ ووقت
```

## 📝 خطوات الإعداد في Supabase

### الخطوة 1: تنفيذ Migration

1. انتقل إلى Supabase Dashboard
2. اذهب إلى قسم SQL Editor
3. افتح ملف `/supabase/migrations/005_careers_schema.sql`
4. انسخ المحتوى بالكامل والصقه في SQL Editor
5. اضغط على "Run" لتنفيذ الأوامر

### الخطوة 2: التحقق من إنشاء الجداول

```sql
-- تحقق من أن الجداول تم إنشاؤها بنجاح
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN ('jobs', 'career_benefits', 'career_perks', 'job_applications');
```

### الخطوة 3: التحقق من البيانات الافتراضية

```sql
-- تحقق من البيانات المُدخلة مسبقاً
SELECT COUNT(*) as jobs_count FROM jobs;
SELECT COUNT(*) as benefits_count FROM career_benefits;
SELECT COUNT(*) as perks_count FROM career_perks;
```

**النتائج المتوقعة:**
- 6 وظائف
- 4 مزايا
- 6 امتيازات

## 🎨 استخدام لوحة التحكم

### الوصول إلى إدارة الوظائف:

1. سجل الدخول إلى لوحة التحكم: `/admin/login`
2. اذهب إلى قسم "الوظائف" من القائمة الجانبية
3. ستجد 3 تبويبات:
   - **الوظائف المتاحة**
   - **مزايا الانضمام**
   - **الامتيازات**

### إضافة وظيفة جديدة:

1. اضغط على زر "إضافة وظيفة جديدة"
2. املأ الحقول المطلوبة:
   - عنوان الوظيفة (عربي/إنجليزي)
   - نوع الدوام
   - الموقع
   - الوصف
   - المتطلبات (يمكن إضافة عدة متطلبات)
   - الحالة (نشط/غير نشط/مغلق)
   - ترتيب العرض
3. اضغط "إضافة الوظيفة"

### تعديل وظيفة:

1. اضغط على أيقونة التعديل (✏️) بجانب الوظيفة
2. عدّل البيانات المطلوبة
3. اضغط "حفظ التعديلات"

### حذف وظيفة:

1. اضغط على أيقونة الحذف (🗑️) بجانب الوظيفة
2. أكد الحذف في رسالة التأكيد

### إدارة المزايا (Benefits):

1. انتقل إلى تبويب "مزايا الانضمام"
2. يمكنك إضافة/تعديل/حذف المزايا
3. **مهم**: عند إضافة ميزة، استخدم اسم أيقونة صحيح من Lucide React
   - أمثلة: `TrendingUp`, `Users`, `Briefcase`, `Heart`, `Award`, `Target`
   - قائمة كاملة: https://lucide.dev/icons/

### إدارة الامتيازات (Perks):

1. انتقل إلى تبويب "الامتيازات"
2. يمكنك إضافة/تعديل/حذف الامتيازات
3. هذه تظهر في قسم "المزايا التي نقدمها" في الموقع

## 🌐 كيف تعمل الصفحة الأمامية

### تحميل البيانات:

عند فتح صفحة `/join-us`:
1. يتم تحميل جميع البيانات من Supabase تلقائياً
2. يتم عرض فقط العناصر النشطة (status = 'active')
3. يتم الترتيب حسب `display_order`
4. اللغة تتغير تلقائياً حسب اختيار المستخدم

### الأقسام المعروضة:

1. **Hero Section**: عنوان وترحيب
2. **Why Join Us**: عرض المزايا (Benefits) مع الأيقونات
3. **Benefits We Offer**: عرض الامتيازات (Perks)
4. **Open Positions**: قائمة الوظائف المتاحة
5. **Contact Section**: دعوة لإرسال السيرة الذاتية

## 🎭 التأثيرات الحركية المستخدمة

### Motion Effects:

```tsx
// تأثير الظهور التدريجي
initial={{ opacity: 0, y: 30 }}
animate={{ opacity: 1, y: 0 }}

// تأثير الرفع عند التمرير
whileHover={{ y: -10, transition: { duration: 0.3 } }}

// تأثير التكبير والدوران
whileHover={{ scale: 1.1, rotate: 5 }}

// تأثير الظل المتطور
whileHover={{ 
  scale: 1.02,
  boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
  transition: { duration: 0.3 }
}}
```

## 🔧 API Functions المتاحة

تم إنشاء ملف `/src/app/api/careersApi.ts` يحتوي على:

### Jobs API:
- `getJobs(activeOnly)` - جلب جميع الوظائف
- `getJobById(id)` - جلب وظيفة محددة
- `createJob(job)` - إضافة وظيفة جديدة
- `updateJob(id, job)` - تحديث وظيفة
- `deleteJob(id)` - حذف وظيفة

### Career Benefits API:
- `getCareerBenefits(activeOnly)` - جلب المزايا
- `createCareerBenefit(benefit)` - إضافة ميزة
- `updateCareerBenefit(id, benefit)` - تحديث ميزة
- `deleteCareerBenefit(id)` - حذف ميزة

### Career Perks API:
- `getCareerPerks(activeOnly)` - جلب الامتيازات
- `createCareerPerk(perk)` - إضافة امتياز
- `updateCareerPerk(id, perk)` - تحديث امتياز
- `deleteCareerPerk(id)` - حذف امتياز

### Job Applications API:
- `getJobApplications()` - جلب طلبات التوظيف
- `createJobApplication(application)` - إضافة طلب توظيف
- `updateJobApplicationStatus(id, status)` - تحديث حالة الطلب

## 🔐 أمان البيانات (RLS Policies)

تم إعداد سياسات Row Level Security كالتالي:

### للجمهور (Public):
- يمكن قراءة الوظائف والمزايا النشطة فقط
- يمكن إرسال طلبات التوظيف

### للمستخدمين المصادق عليهم (Authenticated):
- إضافة/تعديل/حذف الوظائف والمزايا
- عرض جميع طلبات التوظيف
- تحديث حالة طلبات التوظيف

## 📱 الاستجابة (Responsive Design)

الصفحة مصممة لتعمل بشكل مثالي على:
- 📱 الجوالات (Mobile)
- 📱 الأجهزة اللوحية (Tablets)
- 💻 أجهزة الحاسوب (Desktop)

## 🎨 أمثلة على الأيقونات المتاحة

عند إضافة ميزة جديدة في Benefits، يمكنك استخدام:

```
TrendingUp - للنمو والتطور
Users - للفريق
Briefcase - للمشاريع
Heart - لبيئة العمل الإيجابية
Award - للجوائز والتقدير
Target - للأهداف
Zap - للطاقة والحيوية
Globe - للعمل الدولي
Shield - للأمان
Star - للتميز
Coffee - للراحة
Laptop - للتقنية
```

## 🚀 الملفات التي تم إنشاؤها/تعديلها

### ملفات جديدة:
1. `/supabase/migrations/005_careers_schema.sql` - Schema قاعدة البيانات
2. `/src/app/api/careersApi.ts` - API Functions
3. `/src/app/pages/admin/Careers.tsx` - صفحة الإدارة
4. `/CAREERS_CMS_SETUP_GUIDE.md` - هذا الدليل

### ملفات معدّلة:
1. `/src/app/pages/JoinUs.tsx` - تحويلها لصفحة ديناميكية
2. `/src/app/routes.tsx` - إضافة route الإدارة
3. `/src/app/components/AdminLayout.tsx` - إضافة رابط الوظائف

## ✅ خطوات التحقق من النجاح

1. ✅ افتح `/join-us` وتأكد من ظهور البيانات
2. ✅ جرب التبديل بين العربية والإنجليزية
3. ✅ ادخل لوحة التحكم `/admin/careers`
4. ✅ جرب إضافة وظيفة جديدة
5. ✅ جرب تعديل وظيفة موجودة
6. ✅ تأكد من التأثيرات الحركية عند التمرير
7. ✅ تأكد من الاستجابة على الجوال

## 🎯 الخطوات التالية المقترحة

1. **نظام التقديم للوظائف**:
   - إنشاء نموذج تقديم مباشر
   - رفع السيرة الذاتية
   - إشعارات البريد الإلكتروني

2. **لوحة إدارة الطلبات**:
   - عرض جميع الطلبات
   - تصفية حسب الوظيفة
   - تغيير حالة الطلب
   - تحميل السير الذاتية

3. **إحصائيات**:
   - عدد المتقدمين لكل وظيفة
   - معدل التوظيف
   - أكثر الوظائف طلباً

## 📞 الدعم

إذا واجهت أي مشكلة:
1. تأكد من تنفيذ Migration بنجاح
2. تحقق من الاتصال بـ Supabase
3. راجع Console للأخطاء
4. تأكد من تسجيل الدخول كمستخدم مصادق

---

**تم بنجاح! 🎉**

صفحة "انضم إلينا" الآن مدفوعة بالـ CMS بنسبة 100% مع دعم كامل للغتين ولوحة تحكم احترافية!
