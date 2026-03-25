import { useState, useEffect } from "react";
import { motion } from "motion/react";
import * as Icons from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { getJobs, getCareerBenefits, getCareerPerks, Job, CareerBenefit, CareerPerk } from "../api/careersApi";
import { ApplicationModal } from "../components/ApplicationModal";
import { SEO } from "../components/SEO";
import { BreadcrumbSchema } from "../components/StructuredData";

export function JoinUs() {
  const { language, t } = useLanguage();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [benefits, setBenefits] = useState<CareerBenefit[]>([]);
  const [perks, setPerks] = useState<CareerPerk[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [jobsData, benefitsData, perksData] = await Promise.all([
        getJobs(true),
        getCareerBenefits(true),
        getCareerPerks(true)
      ]);
      setJobs(jobsData);
      setBenefits(benefitsData);
      setPerks(perksData);
    } catch (error) {
      console.error('Error loading careers data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Helper function to get icon component
  const getIcon = (iconName: string, size: number = 40) => {
    const IconComponent = (Icons as any)[iconName];
    if (!IconComponent) {
      return <Icons.Briefcase size={size} />;
    }
    return <IconComponent size={size} />;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600">{t('common.loading')}</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* SEO Meta Tags */}
      <SEO
        title={language === "ar" ? "انضم إلينا" : "Join Us"}
        description={
          language === "ar"
            ? "استكشف الفرص الوظيفية المتاحة في SOFCore Systems. انضم إلى فريقنا وساهم في بناء حلول برمجية مبتكرة."
            : "Explore career opportunities at SOFCore Systems. Join our team and contribute to building innovative software solutions."
        }
        keywords={
          language === "ar"
            ? "وظائف, توظيف, فرص عمل, careers, انضم إلينا, SOFCore, وظائف تقنية"
            : "jobs, careers, employment, job opportunities, join us, SOFCore, tech jobs"
        }
        url="/join-us"
      />
      
      {/* Breadcrumb Schema */}
      <BreadcrumbSchema
        items={[
          { name: language === "ar" ? "الرئيسية" : "Home", url: "/" },
          { name: language === "ar" ? "انضم إلينا" : "Join Us", url: "/join-us" },
        ]}
      />
      
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent)]"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl mb-6"
          >
            {t('joinUs.title')}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-blue-100 max-w-3xl mx-auto"
          >
            {t('joinUs.subtitle')}
          </motion.p>
        </div>
      </section>

      {/* Why Join Us - Benefits */}
      {benefits.length > 0 && (
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl mb-4">{t('joinUs.whyJoinUs')}</h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                {language === 'ar' 
                  ? 'نوفر بيئة عمل محفزة ومميزات رائعة لموظفينا'
                  : 'We provide a stimulating work environment and great benefits for our employees'}
              </p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -10, transition: { duration: 0.3 } }}
                  className="text-center p-6 rounded-xl hover:bg-gradient-to-br hover:from-blue-50 hover:to-white transition-all duration-300 group"
                >
                  <motion.div 
                    className="text-blue-600 mb-4 flex justify-center"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    {getIcon(benefit.icon)}
                  </motion.div>
                  <h3 className="text-xl mb-3">
                    {language === 'ar' ? benefit.title_ar : benefit.title_en}
                  </h3>
                  <p className="text-gray-600">
                    {language === 'ar' ? benefit.description_ar : benefit.description_en}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Additional Benefits - Perks */}
      {perks.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl mb-12 text-center"
              >
                {language === 'ar' ? 'المزايا التي نقدمها' : 'Benefits We Offer'}
              </motion.h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {perks.map((perk, index) => (
                  <motion.div
                    key={perk.id}
                    initial={{ opacity: 0, x: language === 'ar' ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ 
                      scale: 1.02,
                      boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                      transition: { duration: 0.3 }
                    }}
                    className="bg-white p-6 rounded-xl shadow-sm"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <motion.div 
                        className="w-2 h-2 bg-blue-600 rounded-full"
                        whileHover={{ scale: 1.5 }}
                      ></motion.div>
                      <h3 className="text-lg font-medium">
                        {language === 'ar' ? perk.title_ar : perk.title_en}
                      </h3>
                    </div>
                    <p className={`text-gray-600 ${language === 'ar' ? 'mr-5' : 'ml-5'}`}>
                      {language === 'ar' ? perk.description_ar : perk.description_en}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Open Positions */}
      {jobs.length > 0 && (
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl mb-4">{t('joinUs.openPositions')}</h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                {language === 'ar' 
                  ? 'تصفح الوظائف المتاحة حالياً وقدم طلبك للانضمام إلينا'
                  : 'Browse currently available positions and apply to join us'}
              </p>
            </motion.div>
            <div className="max-w-5xl mx-auto space-y-6">
              {jobs.map((position, index) => (
                <motion.div
                  key={position.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ 
                    y: -5,
                    boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                    transition: { duration: 0.3 }
                  }}
                  className="bg-white p-8 rounded-xl shadow-md border border-gray-100 transition-all duration-300"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-2xl mb-2">
                        {language === 'ar' ? position.title_ar : position.title_en}
                      </h3>
                      <div className="flex flex-wrap gap-3 text-sm">
                        <motion.span 
                          whileHover={{ scale: 1.05 }}
                          className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full"
                        >
                          {language === 'ar' ? position.type_ar : position.type_en}
                        </motion.span>
                        <motion.span 
                          whileHover={{ scale: 1.05 }}
                          className="bg-green-100 text-green-600 px-3 py-1 rounded-full"
                        >
                          {language === 'ar' ? position.location_ar : position.location_en}
                        </motion.span>
                      </div>
                    </div>
                    <motion.button 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium whitespace-nowrap"
                      onClick={() => {
                        setSelectedJob(position);
                        setIsModalOpen(true);
                      }}
                    >
                      {t('joinUs.applyNow')}
                    </motion.button>
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    {language === 'ar' ? position.description_ar : position.description_en}
                  </p>
                  <div>
                    <h4 className="font-medium mb-3 text-gray-900">
                      {language === 'ar' ? 'المتطلبات:' : 'Requirements:'}
                    </h4>
                    <ul className="space-y-2">
                      {(language === 'ar' ? position.requirements_ar : position.requirements_en).map((req, idx) => (
                        <motion.li 
                          key={idx} 
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.05 }}
                          className="flex items-start gap-2 text-gray-700"
                        >
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                          <span>{req}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      

      {/* Application Modal */}
      {isModalOpen && selectedJob && (
        <ApplicationModal
          isOpen={isModalOpen}
          job={selectedJob}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
}