# 👨‍💻 دليل المطورين - نظام المدونة

## 📌 نظرة عامة تقنية

نظام المدونة مبني على:
- **Frontend**: React + TypeScript + Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Storage)
- **State Management**: React Context + useState
- **Routing**: React Router v7
- **Forms**: Native React (يمكن تطويره لاحقاً بـ react-hook-form)
- **Notifications**: Sonner (toast)
- **Animations**: Motion (Framer Motion fork)

---

## 🗂️ بنية الملفات

```
src/
├── app/
│   ├── api/
│   │   ├── blogApi.ts                 # Blog API Layer
│   │   ├── blogSupabaseProvider.ts    # Supabase Integration
│   │   └── uploadApi.ts               # Image Upload API
│   ├── pages/
│   │   ├── admin/
│   │   │   ├── BlogCategories.tsx     # Admin: Categories
│   │   │   ├── BlogPosts.tsx          # Admin: Posts List
│   │   │   └── BlogPostForm.tsx       # Admin: Create/Edit Post
│   │   ├── Blog.tsx                   # Public: Blog List
│   │   └── BlogDetails.tsx            # Public: Single Post
│   └── routes.tsx                     # Route Configuration
├── lib/
│   └── supabase.ts                    # Supabase Client
└── database/
    ├── migrations/
    │   └── blog-system.sql            # Database Schema
    └── storage-policies.sql           # Storage Policies
```

---

## 🔧 API Layer Architecture

### 1. Supabase Provider (`blogSupabaseProvider.ts`)

**المسؤولية**: التواصل المباشر مع Supabase

```typescript
// Example: Get all published posts
const { data, error } = await supabase
  .from('blog_posts')
  .select('*')
  .eq('status', 'published')
  .order('published_at', { ascending: false });
```

**Features**:
- ✅ Type-safe mapping بين Database schema و TypeScript types
- ✅ Error handling على مستوى Database
- ✅ Consistent data transformation

### 2. Blog API (`blogApi.ts`)

**المسؤولية**: Business logic + Validation

```typescript
// Example: Create post with auto-calculations
export const blogPostsApi = {
  create: async (data) => {
    // Validation
    if (!data.titleAr || !data.titleEn) {
      throw new Error('العنوان مطلوب');
    }

    // Auto-generate slug
    if (!data.slug) {
      data.slug = generateSlug(data.titleEn);
    }

    // Auto-calculate reading time
    if (!data.readingTime) {
      data.readingTime = calculateReadingTime(data.contentAr);
    }

    // Call Supabase provider
    return await blogPostsSupabase.create(data);
  }
};
```

**Features**:
- ✅ Input validation
- ✅ Auto-calculations (slug, reading time)
- ✅ User-friendly error messages
- ✅ Consistent API across all operations

### 3. Upload API (`uploadApi.ts`)

**المسؤولية**: Image upload/delete/management

```typescript
// Example: Upload with validation
export const uploadImage = async (file: File, folder: string) => {
  // Validate file type
  if (!validTypes.includes(file.type)) {
    throw new Error('نوع الملف غير مدعوم');
  }

  // Validate size (5MB max)
  if (file.size > 5 * 1024 * 1024) {
    throw new Error('حجم الصورة كبير جداً');
  }

  // Generate unique filename
  const fileName = `${Date.now()}-${random()}.${ext}`;

  // Upload to Supabase Storage
  const { data, error } = await supabase.storage
    .from('blog-images')
    .upload(`${folder}/${fileName}`, file);

  // Return public URL
  return publicUrl;
};
```

**Features**:
- ✅ File type validation
- ✅ File size validation
- ✅ Unique filename generation
- ✅ Organized folder structure
- ✅ Public URL generation
- ✅ Old image cleanup

---

## 🎯 Component Architecture

### Admin Components

#### BlogPostForm.tsx

**State Management**:
```typescript
const [formData, setFormData] = useState<BlogPostFormData>({
  categoryId: "",
  titleAr: "",
  titleEn: "",
  slug: "",
  // ... more fields
});

const [categories, setCategories] = useState<BlogCategory[]>([]);
const [uploading, setUploading] = useState(false);
```

**Key Functions**:
```typescript
// Fetch existing post for editing
const fetchPost = async () => {
  const post = await blogPostsApi.getById(id);
  setFormData({ ...post });
};

// Handle image upload
const handleImageUpload = async (file: File, field: string) => {
  setUploading(true);
  const url = await uploadImage(file, 'covers');
  setFormData({ ...formData, [field]: url });
  setUploading(false);
};

// Save post
const handleSave = async () => {
  // Validation
  if (!formData.titleAr || !formData.titleEn) {
    toast.error("العنوان مطلوب");
    return;
  }

  // Auto-calculations
  if (!formData.slug) {
    formData.slug = generateSlug(formData.titleEn);
  }

  // Save to database
  if (isEdit) {
    await blogPostsApi.update(id, formData);
  } else {
    await blogPostsApi.create(formData);
  }

  navigate("/admin/blog-posts");
};
```

#### BlogPosts.tsx

**Features**:
- Posts list with filters
- Category filter
- Status filter
- Search functionality
- Delete confirmation

**Key Functions**:
```typescript
const fetchData = async () => {
  const [posts, categories] = await Promise.all([
    blogPostsApi.getAll(),
    blogCategoriesApi.getAll()
  ]);
  setPosts(posts);
  setCategories(categories);
};

const handleDelete = async (id: string) => {
  if (confirm("هل أنت متأكد؟")) {
    await blogPostsApi.delete(id);
    fetchData();
  }
};
```

### Public Components

#### Blog.tsx

**Features**:
- Display published posts only
- Category filtering
- Search
- Pagination
- Loading states
- Empty states

**Key Logic**:
```typescript
// Fetch only published posts
const posts = await blogPostsApi.getAll({ 
  status: 'published' 
});

// Filter by category
const filtered = selectedCategory
  ? posts.filter(p => p.categoryId === selectedCategory)
  : posts;

// Filter by search
const searched = searchQuery
  ? filtered.filter(p => 
      p.titleAr.includes(searchQuery) ||
      p.titleEn.includes(searchQuery)
    )
  : filtered;
```

#### BlogDetails.tsx

**Features**:
- Single post display
- Related posts
- SEO meta tags
- Structured data
- Social sharing

**SEO Implementation**:
```typescript
<SEO 
  title={lang === 'ar' ? post.seoTitleAr : post.seoTitleEn}
  description={lang === 'ar' ? post.seoDescriptionAr : post.seoDescriptionEn}
  type="article"
  image={post.coverImageUrl}
/>

<StructuredData
  type="Article"
  data={{
    headline: post.titleEn,
    author: post.authorNameEn,
    datePublished: post.publishedAt,
    image: post.coverImageUrl
  }}
/>
```

---

## 🔐 Security Best Practices

### Row Level Security (RLS)

**Blog Posts - Public Read**:
```sql
CREATE POLICY "Public can view published posts"
ON blog_posts FOR SELECT
USING (status = 'published');
```

**Blog Posts - Auth Full Access**:
```sql
CREATE POLICY "Auth users can manage posts"
ON blog_posts FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);
```

### Input Validation

```typescript
// Server-side validation in API layer
if (!data.titleAr || !data.titleEn) {
  throw new Error('العنوان مطلوب');
}

// Slug uniqueness check via database constraint
slug TEXT NOT NULL UNIQUE
```

### XSS Prevention

```typescript
// Always use dangerouslySetInnerHTML with caution
// Consider using DOMPurify for user-generated content
import DOMPurify from 'dompurify';

const cleanHTML = DOMPurify.sanitize(post.contentAr);
<div dangerouslySetInnerHTML={{ __html: cleanHTML }} />
```

---

## 📊 Database Schema Details

### Indexes for Performance

```sql
-- Fast slug lookups
CREATE INDEX idx_blog_posts_slug ON blog_posts(slug);

-- Fast category filtering
CREATE INDEX idx_blog_posts_category ON blog_posts(category_id);

-- Fast published posts queries
CREATE INDEX idx_blog_posts_published ON blog_posts(published_at DESC);

-- Fast tag searches (GIN index for arrays)
CREATE INDEX idx_blog_posts_tags ON blog_posts USING GIN(tags);
```

### Auto-Update Timestamp

```sql
CREATE TRIGGER update_blog_posts_updated_at
BEFORE UPDATE ON blog_posts
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();
```

---

## 🚀 Performance Optimization

### 1. Database Query Optimization

```typescript
// ✅ Good: Fetch only needed fields
const { data } = await supabase
  .from('blog_posts')
  .select('id, title_ar, title_en, slug, published_at')
  .eq('status', 'published')
  .limit(10);

// ❌ Bad: Fetch everything
const { data } = await supabase
  .from('blog_posts')
  .select('*');
```

### 2. Image Optimization

```typescript
// Upload with cache control
await supabase.storage
  .from('blog-images')
  .upload(path, file, {
    cacheControl: '3600', // 1 hour cache
    upsert: false
  });
```

### 3. Lazy Loading (Already Implemented)

```typescript
// routes.tsx
const BlogPosts = lazy(() => 
  import("./pages/admin/BlogPosts.tsx")
    .then(m => ({ default: m.BlogPosts }))
);
```

### 4. React Query (Future Enhancement)

```typescript
// Can be added later for caching
import { useQuery } from '@tanstack/react-query';

const { data: posts, isLoading } = useQuery({
  queryKey: ['blog-posts', 'published'],
  queryFn: () => blogPostsApi.getAll({ status: 'published' }),
  staleTime: 5 * 60 * 1000, // 5 minutes
});
```

---

## 🧪 Testing Guide

### Manual Testing Checklist

**Create Post**:
- [ ] Can create post with all fields
- [ ] Auto-generates slug if empty
- [ ] Calculates reading time automatically
- [ ] Validates required fields
- [ ] Prevents duplicate slugs

**Upload Images**:
- [ ] Can upload cover image
- [ ] Can upload author avatar
- [ ] Validates file type (jpg, png, webp, gif)
- [ ] Validates file size (max 5MB)
- [ ] Generates unique filename

**Edit Post**:
- [ ] Loads existing data correctly
- [ ] Can update all fields
- [ ] Can replace images
- [ ] Deletes old images when replaced

**Delete Post**:
- [ ] Shows confirmation dialog
- [ ] Deletes from database
- [ ] Updates UI immediately

**Public Display**:
- [ ] Shows only published posts
- [ ] Displays correct language content
- [ ] Shows related posts
- [ ] SEO meta tags are correct

### Unit Testing (Future)

```typescript
// Example test structure
describe('blogPostsApi', () => {
  it('should create post with auto-generated slug', async () => {
    const post = await blogPostsApi.create({
      titleEn: 'My Test Post',
      // ... other required fields
    });
    
    expect(post.slug).toBe('my-test-post');
  });

  it('should throw error for duplicate slug', async () => {
    await expect(
      blogPostsApi.create({ slug: 'existing-slug' })
    ).rejects.toThrow('الرابط مستخدم بالفعل');
  });
});
```

---

## 📝 Code Style Guide

### TypeScript Types

```typescript
// ✅ Always define interfaces
export interface BlogPost {
  id: string;
  titleAr: string;
  titleEn: string;
  // ...
}

// ✅ Use strict types, avoid 'any'
const handleSave = async (data: Partial<BlogPost>) => {
  // ...
};

// ❌ Avoid 'any'
const handleSave = async (data: any) => {
  // ...
};
```

### Error Handling

```typescript
// ✅ Specific error messages
try {
  await blogPostsApi.create(data);
} catch (error: any) {
  if (error.code === '23505') {
    toast.error('الرابط مستخدم بالفعل');
  } else {
    toast.error(error.message || 'حدث خطأ');
  }
}

// ❌ Generic error handling
try {
  await blogPostsApi.create(data);
} catch (error) {
  toast.error('خطأ');
}
```

### Async/Await

```typescript
// ✅ Use async/await with try/catch
const fetchData = async () => {
  try {
    const data = await blogPostsApi.getAll();
    setPosts(data);
  } catch (error) {
    console.error(error);
  }
};

// ❌ Avoid .then/.catch chains
blogPostsApi.getAll()
  .then(data => setPosts(data))
  .catch(error => console.error(error));
```

---

## 🔄 Migration from localStorage

The system previously used a hybrid approach (Supabase + localStorage fallback). This has been completely removed:

**Before**:
```typescript
// ❌ Old hybrid approach
const getProvider = async () => {
  try {
    return blogPostsSupabase;
  } catch {
    return blogPostsLocalStorage; // Fallback
  }
};
```

**After**:
```typescript
// ✅ New Supabase-only approach
export const blogPostsApi = {
  getAll: async () => {
    return await blogPostsSupabase.getAll();
  }
};
```

**Migration Steps**:
1. ✅ Removed `blogLocalStorage.ts`
2. ✅ Updated `blogApi.ts` to use only Supabase
3. ✅ Updated `uploadApi.ts` to remove Base64 fallback
4. ✅ Added comprehensive error messages
5. ✅ Created SQL migrations
6. ✅ Created setup documentation

---

## 🎓 Learning Resources

### Supabase
- [Supabase Docs](https://supabase.com/docs)
- [Supabase Storage Guide](https://supabase.com/docs/guides/storage)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)

### React
- [React Docs](https://react.dev)
- [React Router v7](https://reactrouter.com)
- [TypeScript + React](https://react-typescript-cheatsheet.netlify.app)

---

## 🐛 Known Issues & Limitations

### Current Limitations
- No rich text WYSIWYG editor (using textarea)
- No image gallery inside post content
- No auto-save drafts
- No version history
- No comments system

### Future Enhancements
- Add TinyMCE or Quill for rich text editing
- Add React Query for better caching
- Add pagination on backend (currently client-side)
- Add image optimization (resize, compress)
- Add sitemap generation
- Add RSS feed

---

## 📞 Support

For technical questions:
1. Check `/docs/BLOG_SYSTEM_GUIDE.md`
2. Check `/docs/BLOG_SETUP_QUICK_START.md`
3. Review Supabase Dashboard logs
4. Check browser console for errors

---

## ✅ Final Checklist

Before deploying to production:

- [ ] Run SQL migration
- [ ] Create storage bucket
- [ ] Set storage policies
- [ ] Test image upload
- [ ] Test post creation
- [ ] Test post editing
- [ ] Test post deletion
- [ ] Verify SEO meta tags
- [ ] Test on mobile devices
- [ ] Test in both languages
- [ ] Verify public cannot access drafts
- [ ] Verify RLS policies are active

---

**Happy Coding! 🚀**
