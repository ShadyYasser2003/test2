import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { settingsApi } from "../../../lib/api";
import { Settings as SettingsType } from "../../../lib/supabase";
import { Save, Globe, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, Youtube, Search as SearchIcon } from "lucide-react";
import { toast } from "sonner";
import { ProtectedRoute } from "../../components/ProtectedRoute";

export function Settings() {
  const { isAdmin } = useAuth();
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    setIsLoading(true);
    const { data, error } = await settingsApi.getAll();
    
    if (data) {
      const settingsMap: Record<string, string> = {};
      data.forEach(setting => {
        settingsMap[setting.key] = setting.value || "";
      });
      setSettings(settingsMap);
    }
    
    setIsLoading(false);
  };

  const handleSave = async () => {
    if (!isAdmin) {
      toast.error("ليس لديك صلاحية لتعديل الإعدادات");
      return;
    }

    setIsSaving(true);
    const { error } = await settingsApi.bulkUpdate(settings);
    setIsSaving(false);

    if (!error) {
      await loadSettings();
    }
  };

  const updateSetting = (key: string, value: string) => {
    setSettings({ ...settings, [key]: value });
  };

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
    <div className="max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">الإعدادات</h1>
          <p className="text-gray-600 mt-1">إدارة إعدادات الموقع العامة</p>
        </div>
        {isAdmin && (
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSaving ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>جاري الحفظ...</span>
              </>
            ) : (
              <>
                <Save size={18} />
                <span>حفظ التغييرات</span>
              </>
            )}
          </button>
        )}
      </div>

      <div className="space-y-6">
        {/* Site Information */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Globe size={24} className="text-blue-600" />
            معلومات الموقع
          </h2>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  اسم الموقع (عربي)
                </label>
                <input
                  type="text"
                  value={settings.site_name_ar || ""}
                  onChange={(e) => updateSetting("site_name_ar", e.target.value)}
                  disabled={!isAdmin}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                  placeholder="سوف كور سيستمز"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  اسم الموقع (إنجليزي)
                </label>
                <input
                  type="text"
                  value={settings.site_name_en || ""}
                  onChange={(e) => updateSetting("site_name_en", e.target.value)}
                  disabled={!isAdmin}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                  placeholder="سوف كور سيستمز"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                رابط الشعار
              </label>
              <input
                type="url"
                value={settings.site_logo || ""}
                onChange={(e) => updateSetting("site_logo", e.target.value)}
                disabled={!isAdmin}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                placeholder="https://example.com/logo.png"
              />
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Mail size={24} className="text-blue-600" />
            معلومات التواصل
          </h2>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                  <Mail size={16} />
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  value={settings.contact_email || ""}
                  onChange={(e) => updateSetting("contact_email", e.target.value)}
                  disabled={!isAdmin}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                  placeholder="info@sofcoresystems.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                  <Phone size={16} />
                  رقم الهاتف
                </label>
                <input
                  type="tel"
                  value={settings.contact_phone || ""}
                  onChange={(e) => updateSetting("contact_phone", e.target.value)}
                  disabled={!isAdmin}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                  placeholder="+966 XX XXX XXXX"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                  <MapPin size={16} />
                  العنوان (عربي)
                </label>
                <input
                  type="text"
                  value={settings.contact_address_ar || ""}
                  onChange={(e) => updateSetting("contact_address_ar", e.target.value)}
                  disabled={!isAdmin}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                  placeholder="الرياض، المملكة العربية السعودية"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                  <MapPin size={16} />
                  العنوان (إنجليزي)
                </label>
                <input
                  type="text"
                  value={settings.contact_address_en || ""}
                  onChange={(e) => updateSetting("contact_address_en", e.target.value)}
                  disabled={!isAdmin}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                  placeholder="Riyadh, Saudi Arabia"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            روابط وسائل التواصل الاجتماعي
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Facebook size={16} className="text-blue-600" />
                فيسبوك
              </label>
              <input
                type="url"
                value={settings.social_facebook || ""}
                onChange={(e) => updateSetting("social_facebook", e.target.value)}
                disabled={!isAdmin}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                placeholder="https://facebook.com/..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Twitter size={16} className="text-sky-500" />
                تويتر / X
              </label>
              <input
                type="url"
                value={settings.social_twitter || ""}
                onChange={(e) => updateSetting("social_twitter", e.target.value)}
                disabled={!isAdmin}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                placeholder="https://twitter.com/..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Linkedin size={16} className="text-blue-700" />
                لينكد إن
              </label>
              <input
                type="url"
                value={settings.social_linkedin || ""}
                onChange={(e) => updateSetting("social_linkedin", e.target.value)}
                disabled={!isAdmin}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                placeholder="https://linkedin.com/..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Instagram size={16} className="text-pink-600" />
                إنستغرام
              </label>
              <input
                type="url"
                value={settings.social_instagram || ""}
                onChange={(e) => updateSetting("social_instagram", e.target.value)}
                disabled={!isAdmin}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                placeholder="https://instagram.com/..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Youtube size={16} className="text-red-600" />
                يوتيوب
              </label>
              <input
                type="url"
                value={settings.social_youtube || ""}
                onChange={(e) => updateSetting("social_youtube", e.target.value)}
                disabled={!isAdmin}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                placeholder="https://youtube.com/..."
              />
            </div>
          </div>
        </div>

        {/* SEO Settings */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <SearchIcon size={24} className="text-blue-600" />
            إعدادات SEO
          </h2>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  عنوان SEO (عربي)
                </label>
                <input
                  type="text"
                  value={settings.seo_title_ar || ""}
                  onChange={(e) => updateSetting("seo_title_ar", e.target.value)}
                  disabled={!isAdmin}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                  placeholder="سوف كور سيستمز - حلول تقنية متكاملة"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  عنوان SEO (إنجليزي)
                </label>
                <input
                  type="text"
                  value={settings.seo_title_en || ""}
                  onChange={(e) => updateSetting("seo_title_en", e.target.value)}
                  disabled={!isAdmin}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                  placeholder="SOFCore Systems - Complete Technical Solutions"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  وصف SEO (عربي)
                </label>
                <textarea
                  value={settings.seo_description_ar || ""}
                  onChange={(e) => updateSetting("seo_description_ar", e.target.value)}
                  disabled={!isAdmin}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                  placeholder="نقدم حلول تقنية متكاملة..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  وصف SEO (إنجليزي)
                </label>
                <textarea
                  value={settings.seo_description_en || ""}
                  onChange={(e) => updateSetting("seo_description_en", e.target.value)}
                  disabled={!isAdmin}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                  placeholder="We provide complete technical solutions..."
                />
              </div>
            </div>
          </div>
        </div>

        {/* Language Settings */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            إعدادات اللغة
          </h2>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  اللغة الافتراضية
                </label>
                <select
                  value={settings.default_language || "ar"}
                  onChange={(e) => updateSetting("default_language", e.target.value)}
                  disabled={!isAdmin}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                >
                  <option value="ar">العربية</option>
                  <option value="en">English</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  دعم RTL
                </label>
                <select
                  value={settings.rtl_enabled || "true"}
                  onChange={(e) => updateSetting("rtl_enabled", e.target.value)}
                  disabled={!isAdmin}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                >
                  <option value="true">مفعل</option>
                  <option value="false">معطل</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Save Button (Bottom) */}
        {isAdmin && (
          <div className="flex justify-end">
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSaving ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>جاري الحفظ...</span>
                </>
              ) : (
                <>
                  <Save size={18} />
                  <span>حفظ جميع التغييرات</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}