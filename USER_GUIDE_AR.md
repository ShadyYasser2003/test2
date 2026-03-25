# 📖 دليل المستخدم الشامل - SOFCore Systems

## 🎯 نظرة عامة

مرحباً بك في **SOFCore Systems** - موقع شركة احترافي متعدد اللغات مع لوحة تحكم CMS كاملة.

## 🌟 المميزات الرئيسية

### ✨ واجهة المستخدم
- **دعم اللغتين**: العربية والإنجليزية مع RTL/LTR تلقائي
- **Sticky Navbar ذكي**: يتفاعل مع حركة الـ scroll
- **Animations احترافية**: حركات سلسة في كل مكان
- **Responsive تماماً**: يعمل على جميع الأجهزات

### 🎨 سلوك الـ Header الاحترافي

#### الشريط العلوي (Top Bar)
```
📍 عند أعلى الصفحة: ظاهر
📍 عند النزول: يختفي تلقائياً
📍 عند الصعود: يظهر مرة أخرى
📍 Animations: سلسة جداً بدون قفزات
```

#### شريط التنقل (Navbar)
```
📌 ثابت دائماً في الأعلى
📌 Glass effect عند الـ scroll
📌 يصغر قليلاً عند التمرير
📌 Shadow ديناميكي
```

## 📱 صفحات الموقع

### 1️⃣ الصفحة الرئيسية `/`
**المحتوى:**
- Hero Section مع animations
- عرض الخدمات الرئيسية
- معرض الأعمال المميزة
- إحصائيات الشركة
- أحدث مقالات المدونة
- FAQ Section

**كيفية التخصيص:**
- المحتوى يأتي من CMS Settings
- يمكن تعديل النصوص من `LanguageContext.tsx`
- الصور من Unsplash (يمكن استبدالها)

### 2️⃣ من نحن `/about`
**المحتوى:**
- قصة الشركة
- الرؤية والرسالة
- القيم الأساسية
- فريق العمل

**تخصيص:**
- تعديل النصوص من الترجمات
- إضافة صور حقيقية للفريق

### 3️⃣ الخدمات `/services`
**المحتوى:**
- عرض جميع الخدمات
- Cards مع hover effects
- وصف تفصيلي لكل خدمة

**إدارة:**
- يمكن إضافة خدمات جديدة من الكود
- أو دمجها مع CMS Categories

### 4️⃣ الأعمال `/portfolio`
**المحتوى:**
- معرض المشاريع
- تصنيف حسب الفئة
- بحث وتصفية
- عرض تفاصيل كل مشروع

**إدارة من CMS:**
```
1. اذهب إلى Admin → Projects
2. انقر "Add New Project"
3. املأ البيانات:
   - العنوان (عربي/إنجليزي)
   - الوصف
   - الفئة
   - الصور
   - الحالة (Published/Draft)
4. احفظ
```

### 5️⃣ آراء العملاء `/testimonials`
**المحتوى:**
- شهادات العملاء
- Slider مع animations
- تقييمات نجمية

**إدارة من CMS:**
```
1. Admin → Testimonials
2. Add New Testimonial
3. املأ البيانات:
   - اسم العميل
   - الوظيفة/الشركة
   - النص
   - الصورة
   - التقييم
4. Save
```

### 6️⃣ المدونة `/blog`
**المحتوى:**
- قائمة المقالات
- Search & Filter
- Categories
- صفحة تفاصيل المقال

**إدارة من CMS:**
```
1. Admin → Blog Posts
2. New Post
3. املأ:
   - العنوان
   - المحتوى (Rich text)
   - Featured image
   - Category
   - SEO settings
4. Publish
```

### 7️⃣ انضم إلينا `/join-us`
**المحتوى:**
- الوظائف المتاحة
- نموذج التقديم
- مزايا العمل

**إدارة الوظائف:**
```
1. Admin → Careers
2. Add Job Position
3. تحديد:
   - المسمى الوظيفي
   - الوصف
   - المتطلبات
   - الحالة (Active/Closed)
4. استقبال الطلبات في Job Applications
```

### 8️⃣ اتصل بنا `/contact-us`
**المحتوى:**
- نموذج اتصال
- معلومات التواصل
- WhatsApp button
- Map (قريباً)

**استقبال الرسائل:**
```
1. Admin → Contact Messages
2. عرض جميع الرسائل
3. تصنيفها (New/Read/Replied)
4. الرد عليها
```

## 🔧 لوحة التحكم Admin

### تسجيل الدخول
```
URL: /admin/login
البيانات الافتراضية:
- Username: admin
- Password: admin123
(يُنصح بتغييرها فوراً!)
```

### Dashboard `/admin/dashboard`
**نظرة سريعة:**
- إجمالي المشاريع
- إجمالي المقالات
- الرسائل الجديدة
- طلبات التوظيف
- إحصائيات سريعة

### Categories `/admin/categories`
**إدارة الفئات:**
```
✅ إضافة فئة جديدة
✅ تعديل الفئات الموجودة
✅ حذف فئة
✅ تفعيل/تعطيل
✅ ترتيب العرض
```

**الحقول:**
- الاسم (عربي/إنجليزي)
- Slug (للرابط)
- الوصف
- الأيقونة
- الحالة

### Projects `/admin/projects`
**إدارة المشاريع:**
```
✅ إضافة مشروع جديد
✅ تعديل/حذف
✅ رفع صور متعددة
✅ اختيار الفئة
✅ Featured toggle
✅ Draft/Published
```

**معلومات كل مشروع:**
- العنوان (AR/EN)
- الوصف (AR/EN)
- الصور (متعددة)
- الفئة
- Technologies used
- Project URL
- Client name
- Featured (نعم/لا)

### Blog Posts `/admin/blog-posts`
**إدارة المدونة:**
```
✅ كتابة مقالات جديدة
✅ Rich text editor
✅ Featured image
✅ Categories & Tags
✅ SEO settings
✅ Schedule publishing
```

**SEO Fields:**
- Meta title
- Meta description
- Focus keywords
- OG image

### Settings `/admin/settings`
**الإعدادات العامة:**
```
📌 Site Name (AR/EN)
📌 Site Description
📌 Contact Info
📌 Social Media Links
📌 Logo
📌 Favicon
📌 Google Analytics
📌 Custom CSS/JS
```

## 🌐 التبديل بين اللغات

### طريقة التبديل:
1. انقر على أيقونة 🌐 في الـ navbar
2. يتغير الموقع بالكامل فوراً
3. الاتجاه يتغير تلقائياً (RTL/LTR)

### ما يتغير:
- ✅ جميع النصوص
- ✅ اتجاه الصفحة
- ✅ المحتوى من CMS
- ✅ التاريخ والأرقام

### إضافة/تعديل ترجمات:
```typescript
// File: /src/app/context/LanguageContext.tsx
const translations = {
  ar: {
    // الترجمة العربية هنا
  },
  en: {
    // English translation here
  }
};
```

## 🎨 التخصيص

### تغيير الألوان الرئيسية

**الطريقة 1: Tailwind Classes**
```tsx
// في أي component
<div className="bg-blue-600"> // غيّر blue إلى أي لون
```

**الطريقة 2: Theme Variables**
```css
/* File: /src/styles/theme.css */
:root {
  --primary: #yourColor;
}
```

### تغيير الخطوط

```css
/* File: /src/styles/fonts.css */
@import url('https://fonts.googleapis.com/css2?family=YourFont');

/* File: /src/styles/theme.css */
body {
  font-family: 'YourFont', sans-serif;
}
```

### إضافة صور جديدة

**الطريقة الصحيحة:**
```typescript
// استخدم unsplash_tool للحصول على صور احترافية
import { ImageWithFallback } from './components/figma/ImageWithFallback';

<ImageWithFallback 
  src="URL_HERE"
  alt="Description"
  className="..."
/>
```

### تغيير معلومات الشركة

**Email & Phone:**
```typescript
// File: /src/app/components/TopBar.tsx
<a href="mailto:info@sofcore.com">
// غيّر البريد هنا

<a href="https://wa.me/966500000000">
// غيّر رقم الواتساب
```

**Social Media:**
```typescript
// File: /src/app/components/TopBar.tsx & Footer.tsx
<a href="https://facebook.com/yourpage">
<a href="https://twitter.com/yourhandle">
// الخ...
```

## 🔍 البحث والتصفية

### في الأعمال (Portfolio)
```
1. انقر على "All" لعرض الكل
2. أو اختر فئة معينة
3. التصفية تحدث فوراً
4. Pagination تلقائي
```

### في المدونة
```
1. استخدم شريط البحث
2. أو اختر فئة
3. النتائج تظهر فوراً
```

## 📊 الإحصائيات (Stats)

**عرض في الصفحة الرئيسية:**
```typescript
// File: /src/app/pages/Home.tsx
const stats = [
  { key: 'projects', target: 50 },
  { key: 'clients', target: 150 },
  { key: 'experience', target: 10 },
  { key: 'experts', target: 50 }
];
```

**Counter Animation:**
- يبدأ العد عند رؤية القسم
- Animation سلسة
- يتوقف عند الرقم المستهدف

## 🎭 Animations والحركات

### المستخدمة في الموقع:
1. **Fade In**: عند تحميل العناصر
2. **Slide**: من اليمين/اليسار
3. **Scale**: تكبير/تصغير
4. **Hover Effects**: على الـ cards والأزرار
5. **Parallax**: في الـ Hero section
6. **Counter**: للإحصائيات

### كيفية تعطيل/تفعيل:
```typescript
// في أي component
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.5 }}
>
```

## 📱 Responsive Design

### Breakpoints:
```
sm: 640px   (Mobile Large)
md: 768px   (Tablet)
lg: 1024px  (Desktop)
xl: 1280px  (Large Desktop)
```

### كيفية التحكم:
```tsx
<div className="
  grid-cols-1      // Mobile
  md:grid-cols-2   // Tablet
  lg:grid-cols-4   // Desktop
">
```

## 🚀 نشر الموقع (Deployment)

### قبل النشر:
```
✅ تحديث معلومات الشركة
✅ استبدال الصور بصور حقيقية
✅ تعديل الترجمات
✅ ربط قاعدة البيانات (Supabase)
✅ تغيير بيانات الـ Admin
✅ اختبار جميع الصفحات
✅ اختبار على Mobile & Desktop
```

### الخطوات:
1. **Build المشروع**
2. **رفع على Hosting**
3. **ربط Domain**
4. **SSL Certificate**
5. **Test Production**

## ⚙️ الإعدادات المتقدمة

### Supabase Integration
```typescript
// File: /src/lib/supabase.ts
export const supabase = createClient(
  'YOUR_SUPABASE_URL',
  'YOUR_SUPABASE_ANON_KEY'
);
```

### Environment Variables
```env
VITE_SUPABASE_URL=your_url
VITE_SUPABASE_ANON_KEY=your_key
```

## 🐛 حل المشاكل

### المشكلة: الترجمة لا تظهر
```
✅ تأكد من إضافة المفتاح في translations object
✅ استخدم t("key.subkey") بشكل صحيح
✅ تحقق من الـ console للأخطاء
```

### المشكلة: الصور لا تظهر
```
✅ تحقق من الـ URL صحيح
✅ استخدم unsplash_tool
✅ تأكد من ImageWithFallback component
```

### المشكلة: الـ scroll behavior لا يعمل
```
✅ تأكد من أن Layout محدد في routes
✅ تحقق من console للأخطاء
✅ امسح الـ cache
```

### المشكلة: Admin لا يعمل
```
✅ تأكد من بيانات الدخول
✅ تحقق من AuthContext
✅ تحقق من localStorage
```

## 📞 الدعم والمساعدة

### الملفات المرجعية:
- `/CURRENT_STATUS.md` - الحالة الحالية
- `/QUICK_START_AR.md` - البدء السريع
- `/STICKY_NAVBAR_IMPLEMENTATION.md` - تفاصيل تقنية
- `/USER_GUIDE_AR.md` - هذا الملف

### للاستفسارات:
- اطرح سؤالك هنا
- راجع Documentation
- تحقق من Console للأخطاء

## 🎉 نصائح للنجاح

1. **ابدأ بالمحتوى**: املأ CMS بمحتوى حقيقي
2. **استخدم صور احترافية**: من Unsplash أو مصور محترف
3. **اختبر على أجهزة حقيقية**: Mobile, Tablet, Desktop
4. **SEO مهم**: املأ Meta tags بشكل صحيح
5. **الأداء أولاً**: احرص على سرعة التحميل
6. **Accessibility**: اجعل الموقع متاح للجميع
7. **Testing**: اختبر كل ميزة قبل النشر

## ✅ Checklist قبل الإطلاق

```
□ جميع النصوص محدثة
□ الصور احترافية
□ معلومات الاتصال صحيحة
□ Social media links فعّالة
□ Admin credentials محدثة
□ Supabase متصل
□ جميع الصفحات تعمل
□ Forms تعمل وتحفظ البيانات
□ Responsive على جميع الأجهزة
□ Tested على browsers مختلفة
□ SEO optimized
□ Analytics مُثبّت
□ SSL certificate
□ Backup plan جاهز
```

---

**استمتع بموقعك الجديد!** 🎊

**SOFCore Systems** - حيث الاحترافية تلتقي بالإبداع ✨

---

**آخر تحديث**: مارس 5، 2026  
**النسخة**: 1.0.0  
**الحالة**: 📘 Production Guide
