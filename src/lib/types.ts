// Database types for Supabase tables

export type UserRole = 'super_admin' | 'admin' | 'editor' | 'viewer';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  is_active: boolean;
  password_hash?: string;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name_ar: string;
  name_en: string;
  description_ar: string;
  description_en: string;
  highlights_ar?: string;
  highlights_en?: string;
  slug: string;
  icon?: string;
  image_url?: string;
  is_active: boolean;
  order_index: number;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  category_id: string;
  title_ar: string;
  title_en: string;
  description_ar: string;
  description_en: string;
  slug: string;
  cover_image: string;
  images: string[];
  technologies: string[];
  client_name?: string;
  project_date?: string;
  status: 'draft' | 'published';
  is_active: boolean;
  featured: boolean;
  order_index: number;
  created_at: string;
  updated_at: string;
}

export interface CMSPage {
  page_key: string;
  content_ar: any;
  content_en: any;
  meta_title_ar?: string;
  meta_title_en?: string;
  meta_description_ar?: string;
  meta_description_en?: string;
  status: 'draft' | 'published';
  created_at: string;
  updated_at: string;
}

export interface Settings {
  key: string;
  value: string;
  created_at: string;
  updated_at: string;
}

export interface Testimonial {
  id: string;
  name_ar: string;
  name_en: string;
  title_ar: string;
  title_en: string;
  company_ar?: string;
  company_en?: string;
  content_ar: string;
  content_en: string;
  rating: number;
  image_url?: string;
  is_active: boolean;
  order_index: number;
  created_at: string;
  updated_at: string;
}

export interface AuditLog {
  id: string;
  user_id: string;
  action: string;
  entity_type: string;
  entity_id: string;
  changes?: any;
  created_at: string;
}

export interface BlogCategory {
  id: string;
  name_ar: string;
  name_en: string;
  slug: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface BlogPost {
  id: string;
  category_id: string;
  title_ar: string;
  title_en: string;
  slug: string;
  excerpt_ar: string;
  excerpt_en: string;
  content_ar: string;
  content_en: string;
  cover_image_url: string;
  tags: string[];
  author_name_ar: string;
  author_name_en: string;
  author_title_ar?: string;
  author_title_en?: string;
  author_avatar_url?: string;
  published_at: string;
  reading_time?: number;
  status: 'draft' | 'published';
  seo_title_ar?: string;
  seo_title_en?: string;
  seo_description_ar?: string;
  seo_description_en?: string;
  created_at: string;
  updated_at: string;
}

export interface Career {
  id: string;
  title_ar: string;
  title_en: string;
  type_ar: string;
  type_en: string;
  location_ar: string;
  location_en: string;
  description_ar: string;
  description_en: string;
  requirements_ar: string[];
  requirements_en: string[];
  status: 'active' | 'inactive';
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface JobApplication {
  id: string;
  career_id: string;
  name: string;
  email: string;
  phone: string;
  cv_url?: string;
  cover_letter?: string;
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected';
  created_at: string;
  updated_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: 'unread' | 'read' | 'replied';
  created_at: string;
  updated_at: string;
}