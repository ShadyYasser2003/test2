import { motion } from "motion/react";
import { ReactNode, memo, useMemo } from "react";
import { usePerformance } from "../hooks/usePerformance";

interface AnimatedCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  hoverScale?: number;
  hoverLift?: boolean;
}

export const AnimatedCard = memo(function AnimatedCard({ 
  children, 
  className = "", 
  delay = 0,
  hoverScale = 1.02,
  hoverLift = true
}: AnimatedCardProps) {
  const { enableAnimations } = usePerformance();
  
  // If animations are disabled, render static version
  if (!enableAnimations) {
    return (
      <div className={`group ${className}`}>
        {children}
      </div>
    );
  }
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 0.5, 
        delay,
        ease: [0.25, 0.1, 0.25, 1]
      }}
      whileHover={{ 
        scale: hoverScale,
        y: hoverLift ? -8 : 0,
        transition: { duration: 0.3, ease: "easeOut" }
      }}
      className={`group ${className}`}
    >
      {children}
    </motion.div>
  );
});

interface CategoryCardProps {
  icon: string;
  title: string;
  count: number;
  onClick: () => void;
  delay?: number;
  language?: string;
  imageUrl?: string;
  description?: string;
  highlights?: string;
}

export const CategoryCard = memo(function CategoryCard({
  icon,
  title,
  count,
  onClick,
  delay = 0,
  language = "ar",
  imageUrl,
  description,
  highlights
}: CategoryCardProps) {
  const { enableAnimations } = usePerformance();
  
  // Memoize parsed highlights
  const highlightsList = useMemo(() => 
    highlights
      ? highlights.split('\n').filter(h => h.trim().length > 0)
      : [],
    [highlights]
  );
  
  // Memoize direction classes
  const { isRTL, dirClass, alignClass } = useMemo(() => {
    const isRTL = language === "ar";
    return {
      isRTL,
      dirClass: isRTL ? "rtl" : "ltr",
      alignClass: isRTL ? "text-right" : "text-left"
    };
  }, [language]);
  
  // Simplified version without heavy animations for low-end devices
  if (!enableAnimations) {
    return (
      <div
        onClick={onClick}
        dir={dirClass}
        className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-shadow duration-300 cursor-pointer overflow-hidden p-8 border border-gray-100/50 min-h-[500px] flex flex-col"
      >
        {/* Content - same as original but without motion components */}
        <div className="relative flex flex-col flex-1">
          {/* Icon/Image - Center aligned */}
          <div className="text-center mb-6">
            <div className="relative w-20 h-20 mx-auto">
              {imageUrl ? (
                <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src={imageUrl}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 rounded-2xl shadow-xl">
                  <div className="relative z-10 w-full h-full flex items-center justify-center text-3xl">
                    <span className="filter drop-shadow-lg">{icon}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          {/* Title - Center aligned */}
          <h3 className="font-bold text-gray-900 mb-4 text-2xl leading-tight group-hover:text-blue-600 transition-colors duration-300 text-center">
            {title}
          </h3>
          
          {/* Description */}
          {description && (
            <p className={`text-gray-600 text-sm leading-relaxed mb-5 ${alignClass}`}>
              {description}
            </p>
          )}
          
          {/* Highlights / Bullet List */}
          {highlightsList.length > 0 && (
            <ul
              dir={dirClass}
              className="space-y-3 flex-1"
              style={{ 
                textAlign: isRTL ? 'right' : 'left',
                listStyle: 'none',
                padding: 0
              }}
            >
              {highlightsList.map((highlight, index) => (
                <li
                  key={index}
                  className="relative text-gray-700 text-sm leading-relaxed"
                  style={{
                    paddingRight: isRTL ? '1.25rem' : '0',
                    paddingLeft: isRTL ? '0' : '1.25rem'
                  }}
                >
                  <div
                    className="absolute bg-blue-600 rounded-full flex-shrink-0"
                    style={{
                      width: '8px',
                      height: '8px',
                      top: '0.5rem',
                      right: isRTL ? '0' : 'auto',
                      left: isRTL ? 'auto' : '0'
                    }}
                  />
                  <span className="block">{highlight}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    );
  }
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.85 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 0.7, 
        delay,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      whileHover={{ 
        y: -16,
        scale: 1.02,
        transition: { duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }
      }}
      onClick={onClick}
      dir={dirClass}
      className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer overflow-hidden p-8 border border-gray-100/50 min-h-[500px] flex flex-col"
      style={{
        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.06)"
      }}
    >
      {/* Animated Background Gradient on Hover */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        whileHover={{ opacity: 1, scale: 1.5 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 -z-10"
      />
      
      {/* Premium Glowing Border - Reduced complexity */}
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 rounded-3xl"
        style={{
          background: "linear-gradient(135deg, rgba(59, 130, 246, 0.4), rgba(147, 51, 234, 0.4))",
          padding: "2px",
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude"
        }}
      />
      
      {/* Content */}
      <div className="relative flex flex-col flex-1">
        {/* Icon/Image - Center aligned */}
        <div className="text-center mb-6">
          <motion.div
            whileHover={{ 
              scale: 1.15, 
              rotate: imageUrl ? 0 : [0, -8, 8, -8, 0],
            }}
            transition={{ 
              scale: { duration: 0.4, ease: [0.34, 1.56, 0.64, 1] },
              rotate: { duration: 0.6 }
            }}
            className="relative w-20 h-20 mx-auto"
          >
            {imageUrl ? (
              <>
                {/* Image Display */}
                <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-xl group-hover:shadow-2xl transition-shadow">
                  <motion.img
                    src={imageUrl}
                    alt={title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.4 }}
                    loading="lazy"
                  />
                  {/* Image Overlay on Hover */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 0.2 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-700"
                  />
                </div>
              </>
            ) : (
              <>
                {/* Icon Background with Gradient (Fallback) */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 rounded-2xl shadow-xl group-hover:shadow-2xl transition-shadow" />
                
                {/* Icon */}
                <motion.div
                  className="relative z-10 w-full h-full flex items-center justify-center text-3xl"
                  whileHover={{ scale: 1.1 }}
                >
                  <span className="filter drop-shadow-lg">{icon}</span>
                </motion.div>
              </>
            )}
          </motion.div>
        </div>
        
        {/* Title - Center aligned */}
        <motion.h3
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.3 }}
          className="font-bold text-gray-900 mb-4 text-2xl leading-tight group-hover:text-blue-600 transition-colors duration-300 text-center"
        >
          {title}
        </motion.h3>
        
        {/* Description - Aligned based on language */}
        {description && (
          <motion.p
            initial={{ opacity: 0.85 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className={`text-gray-600 text-sm leading-relaxed mb-5 ${alignClass}`}
          >
            {description}
          </motion.p>
        )}
        
        {/* Highlights / Bullet List - Reduced animation complexity */}
        {highlightsList.length > 0 && (
          <ul
            dir={dirClass}
            className="space-y-3 flex-1"
            style={{ 
              textAlign: isRTL ? 'right' : 'left',
              listStyle: 'none',
              padding: 0
            }}
          >
            {highlightsList.map((highlight, index) => (
              <li
                key={index}
                className="relative text-gray-700 text-sm leading-relaxed opacity-0 animate-fade-in"
                style={{
                  paddingRight: isRTL ? '1.25rem' : '0',
                  paddingLeft: isRTL ? '0' : '1.25rem',
                  animationDelay: `${index * 0.05}s`
                }}
              >
                {/* Blue Circle Bullet */}
                <div
                  className="absolute bg-blue-600 rounded-full flex-shrink-0"
                  style={{
                    width: '8px',
                    height: '8px',
                    top: '0.5rem',
                    right: isRTL ? '0' : 'auto',
                    left: isRTL ? 'auto' : '0'
                  }}
                />
                <span className="block">{highlight}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      
      {/* Shine Effect on Hover - GPU optimized */}
      <motion.div
        initial={{ x: "-100%", opacity: 0 }}
        whileHover={{ x: "200%", opacity: 0.15 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none"
        style={{ transform: "skewX(-20deg)", willChange: "transform" }}
      />
      
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
      `}</style>
    </motion.div>
  );
});

interface ProjectCardProps {
  image: string;
  title: string;
  description?: string;
  category?: string;
  link?: string;
  delay?: number;
  index?: number;
  project?: any;
  language?: string;
}

export const ProjectCard = memo(function ProjectCard({ 
  image, 
  title, 
  description, 
  category,
  link,
  delay = 0,
  index = 0,
  project,
  language = "ar"
}: ProjectCardProps) {
  const { enableAnimations } = usePerformance();
  
  // Memoize computed values
  const displayData = useMemo(() => ({
    image: image || project?.image_url || "https://images.unsplash.com/photo-1487017159836-4e23ece2e4cf?w=800",
    title: title || (language === "ar" ? project?.name_ar : project?.name_en) || "",
    description: description || (language === "ar" ? project?.description_ar : project?.description_en),
    category,
    isFeatured: project?.is_featured,
    technologies: project?.technologies,
    demoUrl: project?.demo_url
  }), [image, title, description, category, project, language]);
  
  // Generate slug from project name
  const slug = useMemo(() => 
    displayData.title
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9\u0600-\u06FF-]/g, ""),
    [displayData.title]
  );
  
  const projectUrl = `/portfolio/${slug}`;
  
  // Simplified version for low-end devices
  if (!enableAnimations) {
    return (
      <a
        href={projectUrl}
        className="group relative overflow-hidden rounded-3xl bg-white cursor-pointer block shadow-lg hover:shadow-2xl transition-shadow duration-300"
      >
        {/* Image Container */}
        <div className="relative h-72 overflow-hidden">
          <img
            src={displayData.image}
            alt={displayData.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
          
          {/* Featured Badge */}
          {displayData.isFeatured && (
            <div className={`absolute top-5 ${language === "ar" ? "right-5" : "left-5"} bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-2xl flex items-center gap-2`}>
              <span>⭐</span>
              {language === "ar" ? "مميز" : "Featured"}
            </div>
          )}
          
          {/* Category Badge */}
          {displayData.category && (
            <div className={`absolute bottom-5 ${language === "ar" ? "right-5" : "left-5"} px-4 py-2 bg-blue-600/95 backdrop-blur-md text-white text-sm rounded-xl font-medium shadow-lg`}>
              {displayData.category}
            </div>
          )}
        </div>
        
        {/* Title Section */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-3 line-clamp-1">
            {displayData.title}
          </h3>
          
          {displayData.technologies && displayData.technologies.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {displayData.technologies.slice(0, 3).map((tech: string, idx: number) => (
                <span
                  key={idx}
                  className="text-xs bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 px-3 py-1.5 rounded-full font-medium border border-blue-200/50"
                >
                  {tech}
                </span>
              ))}
              {displayData.technologies.length > 3 && (
                <span className="text-xs bg-gray-100 text-gray-700 px-3 py-1.5 rounded-full font-medium">
                  +{displayData.technologies.length - 3}
                </span>
              )}
            </div>
          )}
        </div>
      </a>
    );
  }
  
  return (
    <motion.a
      href={projectUrl}
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ 
        duration: 0.7, 
        delay: (delay || index * 0.15),
        ease: [0.34, 1.56, 0.64, 1]
      }}
      whileHover={{ 
        y: -16,
        transition: { duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }
      }}
      className="group relative overflow-hidden rounded-3xl bg-white cursor-pointer block"
      style={{
        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)"
      }}
    >
      {/* Animated Shadow */}
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl blur-xl -z-10"
        style={{ opacity: 0 }}
      />
      
      {/* Image Container */}
      <div className="relative h-72 overflow-hidden">
        {/* Image with zoom effect */}
        <motion.img
          src={displayData.image}
          alt={displayData.title}
          className="w-full h-full object-cover"
          initial={{ scale: 1 }}
          whileHover={{ scale: 1.15 }}
          transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
          loading="lazy"
        />
        
        {/* Multi-layer Gradient Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"
        />
        
        {/* Featured Badge with glow */}
        {displayData.isFeatured && (
          <motion.div
            initial={{ opacity: 0, scale: 0, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: (delay || index * 0.15) + 0.3, type: "spring" }}
            whileHover={{ scale: 1.1, rotate: 5 }}
            className={`absolute top-5 ${language === "ar" ? "right-5" : "left-5"} bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-2xl flex items-center gap-2`}
            style={{
              boxShadow: "0 0 30px rgba(251, 191, 36, 0.6)"
            }}
          >
            <motion.span
              animate={{ rotate: [0, 20, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              ⭐
            </motion.span>
            {language === "ar" ? "مميز" : "Featured"}
          </motion.div>
        )}
        
        {/* Category Badge */}
        {displayData.category && (
          <motion.div
            initial={{ opacity: 0, x: language === "ar" ? 30 : -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: (delay || index * 0.15) + 0.4 }}
            whileHover={{ scale: 1.05 }}
            className={`absolute bottom-5 ${language === "ar" ? "right-5" : "left-5"} px-4 py-2 bg-blue-600/95 backdrop-blur-md text-white text-sm rounded-xl font-medium shadow-lg`}
          >
            {displayData.category}
          </motion.div>
        )}
        
        {/* Hover Content - Slides up */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileHover={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="absolute inset-0 flex flex-col justify-end p-6 pointer-events-none"
        >
          {/* Description with better typography */}
          {displayData.description && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileHover={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.3 }}
              className="text-white text-base mb-4 line-clamp-2 leading-relaxed"
            >
              {displayData.description}
            </motion.p>
          )}
          
          {/* CTA Button - Animated appearance */}
          {(displayData.demoUrl || link) && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              whileHover={{ 
                opacity: 1, 
                scale: 1, 
                y: 0,
                boxShadow: "0 10px 30px rgba(255, 255, 255, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ delay: 0.15, duration: 0.3 }}
              className="self-start px-6 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition-colors pointer-events-auto shadow-xl"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                window.open(displayData.demoUrl || link, '_blank');
              }}
            >
              {language === "ar" ? "عرض التفاصيل" : "View Details"} →
            </motion.button>
          )}
        </motion.div>
      </div>
      
      {/* Title Section - Better spacing */}
      <div className="p-6">
        {/* Title with gradient on hover */}
        <motion.h3
          whileHover={{ x: language === "ar" ? -5 : 5 }}
          transition={{ duration: 0.2 }}
          className="text-xl font-bold text-gray-900 group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text group-hover:text-transparent transition-all mb-3 line-clamp-1"
        >
          {displayData.title}
        </motion.h3>
        
        {/* Description in card footer (non-hover state) */}
        {displayData.description && !project && (
          <p className="text-gray-600 text-sm line-clamp-2 mb-4 leading-relaxed">{displayData.description}</p>
        )}
        
        {/* Technologies - Better design */}
        {displayData.technologies && displayData.technologies.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {displayData.technologies.slice(0, 3).map((tech: string, idx: number) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: (delay || index * 0.15) + 0.5 + idx * 0.05 }}
                whileHover={{ scale: 1.1, y: -2 }}
                className="text-xs bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 px-3 py-1.5 rounded-full font-medium border border-blue-200/50"
              >
                {tech}
              </motion.span>
            ))}
            {displayData.technologies.length > 3 && (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: (delay || index * 0.15) + 0.65 }}
                className="text-xs bg-gray-100 text-gray-700 px-3 py-1.5 rounded-full font-medium"
              >
                +{displayData.technologies.length - 3}
              </motion.span>
            )}
          </div>
        )}
      </div>
      
      {/* Subtle shine effect on hover */}
      <motion.div
        initial={{ x: "-100%", opacity: 0 }}
        whileHover={{ x: "200%", opacity: 0.3 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none"
        style={{ transform: "skewX(-20deg)" }}
      />
    </motion.a>
  );
});

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  features?: string[];
  delay?: number;
}

export function ServiceCard({ 
  icon, 
  title, 
  description, 
  features,
  delay = 0 
}: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 0.6, 
        delay,
        ease: [0.25, 0.1, 0.25, 1]
      }}
      whileHover={{ 
        y: -8,
        transition: { duration: 0.3, ease: "easeOut" }
      }}
      className="group relative bg-white rounded-2xl shadow-md hover:shadow-2xl transition-shadow p-8 border border-gray-100 overflow-hidden"
    >
      {/* Background Animation */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileHover={{ scale: 1, opacity: 0.05 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-400"
      />
      
      {/* Icon */}
      <motion.div
        whileHover={{ scale: 1.1, rotate: 5 }}
        transition={{ duration: 0.3 }}
        className="relative text-blue-600 mb-4 w-16 h-16 flex items-center justify-center bg-blue-50 rounded-xl group-hover:bg-blue-100 transition-colors"
      >
        {icon}
      </motion.div>
      
      {/* Content */}
      <motion.h3
        className="relative text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors"
      >
        {title}
      </motion.h3>
      
      <motion.p
        className="relative text-gray-600 leading-relaxed mb-6"
      >
        {description}
      </motion.p>
      
      {/* Features */}
      {features && features.length > 0 && (
        <div className="relative space-y-2">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: delay + 0.1 * index }}
              className="flex items-center gap-2 text-gray-700"
            >
              <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0"></div>
              <span className="text-sm">{feature}</span>
            </motion.div>
          ))}
        </div>
      )}
      
      {/* Hover Line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-blue-400 origin-left"
      />
    </motion.div>
  );
}

interface StatCardProps {
  value: string | number;
  label: string;
  delay?: number;
}

export function StatCard({ value, label, delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ 
        duration: 0.5, 
        delay,
        ease: [0.25, 0.1, 0.25, 1]
      }}
      whileHover={{ 
        scale: 1.05,
        transition: { duration: 0.3 }
      }}
      className="group text-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow"
    >
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: delay + 0.2, type: "spring", stiffness: 200 }}
        className="text-4xl md:text-5xl font-bold text-blue-600 mb-2 group-hover:scale-110 transition-transform"
      >
        {value}+
      </motion.div>
      <div className="text-gray-600 text-sm md:text-base">{label}</div>
    </motion.div>
  );
}

interface TestimonialCardProps {
  name: string;
  position: string;
  company: string;
  image: string;
  text: string;
  rating?: number;
  delay?: number;
}

export function TestimonialCard({
  name,
  position,
  company,
  image,
  text,
  rating = 5,
  delay = 0
}: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 0.6, 
        delay,
        ease: [0.25, 0.1, 0.25, 1]
      }}
      whileHover={{ 
        y: -8,
        transition: { duration: 0.3 }
      }}
      className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all p-8 relative overflow-hidden"
    >
      {/* Quote Background */}
      <motion.div
        initial={{ opacity: 0.05 }}
        whileHover={{ opacity: 0.1 }}
        className="absolute top-0 right-0 text-9xl text-blue-600 font-serif leading-none"
      >
        "
      </motion.div>
      
      {/* Content */}
      <div className="relative">
        {/* Rating */}
        <div className="flex gap-1 mb-4">
          {[...Array(rating)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: delay + 0.1 * i, type: "spring" }}
            >
              ⭐
            </motion.div>
          ))}
        </div>
        
        {/* Text */}
        <motion.p
          className="text-gray-700 leading-relaxed mb-6 text-base md:text-lg"
        >
          {text}
        </motion.p>
        
        {/* Author */}
        <div className="flex items-center gap-4">
          <motion.img
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
            src={image}
            alt={name}
            className="w-14 h-14 rounded-full object-cover border-2 border-blue-100"
            loading="lazy"
          />
          <div>
            <h4 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
              {name}
            </h4>
            <p className="text-sm text-gray-600">{position}</p>
            <p className="text-xs text-gray-500">{company}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}