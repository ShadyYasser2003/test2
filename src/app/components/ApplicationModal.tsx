import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Upload, Loader2, CheckCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Job, createJobApplication, uploadResume } from '../api/careersApi';

interface ApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  job: Job;
}

export function ApplicationModal({ isOpen, onClose, job }: ApplicationModalProps) {
  const { language } = useLanguage();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    portfolio: '',
    experience_years: '',
    cover_letter: '',
  });
  
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type (PDF only)
      if (file.type !== 'application/pdf') {
        setError(language === 'ar' ? 'يجب أن يكون الملف بصيغة PDF فقط' : 'File must be PDF only');
        return;
      }
      
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError(language === 'ar' ? 'حجم الملف يجب أن لا يتجاوز 5 ميجابايت' : 'File size must not exceed 5MB');
        return;
      }
      
      setSelectedFile(file);
      setError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    // Validation
    if (!formData.full_name || !formData.email || !formData.phone) {
      setError(language === 'ar' ? 'يرجى ملء جميع الحقول المطلوبة' : 'Please fill all required fields');
      return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError(language === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح' : 'Please enter a valid email address');
      return;
    }
    
    if (!selectedFile) {
      setError(language === 'ar' ? 'يرجى رفع السيرة الذاتية' : 'Please upload your CV');
      return;
    }
    
    setSubmitting(true);
    
    try {
      // Upload resume
      setUploadProgress(50);
      const resumeUrl = await uploadResume(selectedFile, job.id);
      
      if (!resumeUrl) {
        throw new Error('Failed to upload resume');
      }
      
      setUploadProgress(75);
      
      // Submit application
      const application = await createJobApplication({
        job_id: job.id,
        full_name: formData.full_name,
        email: formData.email,
        phone: formData.phone,
        location: formData.location || undefined,
        linkedin: formData.linkedin || undefined,
        portfolio: formData.portfolio || undefined,
        experience_years: formData.experience_years ? parseInt(formData.experience_years) : undefined,
        cover_letter: formData.cover_letter || undefined,
        resume_url: resumeUrl,
        status: 'pending',
      });
      
      setUploadProgress(100);
      
      if (!application) {
        throw new Error('Failed to submit application');
      }
      
      // Success
      setSubmitted(true);
      
      // Reset form and close after 3 seconds
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          full_name: '',
          email: '',
          phone: '',
          location: '',
          linkedin: '',
          portfolio: '',
          experience_years: '',
          cover_letter: '',
        });
        setSelectedFile(null);
        setUploadProgress(0);
        onClose();
      }, 3000);
      
    } catch (err: any) {
      setError(language === 'ar' 
        ? 'حدث خطأ أثناء إرسال الطلب. يرجى المحاولة مرة أخرى.' 
        : 'An error occurred while submitting. Please try again.');
      console.error('Application submission error:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={onClose}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto"
        >
          {/* Success Message */}
          {submitted && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center p-12 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              >
                <CheckCircle className="w-20 h-20 text-green-600 mb-6" />
              </motion.div>
              <h3 className="text-2xl mb-3">
                {language === 'ar' ? 'تم إرسال الطلب بنجاح!' : 'Application Submitted Successfully!'}
              </h3>
              <p className="text-gray-600">
                {language === 'ar' 
                  ? 'سيقوم فريقنا بمراجعة طلبك قريباً وسنتواصل معك في أقرب وقت.' 
                  : 'Our team will review your application soon and contact you shortly.'}
              </p>
            </motion.div>
          )}

          {/* Application Form */}
          {!submitted && (
            <>
              {/* Header */}
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl mb-1">
                    {language === 'ar' ? 'التقديم على الوظيفة' : 'Apply for Position'}
                  </h2>
                  <p className="text-gray-600">
                    {language === 'ar' ? job.title_ar : job.title_en}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                  disabled={submitting}
                >
                  <X size={24} />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                {/* Personal Information */}
                <div>
                  <h3 className="text-lg mb-4 border-b pb-2">
                    {language === 'ar' ? 'المعلومات الشخصية' : 'Personal Information'}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm mb-2">
                        {language === 'ar' ? 'الاسم الكامل' : 'Full Name'} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="full_name"
                        value={formData.full_name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder={language === 'ar' ? 'أحمد محمد' : 'John Doe'}
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2">
                        {language === 'ar' ? 'البريد الإلكتروني' : 'Email Address'} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder={language === 'ar' ? 'ahmed@example.com' : 'john@example.com'}
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2">
                        {language === 'ar' ? 'رقم الهاتف' : 'Phone Number'} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder={language === 'ar' ? '+966 50 123 4567' : '+1 234 567 8900'}
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2">
                        {language === 'ar' ? 'الموقع / الدولة' : 'Location / Country'}
                      </label>
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder={language === 'ar' ? 'الرياض، السعودية' : 'Riyadh, Saudi Arabia'}
                      />
                    </div>
                  </div>
                </div>

                {/* Professional Information */}
                <div>
                  <h3 className="text-lg mb-4 border-b pb-2">
                    {language === 'ar' ? 'المعلومات المهنية' : 'Professional Information'}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm mb-2">
                        {language === 'ar' ? 'رابط LinkedIn' : 'LinkedIn Profile'}
                      </label>
                      <input
                        type="url"
                        name="linkedin"
                        value={formData.linkedin}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="https://linkedin.com/in/username"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2">
                        {language === 'ar' ? 'Portfolio / GitHub' : 'Portfolio / GitHub'}
                      </label>
                      <input
                        type="url"
                        name="portfolio"
                        value={formData.portfolio}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="https://github.com/username"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2">
                        {language === 'ar' ? 'سنوات الخبرة' : 'Years of Experience'}
                      </label>
                      <input
                        type="number"
                        name="experience_years"
                        value={formData.experience_years}
                        onChange={handleChange}
                        min="0"
                        max="50"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder={language === 'ar' ? '5' : '5'}
                      />
                    </div>
                  </div>
                </div>

                {/* CV Upload */}
                <div>
                  <label className="block text-sm mb-2">
                    {language === 'ar' ? 'رفع السيرة الذاتية (PDF)' : 'Upload CV (PDF)'} <span className="text-red-500">*</span>
                  </label>
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-blue-500 transition-colors"
                  >
                    <Upload className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                    {selectedFile ? (
                      <p className="text-green-600">{selectedFile.name}</p>
                    ) : (
                      <p className="text-gray-600">
                        {language === 'ar' 
                          ? 'اضغط لرفع السيرة الذاتية (PDF فقط، حد أقصى 5 ميجابايت)' 
                          : 'Click to upload CV (PDF only, max 5MB)'}
                      </p>
                    )}
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </div>

                {/* Cover Letter */}
                <div>
                  <label className="block text-sm mb-2">
                    {language === 'ar' ? 'رسالة تعريفية' : 'Cover Letter / Message'}
                  </label>
                  <textarea
                    name="cover_letter"
                    value={formData.cover_letter}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    placeholder={language === 'ar' 
                      ? 'أخبرنا عن نفسك ولماذا ترغب في الانضمام إلينا...' 
                      : 'Tell us about yourself and why you want to join us...'}
                  ></textarea>
                </div>

                {/* Progress Bar */}
                {submitting && uploadProgress > 0 && (
                  <div className="space-y-2">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${uploadProgress}%` }}
                      ></div>
                    </div>
                    <p className="text-sm text-gray-600 text-center">
                      {language === 'ar' ? 'جاري الإرسال...' : 'Submitting...'}
                    </p>
                  </div>
                )}

                {/* Error Message */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg"
                  >
                    {error}
                  </motion.div>
                )}

                {/* Submit Button */}
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={onClose}
                    disabled={submitting}
                    className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
                  >
                    {language === 'ar' ? 'إلغاء' : 'Cancel'}
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        {language === 'ar' ? 'جاري الإرسال...' : 'Submitting...'}
                      </>
                    ) : (
                      language === 'ar' ? 'إرسال الطلب' : 'Submit Application'
                    )}
                  </button>
                </div>
              </form>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
