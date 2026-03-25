import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { categoriesApi } from "../../../lib/api";
import { Category } from "../../../lib/supabase";
import { Plus, Edit2, Trash2, Eye, EyeOff, Save, X, FolderOpen, Search, Upload } from "lucide-react";
import { toast } from "sonner";

export function Categories() {
  const { isAdmin } = useAuth();
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name_ar: "",
    name_en: "",
    description_ar: "",
    description_en: "",
    highlights_ar: "",
    highlights_en: "",
    slug: "",
    icon: "",
    image_url: "",
    is_active: true,
    order_index: 0
  });

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    setIsLoading(true);
    const { data, error } = await categoriesApi.getAll();
    
    if (error) {
      toast.error(error);
    } else if (data) {
      setCategories(data);
    }
    
    setIsLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (editingCategory) {
        const { data, error } = await categoriesApi.update(editingCategory.id, formData);
        if (error) throw new Error(error);
        if (data) {
          setCategories(categories.map(c => c.id === data.id ? data : c));
        }
      } else {
        const { data, error } = await categoriesApi.create(formData as any);
        if (error) throw new Error(error);
        if (data) {
          setCategories([...categories, data]);
        }
      }

      closeModal();
    } catch (error: any) {
      // Error already shown by API
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('هل أنت متأكد من حذف هذا التصنيف؟ سيتم حذف جميع المشاريع المرتبطة به.')) return;

    const { error } = await categoriesApi.delete(id);
    if (!error) {
      setCategories(categories.filter(c => c.id !== id));
    }
  };

  const openModal = (category?: Category) => {
    if (category) {
      setEditingCategory(category);
      setFormData({
        name_ar: category.name_ar,
        name_en: category.name_en,
        description_ar: category.description_ar || "",
        description_en: category.description_en || "",
        highlights_ar: category.highlights_ar || "",
        highlights_en: category.highlights_en || "",
        slug: category.slug,
        icon: category.icon || "",
        image_url: category.image_url || "",
        is_active: category.is_active,
        order_index: category.order_index
      });
    } else {
      setEditingCategory(null);
      setFormData({
        name_ar: "",
        name_en: "",
        description_ar: "",
        description_en: "",
        highlights_ar: "",
        highlights_en: "",
        slug: "",
        icon: "",
        image_url: "",
        is_active: true,
        order_index: categories.length
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingCategory(null);
  };

  const generateSlug = (text: string) => {
    return text
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^\w\-]+/g, '')
      .replace(/\-\-+/g, '-')
      .trim();
  };

  const filteredCategories = categories.filter(c =>
    c.name_ar.includes(searchTerm) ||
    c.name_en.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.slug.includes(searchTerm)
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">التصنيفات</h1>
          <p className="text-gray-600 mt-1">إدارة تصنيفات المشاريع</p>
        </div>
        {isAdmin && (
          <button
            onClick={() => openModal()}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus size={20} />
            <span>إضافة تصنيف</span>
          </button>
        )}
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
        <div className="relative">
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="بحث عن تصنيف..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pr-10 pl-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Categories Grid */}
      {filteredCategories.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center">
          <FolderOpen className="mx-auto text-gray-400 mb-4" size={48} />
          <p className="text-gray-500 text-lg mb-2">لا توجد تصنيفات</p>
          {isAdmin && (
            <button
              onClick={() => openModal()}
              className="mt-4 text-blue-600 hover:text-blue-700"
            >
              أضف تصنيفك الأول
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category) => (
            <div
              key={category.id}
              className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow border border-gray-100"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                    <FolderOpen size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{category.name_ar}</h3>
                    <p className="text-sm text-gray-500">{category.name_en}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {category.is_active ? (
                    <Eye className="text-green-500" size={18} />
                  ) : (
                    <EyeOff className="text-gray-400" size={18} />
                  )}
                </div>
              </div>

              {category.description_ar && (
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {category.description_ar}
                </p>
              )}

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                  {category.slug}
                </span>
                {isAdmin && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openModal(category)}
                      className="p-2 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors"
                      title="تعديل"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(category.id)}
                      className="p-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors"
                      title="حذف"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] flex flex-col p-6 my-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {editingCategory ? 'تعديل التصنيف' : 'إضافة تصنيف جديد'}
              </h2>
              <button
                onClick={closeModal}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 overflow-y-auto px-1">
              {/* Arabic Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  الاسم بالعربية *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name_ar}
                  onChange={(e) => {
                    setFormData({ ...formData, name_ar: e.target.value });
                    if (!editingCategory && !formData.slug) {
                      setFormData({
                        ...formData,
                        name_ar: e.target.value,
                        slug: generateSlug(e.target.value)
                      });
                    }
                  }}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="مثال: مواقع الشركات"
                />
              </div>

              {/* English Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  الاسم بالإنجليزية *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name_en}
                  onChange={(e) => setFormData({ ...formData, name_en: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Example: Company Websites"
                />
              </div>

              {/* Slug */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  الرابط (Slug) *
                </label>
                <input
                  type="text"
                  required
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: generateSlug(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="company-websites"
                />
                <p className="text-xs text-gray-500 mt-1">
                  سيتم استخدامه في الروابط (URL-friendly)
                </p>
              </div>

              {/* Arabic Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  الوصف بالعربية
                </label>
                <textarea
                  value={formData.description_ar}
                  onChange={(e) => setFormData({ ...formData, description_ar: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="وصف التصنيف..."
                />
              </div>

              {/* English Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  الوصف بالإنجليزية
                </label>
                <textarea
                  value={formData.description_en}
                  onChange={(e) => setFormData({ ...formData, description_en: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Category description..."
                />
              </div>

              {/* Arabic Highlights */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  النقاط الرئيسية بالعربية
                </label>
                <textarea
                  value={formData.highlights_ar}
                  onChange={(e) => setFormData({ ...formData, highlights_ar: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="مميزات التصنيف&#10;تصميم عصري وجذاب&#10;سريع وآمن"
                />
                <p className="text-xs text-gray-500 mt-1">
                  اكتب كل نقطة في سطر منفصل - ستظهر كقائمة bullets في الكارد
                </p>
              </div>

              {/* English Highlights */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  النقاط الرئيسية بالإنجليزية
                </label>
                <textarea
                  value={formData.highlights_en}
                  onChange={(e) => setFormData({ ...formData, highlights_en: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Category features&#10;Modern and attractive design&#10;Fast and secure"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Write each highlight in a separate line - will display as bullet list in the card
                </p>
              </div>

              {/* Image URL */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  رابط الصورة
                </label>
                <input
                  type="url"
                  value={formData.image_url}
                  onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              {/* Order and Status */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    الترتيب
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={formData.order_index}
                    onChange={(e) => setFormData({ ...formData, order_index: parseInt(e.target.value) || 0 })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    الحالة
                  </label>
                  <select
                    value={formData.is_active ? 'active' : 'hidden'}
                    onChange={(e) => setFormData({ ...formData, is_active: e.target.value === 'active' })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="active">نشط</option>
                    <option value="hidden">مخفي</option>
                  </select>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  disabled={isSubmitting}
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>جاري الحفظ...</span>
                    </>
                  ) : (
                    <>
                      <Save size={18} />
                      <span>{editingCategory ? 'حفظ التعديلات' : 'إضافة التصنيف'}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}