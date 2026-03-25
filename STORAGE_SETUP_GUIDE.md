# دليل إعداد Supabase Storage لرفع الصور 📸

## 🎯 نظرة عامة

تم إنشاء نظام رفع صور هجين يدعم:
- ✅ **Supabase Storage** (الأساسي للإنتاج)
- ✅ **Base64 Fallback** (للتجربة بدون Supabase)

---

## 🚀 طريقة الإعداد - طريقتان

### ⭐ الطريقة الأولى: استخدام SQL Editor (الأسهل)

#### الخطوة 1: افتح SQL Editor
1. اذهب إلى [Supabase Dashboard](https://app.supabase.com)
2. اختر مشروعك
3. من القائمة الجانبية اختر **SQL Editor**

#### الخطوة 2: نفذ الكود
انسخ والصق محتوى الملف التالي وشغّله:
```
supabase-storage-setup-improved.sql
```

اضغط **Run** أو `Ctrl+Enter`

✅ **انتهى!** الآن Storage جاهز للاستخدام

---

### ⭐ الطريقة الثانية: من واجهة Storage (UI)

إذا واجهت مشاكل مع SQL، استخدم الواجهة الرسومية:

#### الخطوة 1: إنشاء Bucket
1. من القائمة اختر **Storage**
2. اضغط **New bucket**
3. اسم الـ Bucket: `blog-images`
4. فعّل **Public bucket** ✅
5. اضغط **Create bucket**

#### الخطوة 2: إعداد Policies يدوياً
1. اختر bucket `blog-images`
2. اذهب إلى تبويب **Policies**
3. أنشئ Policies التالية:

##### Policy 1: Public Read (القراءة للجميع)
```
Name: Public can view blog images
Allowed operation: SELECT
Policy definition: (bucket_id = 'blog-images')
```

##### Policy 2: Authenticated Upload (الرفع للمستخدمين المسجلين)
```
Name: Authenticated users can upload
Allowed operation: INSERT
Policy definition: 
bucket_id = 'blog-images' AND auth.role() = 'authenticated'
```

##### Policy 3: Authenticated Update
```
Name: Authenticated users can update
Allowed operation: UPDATE
Policy definition:
bucket_id = 'blog-images' AND auth.role() = 'authenticated'
```

##### Policy 4: Authenticated Delete
```
Name: Authenticated users can delete
Allowed operation: DELETE
Policy definition:
bucket_id = 'blog-images' AND auth.role() = 'authenticated'
```

---

## ✅ التحقق من النجاح

بعد إتمام الإعداد، يمكنك التحقق:

### 1. من SQL Editor
```sql
-- تحقق من إنشاء Bucket
SELECT * FROM storage.buckets WHERE id = 'blog-images';

-- تحقق من Policies
SELECT * FROM pg_policies 
WHERE tablename = 'objects' 
AND schemaname = 'storage';
```

### 2. من واجهة Storage
1. اذهب إلى **Storage** > `blog-images`
2. جرب رفع صورة تجريبية
3. يجب أن تظهر الصورة بنجاح

---

## 🔧 كيف يعمل النظام؟

### هيكل Upload API

```typescript
/src/app/api/uploadApi.ts
```

يحتوي على:

#### 1. `uploadImage(file, folder)`
- يرفع الصورة إلى Supabase Storage
- يولّد اسم ملف فريد تلقائياً
- يتحقق من نوع وحجم الملف
- يعيد رابط الصورة العام (Public URL)

#### 2. `uploadImageWithFallback(file, folder)` ⭐ (الموصى به)
- يحاول رفع إلى Supabase أولاً ✅
- إذا فشل → يحول إلى Base64 تلقائياً 📦
- مثالي للتطوير والإنتاج معاً

#### 3. `deleteImage(imageUrl)`
- حذف صورة من Storage
- يستخرج المسار من الرابط تلقائياً

---

## 📂 هيكل التخزين المقترح

داخل bucket `blog-images`:

```
blog-images/
  ├── covers/          # صور غلاف المقالات
  ├── avatars/         # صور المؤلفين
  ├── uploads/         # رفوعات عامة
  └── thumbnails/      # صور مصغرة (اختياري)
```

مثال استخدام:
```typescript
// رفع صورة غلاف
const coverUrl = await uploadImage(file, 'covers');

// رفع صورة مؤلف
const avatarUrl = await uploadImage(file, 'avatars');
```

---

## 🛡️ الأمان والصلاحيات

### Policies المطبقة:

| العملية | الصلاحية | الشرح |
|---------|----------|--------|
| **قراءة/عرض** | عامة | أي شخص يمكنه رؤية الصور |
| **رفع** | مسجلين فقط | يحتاج تسجيل دخول |
| **تعديل** | مسجلين فقط | يحتاج تسجيل دخول |
| **حذف** | مسجلين فقط | يحتاج تسجيل دخول |

### لتعديل الصلاحيات:

#### السماح للجميع بالرفع (للتجربة فقط - غير آمن):
```sql
CREATE POLICY "Anyone can upload"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'blog-images');
```

⚠️ **تحذير**: لا تستخدم هذا في الإنتاج!

---

## 🔍 استكشاف الأخطاء

### المشكلة 1: خطأ "Bucket not found"
**الحل:**
- تأكد من إنشاء bucket باسم `blog-images` بالضبط
- النظام سيعمل تلقائياً مع Base64 fallback

### المشكلة 2: خطأ "Permission denied"
**الحل:**
- تأكد من تسجيل الدخول كمستخدم مصادق عليه
- تحقق من Policies في Storage > blog-images > Policies

### المشكلة 3: خطأ "must be owner of table objects"
**الحل:**
- ✅ استخدم الملف الجديد `supabase-storage-setup-improved.sql`
- ❌ لا تحاول تنفيذ `ALTER TABLE storage.objects`
- RLS مفعّل تلقائياً في Supabase

### المشكلة 4: الصور لا ترفع
**الحل:**
1. افتح Console في المتصفح
2. ابحث عن رسائل الخطأ
3. تحقق من:
   - حجم الصورة (أقصى حد 5 ميجا)
   - نوع الملف (JPG, PNG, WEBP, GIF)
   - اتصال الإنترنت

---

## 💡 ميزات إضافية

### 1. التحقق من نوع الرابط
```typescript
import { isSupabaseStorageUrl } from './api/uploadApi';

if (isSupabaseStorageUrl(imageUrl)) {
  // يمكن حذفها من Storage
} else {
  // رابط خارجي أو Base64
}
```

### 2. تحويل إلى Base64
```typescript
import { fileToBase64 } from './api/uploadApi';

const base64 = await fileToBase64(file);
// يمكن حفظه في localStorage
```

---

## 📊 حدود Supabase Storage

### الخطة المجانية:
- ✅ 1 GB تخزين
- ✅ 2 GB Bandwidth شهرياً
- ✅ Unlimited API requests

### نصائح للتوفير:
1. **ضغط الصور**: استخدم أدوات ضغط قبل الرفع
2. **WebP Format**: أصغر حجماً من PNG/JPG
3. **حذف الصور القديمة**: نظف الصور غير المستخدمة
4. **CDN Caching**: Supabase يستخدم CDN تلقائياً

---

## 🎨 التكامل مع نظام المدونة

### في Admin Dashboard:

```typescript
// في BlogPostForm.tsx
import { uploadImageWithFallback } from '../../api/uploadApi';

const handleImageUpload = async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  
  try {
    setUploading(true);
    const imageUrl = await uploadImageWithFallback(file, 'covers');
    setFormData({ ...formData, coverImageUrl: imageUrl });
  } catch (error) {
    console.error('Upload failed:', error);
  } finally {
    setUploading(false);
  }
};
```

### الاستخدام في المدونة:
- صور الغلاف → `covers/`
- صور المؤلفين → `avatars/`
- صور داخل المقالات → `content/`

---

## 📈 التوسع المستقبلي

### ميزات مقترحة:
- ✏️ تحرير الصور (Crop, Resize)
- 🖼️ معرض صور
- 📷 رفع متعدد (Multiple upload)
- 🔄 تحويل تلقائي إلى WebP
- 📊 عرض حجم التخزين المستخدم
- 🗑️ سلة محذوفات للصور

---

## ✨ الخلاصة

الآن لديك نظام رفع صور كامل:
1. ✅ **يعمل بدون إعداد** (Base64 fallback)
2. ✅ **جاهز للإنتاج** (مع Supabase)
3. ✅ **آمن** (RLS policies)
4. ✅ **سهل الاستخدام** (API بسيط)

---

**نُفذ بواسطة SOFCore Systems** 🚀
