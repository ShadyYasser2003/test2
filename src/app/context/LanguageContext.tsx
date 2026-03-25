import { createContext, useContext, useState, ReactNode, useMemo, useCallback } from "react";

type Language = "ar" | "en";

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("ar");

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === "ar" ? "en" : "ar"));
  }, []);

  const t = useCallback((key: string): string => {
    const keys = key.split(".");
    let value: any = translations[language];

    for (const k of keys) {
      value = value?.[k];
    }

    return value || key;
  }, [language]);

  const value = useMemo(
    () => ({ language, toggleLanguage, t }),
    [language, toggleLanguage, t]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

const translations = {
  ar: {
    nav: {
      home: "الرئيسية",
      about: "من نحن",
      services: "الخدمات",
      portfolio: "الأعمال",
      testimonials: "آراء العملاء",
      blog: "المدونة",
      joinUs: "انضم إلينا",
      contact: "اتصل بنا",
      getQuote: "احصل على عرض سعر"
    },
    topBar: {
      followUs: "تابعنا:"
    },
    hero: {
      title: "نحول أفكارك الرقمية إلى واقع ملموس",
      subtitle: "نقدم حلول تقنية متكاملة لتطوير مواقع الويب والمتاجر الإلكترونية وتطبيقات الجوال",
      latestWork: "أحدث أعمالنا",
      contactUs: "تواصل معنا"
    },
    services: {
      title: "خدماتنا المتميزة",
      subtitle: "نقدم مجموعة شاملة من الخدمات التقنية المتطورة لتلبية احتياجات أعمالك الرقمية",
      viewAll: "عرض جميع الخدمات",
      webDevelopment: {
        title: "تصميم المواقع",
        description: "نقوم بتصميم وتطوير مواقع إلكترونية احترافية تعكس هوية علامتك التجارية بشكل مميز وجذاب"
      },
      ecommerce: {
        title: "المتاجر الإلكترونية",
        description: "بناء متاجر إلكترونية متكاملة مع أنظمة دفع آمنة وإدارة سهلة للمنتجات والطلبات"
      },
      mobileApps: {
        title: "تطبيقات الجوال",
        description: "تطوير تطبيقات جوال احترافية لنظامي iOS و Android بتقنيات حديثة وأداء عالي"
      },
      marketing: {
        title: "التسويق الإلكتروني",
        description: "استراتيجيات تسويق رقمي متكاملة لزيادة ظهورك الإلكتروني وتحقيق أهدافك التجارية"
      },
      cms: {
        title: "إدارة المحتوى",
        description: "أنظمة إدارة محتوى سهلة الاستخدام تمكنك من التحكم الكامل في موقعك الإلكتروني"
      },
      branding: {
        title: "الهوية البصرية",
        description: "تصميم هوية بصرية متكاملة تشمل الشعار والألوان والخطوط لتعزيز علامتك التجارية"
      }
    },
    portfolio: {
      title: "معرض أعمالنا",
      subtitle: "اطلع على مجموعة من أفضل المشاريع التي أنجزناها لعملائنا",
      viewAll: "عرض جميع الأعمال",
      filterAll: "الكل",
      companyWebsites: "مواقع الشركات",
      ecommerce: "متاجر إلكترونية",
      education: "مواقع تعليمية",
      travel: "مواقع سياحية",
      mobileApps: "تطبيقات الجوال"
    },
    stats: {
      projects: "مشروع منجز",
      clients: "عميل راضٍ",
      experience: "سنوات خبرة",
      experts: "خبير متخصص"
    },
    blog: {
      title: "آخر المقالات",
      subtitle: "تابع أحدث المقالات والنصائح التقنية في عالم تطوير المواقع والتطبيقات",
      readMore: "اقرأ المزيد",
      viewAll: "عرض جميع المقالات"
    },
    testimonials: {
      title: "آراء عملائنا",
      subtitle: "اقرأ تجارب عملائنا معنا وكيف ساعدناهم في تحقيق أهدافهم الرقمية"
    },
    joinUs: {
      title: "انضم إلى فريقنا",
      subtitle: "نبحث عن المواهب المبدعة للانضمام إلى فريقنا المتنامي",
      whyJoinUs: "لماذا تنضم إلينا؟",
      benefit1: "بيئة عمل إبداعية",
      benefit1Desc: "نوفر بيئة عمل محفزة تشجع على الإبداع والابتكار",
      benefit2: "فرص التطور المهني",
      benefit2Desc: "دورات تدريبية مستمرة وفرص تطوير المهارات",
      benefit3: "مرونة في العمل",
      benefit3Desc: "نظام عمل مرن يساعدك على تحقيق التوازن",
      benefit4: "رواتب تنافسية",
      benefit4Desc: "نقدم رواتب ومزايا تنافسية في السوق",
      openPositions: "الوظائف المتاحة",
      position1: "مطور Full Stack",
      position1Desc: "نبحث عن مطور متمرس في React و Node.js",
      position2: "مصمم UI/UX",
      position2Desc: "مصمم مبدع بخبرة في تصميم التطبيقات والمواقع",
      position3: "أخصائي تسويق رقمي",
      position3Desc: "خبرة في إدارة الحملات التسويقية والسوشيال ميديا",
      applyNow: "قدم الآن",
      applicationForm: "نموذج التقديم",
      fullName: "الاسم الكامل",
      email: "البريد الإلكتروني",
      phone: "رقم الجوال",
      position: "الوظيفة المطلوبة",
      coverLetter: "نبذة عنك",
      submitApplication: "إرسال الطلب",
      selectPosition: "اختر الوظيفة"
    },
    about: {
      title: "About Us",
      subtitle: "SOFCore Systems is a leading company in developing integrated technical solutions",
      ourStory: "Our Story",
      ourStoryText: "SOFCore Systems started in 2016 with a clear vision: providing innovative technical solutions that help companies succeed in the digital age. Over the years, the company has grown to become one of the leading companies in the region.",
      ourVision: "Our Vision",
      ourVisionText: "To be the first choice for companies seeking digital transformation in the region, by providing advanced technical solutions that contribute to their business success.",
      ourMission: "Our Mission",
      ourMissionText: "We are committed to providing high-quality technical solutions that exceed our clients' expectations, with a focus on innovation and service excellence.",
      ourValues: "Our Values",
      value1: "Quality",
      value1Desc: "We adhere to the highest quality standards in all our services",
      value2: "Innovation",
      value2Desc: "We always strive for innovation and applying the latest technologies",
      value3: "Transparency",
      value3Desc: "We believe in clear communication and transparency with our clients",
      value4: "Professionalism",
      value4Desc: "We maintain the highest levels of professionalism",
      team: "Our Team",
      teamMember1: "Ahmed Mohammed",
      teamMember1Role: "CEO",
      teamMember2: "Sarah Ali",
      teamMember2Role: "Design Director",
      teamMember3: "Mohammed Hassan",
      teamMember3Role: "Development Director",
      teamMember4: "Fatima Khaled",
      teamMember4Role: "Marketing Director"
    },
    contact: {
      title: "اتصل بنا",
      subtitle: "نحن هنا لمساعدتك، اتصل بنا وسنسعد برد عليك استفساراتك",
      callUs: "اتصل بنا",
      emailUs: "ارسل لنا بريدًا إلكترونيًا",
      workingHours: "ساعات العمل",
      workingHoursText: "الأحد - الخميس: 9 صباحًا - 6 مساءً",
      sendMessage: "أرسل لنا رسالة",
      fullName: "الاسم الكامل",
      fullNamePlaceholder: "أدخل اسمك الكامل",
      email: "عنوان البريد الإلكتروني",
      phone: "رقم الهاتف",
      service: "الخدمة المطلوبة",
      message: "الرسالة",
      messagePlaceholder: "اكتب رسالتك هنا...",
      sendMessageButton: "أرسل الرسالة",
      selectService: "اختر الخدمة",
      websiteDesign: "تصميم الموقع",
      eCommerce: "متجر إلكتروني",
      mobileApp: "تطبيق للجوال",
      digitalMarketing: "تسويق رقمي",
      other: "آخر",
      branches: "فروعنا",
      mainOffice: "المكتب الرئيسي - الرياض",
      jeddahBranch: "فرع جدة",
      whatsappTitle: "اتصل بنا عبر واتساب",
      whatsappSubtitle: "للاتصال السريع والاستجابة الفورية لاستفساراتك",
      startChat: "ابدأ المحادثة",
      mapTitle: "موقعنا على الخريطة",
      mapSubtitle: "ستتوفر قريباً - خريطة تفاعلية"
    },
    footer: {
      companyName: "SOFCore Systems",
      description: "We are a company specialized in developing websites, e-commerce stores, and mobile applications with the highest standards of quality and professionalism.",
      quickLinks: "Quick Links",
      ourServices: "Our Services",
      branches: "Our Branches",
      riyadh: "Riyadh",
      riyadhAddress: "King Fahd Road, Riyadh 12345",
      jeddah: "Jeddah",
      jeddahAddress: "Prince Mohammed Street, Jeddah 23456",
      allRightsReserved: "All Rights Reserved - SOFCore Systems"
    },
    common: {
      readMore: "اقرأ المزيد",
      learnMore: "تعلم المزيد",
      getStarted: "ابدأ الآن",
      viewMore: "عرض المزيد",
      required: "*",
      loading: "جاري التحميل...",
      success: "نجاح!",
      error: "حدث خطأ"
    }
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      portfolio: "Portfolio",
      testimonials: "Testimonials",
      blog: "Blog",
      joinUs: "Join Us",
      contact: "Contact",
      getQuote: "Get Quote"
    },
    topBar: {
      followUs: "Follow Us:"
    },
    hero: {
      title: "Transform Your Digital Ideas Into Reality",
      subtitle: "We provide comprehensive technical solutions for web development, e-commerce stores, and mobile applications",
      latestWork: "Latest Work",
      contactUs: "Contact Us"
    },
    services: {
      title: "Our Premium Services",
      subtitle: "We offer a comprehensive range of advanced technical services to meet your digital business needs",
      viewAll: "View All Services",
      webDevelopment: {
        title: "Web Development",
        description: "We design and develop professional websites that reflect your brand identity in a distinctive and attractive way"
      },
      ecommerce: {
        title: "E-commerce Stores",
        description: "Building complete e-commerce stores with secure payment systems and easy product and order management"
      },
      mobileApps: {
        title: "Mobile Applications",
        description: "Developing professional mobile apps for iOS and Android with modern technologies and high performance"
      },
      marketing: {
        title: "Digital Marketing",
        description: "Integrated digital marketing strategies to increase your online presence and achieve your business goals"
      },
      cms: {
        title: "Content Management",
        description: "Easy-to-use content management systems that give you complete control over your website"
      },
      branding: {
        title: "Visual Identity",
        description: "Complete visual identity design including logo, colors, and fonts to enhance your brand"
      }
    },
    portfolio: {
      title: "Our Portfolio",
      subtitle: "Browse a selection of the best projects we have completed for our clients",
      viewAll: "View All Projects",
      filterAll: "All",
      companyWebsites: "Company Websites",
      ecommerce: "E-commerce",
      education: "Education",
      travel: "Travel",
      mobileApps: "Mobile Apps"
    },
    stats: {
      projects: "Completed Projects",
      clients: "Satisfied Clients",
      experience: "Years Experience",
      experts: "Expert Specialists"
    },
    blog: {
      title: "Latest Articles",
      subtitle: "Follow the latest articles and technical tips in the world of web and app development",
      readMore: "Read More",
      viewAll: "View All Articles"
    },
    testimonials: {
      title: "Client Testimonials",
      subtitle: "Read our clients' experiences and how we helped them achieve their digital goals"
    },
    joinUs: {
      title: "Join Our Team",
      subtitle: "We're looking for creative talents to join our growing team",
      whyJoinUs: "Why Join Us?",
      benefit1: "Creative Work Environment",
      benefit1Desc: "We provide a stimulating work environment that encourages creativity and innovation",
      benefit2: "Professional Development",
      benefit2Desc: "Continuous training courses and skill development opportunities",
      benefit3: "Work Flexibility",
      benefit3Desc: "Flexible work system that helps you achieve balance",
      benefit4: "Competitive Salaries",
      benefit4Desc: "We offer competitive salaries and benefits in the market",
      openPositions: "Open Positions",
      position1: "Full Stack Developer",
      position1Desc: "Looking for an experienced developer in React and Node.js",
      position2: "UI/UX Designer",
      position2Desc: "Creative designer with experience in app and web design",
      position3: "Digital Marketing Specialist",
      position3Desc: "Experience in managing marketing campaigns and social media",
      applyNow: "Apply Now",
      applicationForm: "Application Form",
      fullName: "Full Name",
      email: "Email Address",
      phone: "Phone Number",
      position: "Position",
      coverLetter: "About You",
      submitApplication: "Submit Application",
      selectPosition: "Select Position"
    },
    about: {
      title: "About Us",
      subtitle: "SOFCore Systems is a leading company in developing integrated technical solutions",
      ourStory: "Our Story",
      ourStoryText: "SOFCore Systems started in 2016 with a clear vision: providing innovative technical solutions that help companies succeed in the digital age. Over the years, the company has grown to become one of the leading companies in the region.",
      ourVision: "Our Vision",
      ourVisionText: "To be the first choice for companies seeking digital transformation in the region, by providing advanced technical solutions that contribute to their business success.",
      ourMission: "Our Mission",
      ourMissionText: "We are committed to providing high-quality technical solutions that exceed our clients' expectations, with a focus on innovation and service excellence.",
      ourValues: "Our Values",
      value1: "Quality",
      value1Desc: "We adhere to the highest quality standards in all our services",
      value2: "Innovation",
      value2Desc: "We always strive for innovation and applying the latest technologies",
      value3: "Transparency",
      value3Desc: "We believe in clear communication and transparency with our clients",
      value4: "Professionalism",
      value4Desc: "We maintain the highest levels of professionalism",
      team: "Our Team",
      teamMember1: "Ahmed Mohammed",
      teamMember1Role: "CEO",
      teamMember2: "Sarah Ali",
      teamMember2Role: "Design Director",
      teamMember3: "Mohammed Hassan",
      teamMember3Role: "Development Director",
      teamMember4: "Fatima Khaled",
      teamMember4Role: "Marketing Director"
    },
    contact: {
      title: "Contact Us",
      subtitle: "We are here to help you, contact us and we will be happy to answer your inquiries",
      callUs: "Call Us",
      emailUs: "Email Us",
      workingHours: "Working Hours",
      workingHoursText: "Sunday - Thursday: 9 AM - 6 PM",
      sendMessage: "Send Us a Message",
      fullName: "Full Name",
      fullNamePlaceholder: "Enter your full name",
      email: "Email Address",
      phone: "Phone Number",
      service: "Required Service",
      message: "Message",
      messagePlaceholder: "Write your message here...",
      sendMessageButton: "Send Message",
      selectService: "Select Service",
      websiteDesign: "Website Design",
      eCommerce: "E-commerce Store",
      mobileApp: "Mobile App",
      digitalMarketing: "Digital Marketing",
      other: "Other",
      branches: "Our Branches",
      mainOffice: "Main Office - Riyadh",
      jeddahBranch: "Jeddah Branch",
      whatsappTitle: "Contact Us via WhatsApp",
      whatsappSubtitle: "For quick communication and instant response to your inquiries",
      startChat: "Start Chat",
      mapTitle: "Our Location on Map",
      mapSubtitle: "Coming Soon - Interactive Map"
    },
    footer: {
      companyName: "SOFCore Systems",
      description: "We are a company specialized in developing websites, e-commerce stores, and mobile applications with the highest standards of quality and professionalism.",
      quickLinks: "Quick Links",
      ourServices: "Our Services",
      branches: "Our Branches",
      riyadh: "Riyadh",
      riyadhAddress: "King Fahd Road, Riyadh 12345",
      jeddah: "Jeddah",
      jeddahAddress: "Prince Mohammed Street, Jeddah 23456",
      allRightsReserved: "All Rights Reserved - SOFCore Systems"
    },
    common: {
      readMore: "Read More",
      learnMore: "Learn More",
      getStarted: "Get Started",
      viewMore: "View More",
      required: "*",
      loading: "Loading...",
      success: "Success!",
      error: "Error occurred"
    }
  }
};