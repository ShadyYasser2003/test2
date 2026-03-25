import { Link, useLocation, useNavigate } from "react-router";
import { Menu, X, Globe } from "lucide-react";
import { useState, useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  isScrolled?: boolean;
  isHeroPage?: boolean;
}

export function Header({ isScrolled: isScrolledProp = false, isHeroPage = false }: HeaderProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();

  // Use prop if provided, otherwise use internal state
  const isScrolled = isScrolledProp || scrolled;

  // Detect scroll for glass effect and shrink
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Force scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  // Navigation handler with forced scroll-to-top
  const handleNavClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    // If we're already on the target page, force scroll to top
    if (location.pathname === path) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      // Navigate to new page (scroll will be handled by useEffect above)
      navigate(path);
    }
  };

  // Logo click handler - always return to home and scroll to top
  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (location.pathname === "/") {
      // Already on home, just scroll to top
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      // Navigate to home
      navigate("/");
    }
  };

  const navItems = [
    { path: "/", label: t("nav.home") },
    { path: "/about", label: t("nav.about") },
    { path: "/services", label: t("nav.services") },
    { path: "/portfolio", label: t("nav.portfolio") },
    { path: "/testimonials", label: t("nav.testimonials") },
    { path: "/blog", label: t("nav.blog") },
    { path: "/join-us", label: t("nav.joinUs") },
    { path: "/contact-us", label: t("nav.contact") },
  ];

  // Determine if header should be transparent or have backdrop
  const isTransparent = isHeroPage && !isScrolled;

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isTransparent
          ? "bg-transparent border-b border-white/5"
          : isScrolled
          ? "bg-gray-900/70 backdrop-blur-xl shadow-xl border-b border-white/10"
          : "bg-white shadow-md border-b border-gray-200/50"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className={`flex items-center justify-between transition-all duration-300 ${
          isScrolled ? "h-16" : "h-20"
        }`}>
          {/* Logo */}
          <a href="/" onClick={handleLogoClick} className="relative group cursor-pointer">
            <motion.div
              whileHover={{ scale: 1.05 }}
              animate={{ scale: isScrolled ? 0.95 : 1 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className={`font-bold transition-all ${
                isScrolled ? "text-xl" : "text-2xl"
              } ${
                isTransparent
                  ? "text-white"
                  : "bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent"
              }`}
            >
              SOFCore Systems
            </motion.div>
            <motion.div
              className={`absolute -bottom-1 left-0 h-0.5 ${
                isTransparent
                  ? "bg-gradient-to-r from-blue-400 to-cyan-400"
                  : "bg-gradient-to-r from-blue-600 to-blue-800"
              }`}
              initial={{ width: 0 }}
              whileHover={{ width: "100%" }}
              transition={{ duration: 0.3 }}
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleNavClick(e, item.path)}
                  className="relative px-3 xl:px-4 py-2 group cursor-pointer"
                >
                  <motion.span
                    className={`relative z-10 transition-colors text-sm xl:text-base ${
                      isTransparent
                        ? isActive
                          ? "text-white font-medium"
                          : "text-white/80 group-hover:text-white"
                        : isActive
                        ? isScrolled
                          ? "text-white font-medium"
                          : "text-blue-600 font-medium"
                        : isScrolled
                        ? "text-white/90 group-hover:text-white"
                        : "text-gray-700 group-hover:text-blue-600"
                    }`}
                  >
                    {item.label}
                  </motion.span>
                  
                  {/* Animated underline */}
                  <motion.div
                    className={`absolute bottom-0 left-0 right-0 h-0.5 ${
                      isTransparent || isScrolled
                        ? "bg-gradient-to-r from-blue-400 to-cyan-400"
                        : "bg-gradient-to-r from-blue-600 to-blue-800"
                    }`}
                    initial={{ scaleX: isActive ? 1 : 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    style={{ originX: language === "ar" ? 1 : 0 }}
                  />
                  
                  {/* Hover background */}
                  <motion.div
                    className={`absolute inset-0 rounded-lg -z-0 ${
                      isTransparent || isScrolled
                        ? "bg-white/10"
                        : "bg-blue-50"
                    }`}
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  />
                </a>
              );
            })}

            {/* Language Switcher */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleLanguage}
              className={`flex items-center gap-2 px-3 xl:px-4 py-2 rounded-lg transition-all mx-1 xl:mx-2 relative overflow-hidden group ${
                isTransparent || isScrolled
                  ? "bg-white/10 hover:bg-white/20 text-white"
                  : "bg-gray-100 hover:bg-gray-200 text-gray-700"
              }`}
              aria-label="Toggle Language"
            >
              <motion.div
                className={`absolute inset-0 ${
                  isTransparent || isScrolled
                    ? "bg-gradient-to-r from-blue-400/20 to-cyan-400/20"
                    : "bg-gradient-to-r from-blue-600/10 to-blue-800/10"
                }`}
                initial={{ x: "-100%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
              <Globe size={18} className="relative z-10" />
              <span className="font-medium relative z-10 text-sm xl:text-base hidden xl:inline">
                {language === "ar" ? "EN" : "العربية"}
              </span>
              <span className="font-medium relative z-10 text-sm xl:hidden">
                {language === "ar" ? "EN" : "ع"}
              </span>
            </motion.button>

            {/* CTA Button */}
            <a href="/contact-us" onClick={(e) => handleNavClick(e, "/contact-us")}>
              <motion.div
                whileHover={{ scale: 1.05, boxShadow: "0 10px 40px rgba(37, 99, 235, 0.3)" }}
                whileTap={{ scale: 0.95 }}
                className="relative px-4 xl:px-6 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium overflow-hidden group cursor-pointer"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-700 to-blue-800"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
                <span className="relative z-10 text-sm xl:text-base whitespace-nowrap">{t("nav.getQuote")}</span>
              </motion.div>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-3">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={toggleLanguage}
              className={`flex items-center gap-1 px-3 py-2 rounded-lg transition-colors ${
                isTransparent || isScrolled
                  ? "bg-white/10 hover:bg-white/20 text-white"
                  : "bg-gray-100 hover:bg-gray-200 text-gray-700"
              }`}
              aria-label="Toggle Language"
            >
              <Globe size={18} />
              <span className="text-sm font-medium">
                {language === "ar" ? "EN" : "ع"}
              </span>
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.9 }}
              className={`p-2 ${
                isTransparent || isScrolled ? "text-white" : "text-gray-700"
              }`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className={`lg:hidden overflow-hidden border-t ${
                isTransparent || isScrolled
                  ? "border-white/10 bg-gray-900/90 backdrop-blur-xl"
                  : "border-gray-200"
              }`}
            >
              <motion.div
                initial={{ y: -20 }}
                animate={{ y: 0 }}
                exit={{ y: -20 }}
                className="flex flex-col gap-2 py-4"
              >
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <a
                      href={item.path}
                      onClick={(e) => handleNavClick(e, item.path)}
                      className={`block py-3 px-4 rounded-lg transition-all cursor-pointer ${
                        location.pathname === item.path
                          ? isTransparent || isScrolled
                            ? "bg-white/10 text-white font-medium"
                            : "bg-blue-50 text-blue-600 font-medium"
                          : isTransparent || isScrolled
                          ? "text-white/80 hover:bg-white/5"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      {item.label}
                    </a>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: navItems.length * 0.05 }}
                >
                  <a
                    href="/contact-us"
                    onClick={(e) => handleNavClick(e, "/contact-us")}
                    className="block bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-3 rounded-lg hover:shadow-lg transition-all text-center font-medium mt-2 cursor-pointer"
                  >
                    {t("nav.getQuote")}
                  </a>
                </motion.div>
              </motion.div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}