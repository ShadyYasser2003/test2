import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { categoriesApi, projectsApi } from "../../lib/api";
import { Category, Project } from "../../lib/supabase";
import { motion } from "motion/react";
import { Link, useNavigate } from "react-router";
import { CategoryCard } from "../components/AnimatedCards";
import { SEO } from "../components/SEO";
import { BreadcrumbSchema } from "../components/StructuredData";

export function Services() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    
    try {
      const [categoriesResult, projectsResult] = await Promise.all([
        categoriesApi.getAll(),
        projectsApi.getAll({ status: "published" })
      ]);

      if (categoriesResult.data) {
        // Only show active categories
        const activeCategories = categoriesResult.data.filter(c => c.is_active);
        setCategories(activeCategories);
      }

      if (projectsResult.data) {
        // Only show published and active projects
        const activeProjects = projectsResult.data.filter(p => p.status === "published" && p.is_active);
        setProjects(activeProjects);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-16 h-16 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">{language === "ar" ? "جاري التحميل..." : "Loading..."}</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* SEO Meta Tags */}
      <SEO
        title={language === "ar" ? "خدماتنا" : "Our Services"}
        description={
          language === "ar"
            ? "استكشف مجموعة خدماتنا المتنوعة: تطوير مواقع الويب، تطبيقات الجوال، التجارة الإلكترونية، وحلول برمجية مخصصة لجميع احتياجات عملك."
            : "Explore our diverse range of services: web development, mobile applications, e-commerce, and custom software solutions for all your business needs."
        }
        keywords={
          language === "ar"
            ? "خدمات برمجية, تطوير مواقع, تطبيقات موبايل, تجارة إلكترونية, حلول مخصصة, SOFCore"
            : "software services, web development, mobile apps, ecommerce, custom solutions, SOFCore"
        }
        url="/services"
      />
      
      {/* Breadcrumb Schema */}
      <BreadcrumbSchema
        items={[
          { name: language === "ar" ? "الرئيسية" : "Home", url: "/" },
          { name: language === "ar" ? "خدماتنا" : "Our Services", url: "/services" },
        ]}
      />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800 text-white py-24 overflow-hidden">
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
              className="h-1 bg-white/50 mx-auto mb-6 rounded-full"
            />
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6 font-bold">
              {language === "ar" ? "خدماتنا المتميزة" : "Our Distinguished Services"}
            </h1>
            
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              {language === "ar" 
                ? "نقدم مجموعة شاملة من الخدمات التقنية المتطورة لتلبية جميع احتياجاتك الرقمية" 
                : "We offer a comprehensive range of advanced technical services to meet all your digital needs"}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories/Services Grid */}
      <section className="py-20 bg-white relative">
        {/* Decorative Background */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 0.05, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="absolute left-1/2 -translate-x-1/2 top-20 w-96 h-96 bg-blue-500 rounded-full blur-3xl pointer-events-none"
        />

        <div className="container mx-auto px-4 relative z-10">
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
              className="h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6 rounded-full"
            />
            
            <h2 className="text-3xl md:text-4xl mb-4 font-bold text-gray-900">
              {language === "ar" ? "ما نقدمه لك" : "What We Offer"}
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              {language === "ar" 
                ? "استكشف مجموعة خدماتنا المتكاملة التي تساعدك على تحقيق أهدافك الرقمية" 
                : "Explore our comprehensive services that help you achieve your digital goals"}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {categories.map((category, index) => {
              const projectCount = projects.filter(p => p.category_id === category.id).length;
              
              return (
                <CategoryCard
                  key={category.id}
                  icon={category.icon || "📁"}
                  title={language === "ar" ? category.name_ar : category.name_en}
                  description={language === "ar" ? category.description_ar : category.description_en}
                  highlights={language === "ar" ? category.highlights_ar : category.highlights_en}
                  count={projectCount}
                  onClick={() => navigate(`/category/${category.slug}`)}
                  delay={index * 0.1}
                  language={language}
                  imageUrl={category.image_url}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-indigo-700 to-purple-800 text-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="container mx-auto px-4 text-center"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl mb-6 font-bold"
          >
            {language === "ar" ? "هل أنت مستعد لبدء مشروعك؟" : "Are You Ready to Start Your Project?"}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto"
          >
            {language === "ar" 
              ? "تواصل معنا الآن واحصل على استشارة مجانية وعرض سعر مخصص لمشروعك" 
              : "Contact us now and get a free consultation and custom quote for your project"}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link
              to="/contact-us"
              className="inline-block bg-white text-blue-600 px-10 py-4 rounded-xl font-semibold hover:bg-blue-50 transition-all shadow-2xl hover:scale-105 transform"
            >
              {language === "ar" ? "احصل على عرض سعر مجاني" : "Get a Free Quote"}
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}