import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js@2.39.0";
import * as kv from "./kv_store.tsx";
import type { User, Category, Project, Page, GlobalSettings } from "./db_schema.ts";

const app = new Hono();

// Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
);

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Auth middleware
async function requireAuth(c: any, next: any) {
  const accessToken = c.req.header('Authorization')?.split(' ')[1];
  if (!accessToken) {
    return c.json({ error: 'Unauthorized - No token provided' }, 401);
  }

  const { data: { user }, error } = await supabase.auth.getUser(accessToken);
  if (!user || error) {
    return c.json({ error: 'Unauthorized - Invalid token' }, 401);
  }

  // Get user role from KV store
  const userData = await kv.get<User>(`user:${user.id}`);
  if (!userData) {
    return c.json({ error: 'User not found' }, 404);
  }

  c.set('user', userData);
  await next();
}

// Admin-only middleware
async function requireAdmin(c: any, next: any) {
  const user = c.get('user') as User;
  if (user.role !== 'admin') {
    return c.json({ error: 'Forbidden - Admin access required' }, 403);
  }
  await next();
}

// Health check endpoint
app.get("/make-server-b4a21fd6/health", (c) => {
  return c.json({ status: "ok" });
});

// ==================== AUTH ROUTES ====================

// Sign up (Admin only - create new users)
app.post("/make-server-b4a21fd6/auth/signup", requireAuth, requireAdmin, async (c) => {
  try {
    const { email, password, name, role } = await c.req.json();

    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true, // Auto-confirm since email server isn't configured
      user_metadata: { name, role }
    });

    if (error) {
      return c.json({ error: `Failed to create user: ${error.message}` }, 400);
    }

    // Store user data in KV
    const userData: User = {
      id: data.user.id,
      email,
      name,
      role: role as 'admin' | 'editor',
      createdAt: new Date().toISOString()
    };
    await kv.set(`user:${data.user.id}`, userData);

    return c.json({ user: userData });
  } catch (error) {
    return c.json({ error: `Error creating user: ${error}` }, 500);
  }
});

// Sign in
app.post("/make-server-b4a21fd6/auth/signin", async (c) => {
  try {
    const { email, password } = await c.req.json();

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return c.json({ error: `Sign in failed: ${error.message}` }, 400);
    }

    // Update last login
    const userData = await kv.get<User>(`user:${data.user.id}`);
    if (userData) {
      userData.lastLogin = new Date().toISOString();
      await kv.set(`user:${data.user.id}`, userData);
    }

    return c.json({ 
      accessToken: data.session.access_token,
      user: userData 
    });
  } catch (error) {
    return c.json({ error: `Sign in error: ${error}` }, 500);
  }
});

// Get current user
app.get("/make-server-b4a21fd6/auth/me", requireAuth, async (c) => {
  const user = c.get('user');
  return c.json({ user });
});

// ==================== CATEGORIES ROUTES ====================

// Get all categories
app.get("/make-server-b4a21fd6/categories", async (c) => {
  try {
    const categories = await kv.getByPrefix<Category>('category:');
    const sortedCategories = categories.sort((a, b) => a.order - b.order);
    return c.json({ categories: sortedCategories });
  } catch (error) {
    return c.json({ error: `Error fetching categories: ${error}` }, 500);
  }
});

// Get single category
app.get("/make-server-b4a21fd6/categories/:id", async (c) => {
  try {
    const id = c.req.param('id');
    const category = await kv.get<Category>(`category:${id}`);
    if (!category) {
      return c.json({ error: 'Category not found' }, 404);
    }
    return c.json({ category });
  } catch (error) {
    return c.json({ error: `Error fetching category: ${error}` }, 500);
  }
});

// Create category
app.post("/make-server-b4a21fd6/categories", requireAuth, async (c) => {
  try {
    const body = await c.req.json();
    const id = crypto.randomUUID();
    
    const category: Category = {
      id,
      titleAr: body.titleAr,
      titleEn: body.titleEn,
      descriptionAr: body.descriptionAr || '',
      descriptionEn: body.descriptionEn || '',
      slug: body.slug,
      featuredImage: body.featuredImage,
      status: body.status || 'active',
      order: body.order || 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    await kv.set(`category:${id}`, category);
    return c.json({ category }, 201);
  } catch (error) {
    return c.json({ error: `Error creating category: ${error}` }, 500);
  }
});

// Update category
app.put("/make-server-b4a21fd6/categories/:id", requireAuth, async (c) => {
  try {
    const id = c.req.param('id');
    const existing = await kv.get<Category>(`category:${id}`);
    if (!existing) {
      return c.json({ error: 'Category not found' }, 404);
    }

    const body = await c.req.json();
    const category: Category = {
      ...existing,
      ...body,
      id,
      updatedAt: new Date().toISOString()
    };

    await kv.set(`category:${id}`, category);
    return c.json({ category });
  } catch (error) {
    return c.json({ error: `Error updating category: ${error}` }, 500);
  }
});

// Delete category
app.delete("/make-server-b4a21fd6/categories/:id", requireAuth, async (c) => {
  try {
    const id = c.req.param('id');
    await kv.del(`category:${id}`);
    
    // Also delete all projects in this category
    const projects = await kv.getByPrefix<Project>('project:');
    const categoryProjects = projects.filter(p => p.categoryId === id);
    await kv.mdel(categoryProjects.map(p => `project:${p.id}`));
    
    return c.json({ success: true });
  } catch (error) {
    return c.json({ error: `Error deleting category: ${error}` }, 500);
  }
});

// ==================== PROJECTS ROUTES ====================

// Get all projects (optionally filtered by category)
app.get("/make-server-b4a21fd6/projects", async (c) => {
  try {
    const categoryId = c.req.query('categoryId');
    let projects = await kv.getByPrefix<Project>('project:');
    
    if (categoryId) {
      projects = projects.filter(p => p.categoryId === categoryId);
    }
    
    const sortedProjects = projects.sort((a, b) => a.order - b.order);
    return c.json({ projects: sortedProjects });
  } catch (error) {
    return c.json({ error: `Error fetching projects: ${error}` }, 500);
  }
});

// Get single project
app.get("/make-server-b4a21fd6/projects/:id", async (c) => {
  try {
    const id = c.req.param('id');
    const project = await kv.get<Project>(`project:${id}`);
    if (!project) {
      return c.json({ error: 'Project not found' }, 404);
    }
    return c.json({ project });
  } catch (error) {
    return c.json({ error: `Error fetching project: ${error}` }, 500);
  }
});

// Create project
app.post("/make-server-b4a21fd6/projects", requireAuth, async (c) => {
  try {
    const body = await c.req.json();
    const id = crypto.randomUUID();
    
    const project: Project = {
      id,
      categoryId: body.categoryId,
      titleAr: body.titleAr,
      titleEn: body.titleEn,
      descriptionAr: body.descriptionAr || '',
      descriptionEn: body.descriptionEn || '',
      coverImage: body.coverImage,
      images: body.images || [],
      tags: body.tags || [],
      clientName: body.clientName,
      projectDate: body.projectDate,
      externalLinks: body.externalLinks || {},
      status: body.status || 'draft',
      featured: body.featured || false,
      order: body.order || 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    await kv.set(`project:${id}`, project);
    return c.json({ project }, 201);
  } catch (error) {
    return c.json({ error: `Error creating project: ${error}` }, 500);
  }
});

// Update project
app.put("/make-server-b4a21fd6/projects/:id", requireAuth, async (c) => {
  try {
    const id = c.req.param('id');
    const existing = await kv.get<Project>(`project:${id}`);
    if (!existing) {
      return c.json({ error: 'Project not found' }, 404);
    }

    const body = await c.req.json();
    const project: Project = {
      ...existing,
      ...body,
      id,
      updatedAt: new Date().toISOString()
    };

    await kv.set(`project:${id}`, project);
    return c.json({ project });
  } catch (error) {
    return c.json({ error: `Error updating project: ${error}` }, 500);
  }
});

// Delete project
app.delete("/make-server-b4a21fd6/projects/:id", requireAuth, async (c) => {
  try {
    const id = c.req.param('id');
    await kv.del(`project:${id}`);
    return c.json({ success: true });
  } catch (error) {
    return c.json({ error: `Error deleting project: ${error}` }, 500);
  }
});

// ==================== PAGES ROUTES ====================

// Get page by slug
app.get("/make-server-b4a21fd6/pages/:slug", async (c) => {
  try {
    const slug = c.req.param('slug');
    const page = await kv.get<Page>(`page:${slug}`);
    if (!page) {
      return c.json({ error: 'Page not found' }, 404);
    }
    return c.json({ page });
  } catch (error) {
    return c.json({ error: `Error fetching page: ${error}` }, 500);
  }
});

// Update page
app.put("/make-server-b4a21fd6/pages/:slug", requireAuth, async (c) => {
  try {
    const slug = c.req.param('slug');
    const body = await c.req.json();
    
    const page: Page = {
      ...body,
      slug,
      updatedAt: new Date().toISOString()
    };

    await kv.set(`page:${slug}`, page);
    return c.json({ page });
  } catch (error) {
    return c.json({ error: `Error updating page: ${error}` }, 500);
  }
});

// ==================== SETTINGS ROUTES ====================

// Get global settings
app.get("/make-server-b4a21fd6/settings", async (c) => {
  try {
    const settings = await kv.get<GlobalSettings>('settings:global');
    return c.json({ settings });
  } catch (error) {
    return c.json({ error: `Error fetching settings: ${error}` }, 500);
  }
});

// Update global settings
app.put("/make-server-b4a21fd6/settings", requireAuth, requireAdmin, async (c) => {
  try {
    const body = await c.req.json();
    await kv.set('settings:global', body);
    return c.json({ settings: body });
  } catch (error) {
    return c.json({ error: `Error updating settings: ${error}` }, 500);
  }
});

// ==================== FILE UPLOAD (Supabase Storage) ====================

// Initialize storage bucket
async function ensureBucket() {
  const bucketName = 'make-b4a21fd6-cms-files';
  const { data: buckets } = await supabase.storage.listBuckets();
  const bucketExists = buckets?.some(bucket => bucket.name === bucketName);
  
  if (!bucketExists) {
    await supabase.storage.createBucket(bucketName, { public: false });
  }
  return bucketName;
}

// Upload file
app.post("/make-server-b4a21fd6/upload", requireAuth, async (c) => {
  try {
    const bucketName = await ensureBucket();
    const formData = await c.req.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return c.json({ error: 'No file provided' }, 400);
    }

    const fileName = `${Date.now()}-${file.name}`;
    const fileBuffer = await file.arrayBuffer();
    
    const { data, error } = await supabase.storage
      .from(bucketName)
      .upload(fileName, fileBuffer, {
        contentType: file.type,
      });

    if (error) {
      return c.json({ error: `Upload failed: ${error.message}` }, 500);
    }

    // Create signed URL (valid for 1 year)
    const { data: signedData } = await supabase.storage
      .from(bucketName)
      .createSignedUrl(data.path, 31536000);

    return c.json({ 
      url: signedData?.signedUrl,
      filename: fileName 
    });
  } catch (error) {
    return c.json({ error: `Upload error: ${error}` }, 500);
  }
});

// ==================== BLOG CATEGORIES APIs ====================

// Get all blog categories
app.get("/make-server-b4a21fd6/blog-categories", async (c) => {
  try {
    const categories = await kv.getByPrefix('blogCategory:');
    
    // Sort by sortOrder
    categories.sort((a, b) => a.sortOrder - b.sortOrder);
    
    return c.json(categories);
  } catch (error) {
    return c.json({ error: 'Failed to fetch blog categories' }, 500);
  }
});

// Get single blog category
app.get("/make-server-b4a21fd6/blog-categories/:id", async (c) => {
  try {
    const id = c.req.param('id');
    const category = await kv.get(`blogCategory:${id}`);
    
    if (!category) {
      return c.json({ error: 'Blog category not found' }, 404);
    }
    
    return c.json(category);
  } catch (error) {
    return c.json({ error: 'Failed to fetch blog category' }, 500);
  }
});

// Create blog category
app.post("/make-server-b4a21fd6/blog-categories", requireAuth, async (c) => {
  try {
    const user = c.get('user');
    if (user.role !== 'admin') {
      return c.json({ error: 'Only admins can create blog categories' }, 403);
    }

    const body = await c.req.json();
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    
    const category = {
      id,
      nameAr: body.nameAr || '',
      nameEn: body.nameEn || '',
      slug: body.slug || '',
      sortOrder: body.sortOrder || 0,
      isActive: body.isActive !== false,
      createdAt: now,
      updatedAt: now
    };
    
    await kv.set(`blogCategory:${id}`, category);
    
    return c.json(category);
  } catch (error) {
    return c.json({ error: 'Failed to create blog category' }, 500);
  }
});

// Update blog category
app.put("/make-server-b4a21fd6/blog-categories/:id", requireAuth, async (c) => {
  try {
    const user = c.get('user');
    if (user.role !== 'admin') {
      return c.json({ error: 'Only admins can update blog categories' }, 403);
    }

    const id = c.req.param('id');
    const existing = await kv.get(`blogCategory:${id}`);
    
    if (!existing) {
      return c.json({ error: 'Blog category not found' }, 404);
    }
    
    const body = await c.req.json();
    const updated = {
      ...existing,
      ...body,
      id,
      updatedAt: new Date().toISOString()
    };
    
    await kv.set(`blogCategory:${id}`, updated);
    
    return c.json(updated);
  } catch (error) {
    return c.json({ error: 'Failed to update blog category' }, 500);
  }
});

// Delete blog category
app.delete("/make-server-b4a21fd6/blog-categories/:id", requireAuth, async (c) => {
  try {
    const user = c.get('user');
    if (user.role !== 'admin') {
      return c.json({ error: 'Only admins can delete blog categories' }, 403);
    }

    const id = c.req.param('id');
    
    // Check if category exists
    const category = await kv.get(`blogCategory:${id}`);
    if (!category) {
      return c.json({ error: 'Blog category not found' }, 404);
    }
    
    // Check if any posts use this category
    const posts = await kv.getByPrefix('blogPost:');
    for (const post of posts) {
      if (post.categoryId === id) {
        return c.json({ error: 'Cannot delete category with posts' }, 400);
      }
    }
    
    await kv.del(`blogCategory:${id}`);
    
    return c.json({ message: 'Blog category deleted' });
  } catch (error) {
    return c.json({ error: 'Failed to delete blog category' }, 500);
  }
});

// ==================== BLOG POSTS APIs ====================

// Get all blog posts (with filters)
app.get("/make-server-b4a21fd6/blog-posts", async (c) => {
  try {
    const categoryId = c.req.query('categoryId');
    const status = c.req.query('status');
    const search = c.req.query('search');
    
    let posts = await kv.getByPrefix('blogPost:');
    
    // Filter out slug lookup keys
    posts = posts.filter(post => post.slug && !post.postId);
    
    // Apply filters
    if (categoryId) {
      posts = posts.filter(post => post.categoryId === categoryId);
    }
    if (status) {
      posts = posts.filter(post => post.status === status);
    }
    if (search) {
      const searchLower = search.toLowerCase();
      posts = posts.filter(post => {
        const matchTitle = post.titleAr?.toLowerCase().includes(searchLower) || 
                         post.titleEn?.toLowerCase().includes(searchLower);
        const matchContent = post.excerptAr?.toLowerCase().includes(searchLower) || 
                           post.excerptEn?.toLowerCase().includes(searchLower);
        return matchTitle || matchContent;
      });
    }
    
    // Sort by publishedAt desc
    posts.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
    
    return c.json(posts);
  } catch (error) {
    return c.json({ error: 'Failed to fetch blog posts' }, 500);
  }
});

// Get single blog post by ID
app.get("/make-server-b4a21fd6/blog-posts/:id", async (c) => {
  try {
    const id = c.req.param('id');
    const post = await kv.get(`blogPost:${id}`);
    
    if (!post) {
      return c.json({ error: 'Blog post not found' }, 404);
    }
    
    return c.json(post);
  } catch (error) {
    return c.json({ error: 'Failed to fetch blog post' }, 500);
  }
});

// Get blog post by slug
app.get("/make-server-b4a21fd6/blog-posts/slug/:slug", async (c) => {
  try {
    const slug = c.req.param('slug');
    
    // Get post ID from slug lookup
    const slugData = await kv.get(`blogPost:slug:${slug}`);
    if (!slugData || !slugData.postId) {
      return c.json({ error: 'Blog post not found' }, 404);
    }
    
    // Get actual post
    const post = await kv.get(`blogPost:${slugData.postId}`);
    if (!post) {
      return c.json({ error: 'Blog post not found' }, 404);
    }
    
    return c.json(post);
  } catch (error) {
    return c.json({ error: 'Failed to fetch blog post' }, 500);
  }
});

// Create blog post
app.post("/make-server-b4a21fd6/blog-posts", requireAuth, async (c) => {
  try {
    const user = c.get('user');
    
    const body = await c.req.json();
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    
    // Generate slug if not provided
    let slug = body.slug || '';
    if (!slug) {
      const title = body.titleEn || body.titleAr || 'post';
      slug = title.toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .trim();
    }
    
    // Check if slug exists
    const existingSlug = await kv.get(`blogPost:slug:${slug}`);
    if (existingSlug) {
      slug = `${slug}-${Date.now()}`;
    }
    
    const post = {
      id,
      categoryId: body.categoryId || '',
      titleAr: body.titleAr || '',
      titleEn: body.titleEn || '',
      slug,
      excerptAr: body.excerptAr || '',
      excerptEn: body.excerptEn || '',
      contentAr: body.contentAr || '',
      contentEn: body.contentEn || '',
      coverImageUrl: body.coverImageUrl || '',
      tags: body.tags || [],
      authorNameAr: body.authorNameAr || '',
      authorNameEn: body.authorNameEn || '',
      authorTitleAr: body.authorTitleAr || '',
      authorTitleEn: body.authorTitleEn || '',
      authorAvatarUrl: body.authorAvatarUrl || '',
      publishedAt: body.publishedAt || now,
      readingTime: body.readingTime || 0,
      status: body.status || 'draft',
      seoTitleAr: body.seoTitleAr || '',
      seoTitleEn: body.seoTitleEn || '',
      seoDescriptionAr: body.seoDescriptionAr || '',
      seoDescriptionEn: body.seoDescriptionEn || '',
      createdAt: now,
      updatedAt: now
    };
    
    await kv.set(`blogPost:${id}`, post);
    await kv.set(`blogPost:slug:${slug}`, { slug, postId: id });
    
    return c.json(post);
  } catch (error) {
    return c.json({ error: 'Failed to create blog post' }, 500);
  }
});

// Update blog post
app.put("/make-server-b4a21fd6/blog-posts/:id", requireAuth, async (c) => {
  try {
    const id = c.req.param('id');
    const existing = await kv.get(`blogPost:${id}`);
    
    if (!existing) {
      return c.json({ error: 'Blog post not found' }, 404);
    }
    
    const body = await c.req.json();
    
    // Handle slug change
    if (body.slug && body.slug !== existing.slug) {
      // Check if new slug exists
      const existingSlug = await kv.get(`blogPost:slug:${body.slug}`);
      if (existingSlug && existingSlug.postId !== id) {
        return c.json({ error: 'Slug already exists' }, 400);
      }
      
      // Delete old slug
      await kv.del(`blogPost:slug:${existing.slug}`);
      // Create new slug
      await kv.set(`blogPost:slug:${body.slug}`, { slug: body.slug, postId: id });
    }
    
    const updated = {
      ...existing,
      ...body,
      id,
      updatedAt: new Date().toISOString()
    };
    
    await kv.set(`blogPost:${id}`, updated);
    
    return c.json(updated);
  } catch (error) {
    return c.json({ error: 'Failed to update blog post' }, 500);
  }
});

// Delete blog post
app.delete("/make-server-b4a21fd6/blog-posts/:id", requireAuth, async (c) => {
  try {
    const user = c.get('user');
    if (user.role !== 'admin' && user.role !== 'editor') {
      return c.json({ error: 'Unauthorized' }, 403);
    }

    const id = c.req.param('id');
    
    const post = await kv.get(`blogPost:${id}`);
    if (!post) {
      return c.json({ error: 'Blog post not found' }, 404);
    }
    
    // Delete slug lookup
    await kv.del(`blogPost:slug:${post.slug}`);
    // Delete post
    await kv.del(`blogPost:${id}`);
    
    return c.json({ message: 'Blog post deleted' });
  } catch (error) {
    return c.json({ error: 'Failed to delete blog post' }, 500);
  }
});

// ==================== CONTACT MESSAGES APIs ====================

// Submit new contact message (public - no auth required)
app.post("/make-server-b4a21fd6/contact-messages", async (c) => {
  try {
    const body = await c.req.json();
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    
    const message = {
      id,
      name: body.name,
      email: body.email,
      phone: body.phone,
      company_name: body.company_name || '',
      service_required: body.service_required,
      message: body.message,
      status: 'unread',
      created_at: now,
      updated_at: now
    };
    
    await kv.set(`contactMessage:${id}`, message);
    
    return c.json(message);
  } catch (error) {
    console.log('Error submitting contact message:', error);
    return c.json({ error: 'Failed to submit contact message' }, 500);
  }
});

// Get contact messages statistics (admin only) - MUST BE BEFORE /:id
app.get("/make-server-b4a21fd6/contact-messages/stats", requireAuth, async (c) => {
  try {
    const messages = await kv.getByPrefix('contactMessage:');
    
    const stats = {
      total: messages.length,
      unread: messages.filter(m => m.status === 'unread').length,
      read: messages.filter(m => m.status === 'read').length,
      replied: messages.filter(m => m.status === 'replied').length,
      archived: messages.filter(m => m.status === 'archived').length,
    };
    
    return c.json(stats);
  } catch (error) {
    console.log('Error fetching contact messages stats:', error);
    return c.json({ error: 'Failed to fetch stats' }, 500);
  }
});

// Get all contact messages (admin only)
app.get("/make-server-b4a21fd6/contact-messages", requireAuth, async (c) => {
  try {
    const status = c.req.query('status');
    
    const messages = await kv.getByPrefix('contactMessage:');
    
    let filteredMessages = messages;
    if (status && status !== 'all') {
      filteredMessages = messages.filter(m => m.status === status);
    }
    
    // Sort by created_at desc
    filteredMessages.sort((a, b) => 
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
    
    return c.json(filteredMessages);
  } catch (error) {
    console.log('Error fetching contact messages:', error);
    return c.json({ error: 'Failed to fetch contact messages' }, 500);
  }
});

// Get single contact message by ID (admin only)
app.get("/make-server-b4a21fd6/contact-messages/:id", requireAuth, async (c) => {
  try {
    const id = c.req.param('id');
    const message = await kv.get(`contactMessage:${id}`);
    
    if (!message) {
      return c.json({ error: 'Contact message not found' }, 404);
    }
    
    return c.json(message);
  } catch (error) {
    console.log('Error fetching contact message:', error);
    return c.json({ error: 'Failed to fetch contact message' }, 500);
  }
});

// Update contact message status (admin only)
app.patch("/make-server-b4a21fd6/contact-messages/:id", requireAuth, async (c) => {
  try {
    const id = c.req.param('id');
    const existing = await kv.get(`contactMessage:${id}`);
    
    if (!existing) {
      return c.json({ error: 'Contact message not found' }, 404);
    }
    
    const body = await c.req.json();
    const updated = {
      ...existing,
      status: body.status,
      updated_at: new Date().toISOString()
    };
    
    await kv.set(`contactMessage:${id}`, updated);
    
    return c.json(updated);
  } catch (error) {
    console.log('Error updating contact message:', error);
    return c.json({ error: 'Failed to update contact message' }, 500);
  }
});

// Delete contact message (admin only)
app.delete("/make-server-b4a21fd6/contact-messages/:id", requireAuth, async (c) => {
  try {
    const id = c.req.param('id');
    
    const message = await kv.get(`contactMessage:${id}`);
    if (!message) {
      return c.json({ error: 'Contact message not found' }, 404);
    }
    
    await kv.del(`contactMessage:${id}`);
    
    return c.json({ message: 'Contact message deleted' });
  } catch (error) {
    console.log('Error deleting contact message:', error);
    return c.json({ error: 'Failed to delete contact message' }, 500);
  }
});

// ==================== INITIALIZE DEFAULT DATA ====================

// Initialize default admin user and settings
app.post("/make-server-b4a21fd6/init", async (c) => {
  try {
    // Check if already initialized
    const settings = await kv.get('settings:global');
    if (settings) {
      return c.json({ message: 'Already initialized' });
    }

    // Create default admin user
    const defaultEmail = 'admin@sofcoresystems.com';
    const defaultPassword = 'Admin@123456';

    const { data, error } = await supabase.auth.admin.createUser({
      email: defaultEmail,
      password: defaultPassword,
      email_confirm: true,
      user_metadata: { name: 'Admin', role: 'admin' }
    });

    if (error && !error.message.includes('already registered')) {
      return c.json({ error: `Failed to create admin: ${error.message}` }, 400);
    }

    if (data?.user) {
      const adminUser: User = {
        id: data.user.id,
        email: defaultEmail,
        name: 'Admin',
        role: 'admin',
        createdAt: new Date().toISOString()
      };
      await kv.set(`user:${data.user.id}`, adminUser);
    }

    // Create default global settings
    const defaultSettings: GlobalSettings = {
      companyNameAr: 'SOFCore Systems',
      companyNameEn: 'SOFCore Systems',
      logo: '',
      contactPhone: '+966 50 000 0000',
      contactEmail: 'info@sofcoresystems.com',
      contactWhatsapp: '+966500000000',
      addressAr: 'الرياض، المملكة العربية السعودية',
      addressEn: 'Riyadh, Saudi Arabia',
      socialMedia: {
        facebook: '',
        twitter: '',
        instagram: '',
        linkedin: ''
      },
      seoDefaultTitleAr: 'SOFCore Systems - حلول تقنية متكاملة',
      seoDefaultTitleEn: 'SOFCore Systems - Integrated Technical Solutions',
      seoDefaultDescriptionAr: 'نقدم حلول تقنية متكاملة لتطوير مواقع الويب والمتاجر الإلكترونية وتطبيقات الجوال',
      seoDefaultDescriptionEn: 'We provide comprehensive technical solutions for web development, e-commerce stores, and mobile applications',
      defaultLanguage: 'ar'
    };
    await kv.set('settings:global', defaultSettings);

    return c.json({ 
      message: 'Initialized successfully',
      credentials: {
        email: defaultEmail,
        password: defaultPassword,
        note: 'Please change the password after first login'
      }
    });
  } catch (error) {
    return c.json({ error: `Initialization error: ${error}` }, 500);
  }
});

Deno.serve(app.fetch);