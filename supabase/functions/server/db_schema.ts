/**
 * DATABASE SCHEMA FOR CMS
 * 
 * This file documents the database structure.
 * Tables are created via Supabase key-value store.
 * 
 * Key prefixes used:
 * - user:{id} - User data
 * - category:{id} - Category data
 * - project:{id} - Project data
 * - page:{slug} - Page content data
 * - settings:global - Global website settings
 * - media:{id} - Media/file metadata
 * - blogCategory:{id} - Blog category data
 * - blogPost:{id} - Blog post data
 * - blogPost:slug:{slug} - Blog post lookup by slug
 */

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'editor';
  createdAt: string;
  lastLogin?: string;
}

export interface Category {
  id: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  slug: string;
  featuredImage?: string;
  status: 'active' | 'hidden';
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  categoryId: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  coverImage: string;
  images: string[];
  tags: string[];
  clientName?: string;
  projectDate?: string;
  externalLinks?: {
    liveDemo?: string;
    github?: string;
    behance?: string;
    other?: string;
  };
  status: 'draft' | 'published';
  featured: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface PageSection {
  id: string;
  type: string;
  contentAr: any;
  contentEn: any;
  order: number;
}

export interface Page {
  slug: string;
  titleAr: string;
  titleEn: string;
  metaTitleAr?: string;
  metaTitleEn?: string;
  metaDescriptionAr?: string;
  metaDescriptionEn?: string;
  sections: PageSection[];
  status: 'draft' | 'published';
  updatedAt: string;
}

export interface GlobalSettings {
  companyNameAr: string;
  companyNameEn: string;
  logo: string;
  contactPhone: string;
  contactEmail: string;
  contactWhatsapp: string;
  addressAr: string;
  addressEn: string;
  socialMedia: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
  seoDefaultTitleAr: string;
  seoDefaultTitleEn: string;
  seoDefaultDescriptionAr: string;
  seoDefaultDescriptionEn: string;
  defaultLanguage: 'ar' | 'en';
}

export interface MediaFile {
  id: string;
  filename: string;
  url: string;
  type: 'image' | 'document';
  size: number;
  uploadedBy: string;
  uploadedAt: string;
}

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

export interface BlogPostSlug {
  slug: string;
  postId: string;
}