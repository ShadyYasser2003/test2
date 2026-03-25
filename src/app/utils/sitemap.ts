// Sitemap generation utility
// This generates a dynamic sitemap based on your content

export interface SitemapUrl {
  loc: string;
  lastmod?: string;
  changefreq?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: number;
}

export function generateSitemap(urls: SitemapUrl[]): string {
  const baseUrl = 'https://sofcore.systems';
  
  const urlsXml = urls.map(url => `
  <url>
    <loc>${baseUrl}${url.loc}</loc>
    ${url.lastmod ? `<lastmod>${url.lastmod}</lastmod>` : ''}
    ${url.changefreq ? `<changefreq>${url.changefreq}</changefreq>` : ''}
    ${url.priority !== undefined ? `<priority>${url.priority}</priority>` : ''}
  </url>`).join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>`;
}

// Static pages sitemap URLs
export const staticSitemapUrls: SitemapUrl[] = [
  {
    loc: '/',
    changefreq: 'daily',
    priority: 1.0,
    lastmod: new Date().toISOString().split('T')[0],
  },
  {
    loc: '/about',
    changefreq: 'monthly',
    priority: 0.8,
    lastmod: new Date().toISOString().split('T')[0],
  },
  {
    loc: '/services',
    changefreq: 'weekly',
    priority: 0.9,
    lastmod: new Date().toISOString().split('T')[0],
  },
  {
    loc: '/portfolio',
    changefreq: 'weekly',
    priority: 0.9,
    lastmod: new Date().toISOString().split('T')[0],
  },
  {
    loc: '/blog',
    changefreq: 'daily',
    priority: 0.8,
    lastmod: new Date().toISOString().split('T')[0],
  },
  {
    loc: '/testimonials',
    changefreq: 'weekly',
    priority: 0.7,
    lastmod: new Date().toISOString().split('T')[0],
  },
  {
    loc: '/join-us',
    changefreq: 'monthly',
    priority: 0.6,
    lastmod: new Date().toISOString().split('T')[0],
  },
  {
    loc: '/contact-us',
    changefreq: 'monthly',
    priority: 0.7,
    lastmod: new Date().toISOString().split('T')[0],
  },
];

// Generate dynamic URLs for projects, blog posts, categories
export function generateDynamicSitemapUrls(
  projects: any[],
  blogPosts: any[],
  categories: any[]
): SitemapUrl[] {
  const urls: SitemapUrl[] = [];

  // Add project URLs
  projects.forEach(project => {
    urls.push({
      loc: `/portfolio/${project.slug}`,
      changefreq: 'monthly',
      priority: 0.7,
      lastmod: project.updated_at || project.created_at,
    });
  });

  // Add blog post URLs
  blogPosts.forEach(post => {
    urls.push({
      loc: `/blog/${post.slug}`,
      changefreq: 'monthly',
      priority: 0.6,
      lastmod: post.updated_at || post.created_at,
    });
  });

  // Add category URLs
  categories.forEach(category => {
    urls.push({
      loc: `/category/${category.slug}`,
      changefreq: 'weekly',
      priority: 0.6,
      lastmod: category.updated_at || category.created_at,
    });
  });

  return urls;
}
