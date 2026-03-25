import { useState, useEffect, useRef } from "react";
import { Star, Quote, Loader2 } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { testimonialsApi } from "../../lib/api";
import { Testimonial } from "../../lib/supabase";
import { motion } from "motion/react";
import { SEO } from "../components/SEO";
import { BreadcrumbSchema } from "../components/StructuredData";

export function Testimonials() {
  const { language } = useLanguage();
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [startX, setStartX] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadTestimonials();
  }, []);

  const loadTestimonials = async () => {
    setIsLoading(true);
    try {
      const result = await testimonialsApi.getAll();
      if (result.data) {
        setTestimonials(result.data);
      }
    } catch (error) {
      console.error('Error loading testimonials:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle mouse/touch drag
  const handleDragStart = (clientX: number) => {
    setIsDragging(true);
    setStartX(clientX - dragOffset);
  };

  const handleDragMove = (clientX: number) => {
    if (!isDragging) return;
    const offset = clientX - startX;
    setDragOffset(offset);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  // Mouse events
  const onMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    handleDragStart(e.clientX);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    handleDragMove(e.clientX);
  };

  const onMouseUp = () => {
    handleDragEnd();
  };

  // Touch events
  const onTouchStart = (e: React.TouchEvent) => {
    handleDragStart(e.touches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    handleDragMove(e.touches[0].clientX);
  };

  const onTouchEnd = () => {
    handleDragEnd();
  };

  // Add global mouse move/up listeners when dragging
  useEffect(() => {
    if (!isDragging) return;

    const handleGlobalMouseMove = (e: MouseEvent) => {
      handleDragMove(e.clientX);
    };

    const handleGlobalMouseUp = () => {
      handleDragEnd();
    };

    document.addEventListener('mousemove', handleGlobalMouseMove);
    document.addEventListener('mouseup', handleGlobalMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleGlobalMouseMove);
      document.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [isDragging, startX]);

  // Duplicate testimonials for seamless loop
  const duplicatedTestimonials = testimonials.length > 0 
    ? [...testimonials, ...testimonials, ...testimonials] 
    : [];

  const animationDuration = 35; // seconds (slightly faster)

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
        title={language === "ar" ? "آراء العملاء" : "Client Testimonials"}
        description={
          language === "ar"
            ? "اقرأ تقييمات عملائنا وآرائهم حول خدماتنا. نفخر بثقة أكثر من 150 عميل راضٍ عن حلولنا البرمجية."
            : "Read our clients' reviews and testimonials about our services. We're proud of the trust of over 150 satisfied clients with our software solutions."
        }
        keywords={
          language === "ar"
            ? "آراء العملاء, تقييمات, شهادات العملاء, تجارب العملاء, SOFCore"
            : "client testimonials, reviews, customer feedback, client experiences, SOFCore"
        }
        url="/testimonials"
      />
      
      {/* Breadcrumb Schema */}
      <BreadcrumbSchema
        items={[
          { name: language === "ar" ? "الرئيسية" : "Home", url: "/" },
          { name: language === "ar" ? "آراء العملاء" : "Testimonials", url: "/testimonials" },
        ]}
      />
      
      {/* Rest of content */}
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800 text-white py-24 overflow-hidden">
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
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              {language === "ar" ? "آراء عملائنا" : "Client Testimonials"}
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              {language === "ar" 
                ? "اقرأ تجارب عملائنا وآرائهم حول خدماتنا ومشاريعنا المنجزة" 
                : "Read our clients' experiences and opinions about our services and completed projects"}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">250+</div>
              <div className="text-gray-600 font-medium">
                {language === "ar" ? "مشروع منجز" : "Completed Projects"}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">150+</div>
              <div className="text-gray-600 font-medium">
                {language === "ar" ? "عميل راضٍ" : "Satisfied Clients"}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">98%</div>
              <div className="text-gray-600 font-medium">
                {language === "ar" ? "معدل الرضا" : "Satisfaction Rate"}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">5.0</div>
              <div className="text-gray-600 font-medium">
                {language === "ar" ? "التقييم" : "Rating"}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Infinite Scrolling Testimonials */}
      {testimonials.length > 0 && (
        <section className="py-20 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
          <div className="container mx-auto px-4 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "80px" }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6 rounded-full"
              />
              
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {language === "ar" ? "ماذا يقول عملاؤنا" : "What Our Clients Say"}
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                {language === "ar" 
                  ? "تقييمات حقيقية من عملاء حقيقيين راضين عن خدماتنا" 
                  : "Real reviews from real clients satisfied with our services"}
              </p>
            </motion.div>
          </div>

          {/* Scrolling Track */}
          <div className="relative">
            <div 
              ref={trackRef}
              className={`flex gap-6 ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
              style={{
                animation: `scroll-${language === "ar" ? 'rtl' : 'ltr'} ${animationDuration}s linear infinite`,
                animationPlayState: isDragging ? 'paused' : 'running',
                transform: `translateX(${dragOffset}px)`,
                direction: language === "ar" ? 'rtl' : 'ltr',
                userSelect: 'none',
                WebkitUserSelect: 'none',
                willChange: 'transform'
              }}
              onMouseDown={onMouseDown}
              onMouseMove={onMouseMove}
              onMouseUp={onMouseUp}
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
              onTouchCancel={onTouchEnd}
            >
              {duplicatedTestimonials.map((testimonial, index) => (
                <div
                  key={`${testimonial.id}-${index}`}
                  className="flex-shrink-0 w-[340px] bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 group"
                  style={{ direction: language === "ar" ? 'rtl' : 'ltr' }}
                >
                  {/* Quote Icon */}
                  <div className="text-blue-600 opacity-20 mb-3">
                    <Quote size={36} />
                  </div>

                  {/* Rating Stars */}
                  <div className="flex gap-1 mb-3" style={{ justifyContent: language === "ar" ? 'flex-start' : 'flex-start' }}>
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  {/* Comment */}
                  <p className="text-gray-700 leading-relaxed mb-5 text-base" style={{ textAlign: language === "ar" ? 'right' : 'left' }}>
                    "{language === "ar" ? testimonial.comment_ar : testimonial.comment_en}"
                  </p>

                  {/* Author Info */}
                  <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                    {testimonial.avatar_url ? (
                      <img
                        src={testimonial.avatar_url}
                        alt={language === "ar" ? testimonial.name_ar : testimonial.name_en}
                        className="w-12 h-12 rounded-full object-cover border-2 border-blue-100"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
                        {(language === "ar" ? testimonial.name_ar : testimonial.name_en).charAt(0)}
                      </div>
                    )}
                    
                    <div style={{ textAlign: language === "ar" ? 'right' : 'left' }}>
                      <div className="font-bold text-gray-900 text-base">
                        {language === "ar" ? testimonial.name_ar : testimonial.name_en}
                      </div>
                      <div className="text-sm text-gray-600">
                        {language === "ar" ? testimonial.role_ar : testimonial.role_en}
                      </div>
                      {((language === "ar" && testimonial.company_ar) || (language === "en" && testimonial.company_en)) && (
                        <div className="text-xs text-blue-600 font-medium">
                          {language === "ar" ? testimonial.company_ar : testimonial.company_en}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CSS Animation */}
          <style>{`
            @keyframes scroll-ltr {
              0% {
                transform: translateX(0);
              }
              100% {
                transform: translateX(-33.333%);
              }
            }

            @keyframes scroll-rtl {
              0% {
                transform: translateX(0);
              }
              100% {
                transform: translateX(33.333%);
              }
            }
          `}</style>
        </section>
      )}

      {/* Empty State */}
      {testimonials.length === 0 && !isLoading && (
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 text-center">
            <div className="text-6xl mb-4">💬</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              {language === "ar" ? "لا توجد تقييمات حالياً" : "No testimonials yet"}
            </h3>
            <p className="text-gray-600">
              {language === "ar" 
                ? "سنضيف آراء عملائنا قريباً" 
                : "Client testimonials will be added soon"}
            </p>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-indigo-700 to-purple-800 text-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="container mx-auto px-4 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {language === "ar" ? "هل تريد أن تكون أحد عملائنا الراضين؟" : "Want to be one of our satisfied clients?"}
          </h2>
          <p className="text-blue-100 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            {language === "ar" 
              ? "انضم إلى أكثر من 150 عميلاً راضياً عن خدماتنا وابدأ مشروعك اليوم" 
              : "Join over 150 satisfied clients and start your project today"}
          </p>
          <motion.a
            href="/contact-us"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-white text-blue-600 px-10 py-4 rounded-xl hover:bg-blue-50 transition-all text-lg font-semibold shadow-2xl"
          >
            {language === "ar" ? "تواصل معنا الآن" : "Contact Us Now"}
          </motion.a>
        </motion.div>
      </section>
    </div>
  );
}