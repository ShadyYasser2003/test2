import { supabase, Category, Project, CMSPage, Settings, User, AuditLog, Testimonial } from './supabase.ts';
import { 
  fallbackCategories, 
  fallbackProjects, 
  fallbackTestimonials,
  fallbackSettings 
} from './fallbackData.ts';
import { toast } from 'sonner';

// API Response types
interface ApiResponse<T> {
  data: T | null;
  error: string | null;
}

// Track if Supabase is available
let supabaseAvailable = true;
let supabaseChecked = false;

// Helper function to check Supabase connectivity
async function checkSupabaseConnection(): Promise<boolean> {
  if (supabaseChecked) return supabaseAvailable;
  
  try {
    // Simple connectivity check
    const { error } = await supabase.from('categories').select('id').limit(1);
    supabaseAvailable = !error;
    supabaseChecked = true;
    
    if (!supabaseAvailable) {
      console.warn('🔧 Supabase not available, using fallback data');
    }
    return supabaseAvailable;
  } catch (err) {
    console.warn('🔧 Supabase connection failed, using fallback data');
    supabaseAvailable = false;
    supabaseChecked = true;
    return false;
  }
}

// Helper function to handle Supabase errors
function handleError(error: any): string {
  console.error('API Error:', error);
  if (error?.message) return error.message;
  if (typeof error === 'string') return error;
  return 'حدث خطأ غير متوقع';
}

// Categories API
export const categoriesApi = {
  async getAll(): Promise<ApiResponse<Category[]>> {
    try {
      const isConnected = await checkSupabaseConnection();
      if (!isConnected) return { data: fallbackCategories, error: null };

      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('order_index', { ascending: true });

      if (error) throw error;
      return { data: data || [], error: null };
    } catch (error) {
      return { data: null, error: handleError(error) };
    }
  },

  async getById(id: string): Promise<ApiResponse<Category>> {
    try {
      const isConnected = await checkSupabaseConnection();
      if (!isConnected) return { data: null, error: 'Supabase not available' };

      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error: handleError(error) };
    }
  },

  async getBySlug(slug: string): Promise<ApiResponse<Category>> {
    try {
      const isConnected = await checkSupabaseConnection();
      if (!isConnected) return { data: null, error: 'Supabase not available' };

      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .eq('slug', slug)
        .single();

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error: handleError(error) };
    }
  },

  async create(category: Omit<Category, 'id' | 'created_at' | 'updated_at'>): Promise<ApiResponse<Category>> {
    try {
      const isConnected = await checkSupabaseConnection();
      if (!isConnected) return { data: null, error: 'Supabase not available' };

      const { data, error } = await supabase
        .from('categories')
        .insert([category])
        .select()
        .single();

      if (error) throw error;
      toast.success('تم إضافة التصنيف بنجاح');
      return { data, error: null };
    } catch (error) {
      const errorMsg = handleError(error);
      toast.error(errorMsg);
      return { data: null, error: errorMsg };
    }
  },

  async update(id: string, updates: Partial<Category>): Promise<ApiResponse<Category>> {
    try {
      const isConnected = await checkSupabaseConnection();
      if (!isConnected) return { data: null, error: 'Supabase not available' };

      const { data, error } = await supabase
        .from('categories')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      toast.success('تم تحديث التصنيف بنجاح');
      return { data, error: null };
    } catch (error) {
      const errorMsg = handleError(error);
      toast.error(errorMsg);
      return { data: null, error: errorMsg };
    }
  },

  async delete(id: string): Promise<ApiResponse<boolean>> {
    try {
      const isConnected = await checkSupabaseConnection();
      if (!isConnected) return { data: null, error: 'Supabase not available' };

      const { error } = await supabase
        .from('categories')
        .delete()
        .eq('id', id);

      if (error) throw error;
      toast.success('تم حذف التصنيف بنجاح');
      return { data: true, error: null };
    } catch (error) {
      const errorMsg = handleError(error);
      toast.error(errorMsg);
      return { data: null, error: errorMsg };
    }
  }
};

// Projects API
export const projectsApi = {
  async getAll(filters?: { category_id?: string; status?: string }): Promise<ApiResponse<Project[]>> {
    try {
      const isConnected = await checkSupabaseConnection();
      if (!isConnected) return { data: fallbackProjects, error: null };

      let query = supabase.from('projects').select('*');

      if (filters?.category_id) {
        query = query.eq('category_id', filters.category_id);
      }
      if (filters?.status) {
        query = query.eq('status', filters.status);
      }

      const { data, error } = await query.order('order_index', { ascending: true });

      if (error) throw error;
      return { data: data || [], error: null };
    } catch (error) {
      return { data: null, error: handleError(error) };
    }
  },

  async getById(id: string): Promise<ApiResponse<Project>> {
    try {
      const isConnected = await checkSupabaseConnection();
      if (!isConnected) return { data: null, error: 'Supabase not available' };

      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error: handleError(error) };
    }
  },

  async create(project: Omit<Project, 'id' | 'created_at' | 'updated_at'>): Promise<ApiResponse<Project>> {
    try {
      const isConnected = await checkSupabaseConnection();
      if (!isConnected) return { data: null, error: 'Supabase not available' };

      const { data, error } = await supabase
        .from('projects')
        .insert([project])
        .select()
        .single();

      if (error) throw error;
      toast.success('تم إضافة المشروع بنجاح');
      return { data, error: null };
    } catch (error) {
      const errorMsg = handleError(error);
      toast.error(errorMsg);
      return { data: null, error: errorMsg };
    }
  },

  async update(id: string, updates: Partial<Project>): Promise<ApiResponse<Project>> {
    try {
      const isConnected = await checkSupabaseConnection();
      if (!isConnected) return { data: null, error: 'Supabase not available' };

      const { data, error } = await supabase
        .from('projects')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      toast.success('تم تحديث المشروع بنجاح');
      return { data, error: null };
    } catch (error) {
      const errorMsg = handleError(error);
      toast.error(errorMsg);
      return { data: null, error: errorMsg };
    }
  },

  async delete(id: string): Promise<ApiResponse<boolean>> {
    try {
      const isConnected = await checkSupabaseConnection();
      if (!isConnected) return { data: null, error: 'Supabase not available' };

      const { error } = await supabase
        .from('projects')
        .delete()
        .eq('id', id);

      if (error) throw error;
      toast.success('تم حذف المشروع بنجاح');
      return { data: true, error: null };
    } catch (error) {
      const errorMsg = handleError(error);
      toast.error(errorMsg);
      return { data: null, error: errorMsg };
    }
  }
};

// Pages API
export const pagesApi = {
  async getAll(): Promise<ApiResponse<CMSPage[]>> {
    try {
      const isConnected = await checkSupabaseConnection();
      if (!isConnected) return { data: [], error: 'Supabase not available' };

      const { data, error } = await supabase
        .from('cms_pages')
        .select('*')
        .order('page_key', { ascending: true });

      if (error) throw error;
      return { data: data || [], error: null };
    } catch (error) {
      return { data: null, error: handleError(error) };
    }
  },

  async getByKey(pageKey: string): Promise<ApiResponse<CMSPage>> {
    try {
      const isConnected = await checkSupabaseConnection();
      if (!isConnected) return { data: null, error: 'Supabase not available' };

      const { data, error } = await supabase
        .from('cms_pages')
        .select('*')
        .eq('page_key', pageKey)
        .single();

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error: handleError(error) };
    }
  },

  async update(pageKey: string, updates: Partial<CMSPage>): Promise<ApiResponse<CMSPage>> {
    try {
      const isConnected = await checkSupabaseConnection();
      if (!isConnected) return { data: null, error: 'Supabase not available' };

      const { data, error } = await supabase
        .from('cms_pages')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('page_key', pageKey)
        .select()
        .single();

      if (error) throw error;
      toast.success('تم تحديث الصفحة بنجاح');
      return { data, error: null };
    } catch (error) {
      const errorMsg = handleError(error);
      toast.error(errorMsg);
      return { data: null, error: errorMsg };
    }
  }
};

// Settings API
export const settingsApi = {
  async getAll(): Promise<ApiResponse<Settings[]>> {
    try {
      const isConnected = await checkSupabaseConnection();
      if (!isConnected) {
        // Convert fallbackSettings object to array format
        const settingsArray = Object.entries(fallbackSettings).map(([key, value]) => ({
          key,
          value,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })) as Settings[];
        return { data: settingsArray, error: null };
      }

      const { data, error } = await supabase
        .from('cms_settings')
        .select('*')
        .order('key', { ascending: true });

      if (error) throw error;
      return { data: data || [], error: null };
    } catch (error) {
      return { data: null, error: handleError(error) };
    }
  },

  async update(key: string, value: string): Promise<ApiResponse<Settings>> {
    try {
      const isConnected = await checkSupabaseConnection();
      if (!isConnected) return { data: null, error: 'Supabase not available' };

      const { data, error } = await supabase
        .from('cms_settings')
        .update({ value, updated_at: new Date().toISOString() })
        .eq('key', key)
        .select()
        .single();

      if (error) throw error;
      toast.success('تم تحديث الإعدادات بنجاح');
      return { data, error: null };
    } catch (error) {
      const errorMsg = handleError(error);
      toast.error(errorMsg);
      return { data: null, error: errorMsg };
    }
  },

  async bulkUpdate(settings: Record<string, string>): Promise<ApiResponse<boolean>> {
    try {
      const isConnected = await checkSupabaseConnection();
      if (!isConnected) return { data: null, error: 'Supabase not available' };

      const updates = Object.entries(settings).map(([key, value]) => ({
        key,
        value,
        updated_at: new Date().toISOString()
      }));

      const { error } = await supabase
        .from('cms_settings')
        .upsert(updates);

      if (error) throw error;
      toast.success('تم تحديث الإعدادات بنجاح');
      return { data: true, error: null };
    } catch (error) {
      const errorMsg = handleError(error);
      toast.error(errorMsg);
      return { data: null, error: errorMsg };
    }
  }
};

// Users API
export const usersApi = {
  async getAll(): Promise<ApiResponse<User[]>> {
    try {
      const isConnected = await checkSupabaseConnection();
      if (!isConnected) return { data: [], error: 'Supabase not available' };

      const { data, error } = await supabase
        .from('cms_users')
        .select('id, email, name, role, is_active, created_at, updated_at')
        .order('created_at', { ascending: false });

      if (error) throw error;
      return { data: data || [], error: null };
    } catch (error) {
      return { data: null, error: handleError(error) };
    }
  },

  async create(userData: { email: string; password: string; name: string; role: string; is_active: boolean }): Promise<ApiResponse<User>> {
    try {
      const isConnected = await checkSupabaseConnection();
      if (!isConnected) return { data: null, error: 'Supabase not available' };

      // Validate role
      const validRoles = ['super_admin', 'admin', 'editor', 'viewer'];
      if (!validRoles.includes(userData.role)) {
        throw new Error('الدور المحدد غير صالح');
      }

      // Check if email already exists
      const { data: existingUser } = await supabase
        .from('cms_users')
        .select('id, email')
        .eq('email', userData.email)
        .maybeSingle();

      if (existingUser) {
        throw new Error('هذا البريد الإلكتروني مسجل مسبقاً');
      }

      // Import bcrypt dynamically to avoid build issues
      const bcrypt = await import('bcryptjs');
      
      // Generate UUID for the new user
      const userId = crypto.randomUUID();
      
      // Hash the password (this will be stored in cms_users for local auth)
      const hashedPassword = await bcrypt.hash(userData.password, 10);

      // Insert directly into cms_users with hashed password
      const { data, error } = await supabase
        .from('cms_users')
        .insert([{
          id: userId,
          email: userData.email,
          name: userData.name,
          role: userData.role,
          is_active: userData.is_active,
          password_hash: hashedPassword
        }])
        .select('id, email, name, role, is_active, created_at, updated_at')
        .single();

      if (error) {
        console.error('Insert error:', error);
        // Check for duplicate email (PostgreSQL unique constraint)
        if (error.code === '23505') {
          throw new Error('هذا البريد الإلكتروني مسجل مسبقاً');
        }
        // Check for role constraint violation
        if (error.code === '23514') {
          throw new Error('الدور المحدد غير صالح. تأكد من تشغيل السكربت SQL المحدث');
        }
        throw error;
      }

      toast.success('تم إضافة المستخدم بنجاح');
      return { data, error: null };
    } catch (error) {
      const errorMsg = handleError(error);
      toast.error(errorMsg);
      return { data: null, error: errorMsg };
    }
  },

  async update(id: string, updates: Partial<User>): Promise<ApiResponse<User>> {
    try {
      const isConnected = await checkSupabaseConnection();
      if (!isConnected) return { data: null, error: 'Supabase not available' };

      const { data, error } = await supabase
        .from('cms_users')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select('id, email, name, role, is_active, created_at, updated_at')
        .single();

      if (error) throw error;
      toast.success('تم تحديث المستخدم بنجاح');
      return { data, error: null };
    } catch (error) {
      const errorMsg = handleError(error);
      toast.error(errorMsg);
      return { data: null, error: errorMsg };
    }
  },

  async updatePassword(userId: string, newPassword: string): Promise<ApiResponse<boolean>> {
    try {
      const isConnected = await checkSupabaseConnection();
      if (!isConnected) return { data: null, error: 'Supabase not available' };

      // Import bcrypt dynamically
      const bcrypt = await import('bcryptjs');
      
      // Hash the new password
      const hashedPassword = await bcrypt.hash(newPassword, 10);

      const { error } = await supabase
        .from('cms_users')
        .update({ 
          password_hash: hashedPassword,
          updated_at: new Date().toISOString() 
        })
        .eq('id', userId);

      if (error) throw error;
      toast.success('تم تحديث كلمة المرور بنجاح');
      return { data: true, error: null };
    } catch (error) {
      const errorMsg = handleError(error);
      toast.error(errorMsg);
      return { data: null, error: errorMsg };
    }
  },

  async delete(id: string): Promise<ApiResponse<boolean>> {
    try {
      const isConnected = await checkSupabaseConnection();
      if (!isConnected) return { data: null, error: 'Supabase not available' };

      // Delete from cms_users table
      const { error: dbError } = await supabase
        .from('cms_users')
        .delete()
        .eq('id', id);

      if (dbError) throw dbError;

      toast.success('تم حذف المستخدم بنجاح');
      return { data: true, error: null };
    } catch (error) {
      const errorMsg = handleError(error);
      toast.error(errorMsg);
      return { data: null, error: errorMsg };
    }
  }
};

// Dashboard Stats API
export const statsApi = {
  async getDashboardStats() {
    try {
      const isConnected = await checkSupabaseConnection();
      if (!isConnected) return { data: { categories: 0, projects: 0, pages: 0, users: 0 }, error: null };

      const [categories, projects, pages, users] = await Promise.all([
        supabase.from('categories').select('id', { count: 'exact', head: true }),
        supabase.from('projects').select('id', { count: 'exact', head: true }),
        supabase.from('cms_pages').select('id', { count: 'exact', head: true }),
        supabase.from('cms_users').select('id', { count: 'exact', head: true })
      ]);

      return {
        data: {
          categories: categories.count || 0,
          projects: projects.count || 0,
          pages: pages.count || 0,
          users: users.count || 0
        },
        error: null
      };
    } catch (error) {
      return {
        data: { categories: 0, projects: 0, pages: 0, users: 0 },
        error: handleError(error)
      };
    }
  },

  async getRecentActivity(): Promise<ApiResponse<AuditLog[]>> {
    try {
      const isConnected = await checkSupabaseConnection();
      if (!isConnected) return { data: [], error: 'Supabase not available' };

      const { data, error } = await supabase
        .from('audit_logs')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10);

      if (error) throw error;
      return { data: data || [], error: null };
    } catch (error) {
      return { data: null, error: handleError(error) };
    }
  }
};

// File Upload API
export const uploadApi = {
  async uploadImage(file: File, bucket: string = 'images'): Promise<ApiResponse<string>> {
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = `${bucket}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('cms-assets')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('cms-assets')
        .getPublicUrl(filePath);

      return { data: publicUrl, error: null };
    } catch (error) {
      const errorMsg = handleError(error);
      toast.error('فشل رفع الصورة');
      return { data: null, error: errorMsg };
    }
  }
};

// Testimonials API
export const testimonialsApi = {
  async getAll(): Promise<ApiResponse<Testimonial[]>> {
    try {
      const isConnected = await checkSupabaseConnection();
      if (!isConnected) return { data: fallbackTestimonials, error: null };

      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .eq('is_active', true)
        .order('order_index', { ascending: true });

      if (error) {
        // If table doesn't exist, return empty array instead of error
        if (error.code === 'PGRST205' || error.code === '42P01') {
          console.log('Testimonials table not found, using fallback data');
          return { data: [], error: null };
        }
        throw error;
      }
      return { data: data || [], error: null };
    } catch (error: any) {
      // Handle table not found error gracefully
      if (error?.code === 'PGRST205' || error?.code === '42P01') {
        console.log('Testimonials table not found, using fallback data');
        return { data: [], error: null };
      }
      return { data: null, error: handleError(error) };
    }
  },

  async getAllAdmin(): Promise<ApiResponse<Testimonial[]>> {
    try {
      const isConnected = await checkSupabaseConnection();
      if (!isConnected) return { data: [], error: 'Supabase not available' };

      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .order('order_index', { ascending: true });

      if (error) {
        // If table doesn't exist, return empty array instead of error
        if (error.code === 'PGRST205' || error.code === '42P01') {
          console.log('Testimonials table not found');
          return { data: [], error: null };
        }
        throw error;
      }
      return { data: data || [], error: null };
    } catch (error: any) {
      // Handle table not found error gracefully
      if (error?.code === 'PGRST205' || error?.code === '42P01') {
        console.log('Testimonials table not found');
        return { data: [], error: null };
      }
      return { data: null, error: handleError(error) };
    }
  },

  async getById(id: string): Promise<ApiResponse<Testimonial>> {
    try {
      const isConnected = await checkSupabaseConnection();
      if (!isConnected) return { data: null, error: 'Supabase not available' };

      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error: handleError(error) };
    }
  },

  async create(testimonial: Omit<Testimonial, 'id' | 'created_at' | 'updated_at'>): Promise<ApiResponse<Testimonial>> {
    try {
      const isConnected = await checkSupabaseConnection();
      if (!isConnected) return { data: null, error: 'Supabase not available' };

      const { data, error } = await supabase
        .from('testimonials')
        .insert([testimonial])
        .select()
        .single();

      if (error) throw error;
      toast.success('تم إضافة التقييم بنجاح');
      return { data, error: null };
    } catch (error) {
      const errorMsg = handleError(error);
      toast.error(errorMsg);
      return { data: null, error: errorMsg };
    }
  },

  async update(id: string, updates: Partial<Testimonial>): Promise<ApiResponse<Testimonial>> {
    try {
      const isConnected = await checkSupabaseConnection();
      if (!isConnected) return { data: null, error: 'Supabase not available' };

      const { data, error } = await supabase
        .from('testimonials')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      toast.success('تم تحديث التقييم بنجاح');
      return { data, error: null };
    } catch (error) {
      const errorMsg = handleError(error);
      toast.error(errorMsg);
      return { data: null, error: errorMsg };
    }
  },

  async delete(id: string): Promise<ApiResponse<boolean>> {
    try {
      const isConnected = await checkSupabaseConnection();
      if (!isConnected) return { data: null, error: 'Supabase not available' };

      const { error } = await supabase
        .from('testimonials')
        .delete()
        .eq('id', id);

      if (error) throw error;
      toast.success('تم حذف التقييم بنجاح');
      return { data: true, error: null };
    } catch (error) {
      const errorMsg = handleError(error);
      toast.error(errorMsg);
      return { data: null, error: errorMsg };
    }
  }
};