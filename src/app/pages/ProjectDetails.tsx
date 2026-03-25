import { useParams, Link, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";
import { projectsApi, categoriesApi } from "../../lib/api";
import { Project, Category } from "../../lib/supabase";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, ArrowLeft, ExternalLink, X, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";

export function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [category, setCategory] = useState<Category | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  useEffect(() => {
    loadProject();
  }, [slug]);

  const loadProject = async () => {
    if (!slug) return;
    
    setIsLoading(true);
    try {
      const result = await projectsApi.getAll({ status: "published" });
      
      if (result.data) {
        // Find project by slug
        const foundProject = result.data.find(p => {
          const projectSlug = (language === "ar" ? p.name_ar : p.name_en)
            .toLowerCase()
            .replace(/\s+/g, "-")
            .replace(/[^a-z0-9\u0600-\u06FF-]/g, "");
          return projectSlug === slug;
        });
        
        if (foundProject) {
          setProject(foundProject);
          
          // Load category
          if (foundProject.category_id) {
            const categoryResult = await categoriesApi.getAll();
            if (categoryResult.data) {
              const foundCategory = categoryResult.data.find(c => c.id === foundProject.category_id);
              setCategory(foundCategory || null);
            }
          }
        }
      }
    } catch (error) {
      console.error('Error loading project:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextImage = () => {
    if (project?.gallery_images) {
      setLightboxIndex((lightboxIndex + 1) % project.gallery_images.length);
    }
  };

  const prevImage = () => {
    if (project?.gallery_images) {
      setLightboxIndex((lightboxIndex - 1 + project.gallery_images.length) % project.gallery_images.length);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Loader2 className="w-16 h-16 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">{language === "ar" ? "جاري التحميل..." : "Loading..."}</p>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            {language === "ar" ? "المشروع غير موجود" : "Project Not Found"}
          </h2>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
          >
            {language === "ar" ? <ArrowRight size={20} /> : <ArrowLeft size={20} />}
            {language === "ar" ? "العودة للمشاريع" : "Back to Portfolio"}
          </Link>
        </div>
      </div>
    );
  }

  const projectName = language === "ar" ? project.name_ar : project.name_en;
  const projectDescription = language === "ar" ? project.description_ar : project.description_en;
  const categoryName = category ? (language === "ar" ? category.name_ar : category.name_en) : "";

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              backgroundPosition: ["0px 0px", "100px 100px"],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
              backgroundSize: '50px 50px'
            }}
          />
          
          {/* Gradient Orbs */}
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.3, 1, 1.3],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: language === "ar" ? 50 : -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Back Button */}
              <motion.button
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                onClick={() => navigate("/portfolio")}
                className="flex items-center gap-2 text-blue-300 hover:text-white transition-colors mb-6 group"
              >
                {language === "ar" ? <ArrowRight size={20} /> : <ArrowLeft size={20} />}
                <span>{language === "ar" ? "العودة للمشاريع" : "Back to Portfolio"}</span>
              </motion.button>

              {/* Category Badge */}
              {categoryName && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600/90 backdrop-blur-sm rounded-xl mb-6"
                >
                  <span className="text-2xl">{category?.icon || "📁"}</span>
                  <span className="font-medium">{categoryName}</span>
                </motion.div>
              )}

              {/* Project Title */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
              >
                {projectName}
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-xl text-blue-100 mb-8 leading-relaxed"
              >
                {projectDescription}
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                {project.demo_url && (
                  <motion.a
                    href={project.demo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05, boxShadow: "0 20px 60px rgba(255, 255, 255, 0.2)" }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold shadow-2xl hover:bg-blue-50 transition-colors"
                  >
                    <ExternalLink size={20} />
                    {language === "ar" ? "عرض المشروع المباشر" : "View Live Project"}
                  </motion.a>
                )}
                
                <Link to="/contact-us">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-all backdrop-blur-sm"
                  >
                    {language === "ar" ? "طلب عرض سعر" : "Request a Quote"}
                  </motion.div>
                </Link>
              </motion.div>
            </motion.div>

            {/* Project Mockup */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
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
                  src={project.image_url || "https://images.unsplash.com/photo-1487017159836-4e23ece2e4cf?w=800"}
                  alt={projectName}
                  className="rounded-2xl shadow-2xl w-full"
                  loading="eager"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Project Overview Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {language === "ar" ? "نظرة عامة على المشروع" : "Project Overview"}
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="prose prose-lg max-w-none mb-12"
            >
              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {language === "ar" ? "عن المشروع" : "About the Project"}
                </h3>
                <p className="text-gray-700 leading-relaxed text-lg">
                  {projectDescription}
                </p>
              </div>
            </motion.div>

            {/* Key Features */}
            {project.key_features && project.key_features.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mb-12"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  {language === "ar" ? "المميزات الرئيسية" : "Key Features"}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {project.key_features.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: language === "ar" ? 20 : -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className="flex items-start gap-4 bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white flex-shrink-0">
                        ✓
                      </div>
                      <p className="text-gray-700 leading-relaxed">{feature}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Technology Stack Section */}
      {project.technologies && project.technologies.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {language === "ar" ? "التقنيات المستخدمة" : "Technology Stack"}
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                {language === "ar" 
                  ? "أدوات وتقنيات حديثة لبناء حلول احترافية"
                  : "Modern tools and technologies to build professional solutions"}
              </p>
            </motion.div>

            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {project.technologies.map((tech, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05, duration: 0.5 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-xl transition-all border border-gray-100"
                  >
                    <div className="text-4xl mb-3">
                      {getTechIcon(tech)}
                    </div>
                    <p className="font-semibold text-gray-900">{tech}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Gallery Section */}
      {project.gallery_images && project.gallery_images.length > 0 && (
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {language === "ar" ? "معرض الصور" : "Project Gallery"}
              </h2>
              <p className="text-gray-600 text-lg">
                {language === "ar" ? "شاهد المزيد من لقطات الشاشة" : "View more screenshots"}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {project.gallery_images.map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                  className="relative overflow-hidden rounded-xl shadow-lg cursor-pointer group"
                  onClick={() => openLightbox(index)}
                >
                  <img
                    src={image}
                    alt={`${projectName} - ${index + 1}`}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="text-white text-4xl">🔍</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="container mx-auto px-4 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            {language === "ar" 
              ? "هل أعجبك هذا المشروع؟"
              : "Impressed by This Project?"}
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            {language === "ar"
              ? "دعنا نبني شيئاً رائعاً معاً. تواصل معنا اليوم!"
              : "Let's build something amazing together. Get in touch today!"}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact-us">
              <motion.div
                whileHover={{ scale: 1.05, boxShadow: "0 20px 60px rgba(255, 255, 255, 0.3)" }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold shadow-2xl hover:bg-blue-50 transition-colors"
              >
                {language === "ar" ? "ابدأ مشروعك" : "Start Your Project"}
                <ArrowRight size={20} />
              </motion.div>
            </Link>
            
            <Link to="/portfolio">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl font-semibold hover:bg-white/10 transition-all backdrop-blur-sm"
              >
                {language === "ar" ? "شاهد المزيد من المشاريع" : "View More Projects"}
              </motion.div>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && project.gallery_images && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.1, rotate: 90 }}
              onClick={closeLightbox}
              className="absolute top-6 right-6 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
            >
              <X size={24} />
            </motion.button>

            {/* Navigation Buttons */}
            {project.gallery_images.length > 1 && (
              <>
                <motion.button
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileHover={{ scale: 1.1 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    prevImage();
                  }}
                  className="absolute left-6 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                >
                  {language === "ar" ? <ChevronRight size={24} /> : <ChevronLeft size={24} />}
                </motion.button>

                <motion.button
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileHover={{ scale: 1.1 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    nextImage();
                  }}
                  className="absolute right-6 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                >
                  {language === "ar" ? <ChevronLeft size={24} /> : <ChevronRight size={24} />}
                </motion.button>
              </>
            )}

            {/* Image */}
            <motion.img
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              src={project.gallery_images[lightboxIndex]}
              alt={`${projectName} - ${lightboxIndex + 1}`}
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />

            {/* Image Counter */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white">
              {lightboxIndex + 1} / {project.gallery_images.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Helper function to get tech icons
function getTechIcon(tech: string): string {
  const techLower = tech.toLowerCase();
  
  if (techLower.includes("react")) return "⚛️";
  if (techLower.includes("node")) return "🟢";
  if (techLower.includes("typescript") || techLower.includes("javascript")) return "📘";
  if (techLower.includes("python")) return "🐍";
  if (techLower.includes("aws") || techLower.includes("cloud")) return "☁️";
  if (techLower.includes("docker")) return "🐳";
  if (techLower.includes("mongodb")) return "🍃";
  if (techLower.includes("postgres") || techLower.includes("sql")) return "🐘";
  if (techLower.includes("firebase")) return "🔥";
  if (techLower.includes("vue")) return "💚";
  if (techLower.includes("angular")) return "🅰️";
  if (techLower.includes("next")) return "▲";
  if (techLower.includes("graphql")) return "◼️";
  if (techLower.includes("tailwind")) return "🎨";
  if (techLower.includes("figma")) return "🎨";
  
  return "⚡";
}