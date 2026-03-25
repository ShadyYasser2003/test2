# دليل اختبار التحسينات | Performance Testing Guide

## 🎯 نظرة عامة | Overview

هذا الدليل يشرح كيفية اختبار التحسينات المطبقة على الموقع والتأكد من فعاليتها.

---

## 🧪 1. اختبار الخلفية المتحركة | Animated Background Testing

### ✅ اختبار الأجهزة المختلفة

1. **الأجهزة العالية الأداء (Desktop)**
   ```
   افتح Console في المتصفح
   راقب FPS counter (يجب أن يكون ~30 FPS)
   تحقق من عدد الجزيئات (يجب أن يكون 8-12)
   ```

2. **الأجهزة المتوسطة (Tablet)**
   ```
   افتح في وضع Tablet في DevTools
   تحقق من تبسيط الحركات
   راقب الأداء
   ```

3. **الأجهزة المنخفضة (Mobile)**
   ```
   افتح في وضع Mobile
   تحقق من إيقاف الحركة
   تحقق من ظهور الخلفية الثابتة
   ```

### ✅ اختبار Reduced Motion

```javascript
// في Console:
// تفعيل reduced motion
window.matchMedia('(prefers-reduced-motion: reduce)').matches = true;

// التحقق من إيقاف الحركات
// يجب أن ترى خلفية ثابتة بدون حركة
```

### ✅ اختبار Tab Visibility

1. افتح الموقع
2. انتقل إلى tab آخر
3. افتح Task Manager
4. تحقق من انخفاض استهلاك CPU (الحركة متوقفة)
5. ارجع للـ tab
6. تحقق من استئناف الحركة

---

## 📊 2. قياس الأداء | Performance Measurement

### استخدام Chrome DevTools

1. **افتح Chrome DevTools** (F12)
2. **انتقل إلى Performance tab**
3. **ابدأ التسجيل** (Record button)
4. **تفاعل مع الموقع** (scroll, hover, click)
5. **أوقف التسجيل**
6. **راقب المؤشرات:**
   - FPS (يجب أن يكون ~60)
   - CPU usage
   - Memory consumption

### استخدام Lighthouse

1. **افتح Chrome DevTools**
2. **انتقل إلى Lighthouse tab**
3. **اختر:**
   - ✅ Performance
   - ✅ Accessibility
   - ✅ Best Practices
   - ✅ SEO
4. **Generate report**
5. **راقب النتائج:**
   - Performance Score > 90 ✅
   - LCP < 2.5s ✅
   - FID < 100ms ✅
   - CLS < 0.1 ✅

---

## 🖼️ 3. اختبار Lazy Loading للصور | Image Lazy Loading Test

### طريقة الاختبار

1. **افتح Network tab في DevTools**
2. **حدّد "Img" filter**
3. **حمّل الصفحة**
4. **راقب:**
   - الصور فوق الشاشة تُحمّل مباشرة (priority images)
   - الصور خارج الشاشة لا تُحمّل
5. **اعمل Scroll للأسفل**
6. **تحقق من:**
   - الصور تُحمّل تدريجياً
   - ظهور shimmer placeholder قبل التحميل

### التحقق من Progressive Loading

```javascript
// في Console:
performance.getEntriesByType('resource')
  .filter(e => e.initiatorType === 'img')
  .forEach(img => console.log(img.name, img.startTime));

// الصور يجب أن تُحمّل بتسلسل، ليس كلها دفعة واحدة
```

---

## 🎨 4. اختبار المكونات المحسّنة | Component Testing

### اختبار React.memo

1. **افتح React DevTools**
2. **فعّل "Highlight updates"**
3. **تفاعل مع الموقع:**
   - غيّر الفلتر في Portfolio
   - انتقل بين الصفحات
4. **راقب:**
   - الكاردات التي لم تتغير لا تُعاد رسمها
   - فقط المكونات المتأثرة تتحدث

### اختبار useMemo

```javascript
// في Console - راقب الـ re-renders
// يجب أن تكون محدودة جداً
```

---

## 📱 5. اختبار الأجهزة المحمولة | Mobile Testing

### أجهزة حقيقية

1. **افتح على هاتفك**
2. **راقب:**
   - سرعة التحميل
   - سلاسة الحركة
   - استجابة التفاعل
3. **جرّب:**
   - Scroll
   - Click/Tap
   - Navigation

### Chrome Remote Debugging

1. **وصّل هاتفك بالكمبيوتر**
2. **افتح chrome://inspect**
3. **اختر جهازك**
4. **افتح DevTools**
5. **راقب الأداء كما في Desktop**

---

## 🔍 6. اختبارات متقدمة | Advanced Testing

### WebPageTest

1. **اذهب إلى** [webpagetest.org](https://www.webpagetest.org)
2. **أدخل رابط الموقع**
3. **اختر:**
   - موقع جغرافي
   - نوع الجهاز (Mobile/Desktop)
   - سرعة الاتصال
4. **ابدأ الاختبار**
5. **راقب:**
   - First Byte Time
   - Start Render
   - Speed Index
   - Fully Loaded

### Core Web Vitals (Chrome)

1. **افتح Chrome**
2. **اذهب إلى** chrome://flags
3. **فعّل** "Web Vitals"
4. **افتح الموقع**
5. **راقب المؤشرات في الشاشة:**
   - LCP
   - FID
   - CLS

---

## 📋 7. قائمة التحقق | Testing Checklist

### أداء الخلفية المتحركة
- [ ] تعمل بـ 30 FPS stable
- [ ] تتوقف عند تغيير Tab
- [ ] تتوقف على الأجهزة المنخفضة
- [ ] تدعم reduced motion

### تحسينات المكونات
- [ ] لا re-renders زائدة
- [ ] React.memo يعمل بشكل صحيح
- [ ] useMemo محسّن

### Lazy Loading
- [ ] الصور تُحمّل تدريجياً
- [ ] Shimmer placeholder يظهر
- [ ] Priority images تُحمّل مباشرة

### الأداء العام
- [ ] Lighthouse Score > 90
- [ ] LCP < 2.5s
- [ ] FID < 100ms
- [ ] CLS < 0.1
- [ ] سلاسة الحركة
- [ ] استجابة سريعة

### التوافق
- [ ] يعمل على Chrome
- [ ] يعمل على Firefox
- [ ] يعمل على Safari
- [ ] يعمل على Mobile
- [ ] يدعم Reduced Motion

---

## 🐛 8. استكشاف المشاكل | Troubleshooting

### المشكلة: الحركة بطيئة

**الحلول:**
1. تحقق من FPS في DevTools
2. تحقق من عدد الجزيئات
3. تحقق من GPU acceleration
4. راجع `will-change` properties

### المشكلة: الصور لا تُحمّل

**الحلول:**
1. تحقق من Console للأخطاء
2. راجع Network tab
3. تحقق من Intersection Observer
4. راجع `rootMargin` settings

### المشكلة: Re-renders كثيرة

**الحلول:**
1. تحقق من React DevTools
2. راجع dependencies في useMemo/useCallback
3. تحقق من React.memo
4. راجع props passing

### المشكلة: الموقع بطيء على Mobile

**الحلول:**
1. تحقق من Device Detection
2. راجع CSS animations
3. تحقق من Image sizes
4. راجع Bundle size

---

## 📈 9. قياس التحسينات | Measuring Improvements

### قبل vs بعد

| Metric | قبل | بعد | التحسين |
|--------|-----|-----|---------|
| Lighthouse Score | ~70 | >90 | +20 |
| LCP | ~4s | <2.5s | ~40% |
| FPS | متذبذب | 30 stable | ثابت |
| Bundle Size | كبير | محسّن | ~30% |
| Re-renders | كثيرة | محدودة | ~60% |

### أدوات القياس

1. **Chrome DevTools Performance**
2. **Lighthouse**
3. **WebPageTest**
4. **React DevTools**
5. **Bundle Analyzer**

---

## ✅ 10. النتائج المتوقعة | Expected Results

### الأداء العام
- ⚡ تحميل أسرع
- 🎨 حركات سلسة
- 📱 أداء ممتاز على Mobile
- 💪 دعم جميع الأجهزة

### تجربة المستخدم
- 😊 تفاعل سريع
- 🖼️ تحميل تدريجي للصور
- 🎯 حركات ذكية
- ♿ إمكانية وصول محسّنة

---

## 📞 الدعم | Support

إذا واجهت أي مشاكل:
1. راجع `PERFORMANCE_OPTIMIZATIONS.md`
2. تحقق من `IMPLEMENTATION_CHECKLIST.md`
3. راجع Console للأخطاء
4. استخدم React DevTools

---

**آخر تحديث | Last Updated:** March 25, 2026  
**الإصدار | Version:** 1.0.0
