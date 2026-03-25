-- Migration: Add default CMS pages with structured content
-- This migration creates default content for all main pages

-- About Page
INSERT INTO cms_pages (page_key, title_ar, title_en, is_active, meta_data, updated_at)
VALUES (
  'about',
  'من نحن',
  'About Us',
  true,
  '{
    "hero": {
      "title_ar": "من نحن",
      "title_en": "About Us",
      "subtitle_ar": "شركة قيمة التقنية هي شركة رائدة في مجال تطوير الحلول التقنية المتكاملة",
      "subtitle_en": "SOFCore Systems is a leading company in developing comprehensive technical solutions"
    },
    "sections": [
      {
        "id": "story",
        "type": "two-column",
        "title_ar": "قصتنا",
        "title_en": "Our Story",
        "content_ar": "تأسست شركة قيمة التقنية عام 2016 بهدف تقديم حلول تقنية مبتكرة ومتطورة للشركات والمؤسسات في المملكة العربية السعودية والمنطقة العربية.\\n\\nعلى مدار أكثر من 10 سنوات، نجحنا في تنفيذ أكثر من 250 مشروعاً متميزاً، وبناء علاقات طويلة الأمد مع أكثر من 150 عميلاً راضياً عن خدماتنا.\\n\\nنحن نؤمن بأن التكنولوجيا هي المفتاح لتطوير الأعمال وتحقيق النجاح، لذلك نسعى دائماً لتقديم أفضل الحلول التقنية المبتكرة باستخدام أحدث التقنيات والمعايير العالمية.",
        "content_en": "SOFCore Systems was founded in 2016 with the aim of providing innovative and advanced technical solutions to companies and institutions in Saudi Arabia and the Arab region.\\n\\nOver more than 10 years, we have successfully implemented more than 250 distinguished projects, and built long-term relationships with more than 150 satisfied clients.\\n\\nWe believe that technology is the key to business development and achieving success, so we always strive to provide the best innovative technical solutions using the latest technologies and international standards.",
        "image_url": "https://images.unsplash.com/photo-1748346918817-0b1b6b2f9bab?w=800",
        "order_index": 0
      },
      {
        "id": "values",
        "type": "values",
        "title_ar": "قيمنا",
        "title_en": "Our Values",
        "order_index": 1,
        "items": [
          {
            "id": "quality",
            "icon": "🏆",
            "title_ar": "الجودة",
            "title_en": "Quality",
            "description_ar": "نلتزم بتقديم أعلى معايير الجودة في جميع مشاريعنا",
            "description_en": "We are committed to delivering the highest quality standards in all our projects",
            "order_index": 0
          },
          {
            "id": "professionalism",
            "icon": "🎯",
            "title_ar": "الاحترافية",
            "title_en": "Professionalism",
            "description_ar": "فريق محترف متخصص يعمل بأحدث المعايير العالمية",
            "description_en": "Professional specialized team working with the latest international standards",
            "order_index": 1
          },
          {
            "id": "satisfaction",
            "icon": "👥",
            "title_ar": "رضا العميل",
            "title_en": "Client Satisfaction",
            "description_ar": "رضاك هو هدفنا الأول ونسعى لتحقيق توقعاتك",
            "description_en": "Your satisfaction is our primary goal and we strive to meet your expectations",
            "order_index": 2
          },
          {
            "id": "transparency",
            "icon": "👁️",
            "title_ar": "الشفافية",
            "title_en": "Transparency",
            "description_ar": "نؤمن بالشفافية التامة في التعامل مع عملائنا",
            "description_en": "We believe in complete transparency in dealing with our clients",
            "order_index": 3
          }
        ]
      },
      {
        "id": "vision",
        "type": "content",
        "title_ar": "رؤيتنا",
        "title_en": "Our Vision",
        "content_ar": "أن نكون الشركة الرائدة في مجال تطوير الحلول التقنية المتكاملة في المنطقة العربية، ونساهم في التحول الرقمي للشركات والمؤسسات من خلال تقديم حلول مبتكرة ومتطورة.",
        "content_en": "To be the leading company in developing comprehensive technical solutions in the Arab region, and to contribute to the digital transformation of companies and institutions by providing innovative and advanced solutions.",
        "order_index": 2
      },
      {
        "id": "mission",
        "type": "content",
        "title_ar": "رسالتنا",
        "title_en": "Our Mission",
        "content_ar": "تقديم حلول تقنية عالية الجودة تلبي احتياجات عملائنا وتتجاوز توقعاتهم، من خلال فريق محترف متخصص يعمل بأحدث التقنيات والمعايير العالمية، مع الالتزام بالمواعيد والشفافية في التعامل.",
        "content_en": "Providing high-quality technical solutions that meet our clients needs and exceed their expectations, through a professional specialized team working with the latest technologies and international standards, with a commitment to deadlines and transparency in dealings.",
        "order_index": 3
      },
      {
        "id": "team",
        "type": "team",
        "title_ar": "فريق العمل",
        "title_en": "Our Team",
        "order_index": 4,
        "items": [
          {
            "id": "member1",
            "name_ar": "محمد العلي",
            "name_en": "Mohammed Al-Ali",
            "description_ar": "المدير التنفيذي",
            "description_en": "CEO",
            "image_url": "https://images.unsplash.com/photo-1758518732175-5d608ba3abdf?w=400",
            "order_index": 0
          },
          {
            "id": "member2",
            "name_ar": "سارة أحمد",
            "name_en": "Sarah Ahmed",
            "description_ar": "مديرة التطوير",
            "description_en": "Development Manager",
            "image_url": "https://images.unsplash.com/photo-1748346918817-0b1b6b2f9bab?w=400",
            "order_index": 1
          },
          {
            "id": "member3",
            "name_ar": "أحمد خالد",
            "name_en": "Ahmed Khaled",
            "description_ar": "مدير التصميم",
            "description_en": "Design Manager",
            "image_url": "https://images.unsplash.com/photo-1565351167686-7a19c5114965?w=400",
            "order_index": 2
          }
        ]
      }
    ]
  }'::jsonb,
  NOW()
)
ON CONFLICT (page_key) DO UPDATE SET
  meta_data = EXCLUDED.meta_data,
  updated_at = NOW();

-- Services Page
INSERT INTO cms_pages (page_key, title_ar, title_en, is_active, meta_data, updated_at)
VALUES (
  'services',
  'خدماتنا',
  'Our Services',
  true,
  '{
    "hero": {
      "title_ar": "خدماتنا المتميزة",
      "title_en": "Our Distinguished Services",
      "subtitle_ar": "نقدم مجموعة شاملة من الخدمات التقنية المتطورة لتلبية جميع احتياجاتك الرقمية",
      "subtitle_en": "We offer a comprehensive range of advanced technical services to meet all your digital needs"
    },
    "sections": [
      {
        "id": "services",
        "type": "services",
        "order_index": 0,
        "items": [
          {
            "id": "web-dev",
            "icon": "💻",
            "title_ar": "تصميم وتطوير المواقع",
            "title_en": "Website Design & Development",
            "description_ar": "نقوم بتصميم وتطوير مواقع إلكترونية احترافية متجاوبة مع جميع الأجهزة، باستخدام أحدث التقنيات والمعايير العالمية.",
            "description_en": "We design and develop professional responsive websites using the latest technologies and international standards.",
            "content_ar": "تصميم متجاوب لجميع الأجهزة\\nتحسين محركات البحث SEO\\nسرعة تحميل فائقة\\nلوحة تحكم سهلة الاستخدام",
            "content_en": "Responsive design for all devices\\nSEO optimization\\nSuper-fast loading speed\\nEasy-to-use control panel",
            "order_index": 0
          },
          {
            "id": "ecommerce",
            "icon": "🛒",
            "title_ar": "المتاجر الإلكترونية",
            "title_en": "E-commerce Stores",
            "description_ar": "بناء متاجر إلكترونية متكاملة وآمنة مع أنظمة دفع متعددة وإدارة المنتجات والطلبات.",
            "description_en": "Building complete and secure e-commerce stores with multiple payment systems and product management.",
            "content_ar": "أنظمة دفع إلكتروني متعددة\\nإدارة المخزون والمنتجات\\nتكامل مع شركات الشحن\\nتقارير المبيعات التفصيلية",
            "content_en": "Multiple payment systems\\nInventory management\\nShipping integration\\nDetailed sales reports",
            "order_index": 1
          },
          {
            "id": "mobile-apps",
            "icon": "📱",
            "title_ar": "تطبيقات الجوال",
            "title_en": "Mobile Applications",
            "description_ar": "تطوير تطبيقات جوال احترافية لنظامي iOS و Android بتصميم عصري وأداء عالي.",
            "description_en": "Developing professional mobile applications for iOS and Android with modern design.",
            "content_ar": "تطبيقات أصلية Native\\nتطبيقات هجينة Cross-platform\\nتكامل مع الخدمات السحابية\\nإشعارات فورية",
            "content_en": "Native applications\\nCross-platform apps\\nCloud integration\\nPush notifications",
            "order_index": 2
          },
          {
            "id": "marketing",
            "icon": "📊",
            "title_ar": "التسويق الإلكتروني",
            "title_en": "Digital Marketing",
            "description_ar": "استراتيجيات تسويق رقمي متكاملة لزيادة ظهورك الإلكتروني وتحقيق أهدافك التجارية.",
            "description_en": "Comprehensive digital marketing strategies to increase your online presence.",
            "content_ar": "تحسين محركات البحث SEO\\nإدارة وسائل التواصل\\nحملات إعلانية مدفوعة\\nتحليلات وتقارير",
            "content_en": "SEO optimization\\nSocial media management\\nPaid campaigns\\nAnalytics and reports",
            "order_index": 3
          },
          {
            "id": "cms",
            "icon": "👥",
            "title_ar": "إدارة المحتوى CMS",
            "title_en": "Content Management",
            "description_ar": "أنظمة إدارة محتوى قوية وسهلة الاستخدام تمكنك من التحكم الكامل في موقعك.",
            "description_en": "Powerful and easy-to-use content management systems.",
            "content_ar": "واجهة إدارة سهلة\\nنظام صلاحيات متقدم\\nإدارة الوسائط\\nتعدد اللغات",
            "content_en": "Easy interface\\nAdvanced permissions\\nMedia management\\nMultilingual",
            "order_index": 4
          }
        ]
      }
    ],
    "cta": {
      "title_ar": "هل أنت مستعد لبدء مشروعك؟",
      "title_en": "Are You Ready to Start Your Project?",
      "description_ar": "تواصل معنا الآن واحصل على استشارة مجانية وعرض سعر مخصص لمشروعك",
      "description_en": "Contact us now and get a free consultation and custom quote",
      "button_text_ar": "احصل على عرض سعر مجاني",
      "button_text_en": "Get a Free Quote",
      "button_url": "/contact"
    }
  }'::jsonb,
  NOW()
)
ON CONFLICT (page_key) DO UPDATE SET
  meta_data = EXCLUDED.meta_data,
  updated_at = NOW();

-- Contact Page
INSERT INTO cms_pages (page_key, title_ar, title_en, is_active, meta_data, updated_at)
VALUES (
  'contact',
  'اتصل بنا',
  'Contact Us',
  true,
  '{
    "hero": {
      "title_ar": "تواصل معنا",
      "title_en": "Contact Us",
      "subtitle_ar": "نحن هنا للإجابة على استفساراتك ومساعدتك في تحقيق أهدافك الرقمية",
      "subtitle_en": "We are here to answer your questions and help you achieve your digital goals"
    },
    "sections": [
      {
        "id": "contact-info",
        "type": "content",
        "title_ar": "معلومات التواصل",
        "title_en": "Contact Information",
        "order_index": 0,
        "items": [
          {
            "id": "email",
            "icon": "📧",
            "title_ar": "البريد الإلكتروني",
            "title_en": "Email",
            "content_ar": "info@sofcoresystems.com",
            "content_en": "info@sofcoresystems.com",
            "order_index": 0
          },
          {
            "id": "phone",
            "icon": "📞",
            "title_ar": "الهاتف",
            "title_en": "Phone",
            "content_ar": "+966 50 123 4567",
            "content_en": "+966 50 123 4567",
            "order_index": 1
          },
          {
            "id": "address",
            "icon": "📍",
            "title_ar": "العنوان",
            "title_en": "Address",
            "content_ar": "الرياض، المملكة العربية السعودية",
            "content_en": "Riyadh, Saudi Arabia",
            "order_index": 2
          }
        ]
      }
    ]
  }'::jsonb,
  NOW()
)
ON CONFLICT (page_key) DO UPDATE SET
  meta_data = EXCLUDED.meta_data,
  updated_at = NOW();

-- Join Us Page  
INSERT INTO cms_pages (page_key, title_ar, title_en, is_active, meta_data, updated_at)
VALUES (
  'join-us',
  'انضم إلينا',
  'Join Us',
  true,
  '{
    "hero": {
      "title_ar": "انضم إلى فريقنا",
      "title_en": "Join Our Team",
      "subtitle_ar": "كن جزءاً من فريق محترف ومبدع في بيئة عمل محفزة ومتطورة",
      "subtitle_en": "Be part of a professional and creative team in a stimulating and progressive work environment"
    },
    "sections": [
      {
        "id": "why-join",
        "type": "cards",
        "title_ar": "لماذا تنضم إلينا؟",
        "title_en": "Why Join Us?",
        "order_index": 0,
        "items": [
          {
            "id": "growth",
            "icon": "🚀",
            "title_ar": "فرص النمو",
            "title_en": "Growth Opportunities",
            "description_ar": "نوفر فرص تطوير مهني مستمر وبيئة تساعدك على النمو",
            "description_en": "We provide continuous professional development and growth environment",
            "order_index": 0
          },
          {
            "id": "culture",
            "icon": "🎯",
            "title_ar": "بيئة عمل رائعة",
            "title_en": "Great Work Environment",
            "description_ar": "ثقافة عمل إيجابية تشجع على الابتكار والإبداع",
            "description_en": "Positive work culture that encourages innovation and creativity",
            "order_index": 1
          },
          {
            "id": "benefits",
            "icon": "💰",
            "title_ar": "مزايا تنافسية",
            "title_en": "Competitive Benefits",
            "description_ar": "رواتب تنافسية ومزايا صحية واجتماعية متميزة",
            "description_en": "Competitive salaries and excellent health and social benefits",
            "order_index": 2
          }
        ]
      }
    ],
    "cta": {
      "title_ar": "هل أنت جاهز للانضمام؟",
      "title_en": "Ready to Join?",
      "description_ar": "أرسل سيرتك الذاتية وسنتواصل معك قريباً",
      "description_en": "Send your CV and we will contact you soon",
      "button_text_ar": "تقدم الآن",
      "button_text_en": "Apply Now",
      "button_url": "/contact"
    }
  }'::jsonb,
  NOW()
)
ON CONFLICT (page_key) DO UPDATE SET
  meta_data = EXCLUDED.meta_data,
  updated_at = NOW();

-- Testimonials Page
INSERT INTO cms_pages (page_key, title_ar, title_en, is_active, meta_data, updated_at)
VALUES (
  'testimonials',
  'آراء العملاء',
  'Testimonials',
  true,
  '{
    "hero": {
      "title_ar": "آراء عملائنا",
      "title_en": "Client Testimonials",
      "subtitle_ar": "اقرأ تجارب عملائنا وآرائهم حول خدماتنا ومشاريعنا المنجزة",
      "subtitle_en": "Read our clients experiences and opinions about our services and completed projects"
    },
    "sections": [
      {
        "id": "testimonials",
        "type": "testimonials",
        "order_index": 0,
        "items": [
          {
            "id": "test1",
            "name_ar": "أحمد السعيد",
            "name_en": "Ahmed Al-Saeed",
            "title_ar": "مدير تنفيذي، شركة التقنية المتقدمة",
            "title_en": "CEO, Advanced Technology Company",
            "content_ar": "تجربة رائعة مع شركة قيمة التقنية. فريق محترف وملتزم بالمواعيد، والنتيجة تجاوزت توقعاتنا.",
            "content_en": "Great experience with Qeema Tech. Professional team committed to deadlines, and the result exceeded our expectations.",
            "image_url": "https://images.unsplash.com/photo-1758518732175-5d608ba3abdf?w=400",
            "order_index": 0
          },
          {
            "id": "test2",
            "name_ar": "فاطمة محمد",
            "name_en": "Fatima Mohammed",
            "title_ar": "مالكة متجر، بوتيك الموضة",
            "title_en": "Store Owner, Fashion Boutique",
            "content_ar": "أفضل قرار اتخذته لمتجري الإلكتروني! المبيعات زادت بشكل ملحوظ بعد إطلاق المتجر الجديد.",
            "content_en": "Best decision I made for my online store! Sales increased significantly after launching the new store.",
            "image_url": "https://images.unsplash.com/photo-1748346918817-0b1b6b2f9bab?w=400",
            "order_index": 1
          }
        ]
      }
    ]
  }'::jsonb,
  NOW()
)
ON CONFLICT (page_key) DO UPDATE SET
  meta_data = EXCLUDED.meta_data,
  updated_at = NOW();