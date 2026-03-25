import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { blogPostsApi, blogCategoriesApi } from "../../api/blogApi";
import { categoriesApi, projectsApi, usersApi, testimonialsApi } from "../../../lib/api";
import { FolderOpen, Image as ImageIcon, Users, MessageSquare, BookOpen, FileText } from "lucide-react";
import { Link } from "react-router";

interface DashboardStats {
  categories: number;
  projects: number;
  users: number;
  blogCategories: number;
  blogPosts: number;
  testimonials: number;
}

export function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats>({
    categories: 0,
    projects: 0,
    users: 0,
    blogCategories: 0,
    blogPosts: 0,
    testimonials: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    setLoading(true);
    
    try {
      // Fetch all stats in parallel
      const [
        categoriesData,
        projectsData,
        usersData,
        blogCatsData,
        blogPostsData,
        testimonialsData
      ] = await Promise.all([
        categoriesApi.getAll().catch(() => ({ data: [] })),
        projectsApi.getAll().catch(() => ({ data: [] })),
        usersApi.getAll().catch(() => ({ data: [] })),
        blogCategoriesApi.getAll().catch(() => []),
        blogPostsApi.getAll().catch(() => []),
        testimonialsApi.getAllAdmin().catch(() => ({ data: [] }))
      ]);
      
      setStats({
        categories: categoriesData.data?.length || 0,
        projects: projectsData.data?.length || 0,
        users: usersData.data?.length || 0,
        blogCategories: Array.isArray(blogCatsData) ? blogCatsData.length : 0,
        blogPosts: Array.isArray(blogPostsData) ? blogPostsData.length : 0,
        testimonials: testimonialsData.data?.length || 0,
      });
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
    
    setLoading(false);
  };

  const statCards = [
    {
      title: "التصنيفات",
      value: stats.categories,
      icon: <FolderOpen size={32} />,
      color: "bg-blue-500",
      link: "/admin/categories"
    },
    {
      title: "المشاريع",
      value: stats.projects,
      icon: <ImageIcon size={32} />,
      color: "bg-green-500",
      link: "/admin/projects"
    },
    ...(user?.role === 'admin' ? [{
      title: "المستخدمين",
      value: stats.users,
      icon: <Users size={32} />,
      color: "bg-orange-500",
      link: "/admin/users"
    }] : []),
    {
      title: "فئات المدونة",
      value: stats.blogCategories,
      icon: <BookOpen size={32} />,
      color: "bg-indigo-500",
      link: "/admin/blog-categories"
    },
    {
      title: "مقالات المدونة",
      value: stats.blogPosts,
      icon: <FileText size={32} />,
      color: "bg-pink-500",
      link: "/admin/blog-posts"
    },
    {
      title: "آراء العملاء",
      value: stats.testimonials,
      icon: <MessageSquare size={32} />,
      color: "bg-purple-500",
      link: "/admin/testimonials"
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">مرحباً، {user?.name}!</h1>
        <p className="text-gray-600">إليك نظرة عامة على نظام إدارة المحتوى</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((card) => (
          <Link
            key={card.title}
            to={card.link}
            className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">{card.title}</p>
                <p className="text-3xl font-bold text-gray-900">{card.value}</p>
              </div>
              <div className={`${card.color} text-white p-4 rounded-lg`}>
                {card.icon}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">إجراءات سريعة</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/admin/categories"
            className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all"
          >
            <FolderOpen size={24} className="text-blue-600" />
            <div>
              <p className="font-semibold text-gray-900">إدارة التصنيفات</p>
              <p className="text-sm text-gray-600">تنظيم وإضافة التصنيفات</p>
            </div>
          </Link>

          <Link
            to="/admin/projects"
            className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-all"
          >
            <ImageIcon size={24} className="text-green-600" />
            <div>
              <p className="font-semibold text-gray-900">إدارة المشاريع</p>
              <p className="text-sm text-gray-600">عرض وإضافة أعمالك</p>
            </div>
          </Link>

          <Link
            to="/admin/blog-posts"
            className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-pink-500 hover:bg-pink-50 transition-all"
          >
            <FileText size={24} className="text-pink-600" />
            <div>
              <p className="font-semibold text-gray-900">إدارة المقالات</p>
              <p className="text-sm text-gray-600">إنشاء وتعديل المقالات</p>
            </div>
          </Link>
        </div>
      </div>

      {/* Getting Started Guide */}
      
    </div>
  );
}