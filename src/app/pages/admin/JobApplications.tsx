import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { FileText, Download, Eye, Filter, Calendar, MapPin, Briefcase, Mail, Phone, Linkedin, Globe, Award } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getJobApplications, getJobs, updateJobApplicationStatus, JobApplication, Job } from '../../api/careersApi';

export function JobApplications() {
  const { language } = useLanguage();
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [selectedApplication, setSelectedApplication] = useState<JobApplication | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [applicationsData, jobsData] = await Promise.all([
        getJobApplications(),
        getJobs(false)
      ]);
      setApplications(applicationsData);
      setJobs(jobsData);
    } catch (error) {
      console.error('Error loading applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const getJobTitle = (jobId: string) => {
    const job = jobs.find(j => j.id === jobId);
    if (!job) return 'N/A';
    return language === 'ar' ? job.title_ar : job.title_en;
  };

  const handleStatusChange = async (applicationId: string, newStatus: JobApplication['status']) => {
    try {
      await updateJobApplicationStatus(applicationId, newStatus);
      setApplications(applications.map(app => 
        app.id === applicationId ? { ...app, status: newStatus } : app
      ));
    } catch (error) {
      console.error('Error updating application status:', error);
    }
  };

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'reviewing':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'shortlisted':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'hired':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusLabel = (status?: string) => {
    const labels: Record<string, { ar: string; en: string }> = {
      pending: { ar: 'قيد الانتظار', en: 'Pending' },
      reviewing: { ar: 'قيد المراجعة', en: 'Reviewing' },
      shortlisted: { ar: 'مرشح', en: 'Shortlisted' },
      rejected: { ar: 'مرفوض', en: 'Rejected' },
      hired: { ar: 'تم التوظيف', en: 'Hired' },
    };
    return language === 'ar' ? labels[status || 'pending']?.ar : labels[status || 'pending']?.en;
  };

  const filteredApplications = filterStatus === 'all' 
    ? applications 
    : applications.filter(app => app.status === filterStatus);

  const viewDetails = (application: JobApplication) => {
    setSelectedApplication(application);
    setShowDetailsModal(true);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600">{language === 'ar' ? 'جاري التحميل...' : 'Loading...'}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">
            {language === 'ar' ? 'طلبات التوظيف' : 'Job Applications'}
          </h1>
          <p className="text-gray-600">
            {language === 'ar' 
              ? `إجمالي ${applications.length} طلب توظيف` 
              : `Total ${applications.length} applications`}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-3 flex-wrap">
          <Filter size={20} className="text-gray-600" />
          <span className="text-sm text-gray-600">
            {language === 'ar' ? 'تصفية حسب الحالة:' : 'Filter by status:'}
          </span>
          <div className="flex gap-2 flex-wrap">
            {['all', 'pending', 'reviewing', 'shortlisted', 'rejected', 'hired'].map(status => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 rounded-lg text-sm transition-all ${
                  filterStatus === status
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {status === 'all' 
                  ? (language === 'ar' ? 'الكل' : 'All')
                  : getStatusLabel(status)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Applications Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-start text-sm text-gray-600">
                  {language === 'ar' ? 'المتقدم' : 'Applicant'}
                </th>
                <th className="px-6 py-4 text-start text-sm text-gray-600">
                  {language === 'ar' ? 'الوظيفة' : 'Position'}
                </th>
                <th className="px-6 py-4 text-start text-sm text-gray-600">
                  {language === 'ar' ? 'الخبرة' : 'Experience'}
                </th>
                <th className="px-6 py-4 text-start text-sm text-gray-600">
                  {language === 'ar' ? 'التاريخ' : 'Date'}
                </th>
                <th className="px-6 py-4 text-start text-sm text-gray-600">
                  {language === 'ar' ? 'الحالة' : 'Status'}
                </th>
                <th className="px-6 py-4 text-start text-sm text-gray-600">
                  {language === 'ar' ? 'الإجراءات' : 'Actions'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredApplications.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                    <FileText className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                    {language === 'ar' ? 'لا توجد طلبات توظيف' : 'No applications found'}
                  </td>
                </tr>
              ) : (
                filteredApplications.map((application) => (
                  <motion.tr
                    key={application.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-gray-900">{application.full_name}</p>
                        <p className="text-sm text-gray-600">{application.email}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Briefcase size={16} className="text-blue-600" />
                        <span className="text-sm">{getJobTitle(application.job_id)}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {application.experience_years ? (
                        <div className="flex items-center gap-2">
                          <Award size={16} className="text-green-600" />
                          <span className="text-sm">
                            {application.experience_years} {language === 'ar' ? 'سنوات' : 'years'}
                          </span>
                        </div>
                      ) : (
                        <span className="text-sm text-gray-400">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar size={16} />
                        {new Date(application.created_at || '').toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US')}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={application.status}
                        onChange={(e) => handleStatusChange(application.id!, e.target.value as JobApplication['status'])}
                        className={`px-3 py-1 rounded-full text-sm border ${getStatusColor(application.status)}`}
                      >
                        <option value="pending">{getStatusLabel('pending')}</option>
                        <option value="reviewing">{getStatusLabel('reviewing')}</option>
                        <option value="shortlisted">{getStatusLabel('shortlisted')}</option>
                        <option value="rejected">{getStatusLabel('rejected')}</option>
                        <option value="hired">{getStatusLabel('hired')}</option>
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => viewDetails(application)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title={language === 'ar' ? 'عرض التفاصيل' : 'View Details'}
                        >
                          <Eye size={18} />
                        </button>
                        {application.resume_url && (
                          <a
                            href={application.resume_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                            title={language === 'ar' ? 'تحميل السيرة الذاتية' : 'Download CV'}
                          >
                            <Download size={18} />
                          </a>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Details Modal */}
      {showDetailsModal && selectedApplication && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          onClick={() => setShowDetailsModal(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto"
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl mb-1">
                  {language === 'ar' ? 'تفاصيل الطلب' : 'Application Details'}
                </h2>
                <p className="text-gray-600">{selectedApplication.full_name}</p>
              </div>
              <button
                onClick={() => setShowDetailsModal(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ×
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              {/* Job Information */}
              <div>
                <h3 className="text-lg mb-3 flex items-center gap-2">
                  <Briefcase size={20} className="text-blue-600" />
                  {language === 'ar' ? 'الوظيفة المتقدم لها' : 'Applied Position'}
                </h3>
                <p className="text-gray-700 bg-blue-50 p-3 rounded-lg">
                  {getJobTitle(selectedApplication.job_id)}
                </p>
              </div>

              {/* Contact Information */}
              <div>
                <h3 className="text-lg mb-3">
                  {language === 'ar' ? 'معلومات الاتصال' : 'Contact Information'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg">
                    <Mail size={20} className="text-blue-600 mt-1" />
                    <div>
                      <p className="text-sm text-gray-600 mb-1">
                        {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                      </p>
                      <p className="text-gray-900">{selectedApplication.email}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg">
                    <Phone size={20} className="text-green-600 mt-1" />
                    <div>
                      <p className="text-sm text-gray-600 mb-1">
                        {language === 'ar' ? 'الهاتف' : 'Phone'}
                      </p>
                      <p className="text-gray-900" dir="ltr">{selectedApplication.phone}</p>
                    </div>
                  </div>
                  {selectedApplication.location && (
                    <div className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg">
                      <MapPin size={20} className="text-red-600 mt-1" />
                      <div>
                        <p className="text-sm text-gray-600 mb-1">
                          {language === 'ar' ? 'الموقع' : 'Location'}
                        </p>
                        <p className="text-gray-900">{selectedApplication.location}</p>
                      </div>
                    </div>
                  )}
                  {selectedApplication.experience_years && (
                    <div className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg">
                      <Award size={20} className="text-purple-600 mt-1" />
                      <div>
                        <p className="text-sm text-gray-600 mb-1">
                          {language === 'ar' ? 'سنوات الخبرة' : 'Experience'}
                        </p>
                        <p className="text-gray-900">
                          {selectedApplication.experience_years} {language === 'ar' ? 'سنوات' : 'years'}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Professional Links */}
              {(selectedApplication.linkedin || selectedApplication.portfolio) && (
                <div>
                  <h3 className="text-lg mb-3">
                    {language === 'ar' ? 'الروابط المهنية' : 'Professional Links'}
                  </h3>
                  <div className="space-y-2">
                    {selectedApplication.linkedin && (
                      <a
                        href={selectedApplication.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 bg-blue-50 p-3 rounded-lg hover:bg-blue-100 transition-colors"
                      >
                        <Linkedin size={20} className="text-blue-600" />
                        <span className="text-blue-600">LinkedIn Profile</span>
                      </a>
                    )}
                    {selectedApplication.portfolio && (
                      <a
                        href={selectedApplication.portfolio}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 bg-purple-50 p-3 rounded-lg hover:bg-purple-100 transition-colors"
                      >
                        <Globe size={20} className="text-purple-600" />
                        <span className="text-purple-600">Portfolio / GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              )}

              {/* Cover Letter */}
              {selectedApplication.cover_letter && (
                <div>
                  <h3 className="text-lg mb-3">
                    {language === 'ar' ? 'الرسالة التعريفية' : 'Cover Letter'}
                  </h3>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                      {selectedApplication.cover_letter}
                    </p>
                  </div>
                </div>
              )}

              {/* Resume Download */}
              {selectedApplication.resume_url && (
                <div>
                  <h3 className="text-lg mb-3">
                    {language === 'ar' ? 'السيرة الذاتية' : 'Resume'}
                  </h3>
                  <a
                    href={selectedApplication.resume_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 bg-green-50 p-4 rounded-lg hover:bg-green-100 transition-colors"
                  >
                    <Download size={24} className="text-green-600" />
                    <div>
                      <p className="text-green-600 font-medium">
                        {language === 'ar' ? 'تحميل السيرة الذاتية' : 'Download Resume'}
                      </p>
                      <p className="text-sm text-gray-600">PDF</p>
                    </div>
                  </a>
                </div>
              )}

              {/* Status Update */}
              <div>
                <h3 className="text-lg mb-3">
                  {language === 'ar' ? 'تحديث الحالة' : 'Update Status'}
                </h3>
                <select
                  value={selectedApplication.status}
                  onChange={(e) => {
                    handleStatusChange(selectedApplication.id!, e.target.value as JobApplication['status']);
                    setSelectedApplication({ ...selectedApplication, status: e.target.value as JobApplication['status'] });
                  }}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="pending">{getStatusLabel('pending')}</option>
                  <option value="reviewing">{getStatusLabel('reviewing')}</option>
                  <option value="shortlisted">{getStatusLabel('shortlisted')}</option>
                  <option value="rejected">{getStatusLabel('rejected')}</option>
                  <option value="hired">{getStatusLabel('hired')}</option>
                </select>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
