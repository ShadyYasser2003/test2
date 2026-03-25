# ✅ قائمة التحقق السريع - SOFCore Systems

## 🎯 للبدء الفوري (بدون Supabase)

- [ ] `npm install`
- [ ] `npm run dev`
- [ ] افتح `http://localhost:3000`
- [ ] ✨ يعمل! البيانات من localStorage

---

## 🚀 للإنتاج (مع Supabase)

### المرحلة 1: إنشاء المشروع
- [ ] إنشاء حساب في [Supabase](https://supabase.com)
- [ ] إنشاء مشروع جديد
- [ ] الحصول على Project URL و Anon Key

### المرحلة 2: ربط المشروع
- [ ] نسخ `.env.example` إلى `.env`
- [ ] ملء `VITE_SUPABASE_PROJECT_ID`
- [ ] ملء `VITE_SUPABASE_ANON_KEY`
- [ ] إعادة تشغيل السيرفر

### المرحلة 3: قاعدة البيانات
- [ ] فتح Supabase SQL Editor
- [ ] تشغيل `supabase-blog-schema.sql`
- [ ] التحقق: `SELECT * FROM blog_categories;`
- [ ] يجب أن يظهر 3 فئات ✅

### المرحلة 4: Storage
- [ ] تشغيل `supabase-storage-setup.sql`
- [ ] أو إنشاء bucket `blog-images` من UI
- [ ] التحقق: Storage > blog-images يجب أن يظهر

### المرحلة 5: الاختبار
- [ ] فتح `/admin/blog-posts`
- [ ] إضافة مقال جديد
- [ ] رفع صورة
- [ ] حفظ ومشاهدة في `/blog`

---

## 🐛 إذا واجهت مشكلة

### خطأ في SQL؟
- [ ] تأكد من استخدام `supabase-storage-setup.sql` المحدّث
- [ ] لا تستخدم `ALTER TABLE storage.objects`
- [ ] جرب الطريقة الثانية (UI) في `STORAGE_SETUP_GUIDE.md`

### لا يتصل بـ Supabase؟
- [ ] تحقق من `.env` - الملف موجود؟
- [ ] تحقق من القيم - نسختها بشكل صحيح؟
- [ ] أعد تشغيل السيرفر (Ctrl+C ثم npm run dev)
- [ ] ✅ لا مشكلة! يعمل مع localStorage

### صفحة فارغة؟
- [ ] افتح Console (F12)
- [ ] ابحث عن أخطاء حمراء
- [ ] أعد تحميل الصفحة (Ctrl+Shift+R)

---

## 📚 الوثائق الكاملة

| الملف | الوصف |
|------|--------|
| `README_AR.md` | دليل شامل للمشروع |
| `SUPABASE_COMPLETE_SETUP.md` | إعداد Supabase من الصفر |
| `BLOG_SETUP_GUIDE.md` | دليل نظام المدونة |
| `STORAGE_SETUP_GUIDE.md` | دليل رفع الصور |

---

## ⚡ اختصارات مفيدة

```bash
# تثبيت
npm install

# تشغيل
npm run dev

# بناء للإنتاج
npm run build

# مسح Cache
rm -rf node_modules
npm install
```

---

## 🎉 عند الانتهاء

- [ ] ✅ الموقع يعمل
- [ ] ✅ لوحة التحكم تعمل
- [ ] ✅ يمكن إضافة مقالات
- [ ] ✅ يمكن رفع صور
- [ ] ✅ تبديل اللغة يعمل

**مبروك! جاهز للاستخدام** 🎉

---

## 📞 محتاج مساعدة؟

1. راجع ملف README_AR.md - قسم "حل المشاكل"
2. راجع Console للأخطاء
3. تأكد من تشغيل جميع SQL scripts
4. جرب وضع Demo (بدون Supabase)

---

**تم! 🚀**
