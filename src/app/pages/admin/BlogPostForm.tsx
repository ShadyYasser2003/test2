import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router";
import { motion } from "motion/react";
import { Save, ArrowRight, Upload, X, Plus, Loader2 } from "lucide-react";
import { blogPostsApi, blogCategoriesApi, BlogPost, BlogCategory } from "../../api/blogApi";
import { uploadImage, deleteImage, isSupabaseStorageUrl } from "../../api/uploadApi";
import { toast } from "sonner";

export function BlogPostForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [uploading, setUploading] = useState(false);
  const [tagInput, setTagInput] = useState("");
  
  const [formData, setFormData] = useState({
    categoryId: "",
    titleAr: "",
    titleEn: "",
    slug: "",
    excerptAr: "",
    excerptEn: "",
    contentAr: "",
    contentEn: "",
    coverImageUrl: "",
    tags: [] as string[],
    authorNameAr: "",
    authorNameEn: "",
    authorTitleAr: "",
    authorTitleEn: "",
    authorAvatarUrl: "",
    publishedAt: new Date().toISOString().split('T')[0],
    readingTime: 0,
    status: "draft" as 'draft' | 'published',
    seoTitleAr: "",
    seoTitleEn: "",
    seoDescriptionAr: "",
    seoDescriptionEn: ""
  });

  useEffect(() => {
    fetchCategories();
    if (isEdit) {
      fetchPost();
    }
  }, [id]);

  const fetchCategories = async () => {
    try {
      const data = await blogCategoriesApi.getAll();
      setCategories(data.filter(c => c.isActive));
    } catch (error) {
      toast.error("فشل في تحميل الفئات");
    }
  };

  const fetchPost = async () => {
    try {
      const post = await blogPostsApi.getById(id!);
      setFormData({
        categoryId: post.categoryId,
        titleAr: post.titleAr,
        titleEn: post.titleEn,
        slug: post.slug,
        excerptAr: post.excerptAr,
        excerptEn: post.excerptEn,
        contentAr: post.contentAr,
        contentEn: post.contentEn,
        coverImageUrl: post.coverImageUrl,
        tags: post.tags,
        authorNameAr: post.authorNameAr,
        authorNameEn: post.authorNameEn,
        authorTitleAr: post.authorTitleAr || "",
        authorTitleEn: post.authorTitleEn || "",
        authorAvatarUrl: post.authorAvatarUrl || "",
        publishedAt: post.publishedAt.split('T')[0],
        readingTime: post.readingTime || 0,
        status: post.status,
        seoTitleAr: post.seoTitleAr || "",
        seoTitleEn: post.seoTitleEn || "",
        seoDescriptionAr: post.seoDescriptionAr || "",
        seoDescriptionEn: post.seoDescriptionEn || ""
      });
    } catch (error) {
      toast.error("فشل في تحميل المقال");
      navigate("/admin/blog-posts");
    }
  };

  const generateSlug = (text: string) => {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: 'coverImageUrl' | 'authorAvatarUrl') => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Store old image URL for potential cleanup
    const oldImageUrl = formData[field];

    try {
      setUploading(true);
      
      // Determine folder based on field
      const folder = field === 'coverImageUrl' ? 'covers' : 'avatars';
      
      // Upload new image
      const imageUrl = await uploadImage(file, folder);
      
      // Update form data
      setFormData({ ...formData, [field]: imageUrl });
      
      // Try to delete old image if it was from Supabase Storage
      if (oldImageUrl && isSupabaseStorageUrl(oldImageUrl)) {
        deleteImage(oldImageUrl).catch(err => {
          console.warn('Failed to delete old image:', err);
        });
      }
      
      toast.success("تم رفع الصورة بنجاح");
    } catch (error: any) {
      console.error('Upload error:', error);
      toast.error(error.message || "فشل في رفع الصورة");
    } finally {
      setUploading(false);
    }
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData({ ...formData, tags: [...formData.tags, tagInput.trim()] });
      setTagInput("");
    }
  };

  const handleRemoveTag = (tag: string) => {
    setFormData({ ...formData, tags: formData.tags.filter(t => t !== tag) });
  };

  const calculateReadingTime = (content: string) => {
    const words = content.split(/\s+/).length;
    const minutes = Math.ceil(words / 200); // Average reading speed: 200 words/min
    return minutes;
  };

  const handleSave = async () => {
    try {
      // Validation
      if (!formData.titleAr || !formData.titleEn) {
        toast.error("العنوان مطلوب بكلا اللغتين");
        return;
      }
      if (!formData.categoryId) {
        toast.error("يجب اختيار الفئة");
        return;
      }
      if (!formData.contentAr || !formData.contentEn) {
        toast.error("المحتوى مطلوب بكلا اللغتين");
        return;
      }

      // Auto-calculate reading time if not set
      if (!formData.readingTime) {
        const readingTime = calculateReadingTime(formData.contentEn || formData.contentAr);
        formData.readingTime = readingTime;
      }

      // Auto-generate slug if not set
      if (!formData.slug) {
        formData.slug = generateSlug(formData.titleEn);
      }

      const dataToSave = {
        ...formData,
        publishedAt: new Date(formData.publishedAt).toISOString()
      };

      if (isEdit) {
        await blogPostsApi.update(id!, dataToSave);
        toast.success("تم تحديث المقال بنجاح");
      } else {
        await blogPostsApi.create(dataToSave);
        toast.success("تم إنشاء المقال بنجاح");
      }

      navigate("/admin/blog-posts");
    } catch (error: any) {
      toast.error(error.message || "حدث خطأ");
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto" dir="rtl">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {isEdit ? 'تعديل المقال' : 'إضافة مقال جديد'}
          </h1>
          <p className="text-gray-600 mt-1">املأ جميع الحقول المطلوبة</p>
        </div>
        <Link
          to="/admin/blog-posts"
          className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowRight size={20} />
          <span>رجوع</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">المعلومات الأساسية</h2>
            
            <div className="space-y-4">
              {/* Title AR */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  العنوان بالعربي *
                </label>
                <input
                  type="text"
                  value={formData.titleAr}
                  onChange={(e) => setFormData({ ...formData, titleAr: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="مثال: دليل شامل لتطوير تطبيقات الويب"
                />
              </div>

              {/* Title EN */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  العنوان بالإنجليزي *
                </label>
                <input
                  type="text"
                  value={formData.titleEn}
                  onChange={(e) => {
                    const value = e.target.value;
                    setFormData({ 
                      ...formData, 
                      titleEn: value,
                      slug: formData.slug || generateSlug(value)
                    });
                  }}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Example: Complete Guide to Web Development"
                  dir="ltr"
                />
              </div>

              {/* Slug */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Slug (الرابط) *
                </label>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono"
                  placeholder="complete-guide-to-web-development"
                  dir="ltr"
                />
                <p className="text-xs text-gray-500 mt-1">الرابط الذي سيظهر في المتصفح</p>
              </div>

              {/* Excerpt AR */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  الملخص بالعربي *
                </label>
                <textarea
                  value={formData.excerptAr}
                  onChange={(e) => setFormData({ ...formData, excerptAr: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="ملخص قصير يظهر في بطاقة المقال..."
                />
              </div>

              {/* Excerpt EN */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  الملخص بالإنجليزي *
                </label>
                <textarea
                  value={formData.excerptEn}
                  onChange={(e) => setFormData({ ...formData, excerptEn: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="Short summary that appears in article card..."
                  dir="ltr"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">المحتوى</h2>
            
            <div className="space-y-4">
              {/* Content AR */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  المحتوى بالعربي * (HTML)
                </label>
                <textarea
                  value={formData.contentAr}
                  onChange={(e) => setFormData({ ...formData, contentAr: e.target.value })}
                  rows={15}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono text-sm"
                  placeholder="<h2>عنوان رئيسي</h2><p>محتوى المقال...</p>"
                />
              </div>

              {/* Content EN */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  المحتوى بالإنجليزي * (HTML)
                </label>
                <textarea
                  value={formData.contentEn}
                  onChange={(e) => setFormData({ ...formData, contentEn: e.target.value })}
                  rows={15}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono text-sm"
                  placeholder="<h2>Main Heading</h2><p>Article content...</p>"
                  dir="ltr"
                />
              </div>
            </div>
          </div>

          {/* Author Info */}
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">معلومات الكاتب</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  اسم الكاتب بالعربي *
                </label>
                <input
                  type="text"
                  value={formData.authorNameAr}
                  onChange={(e) => setFormData({ ...formData, authorNameAr: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="أحمد محمد"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  اسم الكاتب بالإنجليزي *
                </label>
                <input
                  type="text"
                  value={formData.authorNameEn}
                  onChange={(e) => setFormData({ ...formData, authorNameEn: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ahmed Mohammed"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  المسمى الوظيفي بالعربي
                </label>
                <input
                  type="text"
                  value={formData.authorTitleAr}
                  onChange={(e) => setFormData({ ...formData, authorTitleAr: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="مطور ويب"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  المسمى الوظيفي بالإنجليزي
                </label>
                <input
                  type="text"
                  value={formData.authorTitleEn}
                  onChange={(e) => setFormData({ ...formData, authorTitleEn: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Web Developer"
                  dir="ltr"
                />
              </div>
            </div>

            {/* Author Avatar */}
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                صورة الكاتب
              </label>
              {formData.authorAvatarUrl ? (
                <div className="relative w-24 h-24">
                  <img src={formData.authorAvatarUrl} alt="Author" className="w-full h-full object-cover rounded-full" />
                  <button
                    onClick={() => setFormData({ ...formData, authorAvatarUrl: "" })}
                    className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                    type="button"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <label className="flex items-center justify-center w-24 h-24 border-2 border-dashed border-gray-300 rounded-full cursor-pointer hover:border-blue-500 transition-colors relative">
                  {uploading ? (
                    <Loader2 size={24} className="text-blue-500 animate-spin" />
                  ) : (
                    <Upload size={24} className="text-gray-400" />
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, 'authorAvatarUrl')}
                    className="hidden"
                    disabled={uploading}
                  />
                </label>
              )}
              {uploading && (
                <p className="text-xs text-gray-600 mt-1 text-center">جاري الرفع...</p>
              )}
            </div>
          </div>

          {/* SEO */}
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">تحسين محركات البحث (SEO)</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  عنوان SEO بالعربي
                </label>
                <input
                  type="text"
                  value={formData.seoTitleAr}
                  onChange={(e) => setFormData({ ...formData, seoTitleAr: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="سيتم استخدام العنوان الرئيسي إن لم يتم التحديد"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  عنوان SEO بالإنجليزي
                </label>
                <input
                  type="text"
                  value={formData.seoTitleEn}
                  onChange={(e) => setFormData({ ...formData, seoTitleEn: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Main title will be used if not specified"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  وصف SEO بالعربي
                </label>
                <textarea
                  value={formData.seoDescriptionAr}
                  onChange={(e) => setFormData({ ...formData, seoDescriptionAr: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="سيتم استخدام الملخص إن لم يتم التحديد"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  وصف SEO بالإنجليزي
                </label>
                <textarea
                  value={formData.seoDescriptionEn}
                  onChange={(e) => setFormData({ ...formData, seoDescriptionEn: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="Excerpt will be used if not specified"
                  dir="ltr"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* Publish Settings */}
          <div className="bg-white p-6 rounded-lg shadow-sm border sticky top-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">إعدادات النشر</h2>
            
            <div className="space-y-4">
              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  الفئة *
                </label>
                <select
                  value={formData.categoryId}
                  onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">اختر الفئة</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.nameAr}</option>
                  ))}
                </select>
              </div>

              {/* Status */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  الحالة *
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as 'draft' | 'published' })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="draft">مسودة</option>
                  <option value="published">منشور</option>
                </select>
              </div>

              {/* Published Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  تاريخ النشر *
                </label>
                <input
                  type="date"
                  value={formData.publishedAt}
                  onChange={(e) => setFormData({ ...formData, publishedAt: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Reading Time */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  وقت القراءة (دقيقة)
                </label>
                <input
                  type="number"
                  value={formData.readingTime}
                  onChange={(e) => setFormData({ ...formData, readingTime: parseInt(e.target.value) || 0 })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="سيتم الحساب تلقائياً"
                />
              </div>

              {/* Save Button */}
              <button
                onClick={handleSave}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                <Save size={20} />
                <span>{isEdit ? 'حفظ التغييرات' : 'نشر المقال'}</span>
              </button>
            </div>
          </div>

          {/* Cover Image */}
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">الصورة الرئيسية</h2>
            
            {formData.coverImageUrl ? (
              <div className="relative">
                <img 
                  src={formData.coverImageUrl} 
                  alt="Cover" 
                  className="w-full h-48 object-cover rounded-lg"
                />
                <button
                  onClick={() => setFormData({ ...formData, coverImageUrl: "" })}
                  className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                  type="button"
                >
                  <X size={18} />
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 transition-colors relative">
                {uploading ? (
                  <>
                    <Loader2 size={32} className="text-blue-500 animate-spin mb-2" />
                    <span className="text-sm text-gray-600">جاري الرفع...</span>
                  </>
                ) : (
                  <>
                    <Upload size={32} className="text-gray-400 mb-2" />
                    <span className="text-sm text-gray-600">انقر لرفع صورة</span>
                    <span className="text-xs text-gray-500 mt-1">JPG, PNG, WEBP - حد أقصى 5MB</span>
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, 'coverImageUrl')}
                  className="hidden"
                  disabled={uploading}
                />
              </label>
            )}
          </div>

          {/* Tags */}
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">الوسوم (Tags)</h2>
            
            <div className="space-y-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="أضف وسم"
                />
                <button
                  onClick={handleAddTag}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Plus size={18} />
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {formData.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                  >
                    #{tag}
                    <button
                      onClick={() => handleRemoveTag(tag)}
                      className="hover:text-blue-900"
                    >
                      <X size={14} />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}