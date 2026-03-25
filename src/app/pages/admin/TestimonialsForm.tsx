import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { Save, ArrowRight, Loader2, Star } from "lucide-react";
import { testimonialsApi } from "../../../lib/api";
import { Testimonial } from "../../../lib/supabase";
import { toast } from "sonner";

export function TestimonialsForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [isLoading, setIsLoading] = useState(isEdit);
  const [isSaving, setIsSaving] = useState(false);

  const [formData, setFormData] = useState({
    name_ar: "",
    name_en: "",
    role_ar: "",
    role_en: "",
    company_ar: "",
    company_en: "",
    comment_ar: "",
    comment_en: "",
    avatar_url: "",
    rating: 5,
    is_active: true,
    is_featured: false,
    order_index: 0,
  });

  useEffect(() => {
    if (isEdit && id) {
      loadTestimonial(id);
    }
  }, [id, isEdit]);

  const loadTestimonial = async (testimonialId: string) => {
    setIsLoading(true);
    try {
      const result = await testimonialsApi.getById(testimonialId);
      if (result.data) {
        setFormData({
          name_ar: result.data.name_ar,
          name_en: result.data.name_en,
          role_ar: result.data.role_ar,
          role_en: result.data.role_en,
          company_ar: result.data.company_ar || "",
          company_en: result.data.company_en || "",
          comment_ar: result.data.comment_ar,
          comment_en: result.data.comment_en,
          avatar_url: result.data.avatar_url || "",
          rating: result.data.rating,
          is_active: result.data.is_active,
          is_featured: result.data.is_featured,
          order_index: result.data.order_index,
        });
      }
    } catch (error) {
      console.error("Error loading testimonial:", error);
      toast.error("فشل تحميل التقييم");
      navigate("/admin/testimonials");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.name_ar.trim() || !formData.name_en.trim()) {
      toast.error("الرجاء إدخال الاسم بالعربي والإنجليزي");
      return;
    }

    if (!formData.role_ar.trim() || !formData.role_en.trim()) {
      toast.error("الرجاء إدخال الوظيفة بالعربي والإنجليزي");
      return;
    }

    if (!formData.comment_ar.trim() || !formData.comment_en.trim()) {
      toast.error("الرجاء إدخال التعليق بالعربي والإنجليزي");
      return;
    }

    setIsSaving(true);

    try {
      if (isEdit && id) {
        await testimonialsApi.update(id, formData);
      } else {
        await testimonialsApi.create(formData);
      }
      navigate("/admin/testimonials");
    } catch (error) {
      console.error("Error saving testimonial:", error);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => navigate("/admin/testimonials")}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowRight size={24} />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {isEdit ? "تعديل التقييم" : "إضافة تقييم جديد"}
          </h1>
          <p className="text-gray-600 mt-1">
            {isEdit ? "تعديل بيانات التقييم" : "إضافة تقييم جديد من العملاء"}
          </p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name Section */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">اسم العميل</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                الاسم بالعربي <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.name_ar}
                onChange={(e) => setFormData({ ...formData, name_ar: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="مثال: أحمد محمد"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                الاسم بالإنجليزي <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.name_en}
                onChange={(e) => setFormData({ ...formData, name_en: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Example: Ahmed Mohammed"
                required
                dir="ltr"
              />
            </div>
          </div>
        </div>

        {/* Role Section */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">الوظيفة</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                الوظيفة بالعربي <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.role_ar}
                onChange={(e) => setFormData({ ...formData, role_ar: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="مثال: مدير تنفيذي"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                الوظيفة بالإنجليزي <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.role_en}
                onChange={(e) => setFormData({ ...formData, role_en: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Example: CEO"
                required
                dir="ltr"
              />
            </div>
          </div>
        </div>

        {/* Company Section */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">الشركة (اختياري)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                الشركة بالعربي
              </label>
              <input
                type="text"
                value={formData.company_ar}
                onChange={(e) => setFormData({ ...formData, company_ar: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="مثال: شركة التقنية المتقدمة"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                الشركة بالإنجليزي
              </label>
              <input
                type="text"
                value={formData.company_en}
                onChange={(e) => setFormData({ ...formData, company_en: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Example: Advanced Tech Company"
                dir="ltr"
              />
            </div>
          </div>
        </div>

        {/* Comment Section */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">التعليق</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                التعليق بالعربي <span className="text-red-500">*</span>
              </label>
              <textarea
                value={formData.comment_ar}
                onChange={(e) => setFormData({ ...formData, comment_ar: e.target.value })}
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                placeholder="أدخل تعليق العميل بالعربي..."
                required
              />
              <p className="text-sm text-gray-500 mt-1">
                {formData.comment_ar.length} حرف
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                التعليق بالإنجليزي <span className="text-red-500">*</span>
              </label>
              <textarea
                value={formData.comment_en}
                onChange={(e) => setFormData({ ...formData, comment_en: e.target.value })}
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                placeholder="Enter client comment in English..."
                required
                dir="ltr"
              />
              <p className="text-sm text-gray-500 mt-1" dir="ltr">
                {formData.comment_en.length} characters
              </p>
            </div>
          </div>
        </div>

        {/* Rating & Avatar Section */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">التقييم والصورة</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                التقييم (1-5 نجوم) <span className="text-red-500">*</span>
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="number"
                  min="1"
                  max="5"
                  value={formData.rating}
                  onChange={(e) =>
                    setFormData({ ...formData, rating: parseInt(e.target.value) || 5 })
                  }
                  className="w-24 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
                <div className="flex items-center gap-1">
                  {Array.from({ length: formData.rating }).map((_, i) => (
                    <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
                  ))}
                  {Array.from({ length: 5 - formData.rating }).map((_, i) => (
                    <Star key={i} size={20} className="text-gray-300" />
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                رابط الصورة الشخصية (اختياري)
              </label>
              <input
                type="url"
                value={formData.avatar_url}
                onChange={(e) => setFormData({ ...formData, avatar_url: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="https://example.com/avatar.jpg"
                dir="ltr"
              />
              <p className="text-xs text-gray-500 mt-1">
                اترك فارغاً لعرض الحرف الأول من الاسم
              </p>
            </div>
          </div>
        </div>

        {/* Settings Section */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">الإعدادات</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="is_active"
                checked={formData.is_active}
                onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
              />
              <label htmlFor="is_active" className="text-sm font-medium text-gray-700">
                نشط (سيظهر في الموقع)
              </label>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="is_featured"
                checked={formData.is_featured}
                onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
                className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
              />
              <label htmlFor="is_featured" className="text-sm font-medium text-gray-700">
                مميز
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                ترتيب العرض
              </label>
              <input
                type="number"
                min="0"
                value={formData.order_index}
                onChange={(e) =>
                  setFormData({ ...formData, order_index: parseInt(e.target.value) || 0 })
                }
                className="w-32 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">
                الرقم الأصغر يظهر أولاً
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button
            type="submit"
            disabled={isSaving}
            className="flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSaving ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                <span>جاري الحفظ...</span>
              </>
            ) : (
              <>
                <Save size={20} />
                <span>{isEdit ? "تحديث التقييم" : "إضافة التقييم"}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => navigate("/admin/testimonials")}
            className="px-8 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            إلغاء
          </button>
        </div>
      </form>
    </div>
  );
}
