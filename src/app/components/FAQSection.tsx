import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question_ar: string;
  question_en: string;
  answer_ar: string;
  answer_en: string;
}

interface FAQSectionProps {
  language: string;
}

export function FAQSection({ language }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question_ar: "كم تستغرق مدة تنفيذ المشروع؟",
      question_en: "How long does project execution take?",
      answer_ar: "تعتمد مدة التنفيذ على حجم وتعقيد المشروع، ولكن في المتوسط تستغرق المشاريع بين 2 إلى 6 أسابيع.",
      answer_en: "Execution time depends on the size and complexity of the project, but on average projects take between 2 to 6 weeks."
    },
    {
      question_ar: "هل تقدمون دعمًا بعد تسليم المشروع؟",
      question_en: "Do you provide support after project delivery?",
      answer_ar: "نعم، نوفر خطط دعم وصيانة مستمرة لضمان استقرار النظام وتحسين الأداء.",
      answer_en: "Yes, we provide continuous support and maintenance plans to ensure system stability and performance improvement."
    },
    {
      question_ar: "هل المواقع متوافقة مع محركات البحث (SEO)؟",
      question_en: "Are websites compatible with search engines (SEO)?",
      answer_ar: "نعم، جميع مشاريعنا مبنية وفق أفضل ممارسات SEO لضمان ظهور أفضل في نتائج البحث.",
      answer_en: "Yes, all our projects are built according to best SEO practices to ensure better visibility in search results."
    },
    {
      question_ar: "هل يمكن تطوير المشروع لاحقًا؟",
      question_en: "Can the project be developed later?",
      answer_ar: "بالطبع، نبني أنظمتنا بطريقة قابلة للتوسع حتى تتمكن من إضافة ميزات مستقبلية بسهولة.",
      answer_en: "Of course, we build our systems in a scalable way so you can easily add future features."
    },
    {
      question_ar: "هل أمتلك كامل حقوق المشروع بعد التسليم؟",
      question_en: "Do I own full project rights after delivery?",
      answer_ar: "نعم، يتم تسليم جميع الملفات والحقوق للعميل بالكامل بعد إتمام المشروع.",
      answer_en: "Yes, all files and rights are fully delivered to the client after project completion."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gray-50">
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
            {language === "ar" ? "الأسئلة الشائعة" : "Frequently Asked Questions"}
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            {language === "ar" 
              ? "إجابات على الأسئلة الأكثر شيوعاً حول خدماتنا" 
              : "Answers to the most common questions about our services"}
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100"
            >
              <motion.button
                onClick={() => toggleFAQ(index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors duration-200"
                whileHover={{ backgroundColor: "rgba(249, 250, 251, 1)" }}
              >
                <span className="text-lg font-semibold text-gray-900 flex-1 pr-4">
                  {language === "ar" ? faq.question_ar : faq.question_en}
                </span>
                
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
                  className="flex-shrink-0"
                >
                  <ChevronDown 
                    size={24} 
                    className={`transition-colors ${
                      openIndex === index ? "text-blue-600" : "text-gray-400"
                    }`}
                  />
                </motion.div>
              </motion.button>

              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ 
                      height: "auto", 
                      opacity: 1,
                      transition: {
                        height: {
                          duration: 0.3,
                          ease: [0.25, 0.4, 0.25, 1]
                        },
                        opacity: {
                          duration: 0.25,
                          delay: 0.1
                        }
                      }
                    }}
                    exit={{ 
                      height: 0, 
                      opacity: 0,
                      transition: {
                        height: {
                          duration: 0.3,
                          ease: [0.25, 0.4, 0.25, 1]
                        },
                        opacity: {
                          duration: 0.2
                        }
                      }
                    }}
                    className="overflow-hidden"
                  >
                    <div className="px-8 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                      {language === "ar" ? faq.answer_ar : faq.answer_en}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Bottom decoration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-xl text-gray-600 mb-4">
            {language === "ar" ? "لديك سؤال آخر؟" : "Have another question?"}
          </p>
          <a 
            href="/contact-us" 
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold hover:underline"
          >
            {language === "ar" ? "تواصل معنا" : "Contact Us"}
            <span>{language === "ar" ? "←" : "→"}</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}