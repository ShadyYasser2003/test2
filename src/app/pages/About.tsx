import { useState, useEffect } from "react";
import { Target, Eye, Loader2, Sparkles, Shield, Zap, Users2 } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { Link } from "react-router";
import { motion } from "motion/react";
import { SEO } from "../components/SEO";
import { BreadcrumbSchema } from "../components/StructuredData";

export function About() {
  const { language } = useLanguage();

  return (
    <div>
      {/* SEO Meta Tags */}
      <SEO
        title={language === "ar" ? "من نحن" : "About Us"}
        description={
          language === "ar"
            ? "تعرف على SOFCore Systems - فريق محترف من المطورين والمصممين المتخصصين في تقديم حلول برمجية مبتكرة. رؤيتنا، رسالتنا، وقيمنا."
            : "Learn about SOFCore Systems - a professional team of developers and designers specialized in innovative software solutions. Our vision, mission, and values."
        }
        keywords={
          language === "ar"
            ? "من نحن, SOFCore Systems, شركة برمجة, فريق تطوير, رؤية الشركة, قيم الشركة"
            : "about us, SOFCore Systems, software company, development team, company vision, company values"
        }
        url="/about"
      />
      
      {/* Breadcrumb Schema */}
      <BreadcrumbSchema
        items={[
          { name: language === "ar" ? "الرئيسية" : "Home", url: "/" },
          { name: language === "ar" ? "من نحن" : "About Us", url: "/about" },
        ]}
      />
      
      {/* Hero Section - No Image */}
      <section className="relative bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800 text-white py-32 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <motion.div
            animate={{
              backgroundPosition: ["0px 0px", "40px 40px"],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="w-full h-full"
            style={{
              backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
              backgroundSize: '40px 40px'
            }}
          />
        </div>

        {/* Gradient Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-20 right-20 w-96 h-96 bg-blue-400/30 rounded-full blur-3xl"
        />

        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "80px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="h-1 bg-white/50 mx-auto mb-8 rounded-full"
            />
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
              {language === "ar" ? "من نحن" : "About Us"}
            </h1>
            
            <div className="max-w-4xl mx-auto space-y-6 mb-12">
              <p className="text-xl md:text-2xl text-blue-100 leading-relaxed">
                {language === "ar" 
                  ? "نحن شركة تقنية متخصصة في تقديم حلول رقمية متكاملة تمكّن الشركات من النمو والتوسع والنجاح في بيئة رقمية تنافسية."
                  : "We are a technology company specialized in delivering integrated digital solutions that empower businesses to grow, scale, and succeed in a competitive digital landscape."}
              </p>
              
              <p className="text-lg md:text-xl text-blue-200 leading-relaxed">
                {language === "ar"
                  ? "نجمع بين الخبرة التقنية المتقدمة والتنفيذ الدقيق والفهم العميق للأعمال لتقديم أنظمة عالية الأداء وقابلة للتوسع وآمنة."
                  : "We combine technical expertise, precision execution, and deep business understanding to deliver high-performance, scalable, and secure systems."}
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link to="/contact-us">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-4 bg-white text-blue-600 rounded-xl font-semibold shadow-2xl hover:bg-blue-50 transition-all"
                >
                  {language === "ar" ? "احصل على عرض سعر" : "Get a Quote"}
                </motion.button>
              </Link>
              
              <Link to="/contact-us">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-4 bg-transparent border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-all backdrop-blur-sm"
                >
                  {language === "ar" ? "تواصل معنا" : "Contact Us"}
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "80px" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="h-1 bg-gradient-to-r from-blue-600 to-purple-600 mb-8 rounded-full"
            />
            
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
              {language === "ar" ? "قصتنا" : "Our Story"}
            </h2>
            
            <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
              <p>
                {language === "ar"
                  ? "بدأت رحلتنا برؤية واضحة: تقديم حلول تقنية متقدمة تساعد الشركات على التحول الرقمي والعمل بكفاءة أعلى."
                  : "Our journey began with a clear vision: to provide advanced technology solutions that help businesses transform digitally and operate more efficiently."}
              </p>
              
              <p>
                {language === "ar"
                  ? "قمنا بتسليم مشاريع في تطوير المواقع الإلكترونية وتطبيقات الجوال والأنظمة المخصصة، مع الحفاظ على معايير عالية من الجودة والأداء والموثوقية."
                  : "We have delivered projects across web development, mobile applications, and custom systems, maintaining high standards of quality, performance, and reliability."}
              </p>
              
              <p>
                {language === "ar"
                  ? "نؤمن بأن التقنية ليست مجرد أدوات — بل هي وسيلة لخلق قيمة قابلة للقياس ونمو مستدام لعملائنا."
                  : "We believe technology is not just about tools — it is about creating measurable value and sustainable growth for our clients."}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "80px" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8 rounded-full"
            />
            
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {language === "ar" ? "لماذا تختارنا" : "Why Choose Us"}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Sparkles,
                color: "from-blue-500 to-blue-600",
                title_ar: "خبرة تقنية متقدمة",
                title_en: "Advanced Technical Expertise",
                description_ar: "نطبق التقنيات الحديثة وأفضل الممارسات لضمان حلول مستقرة وقابلة للتوسع وجاهزة للمستقبل.",
                description_en: "We apply modern technologies and best practices to ensure stable, scalable, and future-ready solutions."
              },
              {
                icon: Target,
                color: "from-purple-500 to-purple-600",
                title_ar: "حلول مخصصة",
                title_en: "Tailored Solutions",
                description_ar: "كل مشروع مصمم خصيصاً ليتماشى مع أهداف عملك واحتياجاتك التشغيلية.",
                description_en: "Every project is designed specifically to align with your business objectives and operational needs."
              },
              {
                icon: Shield,
                color: "from-green-500 to-green-600",
                title_ar: "معايير تنفيذ عالية",
                title_en: "High Execution Standards",
                description_ar: "نركز على الأداء وقابلية الاستخدام وموثوقية النظام في كل التفاصيل.",
                description_en: "We focus on performance, usability, and system reliability in every detail."
              },
              {
                icon: Zap,
                color: "from-orange-500 to-orange-600",
                title_ar: "إدارة مشاريع منظمة",
                title_en: "Structured Project Management",
                description_ar: "سير عمل منظم وتواصل واضح يضمن التسليم في الوقت المحدد ونتائج متسقة.",
                description_en: "Organized workflows and clear communication ensure on-time delivery and consistent results."
              }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 0.5, 
                    delay: index * 0.1,
                    ease: [0.25, 0.4, 0.25, 1]
                  }}
                  whileHover={{ y: -8 }}
                  className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group"
                >
                  <div className={`w-16 h-16 bg-gradient-to-r ${item.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="text-white" size={32} />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {language === "ar" ? item.title_ar : item.title_en}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed text-lg">
                    {language === "ar" ? item.description_ar : item.description_en}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "80px" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8 rounded-full"
            />
            
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {language === "ar" ? "قيمنا" : "Our Values"}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "🎯",
                title_ar: "الاحترافية",
                title_en: "Professionalism",
                description_ar: "نلتزم بمعايير تقنية وتشغيلية عالية في جميع مراحل المشروع.",
                description_en: "We adhere to high technical and operational standards throughout every project phase."
              },
              {
                icon: "⭐",
                title_ar: "الجودة",
                title_en: "Quality",
                description_ar: "الجودة ليست اختيارية — بل هي متأصلة في كل ما نبنيه.",
                description_en: "Quality is not optional — it is embedded in everything we build."
              },
              {
                icon: "🔍",
                title_ar: "الشفافية",
                title_en: "Transparency",
                description_ar: "نحافظ على تواصل واضح وتقارير منظمة خلال دور�� حياة المشروع بأكملها.",
                description_en: "We maintain clear communication and structured reporting during the entire project lifecycle."
              },
              {
                icon: "📈",
                title_ar: "التحسين المستمر",
                title_en: "Continuous Improvement",
                description_ar: "نتطور باستمرار لتبني التقنيات الحديثة والأساليب المبتكرة.",
                description_en: "We constantly evolve to adopt modern technologies and innovative approaches."
              }
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.5, 
                  delay: index * 0.1 
                }}
                className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="text-5xl mb-6">{value.icon}</div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {language === "ar" ? value.title_ar : value.title_en}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {language === "ar" ? value.description_ar : value.description_en}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                <Eye className="text-white" size={32} />
              </div>
              
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                {language === "ar" ? "رؤيتنا" : "Our Vision"}
              </h2>
              
              <p className="text-gray-700 text-lg leading-relaxed">
                {language === "ar"
                  ? "أن نكون شريك تقني موثوق للشركات التي تسعى للتميز الرقمي والنمو طويل الأمد."
                  : "To be a trusted technology partner for businesses seeking digital excellence and long-term growth."}
              </p>
            </motion.div>

            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6">
                <Target className="text-white" size={32} />
              </div>
              
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                {language === "ar" ? "رسالتنا" : "Our Mission"}
              </h2>
              
              <p className="text-gray-700 text-lg leading-relaxed">
                {language === "ar"
                  ? "تقديم حلول تقنية عالية الجودة تحقق نتائج قابلة للقياس وكفاءة تشغيلية وتحول رقمي مستدام."
                  : "To deliver high-quality technology solutions that enable measurable results, operational efficiency, and sustainable digital transformation."}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
        {/* Background decoration */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500 rounded-full blur-3xl"
        />

        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "80px" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="h-1 bg-white/50 mx-auto mb-8 rounded-full"
            />
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              {language === "ar" 
                ? "هل أنت مستعد لرفع مستوى عملك رقمياً؟" 
                : "Ready to elevate your business digitally?"}
            </h2>
            
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
              {language === "ar"
                ? "دعنا نبني حلول تحدث تأثيراً حقيقياً."
                : "Let's build solutions that drive real impact."}
            </p>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/contact"
                className="inline-block px-12 py-5 bg-white text-gray-900 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all shadow-2xl"
              >
                {language === "ar" ? "ابدأ مشروعك" : "Start Your Project"}
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}