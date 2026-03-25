SOFCore Systems Hero Redesign (Static + Animated Background Ready)
1) الهدف

إعادة تصميم Hero Section للموقع بحيث يصبح:

Premium / Modern SaaS / Enterprise Tech

يعكس: Innovation + Reliability + Modern Digital Solutions

حذف الصورة بالكامل (التي على الشمال) والاعتماد على:

اسم الشركة

وصف مختصر

زرّين CTA

المطلوب: استبدال التصميم القديم للـ Hero بالكامل وتقديم Version جديد جاهز للتنفيذ في Figma ومهيّأ للأنيميشن في React/TS.

2) Layout الجديد (بدون صورة)
Layout Direction (RTL)

المحتوى كله يتمركز في مساحة “Hero Content” جهة اليمين/الوسط حسب المقاس.

الخلفية هي عنصر الجمال الأساسي (بدون صور).

مقاسات الفريم

Desktop: 1440×820 (أساسي في التصميم)

Large: 1920×900 (Preview)

Mobile: 390×844

Tablet: 768×900

لازم المصمم يعمل AutoLayout/Constraints بحيث يشتغل Responsive بسهولة.

3) Hierarchy للمحتوى

داخل “Hero Content Container”:

Badge صغير (اختياري) فوق العنوان
مثال: “الشركة الرائدة في التقنية”

شكل: Pill / Capsule

خلفية: شفافة + border خفيف + glow بسيط

H1: SOFCore Systems

يكون كبير وواضح

Letter spacing بسيط

ممكن Highlight بسيط على كلمة “Systems” ب Gradient خفيف (اختياري)

Subheading
“نقدم حلول تقنية متكاملة لتطوير المواقع والتطبيقات”

Line height مريح

لون أبيض/رمادي فاتح (مش أبيض 100% لتباين أفضل)

CTA Buttons

Primary: “أحدث أعمالنا”

Secondary: “تواصل معنا”

لازم يكون بينهم spacing واضح

Hover states يتم تسليمها في Figma

لا نضيف عناصر زيادة (rating/avatars) إلا لو عايزها — الافتراضي: نظيف وبسيط.

4) الخلفية الجديدة (Tech Abstract Premium)
الفكرة العامة

خلفية Tech Abstract بدون صور:

Network Nodes + Lines (شبكة اتصال)

Subtle circuit traces

Soft particles

Very subtle dotted grid

Glow gradients باللون الأزرق

شرط مهم جدًا

الخلفية لازم تكون داكنة كفاية لضمان قراءة النص الأبيض + الأزرار بوضوح ممتاز.

5) توزيع قوة الخلفية داخل الهيرو

بما إن مفيش صورة على الشمال الآن، نحتاج توزيع متوازن:

Area خلف النص والـ CTA (يمين/وسط):
تكون “أهدى” شوية + Overlay لتحسين القراءة.

الأطراف (يمين أعلى / يمين أسفل / يسار):
التفاصيل التقنية تزيد (nodes/lines/wave) لخلق إحساس العمق والـ premium.

الهدف: الخلفية تبقى جميلة لكن ما تزحمش فوق العنوان والأزرار.

6) الـ Animation Requirements (Motion Specs للتنفيذ في React/TS)

المصمم لازم يبني الخلفية كـ “طبقات” بحيث تتحول بسهولة لـ Animation.

A) Particles Layer (نقط متحركة)

حركة بطيئة جدًا (Slow drift)

Density متوسط (مش كتير)

Opacity منخفض + blur خفيف

Variation في الأحجام (صغير جدًا) لإحساس العمق

B) Network Lines Layer

خطوط تربط نقاط قريبة فقط

Glow بسيط

الخطوط تظهر وتختفي تدريجيًا (fade in/out)

C) Mouse Interaction (اختياري)

عند Hover: “focus area” حول المؤشر

تزيد وضوح خطوط الاتصال فقط بالقرب من المؤشر

بدون تأثيرات مزعجة

D) Bottom Data Wave

موجة/شريط بيانات ناعم جدًا أسفل الهيرو

حركة Loop بطيئة

لا تتعارض مع الأزرار

المطلوب أن الحركة تكون “Calm & Premium”، مش ألعاب.

7) Color Palette (نهائي)

Base: #020617 / #0B1220 (navy قريب للأسود)

Deep Blue: #0B2A6F – #0A3A8C

Electric Blue: #2563EB – #3B82F6

Cyan Highlight: #22D3EE (بنسبة قليلة جدًا)

Text: #FFFFFF + secondary text (#E5E7EB أو ما يعادلها)

المصمم يسلّم Color Styles داخل Figma كـ Tokens.

8) Readability Overlay (إلزامي)

لازم المصمم يضيف Layer Overlay فوق الخلفية:

Gradient أو soft vignette خلف النص

يضمن contrast عالي

Overlay Suggested (كمفهوم):

من ناحية النص: opacity أعلى

يقل تدريجيًا ناحية الأطراف

9) Figma Layering Structure (مهم جدًا للتسليم)

داخل Frame: “Hero v2”

BG_BaseGradient

BG_SubtleGridDots

BG_Particles (static reference)

BG_NetworkNodes

BG_ConnectionLines

BG_CircuitTraces (very subtle)

BG_BottomWave

BG_ReadabilityOverlay

Hero_Content (AutoLayout)

Badge

H1

Subheading

CTA group

لازم كل Layer يكون مسمّى بوضوح + مرتب.

10) Responsiveness Rules
Desktop (1440/1920)

العنوان كبير

النص بعرض مناسب (لا يزيد عن 60–70% من مساحة المحتوى)

الخلفية details تظهر بشكل واضح

Mobile (390)

تقليل كثافة الشبكة/particles بصريًا (static design)

الـ H1 ينزل سطرين لو لزم

الأزرار تصبح stacked (زر فوق زر) لو المساحة ضيقة

11) Deliverables المطلوبة من المصمم

Figma File شامل:

Hero v2 Desktop + Mobile + Tablet

Layers منظمة + Styles

Static Exports

PNG @2x

WebP optimized (1920 width)

Motion Handoff (واحد من التالي)

Lottie JSON (مفضّل لو المصمم يجيد)
أو

Motion spec مكتوب واضح:

عدد النقاط التقريبي

سرعة الحركة

line distance

opacity ranges

wave speed

Fallback Poster

صورة ثابتة تستخدم كـ fallback لو الأنيميشن اتقفل

12) معايير القبول (Acceptance Criteria)

تم حذف الصورة القديمة تمامًا

Hero نظيف ومودرن وEnterprise فعلاً

النص والـ CTA واضحين جدًا فوق الخلفية

الخلفية Tech Abstract بدون ستوك

جاهز للتنفيذ في React/TypeScript كـ animated background