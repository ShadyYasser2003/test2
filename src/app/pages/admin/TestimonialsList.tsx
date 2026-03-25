import { useState, useEffect } from "react";
import { Link } from "react-router";
import { Plus, Pencil, Trash2, Star, CheckCircle, XCircle, Loader2 } from "lucide-react";
import { testimonialsApi } from "../../../lib/api";
import { Testimonial } from "../../../lib/supabase";
import { toast } from "sonner";

export function TestimonialsList() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    loadTestimonials();
  }, []);

  const loadTestimonials = async () => {
    setIsLoading(true);
    try {
      const result = await testimonialsApi.getAllAdmin();
      if (result.data) {
        setTestimonials(result.data);
      }
    } catch (error) {
      console.error("Error loading testimonials:", error);
      toast.error("فشل تحميل آراء العملاء");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("هل أنت متأكد من حذف هذا التقييم؟")) return;

    setDeletingId(id);
    try {
      const result = await testimonialsApi.delete(id);
      if (result.data) {
        setTestimonials(testimonials.filter((t) => t.id !== id));
      }
    } catch (error) {
      console.error("Error deleting testimonial:", error);
    } finally {
      setDeletingId(null);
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
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">آراء العملاء</h1>
          <p className="text-gray-600 mt-1">إدارة تقييمات وآراء العملاء</p>
        </div>
        <Link
          to="/admin/testimonials/new"
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus size={20} />
          <span>إضافة تقييم جديد</span>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">إجمالي التقييمات</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{testimonials.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Star className="text-blue-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">نشطة</p>
              <p className="text-3xl font-bold text-green-600 mt-1">
                {testimonials.filter((t) => t.is_active).length}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="text-green-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">غير نشطة</p>
              <p className="text-3xl font-bold text-gray-600 mt-1">
                {testimonials.filter((t) => !t.is_active).length}
              </p>
            </div>
            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
              <XCircle className="text-gray-600" size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      {testimonials.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm border p-12 text-center">
          <div className="text-6xl mb-4">💬</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">لا توجد تقييمات حتى الآن</h3>
          <p className="text-gray-600 mb-6">ابدأ بإضافة أول تقييم من العملاء</p>
          <Link
            to="/admin/testimonials/new"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus size={20} />
            <span>إضافة تقييم جديد</span>
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">الاسم</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">الوظيفة</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">الشركة</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">التقييم</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">الحالة</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">الترتيب</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {testimonials.map((testimonial) => (
                  <tr key={testimonial.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {testimonial.avatar_url ? (
                          <img
                            src={testimonial.avatar_url}
                            alt={testimonial.name_ar}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                        ) : (
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                            {testimonial.name_ar.charAt(0)}
                          </div>
                        )}
                        <div>
                          <div className="font-medium text-gray-900">{testimonial.name_ar}</div>
                          <div className="text-sm text-gray-500">{testimonial.name_en}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{testimonial.role_ar}</div>
                      <div className="text-xs text-gray-500">{testimonial.role_en}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{testimonial.company_ar || '-'}</div>
                      <div className="text-xs text-gray-500">{testimonial.company_en || '-'}</div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                          <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                        ))}
                        <span className="text-sm font-medium text-gray-700 mr-1">
                          {testimonial.rating}.0
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      {testimonial.is_active ? (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                          <CheckCircle size={14} />
                          نشط
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                          <XCircle size={14} />
                          غير نشط
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm">
                        {testimonial.order_index}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <Link
                          to={`/admin/testimonials/edit/${testimonial.id}`}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="تعديل"
                        >
                          <Pencil size={18} />
                        </Link>
                        <button
                          onClick={() => handleDelete(testimonial.id)}
                          disabled={deletingId === testimonial.id}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                          title="حذف"
                        >
                          {deletingId === testimonial.id ? (
                            <Loader2 size={18} className="animate-spin" />
                          ) : (
                            <Trash2 size={18} />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}