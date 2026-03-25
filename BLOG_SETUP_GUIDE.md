# دليل إعداد نظام المدونة - SOFCore Systems

## 📌 نظرة عامة

تم تطوير نظام مدونة هجين (Hybrid) يعتمد على:
- **Supabase** كمصدر بيانات أساسي (لإنتاج الموقع)
- **localStorage** كنظام احتياطي (للعرض التجريبي)

### المزايا:
✅ البيانات مشتركة بين جميع المستخدمين (عبر Supabase)  
✅ صديق لمحركات البحث (SEO)  
✅ قابل للتوسع والإنتاج  
✅ يعمل حتى بدون Supabase (Demo Mode)  

---

## 🚀 طريقة الإعداد

### الخطوة 1: إنشاء مشروع Supabase

1. انتقل إلى [Supabase Dashboard](https://app.supabase.com)
2. أنشئ مشروعاً جديداً
3. انتظر حتى يكتمل الإنشاء

### الخطوة 2: إنشاء جداول قاعدة البيانات

افتح **SQL Editor** في Supabase Dashboard، ثم انسخ والصق محتوى ملف:

```
supabase-blog-schema.sql
```

هذا سينشئ:
- جدول `blog_categories` (فئات المدونة)
- جدول `blog_posts` (المقالات)
- بيانات تجريبية (3 فئات + 3 مقالات)
- Indexes للأداء
- Row Level Security (RLS)
- Triggers للتحديث التلقائي

### الخطوة 3: ربط المشروع

لا حاجة لتغيير أي شيء! النظام متصل بالفعل عبر:

```typescript
/src/app/api/blogSupabaseProvider.ts
```

---

## 🎯 كيف يعمل النظام؟

### الآلية الهجينة (Supabase + localStorage)

```
┌─────────────────────────────────────┐
│   Blog API Layer (blogApi.ts)       │
└─────────────────────────────────────┘
                 │
         ┌───────┴───────┐
         ▼               ▼
  ┌──────────┐    ┌──────────────┐
  │ Supabase │    │ localStorage │
  │ (Primary)│    │ (Fallback)   │
  └──────────┘    └──────────────┘
```

عند طلب البيانات:
1. ✅ يحاول الاتصال بـ Supabase أولاً
2. ❌ إذا فشل → يستخدم localStorage تلقائياً
3. 📝 يظهر تحذير في Console للمطور

---

## 📂 هيكل الملفات

```
/src/app/api/
  ├── blogApi.ts                   # الواجهة الموحدة (Hybrid API)
  ├── blogSupabaseProvider.ts      # Supabase Provider
  ├── blogLocalStorage.ts          # localStorage Provider
  └── config.ts                    # إعدادات API

/src/app/pages/
  ├── Blog.tsx                     # صفحة قائمة المدونة
  ├── BlogDetails.tsx              # صفحة تفاصيل المقال
  └── admin/
      ├── BlogPosts.tsx            # إدارة المقالات
      ├── BlogPostForm.tsx         # إضافة/تعديل مقال
      └── BlogCategories.tsx       # إدارة الفئات
```

---

## 🔧 وظائف النظام

### 1. صفحة المدونة العامة (`/blog`)
- عرض جميع المقالات المنشورة
- فلترة حسب الفئة
- بحث في العناوين والمحتوى
- دعم اللغتين (عربي/إنجليزي)
- Pagination

### 2. صفحة تفاصيل المقال (`/blog/:slug`)
- عرض المقال الكامل
- معلومات الكاتب
- وقت القراءة
- مشاركة على وسائل التواصل
- مقالات ذات صلة
- SEO metadata ديناميكي

### 3. لوحة التحكم الإدارية

#### إدارة الفئات (`/admin/blog-categories`)
- إضافة فئة جديدة
- تعديل فئة موجودة
- حذف فئة (مع التحقق من الارتباط بالمقالات)
- ترتيب الفئات
- تفعيل/إلغاء التفعيل

#### إدارة المقالات (`/admin/blog-posts`)
- إضافة مقال جديد
- تعديل مقال موجود
- حذف مقال
- تغيير الحالة (Draft / Published)
- رفع صور
- إضافة Tags
- دعم كامل للـ SEO

---

## 🌍 دعم اللغات

كل محتوى يدعم العربية والإنجليزية:

- `title_ar` / `title_en`
- `excerpt_ar` / `excerpt_en`
- `content_ar` / `content_en`
- `seo_title_ar` / `seo_title_en`
- `seo_description_ar` / `seo_description_en`

التبديل بين اللغات يتم تلقائياً حسب اختيار المستخدم.

---

## 🔐 الأمان (Row Level Security)

تم تفعيل RLS على الجداول:

### للقراءة (Public):
- يمكن لأي شخص قراءة الفئات النشطة
- يمكن لأي شخص قراءة المقالات المنشورة

### للكتابة (Admin):
- يحتاج إلى تسجيل دخول (Authenticated)
- يمكن للمدراء فقط إضافة/تعديل/حذف المحتوى

---

## 📊 البيانات النموذجية

عند تشغيل SQL Script، ستحصل على:

### فئات:
1. تقنية / Technology
2. تطوير البرمجيات / Software Development
3. تصميم / Design

### مقالات:
1. مستقبل الذكاء الاصطناعي في تطوير البرمجيات
2. أفضل الممارسات في React 2024
3. مبادئ تصميم واجهات المستخدم الحديثة

---

## 🐛 استكشاف الأخطاء

### المشكلة: لا تظهر المقالات
**الحل:**
1. افتح Console في المتصفح
2. إذا رأيت `📦 Using localStorage fallback` → Supabase غير متصل
3. تحقق من SQL Schema في Supabase
4. تأكد من اكتمال Migration

### المشكلة: خطأ عند الإضافة/التعديل
**الحل:**
1. تأكد من تسجيل الدخول كمدير
2. تحقق من RLS Policies في Supabase
3. افتح Network tab للتحقق من الطلبات

### المشكلة: المقالات تظهر فقط من localStorage
**الحل:**
- هذا طبيعي إذا لم يتم إعداد Supabase
- النظام يعمل بشكل صحيح في Demo Mode
- لتفعيل Supabase اتبع خطوات الإعداد أعلاه

---

## 🎨 التخصيص

### إضافة حقول جديدة:

1. أضف العمود في Supabase:
```sql
ALTER TABLE blog_posts 
ADD COLUMN featured BOOLEAN DEFAULT false;
```

2. حدّث الـ interface في `blogApi.ts`:
```typescript
export interface BlogPost {
  // ... existing fields
  featured?: boolean;
}
```

3. حدّث mappers في `blogSupabaseProvider.ts`

### تغيير التصميم:
- عدّل `/src/app/pages/Blog.tsx` للقائمة
- عدّل `/src/app/pages/BlogDetails.tsx` للتفاصيل

---

## 📈 التوسع المستقبلي

### ميزات مقترحة:
- ✏️ محرر نصوص غني (Rich Text Editor)
- 📝 نظام تعليقات
- ❤️ إعجابات ومشاركات
- 📧 اشتراكات البريد الإلكتروني
- 🔍 بحث متقدم
- 📊 إحصائيات القراءة
- 🏷️ فلترة حسب Tags
- 🌟 مقالات مميزة
- 👤 نظام مؤلفين متعدد

---

## 💡 نصائح مهمة

1. **استخدم Supabase في Production**: للحصول على بيانات مشتركة ومزامنة
2. **localStorage للعرض التوضيحي فقط**: البيانات محلية لكل متصفح
3. **اختبر RLS Policies**: تأكد من أن الزوار لا يمكنهم التعديل
4. **احتفظ بنسخة احتياطية**: صدّر البيانات بانتظام من Supabase
5. **راقب الأداء**: استخدم Indexes المناسبة

---

## 📞 الدعم

إذا واجهت أي مشكلة:
1. تحقق من Console للرسائل التحذيرية
2. راجع Supabase Dashboard للأخطاء
3. تأكد من صحة SQL Schema

---

**تم التطوير بواسطة SOFCore Systems** 🚀
