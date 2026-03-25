import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Save, X, MoveUp, MoveDown, AlertTriangle, Database } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import {
  getJobs,
  getCareerBenefits,
  getCareerPerks,
  createJob,
  updateJob,
  deleteJob,
  createCareerBenefit,
  updateCareerBenefit,
  deleteCareerBenefit,
  createCareerPerk,
  updateCareerPerk,
  deleteCareerPerk,
  checkCareersTablesExist,
  Job,
  CareerBenefit,
  CareerPerk
} from '../../api/careersApi';

type TabType = 'jobs' | 'benefits' | 'perks';

export function Careers() {
  const [activeTab, setActiveTab] = useState<TabType>('jobs');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [benefits, setBenefits] = useState<CareerBenefit[]>([]);
  const [perks, setPerks] = useState<CareerPerk[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [tablesExist, setTablesExist] = useState(true);

  useEffect(() => {
    checkTables();
    loadData();
  }, [activeTab]);

  const checkTables = async () => {
    const exist = await checkCareersTablesExist();
    setTablesExist(exist);
  };

  const loadData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'jobs') {
        const data = await getJobs(false);
        setJobs(data);
      } else if (activeTab === 'benefits') {
        const data = await getCareerBenefits(false);
        setBenefits(data);
      } else if (activeTab === 'perks') {
        const data = await getCareerPerks(false);
        setPerks(data);
      }
    } catch (error) {
      // Silently handle errors - fallback data is returned automatically
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteJob = async (id: string) => {
    if (!confirm('هل أنت متأكد من حذف هذه الوظيفة؟')) return;
    
    const success = await deleteJob(id);
    if (success) {
      toast.success('تم حذف الوظيفة بنجاح');
      loadData();
    } else {
      toast.error('حدث خطأ في حذف الوظيفة');
    }
  };

  const handleDeleteBenefit = async (id: string) => {
    if (!confirm('هل أنت متأكد من حذف هذه الميزة؟')) return;
    
    const success = await deleteCareerBenefit(id);
    if (success) {
      toast.success('تم حذف الميزة بنجاح');
      loadData();
    } else {
      toast.error('حدث خطأ في حذف الميزة');
    }
  };

  const handleDeletePerk = async (id: string) => {
    if (!confirm('هل أنت متأكد من حذف هذا الامتياز؟')) return;
    
    const success = await deleteCareerPerk(id);
    if (success) {
      toast.success('تم حذف الامتياز بنجاح');
      loadData();
    } else {
      toast.error('حدث خطأ في حذف الامتياز');
    }
  };

  const tabs = [
    { id: 'jobs' as TabType, label: 'الوظائف المتاحة', count: jobs.length },
    { id: 'benefits' as TabType, label: 'مزايا الانضمام', count: benefits.length },
    { id: 'perks' as TabType, label: 'الامتيازات', count: perks.length }
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">إدارة الوظائف</h1>
        <p className="text-gray-600">إدارة الوظائف المتاحة ومزايا الانضمام للفريق</p>
      </div>

      {/* Database Warning */}
      {!tablesExist && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 bg-yellow-50 border-r-4 border-yellow-400 p-6 rounded-lg"
        >
          <div className="flex items-start gap-4">
            <AlertTriangle className="text-yellow-600 flex-shrink-0" size={24} />
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-yellow-900 mb-2">
                ⚠️ جداول قاعدة الب��انات غير موجودة
              </h3>
              <p className="text-yellow-800 mb-4">
                جداول نظام الوظائف (jobs, career_benefits, career_perks, job_applications) غير موجودة في Supabase.
                حالياً يتم عرض بيانات احتياطية فقط. لتفعيل النظام بالكامل وإمكانية الإضافة والتعديل، يرجى تنفيذ SQL migration.
              </p>
              <div className="bg-yellow-100 p-4 rounded-lg mb-4">
                <h4 className="font-semibold text-yellow-900 mb-2 flex items-center gap-2">
                  <Database size={18} />
                  خطوات الإعداد:
                </h4>
                <ol className="list-decimal mr-6 space-y-2 text-yellow-900">
                  <li>افتح Supabase Dashboard الخاص بك</li>
                  <li>انتقل إلى "SQL Editor" من القائمة الجانبية</li>
                  <li>اضغط على "New Query"</li>
                  <li>افتح الملف <code className="bg-yellow-200 px-2 py-1 rounded">/SETUP_CAREERS_DATABASE.sql</code> من المشروع</li>
                  <li>انسخ كل محتوى الملف والصقه في SQL Editor</li>
                  <li>اضغط "Run" أو Ctrl+Enter</li>
                  <li>تأكد من ظهور رسالة "Success"</li>
                  <li>أعد تحميل هذه الصفحة</li>
                </ol>
              </div>
              <p className="text-sm text-yellow-700">
                💡 الملف <code className="bg-yellow-100 px-2 py-1 rounded">/SETUP_CAREERS_DATABASE.sql</code> يحتوي على كل SQL المطلوب لإنشاء الجداول مع بيانات تجريبية.
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Tabs */}
      <div className="mb-6 border-b border-gray-200">
        <div className="flex gap-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setShowAddForm(false);
                setEditingId(null);
              }}
              className={`pb-4 px-2 relative transition-colors ${
                activeTab === tab.id
                  ? 'text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <span className="font-medium">{tab.label}</span>
              <span className="mr-2 bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-sm">
                {tab.count}
              </span>
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 right-0 left-0 h-0.5 bg-blue-600"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Add Button */}
      <div className="mb-6">
        <button
          onClick={() => {
            setShowAddForm(true);
            setEditingId(null);
          }}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Plus size={20} />
          <span>
            {activeTab === 'jobs' && 'إضافة وظيفة جديدة'}
            {activeTab === 'benefits' && 'إضافة ميزة جديدة'}
            {activeTab === 'perks' && 'إضافة امتياز جديد'}
          </span>
        </button>
      </div>

      {/* Content */}
      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">جاري التحميل...</p>
        </div>
      ) : (
        <>
          {activeTab === 'jobs' && (
            <>
              {showAddForm && <JobForm onSuccess={() => { setShowAddForm(false); loadData(); }} onCancel={() => setShowAddForm(false)} />}
              <div className="space-y-4">
                {jobs.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    onEdit={() => setEditingId(job.id)}
                    onDelete={() => handleDeleteJob(job.id)}
                    isEditing={editingId === job.id}
                    onSave={() => { setEditingId(null); loadData(); }}
                    onCancel={() => setEditingId(null)}
                  />
                ))}
              </div>
            </>
          )}

          {activeTab === 'benefits' && (
            <>
              {showAddForm && <BenefitForm onSuccess={() => { setShowAddForm(false); loadData(); }} onCancel={() => setShowAddForm(false)} />}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {benefits.map((benefit) => (
                  <BenefitCard
                    key={benefit.id}
                    benefit={benefit}
                    onEdit={() => setEditingId(benefit.id)}
                    onDelete={() => handleDeleteBenefit(benefit.id)}
                    isEditing={editingId === benefit.id}
                    onSave={() => { setEditingId(null); loadData(); }}
                    onCancel={() => setEditingId(null)}
                  />
                ))}
              </div>
            </>
          )}

          {activeTab === 'perks' && (
            <>
              {showAddForm && <PerkForm onSuccess={() => { setShowAddForm(false); loadData(); }} onCancel={() => setShowAddForm(false)} />}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {perks.map((perk) => (
                  <PerkCard
                    key={perk.id}
                    perk={perk}
                    onEdit={() => setEditingId(perk.id)}
                    onDelete={() => handleDeletePerk(perk.id)}
                    isEditing={editingId === perk.id}
                    onSave={() => { setEditingId(null); loadData(); }}
                    onCancel={() => setEditingId(null)}
                  />
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}

// Job Card Component
function JobCard({
  job,
  onEdit,
  onDelete,
  isEditing,
  onSave,
  onCancel
}: {
  job: Job;
  onEdit: () => void;
  onDelete: () => void;
  isEditing: boolean;
  onSave: () => void;
  onCancel: () => void;
}) {
  const [formData, setFormData] = useState(job);

  const handleSave = async () => {
    const success = await updateJob(job.id, formData);
    if (success) {
      toast.success('تم تحديث الوظيفة بنجاح');
      onSave();
    } else {
      toast.error('حدث خطأ في تحديث الوظيفة');
    }
  };

  if (isEditing) {
    return <JobForm initialData={formData} onSuccess={onSave} onCancel={onCancel} isEdit />;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl mb-2">{job.title_ar}</h3>
          <p className="text-gray-500 text-sm mb-2">{job.title_en}</p>
          <div className="flex gap-2 mb-3">
            <span className={`px-3 py-1 rounded-full text-sm ${
              job.status === 'active' ? 'bg-green-100 text-green-700' :
              job.status === 'inactive' ? 'bg-gray-100 text-gray-700' :
              'bg-red-100 text-red-700'
            }`}>
              {job.status === 'active' ? 'نشط' : job.status === 'inactive' ? 'غير نشط' : 'مغلق'}
            </span>
            <span className="px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-700">
              {job.type_ar}
            </span>
            <span className="px-3 py-1 rounded-full text-sm bg-purple-100 text-purple-700">
              {job.location_ar}
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onEdit}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          >
            <Edit2 size={18} />
          </button>
          <button
            onClick={onDelete}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
      <p className="text-gray-700 mb-4">{job.description_ar}</p>
      <div>
        <h4 className="font-medium mb-2">المتطلبات:</h4>
        <ul className="space-y-1">
          {job.requirements_ar.map((req, idx) => (
            <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
              <span className="text-blue-600 mt-1">•</span>
              <span>{req}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

// Job Form Component
function JobForm({
  initialData,
  onSuccess,
  onCancel,
  isEdit = false
}: {
  initialData?: Job;
  onSuccess: () => void;
  onCancel: () => void;
  isEdit?: boolean;
}) {
  const [formData, setFormData] = useState<Partial<Job>>(
    initialData || {
      title_ar: '',
      title_en: '',
      type_ar: 'دوام كامل',
      type_en: 'Full-time',
      location_ar: '',
      location_en: '',
      description_ar: '',
      description_en: '',
      requirements_ar: [],
      requirements_en: [],
      status: 'active',
      display_order: 0
    }
  );
  
  const [reqAr, setReqAr] = useState('');
  const [reqEn, setReqEn] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    let success;
    if (isEdit && initialData?.id) {
      success = await updateJob(initialData.id, formData);
    } else {
      success = await createJob(formData as Omit<Job, 'id' | 'created_at' | 'updated_at'>);
    }

    if (success) {
      toast.success(isEdit ? 'تم تحديث الوظيفة بنجاح' : 'تم إضافة الوظيفة بنجاح');
      onSuccess();
    } else {
      toast.error('حدث خطأ في حفظ الوظيفة');
    }
  };

  const addRequirement = () => {
    if (reqAr && reqEn) {
      setFormData({
        ...formData,
        requirements_ar: [...(formData.requirements_ar || []), reqAr],
        requirements_en: [...(formData.requirements_en || []), reqEn]
      });
      setReqAr('');
      setReqEn('');
    }
  };

  const removeRequirement = (index: number) => {
    setFormData({
      ...formData,
      requirements_ar: formData.requirements_ar?.filter((_, i) => i !== index),
      requirements_en: formData.requirements_en?.filter((_, i) => i !== index)
    });
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 mb-6"
    >
      <h3 className="text-xl mb-6">{isEdit ? 'تعديل الوظيفة' : 'إضافة وظيفة جديدة'}</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium mb-2">عنوان الوظيفة (عربي) *</label>
          <input
            type="text"
            required
            value={formData.title_ar}
            onChange={(e) => setFormData({ ...formData, title_ar: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Job Title (English) *</label>
          <input
            type="text"
            required
            value={formData.title_en}
            onChange={(e) => setFormData({ ...formData, title_en: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            dir="ltr"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium mb-2">نوع الدوام (عربي) *</label>
          <select
            required
            value={formData.type_ar}
            onChange={(e) => setFormData({ ...formData, type_ar: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="دوام كامل">دوام كامل</option>
            <option value="دوام جزئي">دوام جزئي</option>
            <option value="عن بعد">عن بعد</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Type (English) *</label>
          <select
            required
            value={formData.type_en}
            onChange={(e) => setFormData({ ...formData, type_en: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            dir="ltr"
          >
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Remote">Remote</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">الحالة *</label>
          <select
            required
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value as Job['status'] })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="active">نشط</option>
            <option value="inactive">غير نشط</option>
            <option value="closed">مغلق</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium mb-2">الموقع (عربي) *</label>
          <input
            type="text"
            required
            value={formData.location_ar}
            onChange={(e) => setFormData({ ...formData, location_ar: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Location (English) *</label>
          <input
            type="text"
            required
            value={formData.location_en}
            onChange={(e) => setFormData({ ...formData, location_en: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            dir="ltr"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium mb-2">الوصف (عربي) *</label>
          <textarea
            required
            rows={4}
            value={formData.description_ar}
            onChange={(e) => setFormData({ ...formData, description_ar: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Description (English) *</label>
          <textarea
            required
            rows={4}
            value={formData.description_en}
            onChange={(e) => setFormData({ ...formData, description_en: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            dir="ltr"
          />
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">المتطلبات</label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-2">
          <input
            type="text"
            placeholder="متطلب بالعربي"
            value={reqAr}
            onChange={(e) => setReqAr(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <input
            type="text"
            placeholder="Requirement in English"
            value={reqEn}
            onChange={(e) => setReqEn(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            dir="ltr"
          />
        </div>
        <button
          type="button"
          onClick={addRequirement}
          className="text-sm text-blue-600 hover:text-blue-700"
        >
          + إضافة متطلب
        </button>
        
        {formData.requirements_ar && formData.requirements_ar.length > 0 && (
          <div className="mt-4 space-y-2">
            {formData.requirements_ar.map((req, idx) => (
              <div key={idx} className="flex items-start gap-2 p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <p className="text-sm">{req}</p>
                  <p className="text-sm text-gray-500">{formData.requirements_en?.[idx]}</p>
                </div>
                <button
                  type="button"
                  onClick={() => removeRequirement(idx)}
                  className="text-red-600 hover:text-red-700"
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">ترتيب العرض</label>
        <input
          type="number"
          value={formData.display_order}
          onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value) })}
          className="w-32 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Save size={18} />
          <span>{isEdit ? 'حفظ التعديلات' : 'إضافة الوظيفة'}</span>
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2"
        >
          <X size={18} />
          <span>إلغاء</span>
        </button>
      </div>
    </motion.form>
  );
}

// Benefit Card Component
function BenefitCard({
  benefit,
  onEdit,
  onDelete,
  isEditing,
  onSave,
  onCancel
}: {
  benefit: CareerBenefit;
  onEdit: () => void;
  onDelete: () => void;
  isEditing: boolean;
  onSave: () => void;
  onCancel: () => void;
}) {
  if (isEditing) {
    return <BenefitForm initialData={benefit} onSuccess={onSave} onCancel={onCancel} isEdit />;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <div className="text-blue-600 text-2xl">{benefit.icon}</div>
            <span className={`px-3 py-1 rounded-full text-sm ${
              benefit.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
            }`}>
              {benefit.status === 'active' ? 'نشط' : 'غير نشط'}
            </span>
          </div>
          <h3 className="text-lg mb-1">{benefit.title_ar}</h3>
          <p className="text-gray-500 text-sm mb-2">{benefit.title_en}</p>
          <p className="text-gray-600 text-sm">{benefit.description_ar}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onEdit}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          >
            <Edit2 size={18} />
          </button>
          <button
            onClick={onDelete}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// Benefit Form Component
function BenefitForm({
  initialData,
  onSuccess,
  onCancel,
  isEdit = false
}: {
  initialData?: CareerBenefit;
  onSuccess: () => void;
  onCancel: () => void;
  isEdit?: boolean;
}) {
  const [formData, setFormData] = useState<Partial<CareerBenefit>>(
    initialData || {
      icon: 'TrendingUp',
      title_ar: '',
      title_en: '',
      description_ar: '',
      description_en: '',
      status: 'active',
      display_order: 0
    }
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    let success;
    if (isEdit && initialData?.id) {
      success = await updateCareerBenefit(initialData.id, formData);
    } else {
      success = await createCareerBenefit(formData as Omit<CareerBenefit, 'id' | 'created_at' | 'updated_at'>);
    }

    if (success) {
      toast.success(isEdit ? 'تم تحديث الميزة بنجاح' : 'تم إضافة الميزة بنجاح');
      onSuccess();
    } else {
      toast.error('حدث خطأ في حفظ الميزة');
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 mb-6"
    >
      <h3 className="text-xl mb-6">{isEdit ? 'تعديل الميزة' : 'إضافة ميزة جديدة'}</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium mb-2">الأيقونة (Lucide Icon Name) *</label>
          <input
            type="text"
            required
            value={formData.icon}
            onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
            placeholder="مثال: TrendingUp, Users, Heart"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <p className="text-xs text-gray-500 mt-1">مثال: TrendingUp, Users, Briefcase, Heart</p>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">الحالة *</label>
          <select
            required
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value as CareerBenefit['status'] })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="active">نشط</option>
            <option value="inactive">غير نشط</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium mb-2">العنوان (عربي) *</label>
          <input
            type="text"
            required
            value={formData.title_ar}
            onChange={(e) => setFormData({ ...formData, title_ar: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Title (English) *</label>
          <input
            type="text"
            required
            value={formData.title_en}
            onChange={(e) => setFormData({ ...formData, title_en: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            dir="ltr"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium mb-2">الوصف (عربي) *</label>
          <textarea
            required
            rows={3}
            value={formData.description_ar}
            onChange={(e) => setFormData({ ...formData, description_ar: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Description (English) *</label>
          <textarea
            required
            rows={3}
            value={formData.description_en}
            onChange={(e) => setFormData({ ...formData, description_en: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            dir="ltr"
          />
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">ترتيب العرض</label>
        <input
          type="number"
          value={formData.display_order}
          onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value) })}
          className="w-32 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Save size={18} />
          <span>{isEdit ? 'حفظ التعديلات' : 'إضافة الميزة'}</span>
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2"
        >
          <X size={18} />
          <span>إلغاء</span>
        </button>
      </div>
    </motion.form>
  );
}

// Perk Card Component
function PerkCard({
  perk,
  onEdit,
  onDelete,
  isEditing,
  onSave,
  onCancel
}: {
  perk: CareerPerk;
  onEdit: () => void;
  onDelete: () => void;
  isEditing: boolean;
  onSave: () => void;
  onCancel: () => void;
}) {
  if (isEditing) {
    return <PerkForm initialData={perk} onSuccess={onSave} onCancel={onCancel} isEdit />;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
            <span className={`px-3 py-1 rounded-full text-sm ${
              perk.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
            }`}>
              {perk.status === 'active' ? 'نشط' : 'غير نشط'}
            </span>
          </div>
          <h3 className="text-lg mb-1">{perk.title_ar}</h3>
          <p className="text-gray-500 text-sm mb-2">{perk.title_en}</p>
          <p className="text-gray-600 text-sm">{perk.description_ar}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onEdit}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          >
            <Edit2 size={18} />
          </button>
          <button
            onClick={onDelete}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// Perk Form Component
function PerkForm({
  initialData,
  onSuccess,
  onCancel,
  isEdit = false
}: {
  initialData?: CareerPerk;
  onSuccess: () => void;
  onCancel: () => void;
  isEdit?: boolean;
}) {
  const [formData, setFormData] = useState<Partial<CareerPerk>>(
    initialData || {
      title_ar: '',
      title_en: '',
      description_ar: '',
      description_en: '',
      status: 'active',
      display_order: 0
    }
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    let success;
    if (isEdit && initialData?.id) {
      success = await updateCareerPerk(initialData.id, formData);
    } else {
      success = await createCareerPerk(formData as Omit<CareerPerk, 'id' | 'created_at' | 'updated_at'>);
    }

    if (success) {
      toast.success(isEdit ? 'تم تحديث الامتياز بنجاح' : 'تم إضافة الامتياز بنجاح');
      onSuccess();
    } else {
      toast.error('حدث خطأ في حفظ الامتياز');
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 mb-6"
    >
      <h3 className="text-xl mb-6">{isEdit ? 'تعديل الامتياز' : 'إضافة امتياز جديد'}</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium mb-2">العنوان (عربي) *</label>
          <input
            type="text"
            required
            value={formData.title_ar}
            onChange={(e) => setFormData({ ...formData, title_ar: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Title (English) *</label>
          <input
            type="text"
            required
            value={formData.title_en}
            onChange={(e) => setFormData({ ...formData, title_en: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            dir="ltr"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium mb-2">الوصف (عربي) *</label>
          <textarea
            required
            rows={3}
            value={formData.description_ar}
            onChange={(e) => setFormData({ ...formData, description_ar: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Description (English) *</label>
          <textarea
            required
            rows={3}
            value={formData.description_en}
            onChange={(e) => setFormData({ ...formData, description_en: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            dir="ltr"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium mb-2">الحالة *</label>
          <select
            required
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value as CareerPerk['status'] })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="active">نشط</option>
            <option value="inactive">غير نشط</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">ترتيب العرض</label>
          <input
            type="number"
            value={formData.display_order}
            onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value) })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Save size={18} />
          <span>{isEdit ? 'حفظ التعديلات' : 'إضافة الامتياز'}</span>
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2"
        >
          <X size={18} />
          <span>إلغاء</span>
        </button>
      </div>
    </motion.form>
  );
}