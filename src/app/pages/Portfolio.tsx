import { useState, useEffect } from "react";
import { Loader2, ArrowRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { categoriesApi, projectsApi } from "../../lib/api";
import { Category, Project } from "../../lib/supabase";
import { motion } from "motion/react";
import { Link } from "react-router";
import { SEO } from "../components/SEO";
import { BreadcrumbSchema } from "../components/StructuredData";

export function Portfolio() {
  const { t, language } = useLanguage();
  const [categories, setCategories] = useState<Category[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [isLoading, setIsLoading] = useState(true);

  // Load data from CMS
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
    } catch (error) {
      console.error('Error loading portfolio data:', error);
      // Continue with empty data - will show default content
    } finally {
      setIsLoading(false);
    }
  };

  const filteredProjects = activeCategory === "all" 
    ? projects 
    : projects.filter(project => project.category_id === activeCategory);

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
        title={language === "ar" ? "أعمالنا" : "Our Portfolio"}
        description={
          language === "ar"
            ? "استعرض مشاريعنا الناجحة في تطوير المواقع والتطبيقات. شاهد أعمالنا المميزة في مختلف المجالات التقنية."
            : "Browse our successful projects in web and app development. View our featured work across various technical fields."
        }
        keywords={
          language === "ar"
            ? "أعمالنا, مشاريع سابقة, معرض الأعمال, portfolio, مشاريع ناجحة"
            : "portfolio, previous projects, our work, successful projects, case studies"
        }
        url="/portfolio"
      />
      
      {/* Breadcrumb Schema */}
      <BreadcrumbSchema
        items={[
          { name: language === "ar" ? "الرئيسية" : "Home", url: "/" },
          { name: language === "ar" ? "أعمالنا" : "Our Portfolio", url: "/portfolio" },
        ]}
      />
      
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl mb-6"
          >
            {language === "ar" ? "معرض أعمالنا" : "Our Portfolio"}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-blue-100 max-w-3xl mx-auto"
          >
            {language === "ar" 
              ? "اطلع على مجموعة من أفضل المشاريع التي أنجزناها لعملائنا" 
              : "Explore a collection of our best projects delivered to our clients"
            }
          </motion.p>
        </div>
      </section>

      {/* Categories Filter */}
      {categories.length > 0 && (
        <section className="py-8 bg-white border-b sticky top-20 z-40">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap gap-3 justify-center">
              {/* All Category */}
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                onClick={() => setActiveCategory("all")}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                  activeCategory === "all"
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <span>{language === "ar" ? "الكل" : "All"}</span>
                <span className="text-sm">({projects.length})</span>
              </motion.button>

              {/* Dynamic Categories */}
              {categories.map((category, index) => {
                const count = projects.filter(p => p.category_id === category.id).length;
                if (count === 0) return null;

                return (
                  <motion.button
                    key={category.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    onClick={() => setActiveCategory(category.id)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                      activeCategory === category.id
                        ? "bg-blue-600 text-white shadow-lg"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {category.icon && <span className="text-lg">{category.icon}</span>}
                    <span>{language === "ar" ? category.name_ar : category.name_en}</span>
                    <span className="text-sm">({count})</span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Portfolio Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          {filteredProjects.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="text-6xl mb-4">📂</div>
              <p className="text-gray-600 text-lg">
                {language === "ar" ? "لا توجد مشاريع في هذا التصنيف" : "No projects in this category"}
              </p>
              <Link
                to="/admin/projects"
                className="inline-block mt-6 text-blue-600 hover:text-blue-700 font-medium"
              >
                {language === "ar" ? "أضف مشروعاً جديداً" : "Add a new project"}
              </Link>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, index) => {
                const category = categories.find(c => c.id === project.category_id);
                // Generate slug from project name
                const slug = (language === "ar" ? project.name_ar : project.name_en)
                  .toLowerCase()
                  .replace(/\s+/g, '-')
                  .replace(/[^\w\u0600-\u06FF-]/g, '');
                
                return (
                  <Link
                    key={project.id}
                    to={`/portfolio/${slug}`}
                    state={{ projectId: project.id }}
                    className="block"
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all group cursor-pointer h-full"
                    >
                      <div className="relative overflow-hidden h-64">
                        {project.image_url ? (
                          <img
                            src={project.image_url}
                            alt={language === "ar" ? project.name_ar : project.name_en}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                            <span className="text-6xl">🚀</span>
                          </div>
                        )}
                        
                        {/* Featured Badge */}
                        {project.is_featured && (
                          <div className={`absolute top-4 ${language === "ar" ? "right-4" : "left-4"} bg-yellow-400 text-gray-900 px-4 py-2 rounded-lg text-sm font-bold shadow-lg z-10`}>
                            ⭐ {language === "ar" ? "مميز" : "Featured"}
                          </div>
                        )}

                        {/* Hover Overlay - Removed button, kept visual effect */}
                        <div className="absolute inset-0 bg-gradient-to-t from-blue-600/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                        {/* Category Badge */}
                        {category && (
                          <div className={`absolute bottom-4 ${language === "ar" ? "right-4" : "left-4"} bg-blue-600 text-white px-4 py-2 rounded-lg text-sm backdrop-blur-sm bg-opacity-90`}>
                            {category.icon && <span className="mr-1">{category.icon}</span>}
                            {language === "ar" ? category.name_ar : category.name_en}
                          </div>
                        )}
                      </div>

                      <div className="p-6">
                        {/* Client Name */}
                        {project.client_name && (
                          <div className="text-sm text-blue-600 mb-2 font-medium">
                            {project.client_name}
                          </div>
                        )}

                        {/* Project Title */}
                        <h3 className="text-xl font-bold mb-2 text-gray-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
                          {language === "ar" ? project.name_ar : project.name_en}
                        </h3>

                        {/* Description */}
                        <p className="text-gray-600 mb-4 line-clamp-2">
                          {language === "ar" ? project.description_ar : project.description_en}
                        </p>

                        {/* Technologies */}
                        {project.technologies && project.technologies.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.slice(0, 3).map((tech, idx) => (
                              <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                                {tech}
                              </span>
                            ))}
                            {project.technologies.length > 3 && (
                              <span className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                                +{project.technologies.length - 3}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="container mx-auto px-4 text-center"
        >
          <h2 className="text-3xl md:text-4xl mb-6">
            {language === "ar" ? "هل تريد مشروعاً مثل هذه؟" : "Want a Project Like These?"}
          </h2>
          <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
            {language === "ar" 
              ? "تواصل معنا الآن لمناقشة مشروعك والحصول على عرض سعر مخصص"
              : "Contact us now to discuss your project and get a custom quote"
            }
          </p>
          <Link
            to="/contact-us"
            className="inline-block bg-blue-600 text-white px-10 py-4 rounded-lg hover:bg-blue-700 transition-colors text-lg font-medium shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
          >
            {language === "ar" ? "ابدأ مشروعك الآن" : "Start Your Project Now"}
          </Link>
        </motion.div>
      </section>
    </div>
  );
}