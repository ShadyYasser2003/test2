// Image Upload API - 100% Supabase Storage Integration
import { supabase } from '../../lib/supabase';

const BUCKET_NAME = 'blog-images';

/**
 * Upload image to Supabase Storage
 * @param file - Image file to upload
 * @param folder - Optional folder inside bucket (e.g., 'covers', 'avatars')
 * @returns Public URL of uploaded image
 */
export const uploadImage = async (
  file: File,
  folder: string = 'uploads'
): Promise<string> => {
  try {
    // Validate file type
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
    if (!validTypes.includes(file.type)) {
      throw new Error('نوع الملف غير مدعوم. يرجى رفع صورة بصيغة JPG, PNG, WEBP, أو GIF');
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      throw new Error('حجم الصورة كبير جداً. الحد الأقصى 5 ميجابايت');
    }

    // Generate unique filename
    const fileExt = file.name.split('.').pop();
    const timestamp = Date.now();
    const randomString = Math.random().toString(36).substring(2, 9);
    const fileName = `${timestamp}-${randomString}.${fileExt}`;
    const filePath = `${folder}/${fileName}`;

    console.log(`📤 Uploading image to Supabase Storage: ${filePath}`);

    // Upload to Supabase Storage
    const { data, error: uploadError } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (uploadError) {
      console.error('❌ Upload error:', uploadError);
      
      // Provide specific error messages
      if (uploadError.message.includes('Bucket not found')) {
        throw new Error(
          'خطأ في الإعداد: لم يتم العثور على مساحة التخزين "blog-images" في Supabase. ' +
          'الرجاء إنشاء bucket باسم "blog-images" في لوحة تحكم Supabase Storage'
        );
      }
      
      if (uploadError.message.includes('exceeded')) {
        throw new Error('تم تجاوز حد التخزين المسموح. الرجاء الاتصال بالمسؤول');
      }
      
      if (uploadError.message.includes('permission') || uploadError.message.includes('policy')) {
        throw new Error(
          'خطأ في الصلاحيات: لا توجد صلاحية للرفع. ' +
          'الرجاء التأكد من إعداد Storage Policies في Supabase Dashboard'
        );
      }
      
      throw new Error(uploadError.message || 'فشل رفع الصورة');
    }

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from(BUCKET_NAME)
      .getPublicUrl(filePath);

    console.log(`✅ Image uploaded successfully: ${publicUrl}`);
    return publicUrl;
    
  } catch (error: any) {
    console.error('❌ Upload error:', error);
    throw error;
  }
};

/**
 * Delete image from Supabase Storage
 * @param imageUrl - Full URL of the image
 */
export const deleteImage = async (imageUrl: string): Promise<void> => {
  try {
    // Only delete if it's a Supabase Storage URL
    if (!isSupabaseStorageUrl(imageUrl)) {
      console.log('ℹ️ Skipping deletion - not a Supabase Storage URL');
      return;
    }

    // Extract file path from URL
    const urlParts = imageUrl.split(`/storage/v1/object/public/${BUCKET_NAME}/`);
    if (urlParts.length < 2) {
      console.warn('⚠️ Invalid image URL for deletion');
      return;
    }

    const filePath = urlParts[1];
    console.log(`🗑️ Deleting image from Supabase Storage: ${filePath}`);

    const { error } = await supabase.storage
      .from(BUCKET_NAME)
      .remove([filePath]);

    if (error) {
      console.error('❌ Error deleting image:', error);
      // Don't throw error - deletion is not critical
    } else {
      console.log(`✅ Image deleted successfully`);
    }
  } catch (error) {
    console.error('❌ Error deleting image:', error);
    // Silently fail - image deletion is not critical
  }
};

/**
 * Validate if URL is from Supabase Storage
 */
export const isSupabaseStorageUrl = (url: string): boolean => {
  return url.includes('.supabase.co/storage/v1/object/public/');
};

/**
 * Upload multiple images
 * @param files - Array of image files
 * @param folder - Folder inside bucket
 * @returns Array of public URLs
 */
export const uploadMultipleImages = async (
  files: File[],
  folder: string = 'uploads'
): Promise<string[]> => {
  const uploadPromises = files.map(file => uploadImage(file, folder));
  return await Promise.all(uploadPromises);
};

/**
 * Get storage bucket info (for admin dashboard)
 */
export const getBucketInfo = async () => {
  try {
    const { data, error } = await supabase.storage.getBucket(BUCKET_NAME);
    
    if (error) {
      return {
        exists: false,
        error: error.message
      };
    }
    
    return {
      exists: true,
      bucket: data,
      error: null
    };
  } catch (error: any) {
    return {
      exists: false,
      error: error.message
    };
  }
};

/**
 * List all images in a folder (for admin gallery)
 */
export const listImages = async (folder: string = 'uploads', limit: number = 100) => {
  try {
    const { data, error } = await supabase.storage
      .from(BUCKET_NAME)
      .list(folder, {
        limit,
        offset: 0,
        sortBy: { column: 'created_at', order: 'desc' }
      });

    if (error) throw error;

    // Convert to full URLs
    const images = (data || []).map(file => {
      const { data: { publicUrl } } = supabase.storage
        .from(BUCKET_NAME)
        .getPublicUrl(`${folder}/${file.name}`);
      
      return {
        name: file.name,
        url: publicUrl,
        createdAt: file.created_at,
        size: file.metadata?.size || 0
      };
    });

    return images;
  } catch (error: any) {
    console.error('❌ Error listing images:', error);
    throw new Error(error.message || 'فشل في جلب قائمة الصور');
  }
};
