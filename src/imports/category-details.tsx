Create a high-end Dynamic Category Details Page that opens when a user clicks on any category card in the Home page.

🔁 Dynamic Routing Requirement (Very Important)

When a user clicks any category card:

Redirect to:

/category/{slug}

The {slug} must be taken dynamically from the CMS.

The page must load ONLY the data related to the selected category.

Each category must display its own:

Title

Full description

Image

Highlights

Related projects

❗ The content must NOT be static.
❗ The page must NOT display the same content for all categories.
❗ It must dynamically change based on the clicked card’s slug.

Every card should open its own unique dynamic page.

🧱 Page Structure & Layout
1️⃣ Premium Hero Section

Modern gradient or subtle animated background.

Large category image (from image_url).

Big bold dynamic category title.

Full dynamic description (not truncated).

Primary CTA button: Get a Quote

Secondary CTA button: View Our Work

Clean spacing and strong visual hierarchy.

2️⃣ Why Choose This Service

Create a clean grid (3–4 feature cards max).

Each card contains:

Minimal modern icon

Strong short heading

Professional marketing copy

Content must relate to the selected category (not generic).

3️⃣ Highlights Section

Display bullet points dynamically from:

highlights_en

highlights_ar

Requirements:

Two-column layout on desktop.

Single column on mobile.

Proper RTL alignment for Arabic.

Proper LTR alignment for English.

Clean readable typography.

4️⃣ Our Process (Timeline Section)

Add a professional horizontal timeline:

Discovery & Planning

UX/UI Design

Development

Testing & Optimization

Launch & Support

Modern minimal design with subtle animation.

5️⃣ Related Projects Section

Automatically filter and display projects linked to the selected category only.

Use category_id or category relation.

When the category changes → displayed projects must change accordingly.

Keep same visual style as the existing Portfolio section.

Add button: View All Projects

6️⃣ Final Call-To-Action Section

Strong closing section with different background tone.

Headline example:
Ready to start your project?

Button:
Book a Free Consultation

⚙️ Technical Requirements

Fully dynamic CMS-driven content.

Fetch category data using slug parameter.

Fetch related projects filtered by category.

No hardcoded text.

Fully responsive.

Maintain the same design system as the main website.

Smooth modern hover and scroll animations.

Clean professional spacing and typography.

Full RTL support for Arabic.

Full LTR support for English.