# 🚀 SOFCore Systems - موقع الشركة

موقع شركة عربي حديث متعدد اللغات (عربي/إنجليزي) مع نظام إدارة محتوى CMS كامل.

---

## ✨ المميزات

### 🌐 الصفحات الرئيسية
- ✅ الصفحة الرئيسية - Home
- ✅ من نحن - About Us
- ✅ الخدمات - Services
- ✅ أعمالنا - Portfolio
- ✅ آراء العملاء - Testimonials
- ✅ المدونة - Blog
- ✅ انضم إلينا - Join Us
- ✅ اتصل بنا - Contact Us

### 🎨 تقنيات حديثة
- ⚡ **React 18** + **TypeScript**
- 🎨 **Tailwind CSS v4** - تصميم احترافي
- 🌊 **Motion (Framer Motion)** - تأثيرات حركية متقدمة
- 🗄️ **Supabase** - قاعدة بيانات وتخزين سحابي
- 🔄 **React Router** - تنقل متعدد الصفحات

### 🌍 متعدد اللغات
- 🇸🇦 العربية (RTL)
- 🇬🇧 الإنجليزية (LTR)
- 🔄 تبديل لغة ذكي في شريط التنقل

### 📝 نظام المدونة الكامل
- ✍️ إنشاء وتحرير المقالات
- 📂 إدارة الفئات
- 🖼️ رفع الصور
- 🏷️ Tags ومعلومات SEO
- 🌐 دعم كامل للغتين
- 📱 تصميم متجاوب

### 🛡️ لوحة تحكم إدارية (CMS)
- 📊 Dashboard شامل
- 📝 إدارة الفئات والمشاريع
- ✍️ إدارة المدونة
- 📄 إدارة صفحات CMS
- ⚙️ الإعدادات العامة
- 👥 إدارة المستخدمين والأدوار

### 🔄 نظام هجين (Hybrid System)
- **Supabase** - مصدر بيانات أساسي للإنتاج
- **localStorage** - نظام احتياطي للتجربة الفورية
- يعمل بدون إعداد! 🎉

---

## 🚀 البدء السريع

### 1. التثبيت
```bash
npm install
```

### 2. التشغيل
```bash
npm run dev
```

### 3. الوصول
- **الموقع**: `http://localhost:3000`
- **لوحة التحكم**: `http://localhost:3000/admin`

✅ **يعمل مباشرة!** البيانات النموذجية محملة تلقائياً

---

## 📚 أدلة الإعداد

### للتجربة الفورية
لا حاجة لأي إعداد! الموقع يعمل مع بيانات تجريبية في localStorage.

### للإنتاج (Production)

#### 1️⃣ إعداد Supabase
📖 **اتبع**: `SUPABASE_COMPLETE_SETUP.md`

خطوات سريعة:
1. إنشاء حساب Supabase مجاني
2. إنشاء مشروع جديد
3. تشغيل SQL scripts
4. نسخ بيانات الاتصال إلى `.env`

#### 2️⃣ إعداد قاعدة البيانات
📖 **اتبع**: `BLOG_SETUP_GUIDE.md`

تشغيل:
```sql
-- في Supabase SQL Editor
-- نفّذ محتوى هذا الملف:
supabase-blog-schema.sql
```

#### 3️⃣ إعداد Storage للصور
📖 **اتبع**: `STORAGE_SETUP_GUIDE.md`

تشغيل:
```sql
-- في Supabase SQL Editor
-- نفّذ محتوى هذا الملف:
supabase-storage-setup.sql
```

---

## 📂 هيكل المشروع

```
/
├── src/
│   ├── app/
│   │   ├── api/              # APIs & Data Providers
│   │   │   ├── blogApi.ts                 # API موحد (Hybrid)
│   │   │   ├── blogSupabaseProvider.ts    # Supabase Provider
│   │   │   ├── blogLocalStorage.ts        # localStorage Provider
│   │   │   └── uploadApi.ts               # رفع الصور
│   │   ├── components/       # React Components
│   │   ├── context/          # Context Providers
│   │   ├── pages/            # الصفحات
│   │   │   ├── Home.tsx
│   │   │   ├── Blog.tsx
│   │   │   ├── BlogDetails.tsx
│   │   │   └── admin/        # لوحة التحكم
│   │   └── App.tsx
│   ├── lib/
│   │   └── supabase.ts       # Supabase Client
│   └── styles/               # CSS Styles
├── utils/
│   └── supabase/
│       └── info.ts           # معلومات الاتصال
├── supabase-blog-schema.sql       # SQL: جداول المدونة
├── supabase-storage-setup.sql     # SQL: إعداد Storage
├── .env.example                    # مثال ملف البيئة
└── README_AR.md                    # هذا الملف
```

---

## 🎯 الصفحات والمسارات

### الصفحات العامة
- `/` - الصفحة الرئيسية
- `/about` - من نحن
- `/services` - الخدمات
- `/portfolio` - أعمالنا
- `/testimonials` - آراء العملاء
- `/blog` - المدونة
- `/blog/:slug` - تفاصيل المقال
- `/join-us` - انضم إلينا
- `/contact` - اتصل بنا

### لوحة التحكم الإدارية
- `/admin` - Dashboard
- `/admin/categories` - إدارة الفئات
- `/admin/projects` - إدارة المشاريع
- `/admin/blog-categories` - فئات المدونة
- `/admin/blog-posts` - مقالات المدونة
- `/admin/pages` - صفحات CMS
- `/admin/settings` - الإعدادات
- `/admin/users` - المستخدمين

---

## 🔧 التخصيص

### تغيير اسم الشركة
ابحث عن `SOFCore Systems` في جميع الملفات واستبدله باسم شركتك.

### تغيير الألوان
عدّل ملف `/src/styles/theme.css`:
```css
:root {
  --color-primary: #your-color;
  --color-secondary: #your-color;
}
```

### إضافة صفحات جديدة
1. أنشئ component في `/src/app/pages/`
2. أضف route في `/src/app/routes.ts`
3. أضف رابط في Navbar

---

## 🔐 الأمان

### RLS (Row Level Security)
تم تفعيله على جميع الجداول ✅

### Policies المطبقة:
- **قراءة عامة**: المحتوى المنشور فقط
- **كتابة/تعديل/حذف**: للمستخدمين المسجلين فقط

### للإنتاج:
راجع `SUPABASE_COMPLETE_SETUP.md` - الجزء 6 (الأمان)

---

## 📊 البيانات النموذجية

### عند التشغيل الأول:
- ✅ 3 فئات مدونة
- ✅ 3 مقالات احترافية
- ✅ بيانات كاملة بالعربي والإنجليزي
- ✅ صور من Unsplash

### في لوحة التحكم:
يمكنك:
- تعديل البيانات النموذجية
- حذفها وإضافة بياناتك الخاصة
- كل شيء يُحفظ تلقائياً

---

## 🐛 حل المشاكل

### الموقع لا يعمل؟
```bash
# تأكد من تثبيت Dependencies
npm install

# امسح cache وأعد التشغيل
rm -rf node_modules
npm install
npm run dev
```

### Supabase لا يتصل؟
1. تحقق من `.env`
2. تأكد من صحة Project ID و Anon Key
3. أعد تشغيل السيرفر
4. **لا مشكلة!** الموقع يعمل مع localStorage

### أخطاء TypeScript؟
```bash
# تحديث types
npm install --save-dev @types/react @types/react-dom
```

### صفحة فارغة؟
1. افتح Console (F12)
2. ابحث عن رسائل خطأ
3. تأكد من وجود بيانات في localStorage
4. أعد تحميل الصفحة

---

## 🚀 النشر (Deployment)

### على Netlify:
```bash
npm run build
# ثم ارفع مجلد dist/
```

### على Vercel:
```bash
vercel deploy
```

### المتغيرات المطلوبة:
```
VITE_SUPABASE_PROJECT_ID=xxx
VITE_SUPABASE_ANON_KEY=xxx
```

---

## 📈 الإحصائيات

- 🚀 **15+ صفحة** كاملة
- 🎨 **50+ مكون** React
- 🌍 **دعم لغتين** كامل
- 📱 **100% Responsive**
- ⚡ **Performance optimized**
- 🔒 **Production ready**

---

## 📞 الدعم

### الوثائق:
- `README_AR.md` - هذا الملف
- `SUPABASE_COMPLETE_SETUP.md` - إعداد شامل
- `BLOG_SETUP_GUIDE.md` - دليل المدونة
- `STORAGE_SETUP_GUIDE.md` - دليل الصور

### مشكلة تقنية؟
1. افتح Console (F12)
2. ابحث عن رسائل الخطأ
3. راجع أدلة الإعداد
4. تحقق من ملفات SQL

---

## 🎓 تقنيات مستخدمة

| التقنية | الاستخدام |
|---------|-----------|
| React 18 | Frontend Framework |
| TypeScript | Type Safety |
| Tailwind CSS v4 | Styling |
| Motion | Animations |
| Supabase | Backend & Database |
| React Router | Routing |
| Lucide React | Icons |
| Recharts | Charts |

---

## ✨ الميزات المتقدمة

### 🎨 تأثيرات حركية احترافية
- Hover effects على الكاردات
- Smooth transitions
- Parallax scrolling
- Reveal animations

### 🔍 SEO Optimized
- Dynamic meta tags
- Structured data
- Open Graph tags
- Sitemap ready

### 📱 Mobile First
- Responsive design
- Touch optimized
- Fast loading
- PWA ready

---

## 🎯 الخطوات التالية

بعد الإعداد:

1. ✏️ **أضف محتوى حقيقي** في لوحة التحكم
2. 🎨 **خصص التصميم** حسب هوية شركتك
3. 📸 **ارفع صور** منتجاتك/خدماتك
4. 🚀 **انشر الموقع** على الإنترنت
5. 📊 **راقب الأداء** والزيارات

---

## 📜 الترخيص

هذا المشروع مطور خصيصاً لـ **SOFCore Systems**.

---

## 👨‍💻 المطورون

**SOFCore Systems Development Team**

---

## 🙏 شكر خاص

- [React](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Supabase](https://supabase.com)
- [Unsplash](https://unsplash.com) للصور

---

<div align="center">

**صُنع بـ ❤️ بواسطة SOFCore Systems**

🌟 إذا أعجبك المشروع، شاركه مع أصدقائك!

</div>
