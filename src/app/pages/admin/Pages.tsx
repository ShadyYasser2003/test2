import { useState, useEffect } from "react";
import { FileText, Edit, Save, X, Loader2, Plus, Trash2, ArrowUp, ArrowDown } from "lucide-react";
import { pagesApi } from "../../../lib/api";
import { CMSPage } from "../../../lib/supabase";
import { toast } from "sonner";

export function Pages() {
  const [pages, setPages] = useState<CMSPage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingPage, setEditingPage] = useState<CMSPage | null>(null);

  useEffect(() => {
    loadPages();
  }, []);

  const loadPages = async () => {
    setIsLoading(true);
    const result = await pagesApi.getAll();
    if (result.data) {
      setPages(result.data);
    }
    setIsLoading(false);
  };

  const handleEdit = (page: CMSPage) => {
    setEditingPage({ ...page });
  };

  const handleSave = async () => {
    if (!editingPage) return;

    const result = await pagesApi.update(editingPage.page_key, {
      title_ar: editingPage.title_ar,
      title_en: editingPage.title_en,
      content_ar: editingPage.content_ar,
      content_en: editingPage.content_en,
      meta_data: editingPage.meta_data,
      is_active: editingPage.is_active,
    });

    if (result.data) {
      setPages(pages.map(p => p.page_key === editingPage.page_key ? result.data! : p));
      setEditingPage(null);
      toast.success("تم تحديث الصفحة بنجاح");
    }
  };

  const handleCancel = () => {
    setEditingPage(null);
  };

  const updateEditingPage = (field: keyof CMSPage, value: any) => {
    if (!editingPage) return;
    setEditingPage({ ...editingPage, [field]: value });
  };

  const updateHeroField = (field: string, value: string) => {
    if (!editingPage) return;
    setEditingPage({
      ...editingPage,
      meta_data: {
        ...editingPage.meta_data,
        hero: {
          ...editingPage.meta_data?.hero,
          [field]: value
        }
      }
    });
  };

  const updateCTAField = (field: string, value: string) => {
    if (!editingPage) return;
    setEditingPage({
      ...editingPage,
      meta_data: {
        ...editingPage.meta_data,
        cta: {
          ...editingPage.meta_data?.cta,
          [field]: value
        }
      }
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (editingPage) {
    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">تعديل الصفحة: {editingPage.page_key}</h2>
            <p className="text-gray-600 mt-1">قم بتعديل محتوى الصفحة</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleCancel}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <X size={20} />
              إلغاء
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Save size={20} />
              حفظ التغييرات
            </button>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
          {/* Basic Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">المعلومات الأساسية</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  العنوان بالعربي
                </label>
                <input
                  type="text"
                  value={editingPage.title_ar || ""}
                  onChange={(e) => updateEditingPage("title_ar", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  العنوان بالإنجليزي
                </label>
                <input
                  type="text"
                  value={editingPage.title_en || ""}
                  onChange={(e) => updateEditingPage("title_en", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Hero Section */}
          {editingPage.meta_data?.hero && (
            <div className="border-t pt-6">
              <h3 className="text-lg font-bold mb-4">قسم Hero</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      العنوان الرئيسي (عربي)
                    </label>
                    <input
                      type="text"
                      value={editingPage.meta_data.hero.title_ar || ""}
                      onChange={(e) => updateHeroField("title_ar", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      العنوان الرئيسي (إنجليزي)
                    </label>
                    <input
                      type="text"
                      value={editingPage.meta_data.hero.title_en || ""}
                      onChange={(e) => updateHeroField("title_en", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      العنوان الفرعي (عربي)
                    </label>
                    <textarea
                      value={editingPage.meta_data.hero.subtitle_ar || ""}
                      onChange={(e) => updateHeroField("subtitle_ar", e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      العنوان الفرعي (إنجليزي)
                    </label>
                    <textarea
                      value={editingPage.meta_data.hero.subtitle_en || ""}
                      onChange={(e) => updateHeroField("subtitle_en", e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* CTA Section */}
          {editingPage.meta_data?.cta && (
            <div className="border-t pt-6">
              <h3 className="text-lg font-bold mb-4">قسم Call to Action</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      العنوان (عربي)
                    </label>
                    <input
                      type="text"
                      value={editingPage.meta_data.cta.title_ar || ""}
                      onChange={(e) => updateCTAField("title_ar", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      العنوان (إنجليزي)
                    </label>
                    <input
                      type="text"
                      value={editingPage.meta_data.cta.title_en || ""}
                      onChange={(e) => updateCTAField("title_en", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الوصف (عربي)
                    </label>
                    <textarea
                      value={editingPage.meta_data.cta.description_ar || ""}
                      onChange={(e) => updateCTAField("description_ar", e.target.value)}
                      rows={2}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الوصف (إنجليزي)
                    </label>
                    <textarea
                      value={editingPage.meta_data.cta.description_en || ""}
                      onChange={(e) => updateCTAField("description_en", e.target.value)}
                      rows={2}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      نص الزر (عربي)
                    </label>
                    <input
                      type="text"
                      value={editingPage.meta_data.cta.button_text_ar || ""}
                      onChange={(e) => updateCTAField("button_text_ar", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      نص الزر (إنجليزي)
                    </label>
                    <input
                      type="text"
                      value={editingPage.meta_data.cta.button_text_en || ""}
                      onChange={(e) => updateCTAField("button_text_en", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    رابط الزر
                  </label>
                  <input
                    type="text"
                    value={editingPage.meta_data.cta.button_url || ""}
                    onChange={(e) => updateCTAField("button_url", e.target.value)}
                    placeholder="/contact"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Status */}
          <div className="border-t pt-6">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={editingPage.is_active}
                onChange={(e) => updateEditingPage("is_active", e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
              <span className="text-sm font-medium text-gray-700">الصفحة نشطة</span>
            </label>
          </div>
        </div>

        {/* Note */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800">
            <strong>ملاحظة:</strong> لتعديل الأقسام المتقدمة والعناصر الداخلية، يرجى استخدام محرر JSON أو الاتصال بالمطور.
            المحرر الحالي يسمح بتعديل العناوين والأوصاف الأساسية فقط.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">إدارة الصفحات</h2>
          <p className="text-gray-600 mt-1">قم بتعديل محتوى صفحات الموقع</p>
        </div>
      </div>

      {/* Pages List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pages.map((page) => (
          <div
            key={page.id}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <FileText className="text-blue-600" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{page.title_ar}</h3>
                  <p className="text-sm text-gray-500">{page.page_key}</p>
                </div>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  page.is_active
                    ? "bg-green-100 text-green-800"
                    : "bg-gray-100 text-gray-800"
                }`}
              >
                {page.is_active ? "نشط" : "غير نشط"}
              </span>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span className="font-medium">الإنجليزي:</span>
                <span>{page.title_en || "-"}</span>
              </div>
              {page.updated_at && (
                <div className="text-xs text-gray-500">
                  آخر تحديث: {new Date(page.updated_at).toLocaleDateString("ar-SA")}
                </div>
              )}
            </div>

            <button
              onClick={() => handleEdit(page)}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Edit size={18} />
              تعديل الصفحة
            </button>
          </div>
        ))}
      </div>

      {pages.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg shadow-md">
          <FileText className="mx-auto text-gray-400 mb-4" size={48} />
          <p className="text-gray-600">لا توجد صفحات حالياً</p>
          <p className="text-sm text-gray-500 mt-2">
            قم بتشغيل Migration لإنشاء الصفحات الافتراضية
          </p>
        </div>
      )}
    </div>
  );
}
