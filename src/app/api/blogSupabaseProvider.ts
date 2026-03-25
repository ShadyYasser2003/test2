// Supabase Provider for Blog System
import { supabase } from '../../lib/supabase.ts';
import { BlogCategory, BlogPost } from './blogApi.ts';

// Transform Supabase row to BlogCategory
const mapToCategory = (row: any): BlogCategory => ({
  id: row.id,
  nameAr: row.name_ar,
  nameEn: row.name_en,
  slug: row.slug,
  sortOrder: row.sort_order,
  isActive: row.is_active,
  createdAt: row.created_at,
  updatedAt: row.updated_at || row.created_at,
});

// Transform Supabase row to BlogPost
const mapToPost = (row: any): BlogPost => ({
  id: row.id,
  categoryId: row.category_id,
  titleAr: row.title_ar,
  titleEn: row.title_en,
  slug: row.slug,
  excerptAr: row.excerpt_ar,
  excerptEn: row.excerpt_en,
  contentAr: row.content_ar,
  contentEn: row.content_en,
  coverImageUrl: row.cover_image_url,
  tags: row.tags || [],
  authorNameAr: row.author_name_ar,
  authorNameEn: row.author_name_en,
  authorTitleAr: row.author_title_ar,
  authorTitleEn: row.author_title_en,
  authorAvatarUrl: row.author_avatar_url,
  publishedAt: row.published_at,
  readingTime: row.reading_time,
  status: row.status,
  seoTitleAr: row.seo_title_ar,
  seoTitleEn: row.seo_title_en,
  seoDescriptionAr: row.seo_description_ar,
  seoDescriptionEn: row.seo_description_en,
  createdAt: row.created_at,
  updatedAt: row.updated_at || row.created_at,
});

// Blog Categories Supabase Provider
export const blogCategoriesSupabase = {
  getAll: async (): Promise<BlogCategory[]> => {
    const { data, error } = await supabase
      .from('blog_categories')
      .select('*')
      .order('sort_order', { ascending: true });

    if (error) throw error;
    return (data || []).map(mapToCategory);
  },

  getById: async (id: string): Promise<BlogCategory> => {
    const { data, error } = await supabase
      .from('blog_categories')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return mapToCategory(data);
  },

  create: async (category: Partial<BlogCategory>): Promise<BlogCategory> => {
    const { data, error } = await supabase
      .from('blog_categories')
      .insert({
        name_ar: category.nameAr,
        name_en: category.nameEn,
        slug: category.slug,
        sort_order: category.sortOrder,
        is_active: category.isActive ?? true,
      })
      .select()
      .single();

    if (error) throw error;
    return mapToCategory(data);
  },

  update: async (id: string, category: Partial<BlogCategory>): Promise<BlogCategory> => {
    const { data, error } = await supabase
      .from('blog_categories')
      .update({
        name_ar: category.nameAr,
        name_en: category.nameEn,
        slug: category.slug,
        sort_order: category.sortOrder,
        is_active: category.isActive,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return mapToCategory(data);
  },

  delete: async (id: string): Promise<void> => {
    // Check if category has posts
    const { data: posts } = await supabase
      .from('blog_posts')
      .select('id')
      .eq('category_id', id)
      .limit(1);

    if (posts && posts.length > 0) {
      throw new Error('لا يمكن حذف هذه الفئة لأنها مرتبطة بمقالات موجودة');
    }

    const { error } = await supabase
      .from('blog_categories')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },
};

// Blog Posts Supabase Provider
export const blogPostsSupabase = {
  getAll: async (filters?: { categoryId?: string; status?: string; search?: string }): Promise<BlogPost[]> => {
    let query = supabase.from('blog_posts').select('*');

    // Apply filters
    if (filters?.categoryId) {
      query = query.eq('category_id', filters.categoryId);
    }
    if (filters?.status) {
      query = query.eq('status', filters.status);
    }
    if (filters?.search) {
      query = query.or(`title_ar.ilike.%${filters.search}%,title_en.ilike.%${filters.search}%,excerpt_ar.ilike.%${filters.search}%,excerpt_en.ilike.%${filters.search}%`);
    }

    // Order by published date descending
    query = query.order('published_at', { ascending: false });

    const { data, error } = await query;

    if (error) throw error;
    return (data || []).map(mapToPost);
  },

  getById: async (id: string): Promise<BlogPost> => {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return mapToPost(data);
  },

  getBySlug: async (slug: string): Promise<BlogPost> => {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('slug', slug)
      .single();

    if (error) throw error;
    return mapToPost(data);
  },

  create: async (post: Partial<BlogPost>): Promise<BlogPost> => {
    const { data, error } = await supabase
      .from('blog_posts')
      .insert({
        category_id: post.categoryId,
        title_ar: post.titleAr,
        title_en: post.titleEn,
        slug: post.slug,
        excerpt_ar: post.excerptAr,
        excerpt_en: post.excerptEn,
        content_ar: post.contentAr,
        content_en: post.contentEn,
        cover_image_url: post.coverImageUrl,
        tags: post.tags,
        author_name_ar: post.authorNameAr,
        author_name_en: post.authorNameEn,
        author_title_ar: post.authorTitleAr,
        author_title_en: post.authorTitleEn,
        author_avatar_url: post.authorAvatarUrl,
        published_at: post.publishedAt,
        reading_time: post.readingTime,
        status: post.status || 'draft',
        seo_title_ar: post.seoTitleAr,
        seo_title_en: post.seoTitleEn,
        seo_description_ar: post.seoDescriptionAr,
        seo_description_en: post.seoDescriptionEn,
      })
      .select()
      .single();

    if (error) throw error;
    return mapToPost(data);
  },

  update: async (id: string, post: Partial<BlogPost>): Promise<BlogPost> => {
    const updateData: any = {
      updated_at: new Date().toISOString(),
    };

    // Only update fields that are provided
    if (post.categoryId !== undefined) updateData.category_id = post.categoryId;
    if (post.titleAr !== undefined) updateData.title_ar = post.titleAr;
    if (post.titleEn !== undefined) updateData.title_en = post.titleEn;
    if (post.slug !== undefined) updateData.slug = post.slug;
    if (post.excerptAr !== undefined) updateData.excerpt_ar = post.excerptAr;
    if (post.excerptEn !== undefined) updateData.excerpt_en = post.excerptEn;
    if (post.contentAr !== undefined) updateData.content_ar = post.contentAr;
    if (post.contentEn !== undefined) updateData.content_en = post.contentEn;
    if (post.coverImageUrl !== undefined) updateData.cover_image_url = post.coverImageUrl;
    if (post.tags !== undefined) updateData.tags = post.tags;
    if (post.authorNameAr !== undefined) updateData.author_name_ar = post.authorNameAr;
    if (post.authorNameEn !== undefined) updateData.author_name_en = post.authorNameEn;
    if (post.authorTitleAr !== undefined) updateData.author_title_ar = post.authorTitleAr;
    if (post.authorTitleEn !== undefined) updateData.author_title_en = post.authorTitleEn;
    if (post.authorAvatarUrl !== undefined) updateData.author_avatar_url = post.authorAvatarUrl;
    if (post.publishedAt !== undefined) updateData.published_at = post.publishedAt;
    if (post.readingTime !== undefined) updateData.reading_time = post.readingTime;
    if (post.status !== undefined) updateData.status = post.status;
    if (post.seoTitleAr !== undefined) updateData.seo_title_ar = post.seoTitleAr;
    if (post.seoTitleEn !== undefined) updateData.seo_title_en = post.seoTitleEn;
    if (post.seoDescriptionAr !== undefined) updateData.seo_description_ar = post.seoDescriptionAr;
    if (post.seoDescriptionEn !== undefined) updateData.seo_description_en = post.seoDescriptionEn;

    const { data, error } = await supabase
      .from('blog_posts')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return mapToPost(data);
  },

  delete: async (id: string): Promise<void> => {
    const { error } = await supabase
      .from('blog_posts')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },
};