# 🎯 SOFCore Systems - Corporate Website & CMS

موقع شركة حديث مع نظام إدارة محتوى (CMS) شامل، دعم RTL كامل، وتأثيرات حركية احترافية.

## ✨ المميزات الرئيسية

### الموقع العام (Public)
- 🏠 **الصفحة الرئيسية** - Hero Section تفاعلي مع خلفية Tech Abstract
- 📖 **من نحن** - معلومات الشركة وفريق العمل
- 💼 **الخدمات** - عرض الخدمات بتصميم جذاب
- 🎨 **أعمالنا** - معرض المشاريع مع فلترة حسب الفئات
- 💬 **آراء العملاء** - عرض تقييمات العملاء
- 📝 **المدونة** - مقالات ومحتوى تقني
- 👔 **انضم إلينا** - صفحة الوظائف والتقديم
- 📞 **اتصل بنا** - نموذج التواصل والمعلومات

### لوحة التحكم (Admin CMS)
- 📊 **Dashboard** - إحصائيات شاملة
- 📁 **إدارة الفئات** - تصنيف المشاريع
- 🎯 **إدارة المشاريع** - إضافة وتعديل المشاريع
- 📄 **إدارة صفحات CMS** - تحكم كامل بمحتوى الصفحات
- 👥 **إدارة المستخدمين** - نظام RBAC كامل مع 4 أدوار
- ⚙️ **الإعدادات العامة** - تخصيص الموقع
- 🔐 **نظام صلاحيات متقدم** - Role-Based Access Control

### المميزات التقنية
- 🌐 **دعم متعدد اللغات** - عربي/إنجليزي مع مبدل لغة
- ↔️ **دعم RTL كامل** - تصميم متجاوب للغة العربية
- 🎭 **تأثيرات حركية احترافية** - Motion/React animations
- 📱 **تصميم متجاوب** - يعمل على جميع الأجهزة
- 🚀 **أداء عالي** - React + Vite
- 🎨 **Tailwind CSS v4** - تصميم حديث ومتطور
- 🔍 **SEO محسّن** - Meta tags, Structured data, Sitemap

## 🎮 تجربة النظام (Demo Mode)

النظام حالياً يعمل بوضع العرض التوضيحي بدون الحاجة لـ Supabase. يمكنك تجربة جميع المميزات باستخدام:

### 🔑 الحسابات التجريبية

#### 1. Super Admin (المدير الأعلى)
```
Email: superadmin@sofcore.com
Password: super123
```
**الصلاحيات**: وصول كامل لجميع الأقسام والمميزات

#### 2. Admin (مدير النظام)
```
Email: admin@sofcore.com
Password: admin123
```
**الصلاحيات**: إدارة المحتوى والمستخدمين (بدون Super Admin)

#### 3. Editor (محرر المحتوى)
```
Email: editor@sofcore.com
Password: editor123
```
**الصلاحيات**: تحرير المحتوى والمشاريع فقط

#### 4. Viewer (مشاهد)
```
Email: viewer@sofcore.com
Password: viewer123
```
**الصلاحيات**: عرض المحتوى فقط (قراءة فقط)

### 🎯 كيفية التجربة

1. شغّل المشروع:
   ```bash
   npm install
   npm run dev
   ```

2. اذهب إلى: `http://localhost:5173`

3. للوصول للوحة التحكم: `http://localhost:5173/admin`

4. سجّل دخول بأي من الحسابات التجريبية أعلاه

5. جرّب الصلاحيات المختلفة لكل دور!

## 🔐 نظام الصلاحيات (RBAC)

### الأدوار والصلاحيات

| الدور | عرض Dashboard | إدارة المحتوى | إدارة المشاريع | إدارة المستخدمين | الإعدادات |
|------|---------------|---------------|-----------------|------------------|-----------|
| **Super Admin** | ✅ | ✅ | ✅ | ✅ (الكل) | ✅ |
| **Admin** | ✅ | ✅ | ✅ | ✅ (بدون Super) | ✅ |
| **Editor** | ✅ | ✅ | ✅ | ❌ | ❌ |
| **Viewer** | ✅ | ❌ | ❌ | ❌ | ❌ |

### الصلاحيات المتاحة

```typescript
- view_dashboard: عرض لوحة التحكم
- manage_content: إدارة المحتوى
- view_users: عرض المستخدمين
- manage_users: إدارة المستخدمين
- manage_categories: إدارة الفئات
- manage_projects: إدارة المشاريع
- manage_settings: إدارة الإعدادات
```

## 🚀 الانتقال للإنتاج (Supabase)

عندما تكون مستعداً لاستخدام قاعدة بيانات حقيقية:

### 1. إعداد Supabase

1. أنشئ حساب في [Supabase](https://supabase.com)
2. أنشئ مشروع جديد
3. احصل على API Keys من Settings > API

### 2. تكوين Environment Variables

أنشئ ملف `.env.local`:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 3. تشغيل Migrations

في Supabase Dashboard > SQL Editor، شغّل الملفات بالترتيب:

```
/supabase/migrations/
├── 001_initial_schema.sql
├── 002_cms_pages_content.sql
├── 003_fix_rls_policies.sql
├── 004_add_project_details_fields.sql
├── 005_careers_schema.sql
└── 006_fix_auth_system.sql  ← مهم جداً!
```

### 4. إنشاء المستخدمين

راجع `/docs/AUTH_SETUP.md` لتعليمات مفصلة.

### 📚 الوثائق

- 📖 [دليل إعداد المصادقة](/docs/AUTH_SETUP.md) - شرح كامل لنظام المصادقة
- 📖 [دليل Migrations](/supabase/README.md) - كيفية تشغيل migrations

## 🛠️ التقنيات المستخدمة

- **React 18** - مكتبة UI
- **TypeScript** - للأمان ووضوح الكود
- **Vite** - بناء سريع
- **React Router** - التنقل بين الصفحات
- **Tailwind CSS v4** - تصميم متطور
- **Motion (Framer Motion)** - تأثيرات حركية
- **Supabase** - قاعدة البيانات والمصادقة
- **Lucide React** - أيقونات حديثة
- **Sonner** - إشعارات جميلة

## 📁 هيكل المشروع

```
/
├── src/
│   ├── app/
│   │   ├── components/      # المكونات القابلة لإعادة الاستخدام
│   │   ├── context/         # React Contexts
│   │   ├── pages/           # صفحات التطبيق
│   │   │   ├── admin/       # صفحات لوحة التحكم
│   │   │   └── public/      # صفحات الموقع العام
│   │   ├── utils/           # دوال مساعدة
│   │   ├── App.tsx          # المكون الرئيسي
│   │   └── routes.tsx       # تعريف المسارات
│   ├── lib/                 # المكتبات والأدوات
│   └── styles/              # ملفات CSS
├── supabase/
│   └── migrations/          # ملفات SQL لقاعدة البيانات
├── docs/                    # الوثائق
└── public/                  # الملفات الثابتة
```

## 🐛 حل المشاكل الشائعة

### خطأ: "Could not find the 'password' column"

✅ **تم إصلاحه!** 
- تم تحديث `AuthContext.tsx`
- تم إنشاء `006_fix_auth_system.sql`
- النظام الآن يعمل بشكل صحيح

### المستخدمون التجريبيون لا يظهرون؟

تأكد من:
1. تم تسجيل الدخول بأي حساب تجريبي
2. لديك صلاحية `view_users`
3. جرب Super Admin أو Admin

### لا يمكن إنشاء مستخدمين جدد؟

هذا متوقع في Demo Mode. لإنشاء مستخدمين حقيقيين:
1. اربط Supabase (راجع الوثائق)
2. شغّل جميع الـ migrations
3. استخدم Supabase Auth

## 📝 الملاحظات

### وضع Demo Mode (الحالي)
- ✅ يعمل بدون Supabase
- ✅ حسابات تجريبية جاهزة
- ✅ جميع المميزات متاحة للاختبار
- ⚠️ البيانات في localStorage فقط
- ⚠️ لا يمكن إنشاء مستخدمين جدد

### وضع Production (مع Supabase)
- ✅ قاعدة بيانات حقيقية
- ✅ مصادقة آمنة
- ✅ إنشاء مستخدمين
- ✅ Row Level Security
- ✅ Backups تلقائية

## 🎨 التخصيص

### تغيير الألوان

عدّل `/src/styles/theme.css`:

```css
:root {
  --color-primary: #2563eb;
  --color-secondary: #8b5cf6;
  /* ... */
}
```

### إضافة لغة جديدة

1. عدّل `LanguageContext.tsx`
2. أضف الترجمات في كل صفحة
3. حدّث قائمة اللغات

## 🤝 المساهمة

هذا مشروع مفتوح للتطوير والتحسين. لا تتردد في:
- فتح Issues للمشاكل
- إرسال Pull Requests للتحسينات
- اقتراح مميزات جديدة

## 📄 الرخصة

هذا المشروع مفتوح المصدر ومتاح للاستخدام والتعديل.

---

**صُمم وطُور بواسطة SOFCore Systems** 🚀

للمزيد من المعلومات، راجع:
- 📖 [دليل المصادقة](/docs/AUTH_SETUP.md)
- 📖 [دليل Migrations](/supabase/README.md)
