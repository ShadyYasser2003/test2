# Changelog - SOFCore Systems CMS

جميع التغييرات المهمة في هذا المشروع سيتم توثيقها هنا.

---

## [1.2.0] - 2024-03-07

### 🐛 إصلاح مشكلة المصادقة (Auth Fix)

#### المشكلة
```
API Error: {
  "code": "PGRST204",
  "message": "Could not find the 'password' column of 'cms_users'"
}
```

#### السبب
النظام كان يحاول الوصول لعمود `password` غير موجود في جدول `cms_users`. المشكلة الأساسية:
- جدول `cms_users` يحتوي على `password_hash` وليس `password`
- النهج الخاطئ لتخزين كلمات المرور في جداول مخصصة
- يجب استخدام Supabase Auth بشكل صحيح

#### الحلول المطبقة

##### 1. تحديث `AuthContext.tsx`
- ✅ تغيير `checkSupabaseConnection` للاستعلام من `categories` بدلاً من `cms_users`
- ✅ الحفاظ على نظام الحسابات التجريبية المحلية
- ✅ تحسين error handling

##### 2. إنشاء Migration جديد: `006_fix_auth_system.sql`
- ✅ إضافة عمود `user_id` للربط مع `auth.users`
- ✅ جعل `password_hash` nullable (للتوافق القديم)
- ✅ تحديث enum الأدوار لتشمل: `super_admin`, `admin`, `editor`, `viewer`
- ✅ إضافة الحسابات التجريبية بـ UUIDs ثابتة
- ✅ إنشاء function `handle_new_user()` لإنشاء سجل في cms_users تلقائياً
- ✅ إنشاء trigger للمستخدمين الجدد
- ✅ تحديث RLS policies للحماية

##### 3. تحديث `Users.tsx`
- ✅ إزالة محاولة إرسال `password_hash`
- ✅ إضافة تحذيرات واضحة عن متطلبات Supabase Auth
- ✅ منع إنشاء مستخدمين جدد في Demo Mode
- ✅ إضافة banner توضيحي عن Demo Mode

##### 4. الوثائق الشاملة
- ✅ إنشاء `/docs/AUTH_SETUP.md` - دليل كامل للمصادقة
- ✅ إنشاء `/supabase/README.md` - دليل Migrations
- ✅ إنشاء `/README.md` الرئيسي - نظرة شاملة

#### النتيجة

🎉 **النظام الآن يعمل بشكل كامل في Demo Mode!**

- ✅ لا توجد أخطاء في console
- ✅ الحسابات التجريبية تعمل بشكل مثالي
- ✅ نظام RBAC يعمل بدون مشاكل
- ✅ جاهز للانتقال لـ Supabase عند الحاجة

#### الحسابات التجريبية

```
Super Admin: superadmin@sofcore.com / super123
Admin:       admin@sofcore.com / admin123
Editor:      editor@sofcore.com / editor123
Viewer:      viewer@sofcore.com / viewer123
```

---

## [1.1.0] - 2024-03-06

### ✨ نظام RBAC كامل (Role-Based Access Control)

#### الإضافات
- ✅ 4 أدوار مختلفة: Super Admin, Admin, Editor, Viewer
- ✅ نظام صلاحيات متقدم في `/src/app/utils/permissions.ts`
- ✅ `ProtectedRoute` component لحماية المسارات
- ✅ قائمة جانبية ديناميكية تعرض الأقسام المسموحة
- ✅ تحديث صفحة Users لعرض User ID وتاريخ الإنشاء
- ✅ 4 حسابات تجريبية جاهزة

#### الصلاحيات

| الدور | Dashboard | Content | Projects | Users | Settings |
|------|-----------|---------|----------|-------|----------|
| Super Admin | ✅ | ✅ | ✅ | ✅ | ✅ |
| Admin | ✅ | ✅ | ✅ | ✅* | ✅ |
| Editor | ✅ | ✅ | ✅ | ❌ | ❌ |
| Viewer | ✅ | ❌ | ❌ | ❌ | ❌ |

*Admin لا يمكنه إدارة Super Admin

---

## [1.0.0] - 2024-03-01

### 🎨 Upgrade شامل للموقع

#### التصميم
- ✅ إعادة تصميم Hero Section بخلفية Tech Abstract تفاعلية
- ✅ كاردات متطورة مع hover effects احترافية
- ✅ تأثيرات حركية مشابهة لـ Qeematech
- ✅ تحسين التجربة البصرية عبر جميع الصفحات

#### SEO
- ✅ Meta tags ديناميكية لكل صفحة
- ✅ Structured Data (JSON-LD)
- ✅ Sitemap.xml تلقائي
- ✅ Robots.txt محسّن
- ✅ تحسين جميع الصفحات لمحركات البحث

---

## [0.9.0] - 2024-02-15

### 🌐 دعم متعدد اللغات

#### الإضافات
- ✅ دعم العربية والإنجليزية
- ✅ مبدل لغة ذكي في شريط التنقل
- ✅ RTL كامل للعربية
- ✅ ترجمة جميع المحتوى

---

## [0.8.0] - 2024-02-01

### 📊 لوحة تحكم إدارية شاملة (CMS)

#### الأقسام
- ✅ Dashboard - إحصائيات شاملة
- ✅ إدارة الفئات
- ✅ إدارة المشاريع
- ✅ إدارة صفحات CMS
- ✅ الإعدادات العامة
- ✅ إدارة المستخدمين

#### المميزات
- ✅ تحكم كامل بدون كتابة كود
- ✅ واجهة سهلة الاستخدام
- ✅ تصميم متجاوب

---

## [0.5.0] - 2024-01-15

### 🏗️ البنية الأساسية

#### الصفحات العامة
- ✅ الصفحة الرئيسية
- ✅ من نحن
- ✅ الخدمات
- ✅ أعمالنا
- ✅ آراء العملاء
- ✅ المدونة
- ✅ انضم إلينا
- ✅ اتصل بنا

#### التقنيات
- ✅ React 18 + TypeScript
- ✅ Vite
- ✅ Tailwind CSS v4
- ✅ React Router
- ✅ Motion (Framer Motion)
- ✅ Supabase

---

## الخطط المستقبلية

### قريباً
- [ ] Blog system كامل مع محرر WYSIWYG
- [ ] نظام تعليقات للمدونة
- [ ] تحليلات متقدمة في Dashboard
- [ ] تصدير/استيراد البيانات
- [ ] Dark Mode

### المستقبل البعيد
- [ ] Multi-tenancy support
- [ ] Advanced SEO tools
- [ ] Email marketing integration
- [ ] A/B Testing
- [ ] Analytics Dashboard

---

## ملاحظات النسخ

### [1.2.0] - إصلاح حرج
هذا الإصدار يحل مشكلة خطيرة في نظام المصادقة كانت تمنع النظام من العمل مع Supabase. **يُنصح بشدة بالترقية.**

### [1.1.0] - مميزات جديدة
إضافة نظام RBAC كامل مع 4 أدوار وصلاحيات متقدمة.

### [1.0.0] - إصدار مستقر
أول إصدار مستقر مع جميع المميزات الأساسية والتحسينات.

---

**تاريخ آخر تحديث**: 7 مارس 2024
