import { useState, useEffect } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { useLanguage } from "../context/LanguageContext";
import { blogPostsApi, blogCategoriesApi, BlogPost, BlogCategory } from "../api/blogApi";
import { Search, Calendar, Clock, ArrowLeft, ArrowRight } from "lucide-react";
import { SEO } from "../components/SEO";
import { BreadcrumbSchema } from "../components/StructuredData";

export function Blog() {
  const { language, t } = useLanguage();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(6);

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    filterPosts();
  }, [posts, selectedCategory, searchQuery]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [postsData, categoriesData] = await Promise.all([
        blogPostsApi.getAll({ status: 'published' }).catch(() => []),
        blogCategoriesApi.getAll().catch(() => [])
      ]);
      setPosts(postsData || []);
      setCategories((categoriesData || []).filter(c => c.isActive));
    } catch (error) {
      console.error('Failed to fetch blog data:', error);
      // Set empty arrays on error
      setPosts([]);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  const filterPosts = () => {
    let filtered = [...posts];

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(post => post.categoryId === selectedCategory);
    }

    // Filter by search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(post => {
        const title = language === 'ar' ? post.titleAr : post.titleEn;
        const excerpt = language === 'ar' ? post.excerptAr : post.excerptEn;
        return title.toLowerCase().includes(query) || excerpt.toLowerCase().includes(query);
      });
    }

    setFilteredPosts(filtered);
  };

  const getCategoryName = (categoryId: string) => {
    const category = categories.find(c => c.id === categoryId);
    if (!category) return '';
    return language === 'ar' ? category.nameAr : category.nameEn;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const loadMore = () => {
    setVisibleCount(prev => prev + 6);
  };

  const displayedPosts = filteredPosts.slice(0, visibleCount);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30" dir={language === "ar" ? "rtl" : "ltr"}>
      {/* SEO Meta Tags */}
      <SEO
        title={language === "ar" ? "المدونة" : "Blog"}
        description={
          language === "ar"
            ? "اقرأ آخر المقالات والأخبار التقنية من مدونة SOFCore Systems. نصائح، دروس، وأفكار حول تطوير الويب والبرمجة."
            : "Read the latest articles and tech news from SOFCore Systems blog. Tips, tutorials, and insights about web development and programming."
        }
        keywords={
          language === "ar"
            ? "مدونة تقنية, مقالات برمجة, دروس تطوير الويب, أخبار تقنية, SOFCore"
            : "tech blog, programming articles, web development tutorials, tech news, SOFCore"
        }
        url="/blog"
      />
      
      {/* Breadcrumb Schema */}
      <BreadcrumbSchema
        items={[
          { name: language === "ar" ? "الرئيسية" : "Home", url: "/" },
          { name: language === "ar" ? "المدونة" : "Blog", url: "/blog" },
        ]}
      />
      
      {/* Hero Header */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4xIi8+PC9nPjwvc3ZnPg==')] opacity-10"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              {language === "ar" ? "المدونة" : "Blog"}
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              {language === "ar" 
                ? "أحدث المقالات والأخبار في عالم التقنية والتطوير"
                : "Latest articles and news in the world of technology and development"}
            </p>

            {/* Search Field */}
            <div className="relative max-w-xl mx-auto">
              <Search className={`absolute top-1/2 -translate-y-1/2 text-gray-400 ${language === "ar" ? "right-4" : "left-4"}`} size={20} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={language === "ar" ? "ابحث في المدونة..." : "Search blog..."}
                className={`w-full py-4 ${language === "ar" ? "pr-12 pl-4" : "pl-12 pr-4"} rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all`}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="bg-white border-b sticky top-0 z-40 shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-wrap gap-3 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory("")}
              className={`px-6 py-2.5 rounded-full font-medium transition-all ${
                selectedCategory === ""
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {language === "ar" ? "الكل" : "All"}
            </motion.button>
            
            {categories.map((category) => (
              <motion.button
                key={category.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2.5 rounded-full font-medium transition-all ${
                  selectedCategory === category.id
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {language === "ar" ? category.nameAr : category.nameEn}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden animate-pulse">
                  <div className="w-full h-64 bg-gray-200" />
                  <div className="p-6">
                    <div className="h-4 bg-gray-200 rounded mb-4" />
                    <div className="h-6 bg-gray-200 rounded mb-3" />
                    <div className="h-4 bg-gray-200 rounded mb-2" />
                    <div className="h-4 bg-gray-200 rounded w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredPosts.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-32 h-32 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                <Search size={48} className="text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {language === "ar" ? "لا توجد مقالات" : "No articles found"}
              </h3>
              <p className="text-gray-600">
                {language === "ar" ? "جرب البحث بكلمات أخرى أو اختر فئة مختلفة" : "Try different keywords or select another category"}
              </p>
            </div>
          ) : (
            <>
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  visible: { transition: { staggerChildren: 0.1 } }
                }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {displayedPosts.map((post, index) => (
                  <motion.article
                    key={post.id}
                    variants={{
                      hidden: { opacity: 0, y: 30 },
                      visible: { opacity: 1, y: 0 }
                    }}
                    whileHover={{ y: -8 }}
                    className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 group"
                  >
                    <Link to={`/blog/${post.slug}`} className="block">
                      {/* Cover Image */}
                      <div className="relative h-64 overflow-hidden">
                        <motion.img
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.4 }}
                          src={post.coverImageUrl}
                          alt={language === 'ar' ? post.titleAr : post.titleEn}
                          className="w-full h-full object-cover"
                        />
                        
                        {/* Category Badge */}
                        <div className={`absolute top-4 ${language === "ar" ? "right-4" : "left-4"}`}>
                          <span className="px-4 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-full shadow-lg">
                            {getCategoryName(post.categoryId)}
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        {/* Title */}
                        <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
                          {language === 'ar' ? post.titleAr : post.titleEn}
                        </h2>

                        {/* Excerpt */}
                        <p className="text-gray-600 mb-4 line-clamp-3">
                          {language === 'ar' ? post.excerptAr : post.excerptEn}
                        </p>

                        {/* Meta Info */}
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <Calendar size={16} />
                            <span>{formatDate(post.publishedAt)}</span>
                          </div>
                          {post.readingTime && (
                            <div className="flex items-center gap-1">
                              <Clock size={16} />
                              <span>{post.readingTime} {language === 'ar' ? 'دقيقة' : 'min'}</span>
                            </div>
                          )}
                        </div>

                        {/* Read More */}
                        <div className="mt-4 flex items-center gap-2 text-blue-600 font-medium group-hover:gap-3 transition-all">
                          <span>{language === 'ar' ? 'اقرأ المزيد' : 'Read More'}</span>
                          {language === 'ar' ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
                        </div>
                      </div>
                    </Link>
                  </motion.article>
                ))}
              </motion.div>

              {/* Load More Button */}
              {visibleCount < filteredPosts.length && (
                <div className="text-center mt-12">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={loadMore}
                    className="px-8 py-3 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition-colors shadow-lg"
                  >
                    {language === 'ar' ? 'عرض المزيد' : 'Load More'}
                  </motion.button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}