import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router";
import { motion } from "motion/react";
import { useLanguage } from "../context/LanguageContext";
import { blogPostsApi, blogCategoriesApi, BlogPost, BlogCategory } from "../api/blogApi";
import { 
  Calendar, Clock, User, Tag, Share2, Facebook, Twitter, Linkedin, 
  ChevronRight, Home, ArrowLeft, ArrowRight, MessageSquare 
} from "lucide-react";
import { SEO } from "../components/SEO";
import { ArticleSchema, BreadcrumbSchema } from "../components/StructuredData";

export function BlogDetails() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { language, t } = useLanguage();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [category, setCategory] = useState<BlogCategory | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [showShareMenu, setShowShareMenu] = useState(false);

  useEffect(() => {
    if (slug) {
      fetchPost();
    }
  }, [slug]);

  // Update page metadata when post changes
  useEffect(() => {
    if (post) {
      const title = language === 'ar' ? (post.seoTitleAr || post.titleAr) : (post.seoTitleEn || post.titleEn);
      const description = language === 'ar' ? (post.seoDescriptionAr || post.excerptAr) : (post.seoDescriptionEn || post.excerptEn);
      document.title = title;
      
      // Update meta description
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', description);
      }
    }
  }, [post, language]);

  const fetchPost = async () => {
    try {
      setLoading(true);
      const postData = await blogPostsApi.getBySlug(slug!);
      setPost(postData);

      // Fetch category
      if (postData.categoryId) {
        const categoryData = await blogCategoriesApi.getById(postData.categoryId);
        setCategory(categoryData);

        // Fetch related posts (same category)
        const allPosts = await blogPostsApi.getAll({ 
          categoryId: postData.categoryId, 
          status: 'published' 
        });
        const related = allPosts.filter(p => p.id !== postData.id).slice(0, 3);
        setRelatedPosts(related);
      }
    } catch (error) {
      console.error('Failed to fetch post:', error);
      navigate('/blog');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const shareUrl = window.location.href;
  const shareTitle = post ? (language === 'ar' ? post.titleAr : post.titleEn) : '';

  const handleShare = (platform: string) => {
    const urls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
      twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`
    };
    window.open(urls[platform as keyof typeof urls], '_blank', 'width=600,height=400');
    setShowShareMenu(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-20" dir={language === "ar" ? "rtl" : "ltr"}>
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-8" />
            <div className="h-12 bg-gray-200 rounded w-2/3 mb-4" />
            <div className="h-96 bg-gray-200 rounded mb-8" />
            <div className="space-y-4">
              <div className="h-4 bg-gray-200 rounded" />
              <div className="h-4 bg-gray-200 rounded" />
              <div className="h-4 bg-gray-200 rounded w-5/6" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!post) return null;

  const title = language === 'ar' ? post.titleAr : post.titleEn;
  const content = language === 'ar' ? post.contentAr : post.contentEn;
  const excerpt = language === 'ar' ? post.excerptAr : post.excerptEn;
  const authorName = language === 'ar' ? post.authorNameAr : post.authorNameEn;
  const authorTitle = language === 'ar' ? post.authorTitleAr : post.authorTitleEn;
  const categoryName = category ? (language === 'ar' ? category.nameAr : category.nameEn) : '';

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/20" dir={language === "ar" ? "rtl" : "ltr"}>
      {/* SEO Meta Tags */}
      <SEO
        title={title}
        description={excerpt || title}
        keywords={`${categoryName}, ${title}, blog, article, ${language === 'ar' ? 'مقالات تقنية' : 'tech articles'}`}
        url={`/blog/${slug}`}
        type="article"
        image={post.featuredImage}
        article={{
          publishedTime: post.publishedAt || post.createdAt,
          modifiedTime: post.updatedAt,
          author: authorName,
          tags: [categoryName],
        }}
      />
      
      {/* Article Structured Data */}
      <ArticleSchema
        article={{
          title: title,
          description: excerpt,
          image: post.featuredImage,
          publishedAt: post.publishedAt || post.createdAt,
          updatedAt: post.updatedAt,
          author: authorName,
          slug: post.slug,
        }}
      />
      
      {/* Breadcrumb Schema */}
      <BreadcrumbSchema
        items={[
          { name: language === "ar" ? "الرئيسية" : "Home", url: "/" },
          { name: language === "ar" ? "المدونة" : "Blog", url: "/blog" },
          { name: title, url: `/blog/${slug}` },
        ]}
      />
      
      {/* Breadcrumbs */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Link to="/" className="hover:text-blue-600 transition-colors">
              <Home size={16} />
            </Link>
            <ChevronRight size={16} className={language === "ar" ? "rotate-180" : ""} />
            <Link to="/blog" className="hover:text-blue-600 transition-colors">
              {language === 'ar' ? 'المدونة' : 'Blog'}
            </Link>
            {category && (
              <>
                <ChevronRight size={16} className={language === "ar" ? "rotate-180" : ""} />
                <span className="text-blue-600">{categoryName}</span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-7xl mx-auto">
          {/* Main Content */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-8"
          >
            {/* Category Badge */}
            {category && (
              <div className="mb-6">
                <span className="inline-block px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-full">
                  {categoryName}
                </span>
              </div>
            )}

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              {title}
            </h1>

            {/* Meta Bar */}
            <div className="flex flex-wrap items-center gap-6 mb-8 pb-8 border-b">
              {/* Author */}
              <div className="flex items-center gap-3">
                {post.authorAvatarUrl ? (
                  <img 
                    src={post.authorAvatarUrl} 
                    alt={authorName}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <User size={24} className="text-blue-600" />
                  </div>
                )}
                <div>
                  <div className="font-medium text-gray-900">{authorName}</div>
                  {authorTitle && (
                    <div className="text-sm text-gray-600">{authorTitle}</div>
                  )}
                </div>
              </div>

              {/* Date */}
              <div className="flex items-center gap-2 text-gray-600">
                <Calendar size={18} />
                <span>{formatDate(post.publishedAt)}</span>
              </div>

              {/* Reading Time */}
              {post.readingTime && (
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock size={18} />
                  <span>{post.readingTime} {language === 'ar' ? 'دقيقة قراءة' : 'min read'}</span>
                </div>
              )}

              {/* Share Button */}
              <div className="relative">
                <button
                  onClick={() => setShowShareMenu(!showShareMenu)}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                >
                  <Share2 size={18} />
                  <span>{language === 'ar' ? 'مشاركة' : 'Share'}</span>
                </button>
                
                {showShareMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`absolute top-full mt-2 bg-white rounded-xl shadow-xl border p-3 ${language === "ar" ? "left-0" : "right-0"}`}
                  >
                    <button
                      onClick={() => handleShare('facebook')}
                      className="flex items-center gap-3 w-full px-4 py-2 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Facebook size={20} className="text-blue-600" />
                      <span>Facebook</span>
                    </button>
                    <button
                      onClick={() => handleShare('twitter')}
                      className="flex items-center gap-3 w-full px-4 py-2 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Twitter size={20} className="text-blue-400" />
                      <span>Twitter</span>
                    </button>
                    <button
                      onClick={() => handleShare('linkedin')}
                      className="flex items-center gap-3 w-full px-4 py-2 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Linkedin size={20} className="text-blue-700" />
                      <span>LinkedIn</span>
                    </button>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Cover Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-12 rounded-2xl overflow-hidden shadow-2xl"
            >
              <img 
                src={post.coverImageUrl} 
                alt={title}
                className="w-full h-[400px] object-cover"
              />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="prose prose-lg max-w-none"
              style={{
                color: '#374151',
                lineHeight: '1.8'
              }}
            >
              <div 
                className="blog-content"
                dangerouslySetInnerHTML={{ __html: content }}
                style={{
                  fontSize: '1.125rem',
                  lineHeight: '1.8'
                }}
              />
            </motion.div>

            {/* Tags */}
            {post.tags.length > 0 && (
              <div className="mt-12 pt-8 border-t">
                <div className="flex items-center gap-3 flex-wrap">
                  <Tag size={20} className="text-gray-400" />
                  {post.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </motion.article>

          {/* Sidebar */}
          <motion.aside
            initial={{ opacity: 0, x: language === 'ar' ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="lg:col-span-4 space-y-6"
          >
            {/* Contact CTA Card */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-2xl p-6 shadow-xl sticky top-24">
              <h3 className="text-2xl font-bold mb-3">
                {language === 'ar' ? 'هل لديك مشروع؟' : 'Have a Project?'}
              </h3>
              <p className="text-blue-100 mb-6">
                {language === 'ar' 
                  ? 'تواصل معنا الآن للحصول على استشارة مجانية'
                  : 'Contact us now for a free consultation'}
              </p>
              <Link
                to="/contact-us"
                className="block w-full py-3 bg-white text-blue-600 text-center rounded-xl font-bold hover:bg-blue-50 transition-all"
              >
                {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
              </Link>
            </div>

            {/* Related Posts */}
            {relatedPosts.length > 0 && (
              <div className="bg-white rounded-2xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {language === 'ar' ? 'مقالات ذات صلة' : 'Related Articles'}
                </h3>
                <div className="space-y-4">
                  {relatedPosts.map((relatedPost) => (
                    <Link
                      key={relatedPost.id}
                      to={`/blog/${relatedPost.slug}`}
                      className="block group"
                    >
                      <div className="flex gap-3">
                        <img 
                          src={relatedPost.coverImageUrl}
                          alt={language === 'ar' ? relatedPost.titleAr : relatedPost.titleEn}
                          className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 mb-1">
                            {language === 'ar' ? relatedPost.titleAr : relatedPost.titleEn}
                          </h4>
                          <div className="text-xs text-gray-500 flex items-center gap-2">
                            <Calendar size={12} />
                            <span>{formatDate(relatedPost.publishedAt)}</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>

                <Link
                  to="/blog"
                  className="mt-6 flex items-center justify-center gap-2 text-blue-600 font-medium hover:gap-3 transition-all"
                >
                  <span>{language === 'ar' ? 'عرض جميع المقالات' : 'View All Articles'}</span>
                  {language === 'ar' ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
                </Link>
              </div>
            )}
          </motion.aside>
        </div>
      </div>

      {/* Custom Styles for Blog Content */}
      <style>{`
        .blog-content h2 {
          font-size: 2rem;
          font-weight: 700;
          color: #1f2937;
          margin-top: 2.5rem;
          margin-bottom: 1.25rem;
        }
        .blog-content h3 {
          font-size: 1.5rem;
          font-weight: 600;
          color: #374151;
          margin-top: 2rem;
          margin-bottom: 1rem;
        }
        .blog-content p {
          margin-bottom: 1.5rem;
        }
        .blog-content ul, .blog-content ol {
          margin-bottom: 1.5rem;
          ${language === 'ar' ? 'padding-right: 2rem;' : 'padding-left: 2rem;'}
        }
        .blog-content li {
          margin-bottom: 0.75rem;
        }
        .blog-content blockquote {
          border-${language === 'ar' ? 'right' : 'left'}: 4px solid #3b82f6;
          ${language === 'ar' ? 'padding-right: 1.5rem;' : 'padding-left: 1.5rem;'}
          margin: 2rem 0;
          font-style: italic;
          color: #4b5563;
          background: #f3f4f6;
          padding-top: 1rem;
          padding-bottom: 1rem;
          border-radius: 0.5rem;
        }
        .blog-content code {
          background: #f3f4f6;
          padding: 0.25rem 0.5rem;
          border-radius: 0.25rem;
          font-family: monospace;
          font-size: 0.9em;
        }
        .blog-content img {
          border-radius: 1rem;
          margin: 2rem 0;
          width: 100%;
        }
      `}</style>
    </div>
  );
}