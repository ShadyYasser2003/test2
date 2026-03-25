import { useParams, Link } from "react-router";
import { useState, useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";
import { categoriesApi, projectsApi } from "../../lib/api";
import { Category, Project } from "../../lib/supabase";
import { motion } from "motion/react";
import { ProjectCard } from "../components/AnimatedCards";
import { ArrowRight, CheckCircle2, Loader2, Lightbulb, Target, Zap, Users } from "lucide-react";

export function CategoryDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { language } = useLanguage();
  const [category, setCategory] = useState<Category | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isRTL = language === "ar";

  useEffect(() => {
    loadCategoryData();
  }, [slug, language]);

  const loadCategoryData = async () => {
    if (!slug) return;
    
    setIsLoading(true);
    setError(null);

    try {
      // Fetch category by slug
      const categoryResult = await categoriesApi.getBySlug(slug);
      
      if (categoryResult.error || !categoryResult.data) {
        setError(categoryResult.error || "Category not found");
        return;
      }

      setCategory(categoryResult.data);

      // Fetch projects for this category
      const projectsResult = await projectsApi.getAll({ 
        category_id: categoryResult.data.id,
        status: "published" 
      });

      if (projectsResult.data) {
        const activeProjects = projectsResult.data.filter(p => p.is_active);
        setProjects(activeProjects);
      }
    } catch (err) {
      console.error("Error loading category:", err);
      setError("Failed to load category");
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-16 h-16 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">
            {language === "ar" ? "جاري التحميل..." : "Loading..."}
          </p>
        </div>
      </div>
    );
  }

  if (error || !category) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">😞</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {language === "ar" ? "التصنيف غير موجود" : "Category Not Found"}
          </h2>
          <p className="text-gray-600 mb-6">
            {language === "ar" 
              ? "عذراً، لم نتمكن من العثور على هذا التصنيف" 
              : "Sorry, we couldn't find this category"}
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <span>{language === "ar" ? "العودة للرئيسية" : "Back to Home"}</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    );
  }

  const title = isRTL ? category.name_ar : category.name_en;
  const description = isRTL ? category.description_ar : category.description_en;
  const highlightsText = isRTL ? category.highlights_ar : category.highlights_en;
  const highlights = highlightsText 
    ? highlightsText.split('\n').filter(h => h.trim().length > 0)
    : [];

  // Why Choose Features (dynamic based on category)
  const features = [
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: isRTL ? "حلول مبتكرة" : "Innovative Solutions",
      description: isRTL 
        ? "نستخدم أحدث التقنيات والأدوات لتقديم حلول متطورة" 
        : "We use the latest technologies and tools to deliver advanced solutions"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: isRTL ? "نتائج مضمونة" : "Guaranteed Results",
      description: isRTL 
        ? "نركز على تحقيق أهدافك وتجاوز توقعاتك" 
        : "We focus on achieving your goals and exceeding expectations"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: isRTL ? "تنفيذ سريع" : "Fast Execution",
      description: isRTL 
        ? "نلتزم بالمواعيد المحددة مع الحفاظ على الجودة" 
        : "We meet deadlines while maintaining quality"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: isRTL ? "فريق محترف" : "Professional Team",
      description: isRTL 
        ? "فريق من الخبراء المتخصصين في مجالهم" 
        : "A team of experts specialized in their field"
    }
  ];

  // Process Timeline Steps
  const processSteps = [
    {
      number: "01",
      title: isRTL ? "الاكتشاف والتخطيط" : "Discovery & Planning",
      description: isRTL 
        ? "نبدأ بفهم احتياجاتك وأهدافك بشكل عميق" 
        : "We start by deeply understanding your needs and goals"
    },
    {
      number: "02",
      title: isRTL ? "التصميم" : "Design",
      description: isRTL 
        ? "نصمم واجهات مستخدم جذابة وسهلة الاستخدام" 
        : "We design attractive and user-friendly interfaces"
    },
    {
      number: "03",
      title: isRTL ? "التطوير" : "Development",
      description: isRTL 
        ? "نطور الحل باستخدام أفضل الممارسات والتقنيات" 
        : "We develop the solution using best practices and technologies"
    },
    {
      number: "04",
      title: isRTL ? "الاختبار والتحسين" : "Testing & Optimization",
      description: isRTL 
        ? "نختبر كل شيء بدقة ونحسن الأداء" 
        : "We thoroughly test everything and optimize performance"
    },
    {
      number: "05",
      title: isRTL ? "الإطلاق والدعم" : "Launch & Support",
      description: isRTL 
        ? "نطلق المشروع ونقدم الدعم المستمر" 
        : "We launch the project and provide ongoing support"
    }
  ];

  return (
    <div dir={isRTL ? "rtl" : "ltr"}>
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800 text-white overflow-hidden">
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

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Breadcrumb */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-2 text-blue-200 mb-6 text-sm"
              >
                <Link to="/" className="hover:text-white transition-colors">
                  {isRTL ? "الرئيسية" : "Home"}
                </Link>
                <span>/</span>
                <span className="text-white font-medium">{title}</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="inline-block mb-6"
              >
                <span className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium border border-white/20">
                  {category.icon && <span className="mr-2">{category.icon}</span>}
                  {isRTL ? "الخدمة" : "Service"}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
              >
                {title}
              </motion.h1>

              {description && (
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-xl text-blue-100 mb-8 leading-relaxed"
                >
                  {description}
                </motion.p>
              )}

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link to="/contact-us">
                  <motion.div
                    whileHover={{ scale: 1.05, boxShadow: "0 20px 60px rgba(255, 255, 255, 0.3)" }}
                    whileTap={{ scale: 0.95 }}
                    className="relative px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold shadow-2xl overflow-hidden group text-center"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {isRTL ? "احصل على عرض سعر" : "Get a Quote"}
                      <ArrowRight size={20} />
                    </span>
                  </motion.div>
                </Link>

                <a href="#projects">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-all text-center backdrop-blur-sm"
                  >
                    {isRTL ? "شاهد أعمالنا" : "View Our Work"}
                  </motion.div>
                </a>
              </motion.div>
            </motion.div>

            {/* Image */}
            {category.image_url && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, x: isRTL ? -50 : 50 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="hidden lg:block relative"
              >
                <motion.div
                  animate={{
                    y: [0, -20, 0],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <img
                    src={category.image_url}
                    alt={title}
                    className="rounded-2xl shadow-2xl w-full h-auto"
                    loading="eager"
                  />
                </motion.div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Why Choose This Service */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "80px" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6 rounded-full"
            />
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {isRTL ? "لماذا تختار هذه الخدمة؟" : "Why Choose This Service?"}
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              {isRTL 
                ? "نقدم خدمات متميزة تساعدك على تحقيق أهدافك" 
                : "We provide excellent services to help you achieve your goals"}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="relative group"
              >
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 h-full border border-blue-100 hover:border-blue-300 transition-all">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white mb-4 shadow-lg"
                  >
                    {feature.icon}
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      {highlights.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {isRTL ? "ما نقدمه" : "What We Offer"}
              </h2>
              <p className="text-gray-600 text-lg">
                {isRTL 
                  ? "مزايا وخصائص خدمتنا المتميزة" 
                  : "Features and benefits of our excellent service"}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="flex items-start gap-4 bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all"
                  dir={isRTL ? "rtl" : "ltr"}
                >
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="flex-shrink-0"
                  >
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  </motion.div>
                  <p className="text-gray-700 leading-relaxed flex-1" style={{ textAlign: isRTL ? "right" : "left" }}>
                    {highlight}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Process Timeline */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "80px" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6 rounded-full"
            />
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {isRTL ? "آلية العمل" : "Our Process"}
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              {isRTL 
                ? "نتبع منهجية واضحة لضمان نجاح مشروعك" 
                : "We follow a clear methodology to ensure your project's success"}
            </p>
          </motion.div>

          <div className="relative max-w-6xl mx-auto">
            {/* Timeline Line */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-200 via-indigo-200 to-purple-200 transform -translate-y-1/2" />

            <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
              {processSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="relative"
                >
                  {/* Step Number Circle */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="relative z-10 w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-xl"
                  >
                    {step.number}
                  </motion.div>

                  {/* Content */}
                  <div className="text-center">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {projects.length > 0 && (
        <section id="projects" className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "80px" }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6 rounded-full"
              />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {isRTL ? "مشاريعنا في هذا المجال" : "Our Projects in This Field"}
              </h2>
              <p className="text-gray-600 text-lg">
                {isRTL 
                  ? `شاهد بعض من أعمالنا المميزة في ${title}` 
                  : `See some of our featured work in ${title}`}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.slice(0, 6).map((project, index) => (
                <ProjectCard
                  key={project.id}
                  index={index}
                  project={project}
                  category={title}
                  language={language}
                />
              ))}
            </div>

            {projects.length > 6 && (
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-center mt-12"
              >
                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg"
                >
                  <span>{isRTL ? "عرض جميع المشاريع" : "View All Projects"}</span>
                  <ArrowRight size={20} />
                </Link>
              </motion.div>
            )}
          </div>
        </section>
      )}

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-indigo-700 to-purple-800 text-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="container mx-auto px-4 text-center"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            {isRTL ? "جاهز لبدء مشروعك؟" : "Ready to Start Your Project?"}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto"
          >
            {isRTL 
              ? "تواصل معنا اليوم للحصول على استشارة مجانية ودعنا نحول أفكارك إلى واقع" 
              : "Contact us today for a free consultation and let's turn your ideas into reality"}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition-all transform hover:scale-105 shadow-2xl"
            >
              <span>{isRTL ? "احجز استشارة مجانية" : "Book a Free Consultation"}</span>
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}