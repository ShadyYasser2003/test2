// Blog API - 100% Supabase Integration (No localStorage)
import { 
  blogCategoriesSupabase, 
  blogPostsSupabase 
} from './blogSupabaseProvider.ts';

export interface BlogCategory {
  id: string;
  nameAr: string;
  nameEn: string;
  slug: string;
  sortOrder: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface BlogPost {
  id: string;
  categoryId: string;
  titleAr: string;
  titleEn: string;
  slug: string;
  excerptAr: string;
  excerptEn: string;
  contentAr: string;
  contentEn: string;
  coverImageUrl: string;
  tags: string[];
  authorNameAr: string;
  authorNameEn: string;
  authorTitleAr?: string;
  authorTitleEn?: string;
  authorAvatarUrl?: string;
  publishedAt: string;
  readingTime?: number;
  status: 'draft' | 'published';
  seoTitleAr?: string;
  seoTitleEn?: string;
  seoDescriptionAr?: string;
  seoDescriptionEn?: string;
  createdAt: string;
  updatedAt: string;
}

// Blog Categories API - Direct Supabase calls
export const blogCategoriesApi = {
  getAll: async (): Promise<BlogCategory[]> => {
    try {
      return await blogCategoriesSupabase.getAll();
    } catch (error: any) {
      console.error('❌ Failed to fetch blog categories:', error);
      throw new Error(error.message || 'فشل في جلب فئات المدونة من قاعدة البيانات');
    }
  },

  getById: async (id: string): Promise<BlogCategory> => {
    try {
      return await blogCategoriesSupabase.getById(id);
    } catch (error: any) {
      console.error('❌ Failed to fetch blog category:', error);
      throw new Error(error.message || 'فشل في جلب فئة المدونة من قاعدة البيانات');
    }
  },

  create: async (data: Partial<BlogCategory>): Promise<BlogCategory> => {
    try {
      // Validate required fields
      if (!data.nameAr || !data.nameEn || !data.slug) {
        throw new Error('الرجاء إدخال جميع الحقول المطلوبة (الاسم بالعربية، الاسم بالإنجليزية، الرابط)');
      }
      
      return await blogCategoriesSupabase.create(data);
    } catch (error: any) {
      console.error('❌ Failed to create blog category:', error);
      
      // Handle duplicate slug error
      if (error.message?.includes('duplicate') || error.code === '23505') {
        throw new Error('الرابط (Slug) مستخدم بالفعل. الرجاء اختيار رابط آخر');
      }
      
      throw new Error(error.message || 'فشل في إنشاء فئة المدونة');
    }
  },

  update: async (id: string, data: Partial<BlogCategory>): Promise<BlogCategory> => {
    try {
      return await blogCategoriesSupabase.update(id, data);
    } catch (error: any) {
      console.error('❌ Failed to update blog category:', error);
      
      // Handle duplicate slug error
      if (error.message?.includes('duplicate') || error.code === '23505') {
        throw new Error('الرابط (Slug) مستخدم بالفعل. الرجاء اختيار رابط آخر');
      }
      
      throw new Error(error.message || 'فشل في تحديث فئة المدونة');
    }
  },

  delete: async (id: string): Promise<void> => {
    try {
      return await blogCategoriesSupabase.delete(id);
    } catch (error: any) {
      console.error('❌ Failed to delete blog category:', error);
      throw new Error(error.message || 'فشل في حذف فئة المدونة');
    }
  }
};

// Blog Posts API - Direct Supabase calls
export const blogPostsApi = {
  getAll: async (filters?: { categoryId?: string; status?: string; search?: string }): Promise<BlogPost[]> => {
    try {
      return await blogPostsSupabase.getAll(filters);
    } catch (error: any) {
      console.error('❌ Failed to fetch blog posts:', error);
      throw new Error(error.message || 'فشل في جلب مقالات المدونة من قاعدة البيانات');
    }
  },

  getById: async (id: string): Promise<BlogPost> => {
    try {
      return await blogPostsSupabase.getById(id);
    } catch (error: any) {
      console.error('❌ Failed to fetch blog post:', error);
      throw new Error(error.message || 'فشل في جلب مقال المدونة من قاعدة البيانات');
    }
  },

  getBySlug: async (slug: string): Promise<BlogPost> => {
    try {
      return await blogPostsSupabase.getBySlug(slug);
    } catch (error: any) {
      console.error('❌ Failed to fetch blog post by slug:', error);
      
      // Handle not found
      if (error.message?.includes('No rows') || error.code === 'PGRST116') {
        throw new Error('المقال غير موجود');
      }
      
      throw new Error(error.message || 'فشل في جلب مقال المدونة');
    }
  },

  create: async (data: Partial<BlogPost>): Promise<BlogPost> => {
    try {
      // Validate required fields
      if (!data.titleAr || !data.titleEn || !data.slug || !data.contentAr || !data.contentEn) {
        throw new Error('الرجاء إدخال جميع الحقول المطلوبة');
      }

      // Auto-generate published date if status is published and no date set
      if (data.status === 'published' && !data.publishedAt) {
        data.publishedAt = new Date().toISOString();
      }

      // Calculate reading time if not provided
      if (!data.readingTime && data.contentAr) {
        const words = data.contentAr.split(/\s+/).length;
        data.readingTime = Math.ceil(words / 200); // Assume 200 words per minute
      }
      
      return await blogPostsSupabase.create(data);
    } catch (error: any) {
      console.error('❌ Failed to create blog post:', error);
      
      // Handle duplicate slug error
      if (error.message?.includes('duplicate') || error.code === '23505') {
        throw new Error('الرابط (Slug) مستخدم بالفعل. الرجاء اختيار رابط آخر');
      }
      
      throw new Error(error.message || 'فشل في إنشاء مقال المدونة');
    }
  },

  update: async (id: string, data: Partial<BlogPost>): Promise<BlogPost> => {
    try {
      // Auto-generate published date if changing to published and no date set
      if (data.status === 'published' && !data.publishedAt) {
        data.publishedAt = new Date().toISOString();
      }

      // Recalculate reading time if content changed
      if (data.contentAr && !data.readingTime) {
        const words = data.contentAr.split(/\s+/).length;
        data.readingTime = Math.ceil(words / 200);
      }
      
      return await blogPostsSupabase.update(id, data);
    } catch (error: any) {
      console.error('❌ Failed to update blog post:', error);
      
      // Handle duplicate slug error
      if (error.message?.includes('duplicate') || error.code === '23505') {
        throw new Error('الرابط (Slug) مستخدم بالفعل. الرجاء اختيار رابط آخر');
      }
      
      throw new Error(error.message || 'فشل في تحديث مقال المدونة');
    }
  },

  delete: async (id: string): Promise<void> => {
    try {
      return await blogPostsSupabase.delete(id);
    } catch (error: any) {
      console.error('❌ Failed to delete blog post:', error);
      throw new Error(error.message || 'فشل في حذف مقال المدونة');
    }
  }
};
