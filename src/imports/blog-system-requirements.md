Goal

Build a fully dynamic Blog system (CMS-driven) where:

Blog list page renders posts from dashboard (no static cards).

Filters + search + pagination (optional) are dynamic.

Clicking Read More opens a dedicated Blog Details Page (UI/UX like the reference) using routing by slug.

Full RTL/LTR support and Arabic/English content.

1) CMS / Dashboard Requirements (Data Model)
Blog Post fields (minimum)

id

title_ar, title_en

slug (unique, URL-friendly)

excerpt_ar, excerpt_en (short preview for cards)

content_ar, content_en (rich content / long text)

cover_image_url

category_id (relation) + category_name_ar/en

tags (array)

author_name_ar/en

author_title_ar/en (optional)

author_avatar_url (optional)

published_at

reading_time (optional auto or manual)

status (draft / published)

seo_title_ar/en, seo_description_ar/en (optional but recommended)

Blog Category fields

id

name_ar, name_en

slug

sort_order

is_active

✅ Dashboard actions

Create / Edit / Delete posts

Upload / paste image URL

Toggle publish status

Auto-generate slug from title (with manual override)

Sort by newest + filter by status/category

2) Blog Listing Page (Blog Index) — UI/UX Proposal
Header (Hero)

Title: “المدونة” / “Blog”

Subtitle dynamic

Background gradient strip like your style

Small search field (icon + placeholder)

Filters Row (Dynamic)

Category pills from CMS:

“الكل / All”

then categories from DB

Active pill style matches theme

Smooth animation when switching

Blog Cards (Dynamic Grid)

Each card contains:

Cover image (16:9) with subtle zoom-on-hover

Category badge (top corner)

Title (clamped 2 lines)

Excerpt (clamped 2–3 lines)

Meta row: date + reading time

“Read more” as subtle link OR make the whole card clickable

✅ Behaviors

Skeleton loading while fetching

Empty state (no posts found)

Pagination OR “Load more” button (recommended “Load more” UX)

✅ Animations

Cards fade-up on scroll (staggered)

Hover: lift + shadow + image zoom

3) Blog Details Page (By Slug) — UI/UX like your reference (but more modern)
Layout (Two columns on desktop)

A) Main Content (70%)

Breadcrumbs: Home > Blog > Category > Post

Big Title

Meta bar: author / date / read time / tags

Featured cover image

Content sections with:

Headings H2/H3 styling

Paragraph spacing

Quote blocks

Info callouts

Numbered sections (like your example)

“Table of Contents” auto-generated from headings (optional)

B) Sidebar (30%)

Sticky “Contact us / Get quote” card

Share buttons

Related posts list (same category)

Optional: Newsletter mini CTA

Mobile Behavior

Sidebar collapses below content

TOC becomes accordion

✅ Animations

Smooth scroll to section from TOC

“Reading progress” bar on top (optional)

Image reveal + content fade-in

4) Routing / Navigation Requirements

Blog list page: /blog

Blog details page: /blog/:slug

Category filtering can be:

query param: /blog?category=web-design

or route: /blog/category/:slug (optional)

On click (Read more OR card):

Navigate to /blog/{slug}

Fetch post by slug from CMS

If not found → 404 page

5) Multi-language + RTL/LTR Rules (Critical)

Content chooses based on language toggle:

Arabic → dir="rtl" + text-align: right

English → dir="ltr" + text-align: left

Bullets/numbered lists must align correctly in Arabic:

bullets appear on the right side in RTL

Keep punctuation spacing correct for Arabic/English

6) Performance + SEO

Lazy-load images

Use optimized image sizing + placeholders

Add SEO tags dynamically:

title / description from CMS

OpenGraph image = cover image

JSON-LD Article schema (optional but professional)

7) What needs changes outside the selected element (so you approve)

To make it CMS-driven and routed, we must:

Add blog APIs (postsApi, categoriesApi)

Add routes to router

Create BlogList.tsx and BlogDetails.tsx

Replace any hardcoded blog arrays with CMS fetch

Add language-aware mapping for fields

✅ This is necessary for real “dashboard-driven blog”.

8) Suggested Section Order in Website (Best flow)

Home page order (recommended):

Hero

Our Categories

Our Portfolio

Why Choose Us

Process

Testimonials

FAQ

Blog Preview (latest 3 posts + “View all”)

CTA

Footer

Blog pages:

/blog list page

/blog/:slug details page