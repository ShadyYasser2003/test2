Professional Sticky Navbar + Smart Top Bar Hide/Show on Scroll

أريد تحسين سلوك الهيدر في موقع SOFCore Systems ليكون احترافي مثل مواقع SaaS الحديثة.

الهدف

الشريط الأسود العلوي (Top Utility Bar) يختفي عند النزول بالـ scroll لتقليل التشتيت وتوفير مساحة.

الـ Navbar يظل ظاهرًا sticky طوال الوقت.

عند الرجوع لأعلى الصفحة (Top) أو عند التمرير لأعلى، الشريط الأسود يظهر مرة أخرى.

✅ السلوك المطلوب بالتفصيل
الحالة 1: المستخدم في أعلى الصفحة (scrollY = 0)

✅ Top Black Bar: ظاهر

✅ Navbar: ظاهر (ثابت/Sticky)

الحالة 2: المستخدم يبدأ ينزل لأسفل (Scrolling Down)

✅ Top Black Bar: يتحرك لأعلى ويختفي (slide up + fade)

✅ Navbar: يظل Sticky في الأعلى

✅ Navbar يأخذ مكان الشريط العلوي تلقائيًا بدون قفزة (no layout jump)

الحالة 3: المستخدم يطلع لأعلى أثناء التصفح (Scrolling Up)

✅ Top Black Bar: يظهر مرة ثانية بسلاسة (slide down + fade)

✅ Navbar: يظل Sticky

الحالة 4: المستخدم يرجع لأول الصفحة بالكامل

✅ Top Black Bar: يظهر طبيعي

✅ Navbar: يظهر طبيعي

🎯 تفاصيل الـ UI/UX المطلوبة
1) Animations (Premium)

استخدام transition ناعم جدًا (200ms – 300ms)

easing احترافي (مثل ease-out / cubic-bezier)

بدون أي اهتزاز أو قفز في الهيدر

2) Sticky Navbar Enhancement

عند scroll:

إضافة خلفية blur خفيفة للـ navbar (backdrop-filter)

ظل خفيف جدًا (subtle shadow)

تقليل padding قليلًا (shrink effect) ليوحي بالاحترافية

3) No Layout Shift

مهم جدًا:

اختفاء الشريط العلوي لا يسبب “نطة” في الصفحة

يتم ذلك عبر:

container ثابت height

أو transform بدل تغيير layout مباشرة

🧠 Scroll Logic Requirements (Behavior)

استخدام scroll direction detection:

إذا scroll down → hide top bar

إذا scroll up → show top bar

إضافة threshold بسيط (مثلاً 20px) لمنع الوميض عند scroll بسيط جدًا

دعم كامل RTL/LTR بدون مشاكل

🧩 Implementation Notes (للتنفيذ في الكود)

فصل TopBar و Navbar كمكونات مستقلة

وضعهم داخل Header wrapper

التحكم في visibility عن طريق state مثل:

isTopBarVisible

lastScrollY

✅ Acceptance Criteria (لازم يتحقق)

الشريط الأسود يختفي عند النزول ويظهر عند الصعود

الـ navbar ثابت دائمًا

animation ناعم جدًا

no layout shift

متوافق Desktop + Mobile

RTL/LTR شغالين 100%