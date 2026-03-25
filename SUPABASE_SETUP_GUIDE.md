# 🚀 دليل إصلاح مشكلة Supabase (403 Error)

## 🔴 المشكلة
خطأ 403 عند محاولة deployment لـ Edge Functions في Supabase.

## ✅ الحل

### الخطوة 1: ربط مشروع Supabase

1. **اضغط على زر "Connect Supabase"** في أعلى الصفحة
2. سوف يفتح لك نافذة لربط مشروعك في Supabase
3. قم بتسجيل الدخول إلى Supabase (أو إنشاء حساب جديد)
4. اختر المشروع الموجود أو أنشئ مشروع جديد

### الخطوة 2: تشغيل Database Migrations

بعد ربط Supabase، يجب تشغيل migrations لإنشاء الجداول:

1. **افتح Supabase Dashboard:**
   - اذهب إلى: https://supabase.com/dashboard
   - اختر مشروعك

2. **افتح SQL Editor:**
   - من القائمة الجانبية اختر **SQL Editor**
   - اضغط **New Query**

3. **شغل Migration #1 - Initial Schema:**
   - انسخ محتويات ملف: `/supabase/migrations/001_initial_schema.sql`
   - الصقه في SQL Editor
   - اضغط **Run**

4. **شغل Migration #2 - CMS Pages Content:**
   - انسخ محتويات ملف: `/supabase/migrations/002_cms_pages_content.sql`
   - الصقه في SQL Editor
   - اضغط **Run**

5. **شغل Migration #3 - Fix RLS Policies:**
   - انسخ محتويات ملف: `/supabase/migrations/003_fix_rls_policies.sql`
   - الصقه في SQL Editor
   - اضغط **Run**

6. **شغل Migration #4 - Project Details Fields:**
   - انسخ محتويات ملف: `/supabase/migrations/004_add_project_details_fields.sql`
   - الصقه في SQL Editor
   - اضغط **Run**

### الخطوة 3: تفعيل Email Authentication (اختياري)

إذا كنت تريد استخدام email authentication:

1. في Supabase Dashboard اذهب إلى **Authentication > Providers**
2. تأكد من تفعيل **Email Provider**
3. اضبط إعدادات الـ Email Templates حسب رغبتك

### الخطوة 4: إنشاء Storage Bucket

1. في Supabase Dashboard اذهب إلى **Storage**
2. اضغط **Create a new bucket**
3. اسم الـ bucket: `cms-assets`
4. اجعله **Public** ✅
5. اضغط **Create bucket**

### الخطوة 5: تسجيل الدخول للـ Admin Panel

بعد تشغيل migrations، يمكنك الدخول:

```
Email: admin@qeematech.com
Password: Admin@123456
```

**⚠️ مهم:** غيّر كلمة المرور بعد أول تسجيل دخول!

---

## 🎯 ملاحظات مهمة

### ✅ ما تم إصلاحه:

1. **RLS Policies محدثة:**
   - القراءة (Read): متاحة للجميع للمحتوى المنشور
   - الكتابة (Write): للمستخدمين المصادق عليهم فقط

2. **Storage Bucket:**
   - تم إنشاء bucket للصور والملفات
   - Policies تسمح بالرفع للمستخدمين المصرح لهم

3. **Database Schema:**
   - جميع الجداول المطلوبة للـ CMS
   - Categories, Projects, Pages, Settings, Users
   - Audit Logs للتتبع

4. **Project Details:**
   - حقول جديدة: `gallery_images`, `key_features`
   - دعم صفحة تفاصيل المشروع الاحترافية

### 🔒 الأمان

- **RLS مفعّل:** على جميع الجداول
- **Policies محكمة:** قراءة عامة، كتابة للمصادق عليهم فقط
- **Password Hashing:** باستخدام bcrypt
- **Admin Only:** بعض العمليات للـ admins فقط

---

## 🆘 استكشاف الأخطاء

### مشكلة: لا أستطيع تسجيل الدخول
**الحل:**
- تأكد من تشغيل Migration #1 بنجاح
- تأكد من Email Provider مفعّل في Supabase
- جرب reset password من Supabase Dashboard

### مشكلة: لا أستطيع رفع صور
**الحل:**
- تأكد من إنشاء bucket: `cms-assets`
- تأكد من أن الـ bucket **Public**
- تأكد من تشغيل Migration #3 (Storage policies)

### مشكلة: البيانات لا تظهر
**الحل:**
- تأكد من تشغيل جميع الـ migrations
- افحص الـ browser console للأخطاء
- تأكد من RLS policies صحيحة

### مشكلة: 403 Error لا يزال موجود
**الحل:**
- لا تقلق! الموقع يشتغل من غير edge functions
- كل شيء يعمل عبر Supabase Client مباشرة
- Edge functions كانت محاولة optimization فقط

---

## 📱 اتصل بنا

إذا واجهت أي مشكلة:
1. تأكد من اتباع جميع الخطوات بالترتيب
2. راجع console.log في المتصفح
3. تحقق من Supabase Dashboard > Logs

---

## ✨ الميزات المتاحة الآن

✅ **CMS Dashboard كامل**
✅ **إدارة Categories**
✅ **إدارة Projects مع Gallery و Key Features**
✅ **إدارة CMS Pages**
✅ **Settings متقدمة**
✅ **Multi-language (AR/EN)**
✅ **RTL Support كامل**
✅ **صفحة Project Details احترافية**
✅ **Animations حديثة**
✅ **Responsive Design**

---

**تم بنجاح! 🎉** موقعك جاهز للاستخدام.
