# Image Assets Guide - SOFCore Systems

This guide explains the image structure for the SOFCore Systems website and how to add your custom images.

## 📁 Image Directory Structure

```
public/
├── favicon.png          (16x16 or 32x32 - Browser tab icon)
├── og-image.jpg         (1200x630 - Social media preview image)
│
└── images/
    ├── logo.png         (Recommended: 300x100 - Company logo)
    ├── hero-bg.webp     (Hero section background)
    │
    ├── services/        (Service page images)
    │   ├── web-development.webp
    │   ├── mobile-apps.webp
    │   ├── ecommerce.webp
    │   └── ...
    │
    ├── projects/        (Portfolio project images)
    │   ├── project-1.jpg
    │   ├── project-2.jpg
    │   └── ...
    │
    ├── blog/            (Blog post images)
    │   ├── post-1.jpg
    │   ├── post-2.jpg
    │   └── ...
    │
    └── team/            (Team member photos)
        ├── member-1.jpg
        └── ...
```

## 🎨 Required Images

### 1. **Logo** (`/images/logo.png`)
- **Size**: 300x100 pixels (or similar aspect ratio)
- **Format**: PNG with transparent background
- **Usage**: 
  - Footer
  - Navbar (text-based currently, but can be updated)
  - Schema.org structured data
  - OpenGraph metadata

### 2. **Favicon** (`/favicon.png`)
- **Size**: 32x32 or 16x16 pixels
- **Format**: PNG or ICO
- **Usage**: Browser tab icon

### 3. **OpenGraph Image** (`/og-image.jpg`)
- **Size**: 1200x630 pixels (exact)
- **Format**: JPG or PNG
- **Usage**: 
  - Facebook shares
  - Twitter cards
  - LinkedIn previews
  - WhatsApp previews

## 📝 How to Add Your Images

### Option 1: Direct Upload (Recommended)
1. Place your logo file in: `/public/images/logo.png`
2. Place your favicon in: `/public/favicon.png`
3. Place your OG image in: `/public/og-image.jpg`
4. The website will automatically use them

### Option 2: Update References in Code
If you use different filenames or formats:

**For Logo:**
- Update in `/src/app/components/Footer.tsx` (line ~52)
- Update in `/src/app/components/StructuredData.tsx` (line ~47)

**For Favicon:**
- Update in `/index.html` if you need custom favicon code

**For OG Image:**
- Already configured in `/src/app/components/SEO.tsx` (line ~45)

## 🌐 Image URLs in Production

All images will be served from:
- **Development**: `http://localhost:5173/images/logo.png`
- **Production**: `https://sofcoresystems.com/images/logo.png`

The SEO components automatically use the production URL for OpenGraph and Schema.org metadata.

## ✅ Current Implementation

The website is **already configured** to use these image paths. You just need to:

1. ✅ Create/upload your logo as `/public/images/logo.png`
2. ✅ Create/upload your favicon as `/public/favicon.png`
3. ✅ Create/upload your OG image as `/public/og-image.jpg`

**If images don't exist yet:**
- The footer will show text-based logo as fallback (already implemented)
- SEO will use placeholder URLs (which you can update later)

## 🎯 Best Practices

1. **Use WebP for photos** - Better compression and quality
2. **Use PNG for logos** - Transparent backgrounds
3. **Optimize all images** - Use tools like TinyPNG, Squoosh, or ImageOptim
4. **Add alt text** - Already implemented in Footer for logo
5. **Consistent naming** - Use kebab-case (e.g., `web-development.webp`)

## 📚 Examples

**Good image names:**
- `company-logo.png`
- `team-member-john-smith.jpg`
- `project-ecommerce-platform.webp`

**Bad image names:**
- `IMG_1234.jpg`
- `Photo 2024.png`
- `image (1).webp`

---

**Need help?** All image configurations are centralized in:
- `/src/app/components/SEO.tsx` - Meta tags and OG images
- `/src/app/components/StructuredData.tsx` - Schema.org structured data
- `/src/app/components/Footer.tsx` - Logo display
