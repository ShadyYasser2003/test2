دمج الهيدر (Navigation Bar) داخل خلفية الـ Hero Section بشكل سلس، مستوحى من تصميم Digit Fans، بحيث:
1. إزالة الفصل البصري

    حذف أي border أو background-color صلب من الهيدر
    جعل الهيدر شفاف بالكامل (transparent) ليندمج مع الخلفية الداكنة

2. خلفية موحدة ممتدة

    تمديد الخلفية الداكنة (Dark gradient + geometric network lines) من أعلى الصفحة لتشمل الهيدر والـ Hero معاً كوحدة واحدة
    إضافة تأثير الخطوط الهندسية المتصلة (Connected dots/nodes) عبر كامل المنطقة

3. تأثير Sticky Header

    عند التمرير للأسفل: يظهر backdrop-blur خفيف مع background: rgba(0,0,0,0.7) للحفاظ على قراءة النصوص
    انتقال سلس بـ transition عند تغيير الحالة

4. شريط المعلومات العلوي (Top Bar)

    الإبقاء عليه لكن بشفافية أعلى وتصغير حجمه
    دمجه بصرياً مع الخلفية بدون حدود فاصلة

التغييرات في Figma
الطبقات (Layers):

📁 Hero Section (Full-bleed)
  ├── 🖼 Background (Dark gradient + mesh)
  ├── ✨ Geometric Lines Overlay (opacity 30-40%)
  ├── 📌 Top Info Bar (transparent, position: absolute)
  ├── 📌 Navigation Bar (transparent, position: absolute)
  ├── 📝 Hero Content (title, subtitle, CTAs)
  └── 📊 Stats Cards

المواصفات التقنية:
العنصر	القيمة الحالية	القيمة الجديدة
Header BG	#1a2332 solid	transparent
Header Position	relative	absolute / fixed
Hero padding-top	0	120px (لتعويض ارتفاع الهيدر)
Background extent	Hero فقط	من أعلى الصفحة
Top Bar border	1px solid	none
الألوان والتدرجات:

    الخلفية الرئيسية: linear-gradient(180deg, #0a1628 0%, #132238 50%, #1a2d47 100%)
    الخطوط الهندسية: rgba(100, 180, 255, 0.15) — نقاط وخطوط متصلة
    نقاط التوهج: rgba(59, 130, 246, 0.4) عند نقاط التقاطع
    لون CTA الأساسي: يبقى الأزرق #3B82F6

النتيجة المتوقعة

✅ انطباع أول أقوى وأكثر احترافية
✅ تجربة بصرية سلسة بدون قطع
✅ تصميم عصري يتماشى مع أفضل الممارسات
✅ الحفاظ على هوية SOFCore مع تحسين العرض