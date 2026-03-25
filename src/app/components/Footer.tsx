import { Link } from "react-router";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useState, useEffect } from "react";
import { categoriesApi } from "../../lib/api";
import { Category } from "../../lib/supabase";
import { motion } from "motion/react";

export function Footer() {
  const { t, language } = useLanguage();
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load categories/services from API
  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const result = await categoriesApi.getAll();
      if (result.data) {
        // Only show active categories, limit to 5 for footer
        const activeCategories = result.data
          .filter(c => c.is_active)
          .slice(0, 5);
        setCategories(activeCategories);
      }
    } catch (error) {
      console.error('Error loading categories:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <footer className="bg-[#1a1a2e] text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {/* Company Info */}
          <div>
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-6"
            >
              <img 
                src="/images/logo.png" 
                alt="SOFCore Systems Logo" 
                className="h-12 w-auto object-contain"
                onError={(e) => {
                  // Fallback if logo doesn't exist yet
                  e.currentTarget.style.display = 'none';
                  const textLogo = e.currentTarget.nextElementSibling as HTMLElement;
                  if (textLogo) textLogo.style.display = 'block';
                }}
              />
              {/* Text fallback logo */}
              <h3 
                style={{ display: 'none' }}
                className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent"
              >
                {t("footer.companyName")}
              </h3>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-gray-400 leading-relaxed mb-6"
            >
              {t("footer.description")}
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex gap-3"
            >
              <motion.a 
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.95 }}
                href="https://facebook.com/sofcoresystems" 
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-11 h-11 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-all duration-300 shadow-lg hover:shadow-blue-500/50"
              >
                <Facebook size={20} />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.95 }}
                href="https://twitter.com/sofcoresystems" 
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="w-11 h-11 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-400 transition-all duration-300 shadow-lg hover:shadow-blue-400/50"
              >
                <Twitter size={20} />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.95 }}
                href="https://instagram.com/sofcoresystems" 
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-11 h-11 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition-all duration-300 shadow-lg hover:shadow-pink-500/50"
              >
                <Instagram size={20} />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.95 }}
                href="https://linkedin.com/company/sofcoresystems" 
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-11 h-11 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-all duration-300 shadow-lg hover:shadow-blue-600/50"
              >
                <Linkedin size={20} />
              </motion.a>
            </motion.div>
          </div>

          {/* Dynamic Services */}
          <div>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-xl font-bold mb-4"
            >
              {t("footer.ourServices")}
            </motion.h3>
            <ul className="space-y-3 text-gray-400">
              {isLoading ? (
                // Loading skeleton
                Array.from({ length: 5 }).map((_, i) => (
                  <li key={i} className="h-5 bg-gray-800 rounded animate-pulse w-3/4"></li>
                ))
              ) : categories.length > 0 ? (
                // Dynamic categories
                categories.map((category, index) => (
                  <motion.li
                    key={category.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                  >
                    <Link 
                      to={`/category/${category.slug}`}
                      className="hover:text-white transition-all duration-300 hover:translate-x-1 inline-flex items-center gap-2 group"
                    >
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                      {language === "ar" ? category.name_ar : category.name_en}
                    </Link>
                  </motion.li>
                ))
              ) : (
                // Fallback to static services if no categories
                <>
                  <motion.li
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                  >
                    <span className="hover:text-white transition-colors cursor-pointer">{t("services.webDevelopment.title")}</span>
                  </motion.li>
                  <motion.li
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.05 }}
                  >
                    <span className="hover:text-white transition-colors cursor-pointer">{t("services.ecommerce.title")}</span>
                  </motion.li>
                  <motion.li
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                  >
                    <span className="hover:text-white transition-colors cursor-pointer">{t("services.mobileApps.title")}</span>
                  </motion.li>
                  <motion.li
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.15 }}
                  >
                    <span className="hover:text-white transition-colors cursor-pointer">{t("services.marketing.title")}</span>
                  </motion.li>
                  <motion.li
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    <span className="hover:text-white transition-colors cursor-pointer">{t("services.branding.title")}</span>
                  </motion.li>
                </>
              )}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-xl font-bold mb-4"
            >
              {t("footer.quickLinks")}
            </motion.h3>
            <ul className="space-y-3 text-gray-400">
              {[
                { path: "/", label: t("nav.home") },
                { path: "/about", label: t("nav.about") },
                { path: "/services", label: t("nav.services") },
                { path: "/portfolio", label: t("nav.portfolio") },
                { path: "/blog", label: t("nav.blog") },
                { path: "/contact-us", label: t("nav.contact") }
              ].map((link, index) => (
                <motion.li
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Link 
                    to={link.path} 
                    className="hover:text-white transition-all duration-300 hover:translate-x-1 inline-flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400"
        >
          <p dir="ltr" className="flex items-center justify-center gap-2 text-sm text-gray-400">
              <span>© {new Date().getFullYear()}</span>
              <span className="font-semibold text-blue-400">SOFCore Systems</span>
              <span>—</span>
              <span>All Rights Reserved.</span>
            </p>
        </motion.div>
      </div>
    </footer>
  );
}