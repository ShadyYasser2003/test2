import { Link, useNavigate } from "react-router";
import { ArrowRight, ChevronRight, ChevronLeft, Loader2, Settings } from "lucide-react";
import { useState, useEffect, useMemo, useCallback } from "react";
import { useLanguage } from "../context/LanguageContext";
import { categoriesApi, projectsApi, settingsApi } from "../../lib/api";
import { Category, Project } from "../../lib/supabase";
import { motion, AnimatePresence } from "motion/react";
import { ProjectCard, StatCard, CategoryCard } from "../components/AnimatedCards";
import { FAQSection } from "../components/FAQSection";
import { OptimizedTechBackground } from "../components/OptimizedTechBackground";
import { SEO } from "../components/SEO";
import { OrganizationSchema, LocalBusinessSchema, WebSiteSchema } from "../components/StructuredData";

export function Home() {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [counters, setCounters] = useState({ projects: 0, clients: 0, experience: 0, experts: 0 });
  const [hasAnimated, setHasAnimated] = useState(false);

  const itemsPerPage = 6;

  // Load data from CMS
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    
    try {
      const [categoriesResult, projectsResult, settingsResult] = await Promise.all([
        categoriesApi.getAll(),
        projectsApi.getAll({ status: "published" }),
        settingsApi.getAll()
      ]);

      if (categoriesResult.data) {
        // Only show active categories
        const activeCategories = categoriesResult.data.filter(c => c.is_active);
        setCategories(activeCategories);
      }

      if (projectsResult.data) {
        // Only show published and active projects, featured first
        const activeProjects = projectsResult.data
          .filter(p => p.status === "published" && p.is_active)
          .sort((a, b) => {
            if (a.is_featured && !b.is_featured) return -1;
            if (!a.is_featured && b.is_featured) return 1;
            return a.order_index - b.order_index;
          });
        setProjects(activeProjects);
      }

      if (settingsResult.data) {
        const settingsMap: Record<string, string> = {};
        settingsResult.data.forEach(s => {
          settingsMap[s.key] = s.value || "";
        });
        setSettings(settingsMap);
      }
    } catch (error) {
      console.error('Error loading data:', error);
      // Continue with empty data - will show default content
    } finally {
      setIsLoading(false);
    }
  };

  // Filter projects by category
  const filteredProjects = selectedCategory === "all" 
    ? projects 
    : projects.filter(p => p.category_id === selectedCategory);

  const totalPages = Math.ceil(filteredProjects.length / itemsPerPage);
  const displayedProjects = filteredProjects.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  // Counter animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          
          const stats = [
            { key: 'projects', target: projects.length || 50 },
            { key: 'clients', target: 150 },
            { key: 'experience', target: 10 },
            { key: 'experts', target: 50 }
          ];

          stats.forEach((stat) => {
            let current = 0;
            const increment = stat.target / 50;
            const timer = setInterval(() => {
              current += increment;
              if (current >= stat.target) {
                setCounters(prev => ({ ...prev, [stat.key]: stat.target }));
                clearInterval(timer);
              } else {
                setCounters(prev => ({ ...prev, [stat.key]: Math.floor(current) }));
              }
            }, 40);
          });
        }
      },
      { threshold: 0.5 }
    );

    const statsElement = document.getElementById("stats-section");
    if (statsElement) {
      observer.observe(statsElement);
    }

    return () => observer.disconnect();
  }, [hasAnimated, projects.length]);

  // Reset page when category changes
  useEffect(() => {
    setCurrentPage(0);
  }, [selectedCategory]);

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
        title={language === "ar" ? "الرئيسية" : "Home"}
        description={
          language === "ar"
            ? "شركة SOFCore Systems تقدم حلول برمجية احترافية في تطوير المواقع والتطبيقات والتجارة الإلكترونية. نحول أفكارك إلى واقع رقمي بأحدث التقنيات."
            : "SOFCore Systems provides professional software solutions for web development, mobile apps, and e-commerce. We transform your ideas into digital reality with cutting-edge technology."
        }
        keywords={
          language === "ar"
            ? "تطوير مواقع, تطوير تطبيقات, برمجة, تجارة إلكترونية, SOFCore Systems, شركة برمجة مصرية, حلول برمجية"
            : "web development, mobile app development, software company, ecommerce solutions, SOFCore Systems, Egyptian software company, software solutions"
        }
        url="/"
        type="website"
      />
      
      {/* Structured Data */}
      <OrganizationSchema />
      <LocalBusinessSchema />
      <WebSiteSchema />
      
      {/* Hero Section - Tech Abstract Premium with Integrated Header */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-[100px] md:pt-[120px]">
        {/* Tech Abstract Background - Extends from top of page */}
        <OptimizedTechBackground intensity="medium" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Hero Content Container */}
            <div>
              {/* Badge - Premium Pill */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-block mb-8"
              >
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full blur-lg opacity-40 group-hover:opacity-60 transition-opacity" />
                  <span className="relative px-6 py-2.5 bg-white/5 backdrop-blur-md rounded-full text-sm font-medium border border-white/10 flex items-center gap-2 text-white/90">
                    <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                    {language === "ar" ? "الشركة الرائدة في التقنية" : "Leading Tech Company"}
                  </span>
                </div>
              </motion.div>
              
              {/* H1 - Company Name */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 leading-tight tracking-tight"
                style={{ letterSpacing: '0.02em' }}
              >
                <span className="text-white">
                  SOFCore{" "}
                </span>
                <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Systems
                </span>
              </motion.h1>
              
              {/* Subheading */}
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-xl md:text-2xl lg:text-3xl mb-12 leading-relaxed max-w-3xl mx-auto"
                style={{ 
                  color: '#E5E7EB',
                  lineHeight: '1.6'
                }}
              >
                {language === "ar" 
                  ? "نقدم حلول تقنية متكاملة لتطوير المواقع والتطبيقات"
                  : "We provide comprehensive technical solutions for web and app development"
                }
              </motion.p>
              
              {/* CTA Buttons Group */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              >
                {/* Primary CTA */}
                <Link to="/portfolio">
                  <motion.div
                    whileHover={{ 
                      scale: 1.05, 
                      boxShadow: "0 20px 60px rgba(37, 99, 235, 0.4)" 
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="relative px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold shadow-2xl overflow-hidden group text-center min-w-[200px]"
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-blue-700 to-blue-800"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {t("hero.latestWork")}
                      <motion.div
                        animate={{ x: language === "ar" ? [-5, 0, -5] : [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <ArrowRight size={20} className={language === "ar" ? "rotate-180" : ""} />
                      </motion.div>
                    </span>
                  </motion.div>
                </Link>
                
                {/* Secondary CTA */}
                <Link to="/contact-us">
                  <motion.div
                    whileHover={{ 
                      scale: 1.05,
                      backgroundColor: 'rgba(255, 255, 255, 0.1)'
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-white/5 backdrop-blur-md border-2 border-white/20 text-white rounded-xl font-semibold hover:border-white/40 transition-all text-center min-w-[200px]"
                  >
                    {t("hero.contactUs")}
                  </motion.div>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator - Minimal & Premium */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ 
            opacity: { delay: 1, duration: 0.5 },
            y: { duration: 2, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
        >
          
          
        </motion.div>
      </section>

      {/* Categories Section */}
      {categories.length > 0 && (
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-20"
            >
              {/* Accent Line */}
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "80px" }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6 rounded-full"
              />
              
              <h2 className="text-4xl md:text-5xl mb-6 font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                {language === "ar" ? "تصنيفاتنا" : "Our Categories"}
              </h2>
              <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                {language === "ar" ? "نقدم حلولاً متنوعة في مختلف المجالات التقنية" : "We provide diverse solutions across various technical fields"}
              </p>
              
              {/* Decorative Elements */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 0.1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3 }}
                className="absolute left-1/2 -translate-x-1/2 top-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl -z-10"
              />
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
      )}

      {/* Portfolio Section */}
      <section id="portfolio-section" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl mb-4">{t("portfolio.title")}</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              {t("portfolio.subtitle")}
            </p>
          </motion.div>

          {/* Category Filter */}
          {categories.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`px-6 py-2 rounded-full transition-all transform hover:scale-105 ${
                  selectedCategory === "all"
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                {language === "ar" ? "الكل" : "All"} ({projects.length})
              </button>
              {categories.map(category => {
                const count = projects.filter(p => p.category_id === category.id).length;
                if (count === 0) return null;
                
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-6 py-2 rounded-full transition-all transform hover:scale-105 ${
                      selectedCategory === category.id
                        ? "bg-blue-600 text-white shadow-lg"
                        : "bg-white text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {language === "ar" ? category.name_ar : category.name_en} ({count})
                  </button>
                );
              })}
            </div>
          )}

          {/* Projects Grid */}
          {displayedProjects.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="text-6xl mb-4">📂</div>
              <p className="text-gray-500 text-lg">
                {language === "ar" ? "لا توجد مشاريع في هذا التصنيف" : "No projects in this category"}
              </p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayedProjects.map((project, index) => {
                const category = categories.find(c => c.id === project.category_id);
                
                return (
                  <ProjectCard
                    key={project.id}
                    index={index}
                    project={project}
                    category={language === "ar" ? category?.name_ar : category?.name_en}
                    language={language}
                  />
                );
              })}
            </div>
          )}
          
          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-4 mt-12">
              <button
                onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
                disabled={currentPage === 0}
                className="p-3 rounded-lg bg-white shadow-md hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {language === "ar" ? <ChevronRight size={24} /> : <ChevronLeft size={24} />}
              </button>
              
              <div className="flex gap-2">
                {Array.from({ length: totalPages }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPage(index)}
                    className={`w-10 h-10 rounded-lg font-medium transition-all ${
                      currentPage === index
                        ? "bg-blue-600 text-white shadow-lg scale-110"
                        : "bg-white text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
              
              <button
                onClick={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
                disabled={currentPage === totalPages - 1}
                className="p-3 rounded-lg bg-white shadow-md hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {language === "ar" ? <ChevronLeft size={24} /> : <ChevronRight size={24} />}
              </button>
            </div>
          )}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium text-lg"
            >
              <span>{t("portfolio.viewAll")}</span>
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats-section" className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCard
              key="projects"
              value={counters.projects}
              label={t("stats.projects")}
              delay={0}
            />
            <StatCard
              key="clients"
              value={counters.clients}
              label={t("stats.clients")}
              delay={0.1}
            />
            <StatCard
              key="experience"
              value={counters.experience}
              label={t("stats.experience")}
              delay={0.2}
            />
            <StatCard
              key="experts"
              value={counters.experts}
              label={t("stats.experts")}
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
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
              className="h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6 rounded-full"
            />
            
            <h2 className="text-4xl md:text-5xl mb-6 font-bold text-gray-900">
              {language === "ar" ? "لماذا تختارنا؟" : "Why Choose Us?"}
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              {language === "ar" 
                ? "نقدم قيمة حقيقية من خلال الجودة والابتكار والالتزام بنجاحك" 
                : "We deliver real value through quality, innovation, and commitment to your success"}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "🚀",
                title_ar: "تسليم سريع وفعال",
                title_en: "Fast & Efficient Delivery",
                description_ar: "نتبع منهجيات عمل منظمة ومرنة لتسليم نتائج عالية الجودة في الوقت المحدد",
                description_en: "We follow structured workflows and agile methodology to deliver high-quality results on time"
              },
              {
                icon: "🔒",
                title_ar: "بنية آمنة وقابلة للتطوير",
                title_en: "Secure & Scalable Architecture",
                description_ar: "نبني أنظمة آمنة مصممة للأداء والموثوقية والنمو المستقبلي",
                description_en: "We build secure systems designed for performance, reliability, and future growth"
              },
              {
                icon: "📈",
                title_ar: "حلول موجهة للأعمال",
                title_en: "Business-Oriented Solutions",
                description_ar: "نركز على العائد على الاستثمار وتجربة المستخدم والنتائج القابلة للقياس",
                description_en: "We focus on ROI, user experience, and measurable results — not just code"
              },
              {
                icon: "💬",
                title_ar: "دعم تقني مستمر",
                title_en: "Continuous Technical Support",
                description_ar: "نوفر دعم طويل الأمد وتحسين مستمر بعد تسليم المشروع",
                description_en: "We provide long-term support and optimization after project delivery"
              }
            ].map((item, index) => (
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
                whileHover={{ 
                  y: -8,
                  transition: { duration: 0.3 }
                }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  className="text-6xl mb-6 inline-block"
                >
                  {item.icon}
                </motion.div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {language === "ar" ? item.title_ar : item.title_en}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {language === "ar" ? item.description_ar : item.description_en}
                </p>

                {/* Hover glow effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/0 via-purple-500/0 to-blue-500/0 group-hover:from-blue-500/5 group-hover:via-purple-500/5 group-hover:to-blue-500/5 transition-all duration-300 pointer-events-none" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        {/* Background decoration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 0.05, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500 rounded-full blur-3xl pointer-events-none"
        />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "80px" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6 rounded-full"
            />
            
            <h2 className="text-4xl md:text-5xl mb-6 font-bold text-gray-900">
              {language === "ar" ? "طريقة عملنا" : "Our Process"}
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              {language === "ar" 
                ? "نتبع منهجية واضحة ومنظمة لضمان نجاح مشروعك" 
                : "We follow a clear and structured methodology to ensure your project's success"}
            </p>
          </motion.div>

          {/* Desktop Timeline */}
          <div className="hidden md:block relative">
            {/* Connection Line */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.3 }}
              className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-200 via-purple-200 to-blue-200 origin-left"
              style={{ transform: 'translateY(-50%)' }}
            />

            <div className="grid grid-cols-5 gap-4">
              {[
                {
                  number: "01",
                  title_ar: "الاكتشاف والتحليل",
                  title_en: "Discovery & Analysis",
                  description_ar: "نفهم أهداف عملك ومتطلباتك والجمهور المستهدف",
                  description_en: "We understand your business goals, requirements, and target audience"
                },
                {
                  number: "02",
                  title_ar: "تصميم UI/UX",
                  title_en: "UI/UX Design",
                  description_ar: "نصمم واجهات موجهة للمستخدم وتحقق التحويلات",
                  description_en: "We create user-focused, conversion-driven interfaces"
                },
                {
                  number: "03",
                  title_ar: "التطوير",
                  title_en: "Development",
                  description_ar: "نبني حلول قابلة للتوسع وآمنة باستخدام تقنيات حديثة",
                  description_en: "We build scalable, secure solutions using modern technologies"
                },
                {
                  number: "04",
                  title_ar: "الاختبار والتحسين",
                  title_en: "Testing & Optimization",
                  description_ar: "نختبر الأداء والأمان وقابلية الاستخدام لضمان الجودة",
                  description_en: "We test performance, security, and usability to ensure quality"
                },
                {
                  number: "05",
                  title_ar: "الإطلاق والدعم",
                  title_en: "Launch & Support",
                  description_ar: "ننشر ونراقب ونحسن مشروعك بشكل مستمر",
                  description_en: "We deploy, monitor, and continuously improve your project"
                }
              ].map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 0.5, 
                    delay: 0.5 + index * 0.15 
                  }}
                  className="relative"
                >
                  {/* Circle */}
                  <motion.div
                    whileHover={{ scale: 1.15 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-lg hover:shadow-2xl relative z-10 cursor-pointer group"
                  >
                    <span className="relative z-10">{step.number}</span>
                    
                    {/* Glow effect */}
                    <motion.div
                      className="absolute inset-0 rounded-full bg-blue-400 blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300"
                    />
                  </motion.div>

                  {/* Content */}
                  <div className="text-center">
                    <h3 className="font-bold text-lg text-gray-900 mb-2">
                      {language === "ar" ? step.title_ar : step.title_en}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {language === "ar" ? step.description_ar : step.description_en}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Mobile Timeline (Vertical) */}
          <div className="md:hidden space-y-8">
            {[
              {
                number: "01",
                title_ar: "الاكتشاف والتحليل",
                title_en: "Discovery & Analysis",
                description_ar: "نفهم أهداف عملك ومتطلباتك والجمهور المستهدف",
                description_en: "We understand your business goals, requirements, and target audience"
              },
              {
                number: "02",
                title_ar: "تصميم UI/UX",
                title_en: "UI/UX Design",
                description_ar: "نصمم واجهات موجهة للمستخدم وتحقق التحويلات",
                description_en: "We create user-focused, conversion-driven interfaces"
              },
              {
                number: "03",
                title_ar: "التطوير",
                title_en: "Development",
                description_ar: "نبني حلول قابلة للتوسع وآمنة باستخدام تقنيات حديثة",
                description_en: "We build scalable, secure solutions using modern technologies"
              },
              {
                number: "04",
                title_ar: "الاختبار والتحسين",
                title_en: "Testing & Optimization",
                description_ar: "نختبر الأداء والأمان وقابلية الاستخدام لضمان الجودة",
                description_en: "We test performance, security, and usability to ensure quality"
              },
              {
                number: "05",
                title_ar: "الإطلاق والدعم",
                title_en: "Launch & Support",
                description_ar: "ننشر ونراقب ونحسن مشروعك بشكل مستمر",
                description_en: "We deploy, monitor, and continuously improve your project"
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex gap-4 items-start"
              >
                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                  {step.number}
                </div>
                
                <div className="flex-1 pt-2">
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    {language === "ar" ? step.title_ar : step.title_en}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {language === "ar" ? step.description_ar : step.description_en}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection language={language} />

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="container mx-auto px-4"
        >
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-12 text-center text-white shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {language === "ar" ? "جاهز لبدء مشروعك؟" : "Ready to Start Your Project?"}
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              {language === "ar" 
                ? "تواصل معنا اليوم ودعنا نحول فكارك إلى واقع رقمي"
                : "Contact us today and let's turn your ideas into digital reality"
              }
            </p>
            <Link
              to="/contact-us"
              className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg font-medium hover:bg-blue-50 transition-all transform hover:scale-105 shadow-lg"
            >
              {t("hero.contactUs")}
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Floating Admin Button - Bottom Right */}
      <Link to="/admin/login">
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full shadow-2xl flex items-center justify-center text-white cursor-pointer group"
          style={{ direction: 'ltr' }}
        >
          <Settings size={24} className="group-hover:rotate-90 transition-transform duration-300" />
          
          {/* Tooltip */}
          <div className="absolute bottom-full mb-2 right-0 bg-gray-900 text-white text-sm px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            {language === "ar" ? "لوحة التحكم" : "Dashboard"}
          </div>
          
          {/* Glow Effect */}
          <div className="absolute inset-0 rounded-full bg-blue-400 blur-lg opacity-0 group-hover:opacity-50 transition-opacity" />
        </motion.div>
      </Link>
    </div>
  );
}