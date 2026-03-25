import { Link, useLocation, Outlet, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import {
  LayoutDashboard,
  FolderOpen,
  FileText,
  Settings,
  Users,
  LogOut,
  Menu,
  X,
  Image as ImageIcon,
  MessageSquare,
  Briefcase,
  Mail,
  BookOpen
} from "lucide-react";
import { useState, useEffect, Suspense } from "react";
import { getRoleName } from "../utils/permissions";
import { AdminLoadingFallback } from "./LoadingFallback.tsx";

export function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut, isLoading, hasPermission } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!isLoading && !user) {
      navigate("/admin/login");
    }
  }, [user, isLoading, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  // Menu items organized by sections with permissions
  const menuSections = [
    {
      label: "لوحة التحكم",
      items: [
        { 
          path: "/admin/dashboard", 
          icon: <LayoutDashboard size={20} />, 
          label: "لوحة التحكم",
          permission: 'view_dashboard' as const
        }
      ]
    },
    {
      label: "إدارة المحتوى",
      items: [
        { 
          path: "/admin/categories", 
          icon: <FolderOpen size={20} />, 
          label: "التصنيفات",
          permission: 'view_categories' as const
        },
        { 
          path: "/admin/projects", 
          icon: <ImageIcon size={20} />, 
          label: "المشاريع",
          permission: 'view_projects' as const
        },
        { 
          path: "/admin/blog-categories", 
          icon: <BookOpen size={20} />, 
          label: "فئات المدونة",
          permission: 'view_blog_categories' as const
        },
        { 
          path: "/admin/blog-posts", 
          icon: <FileText size={20} />, 
          label: "المقالات",
          permission: 'view_blog_posts' as const
        },
        { 
          path: "/admin/testimonials", 
          icon: <MessageSquare size={20} />, 
          label: "آراء العملاء",
          permission: 'view_testimonials' as const
        }
      ]
    },
    {
      label: "إدارة التوظيف",
      items: [
        { 
          path: "/admin/careers", 
          icon: <Briefcase size={20} />, 
          label: "الوظائف",
          permission: 'view_careers' as const
        },
        { 
          path: "/admin/job-applications", 
          icon: <Users size={20} />, 
          label: "طلبات التوظيف",
          permission: 'view_job_applications' as const
        }
      ]
    },
    {
      label: "إدارة الرسائل",
      items: [
        { 
          path: "/admin/contact-messages", 
          icon: <Mail size={20} />, 
          label: "رسائل التواصل",
          permission: 'view_contact_messages' as const
        }
      ]
    },
    {
      label: "إدارة النظام",
      items: [
        { 
          path: "/admin/users", 
          icon: <Users size={20} />, 
          label: "المستخدمين",
          permission: 'view_users' as const
        },
        { 
          path: "/admin/settings", 
          icon: <Settings size={20} />, 
          label: "الإعدادات",
          permission: 'view_settings' as const
        }
      ]
    }
  ];

  // Filter menu sections based on user permissions
  const filteredMenuSections = menuSections.map(section => ({
    ...section,
    items: section.items.filter(item => hasPermission(item.permission))
  })).filter(section => section.items.length > 0);

  const handleSignOut = () => {
    signOut();
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Sidebar */}
      <aside
        className={`fixed top-0 right-0 h-screen w-64 bg-[#1a1a2e] text-white transform transition-transform duration-300 z-50 flex flex-col ${ 
          sidebarOpen ? "translate-x-0" : "translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="p-6 border-b border-gray-700 flex-shrink-0">
          <h1 className="text-2xl font-bold">نظام CMS</h1>
          <p className="text-gray-400 text-sm mt-1">لوحة التحكم</p>
        </div>

        <nav className="p-4 space-y-6 flex-1 overflow-y-auto">
          {filteredMenuSections.map((section, idx) => (
            <div key={idx}>
              {section.label !== "لوحة التحكم" && (
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-4 mb-2">
                  {section.label}
                </h3>
              )}
              <div className="space-y-1">
                {section.items.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      location.pathname === item.path
                        ? "bg-blue-600 text-white"
                        : "text-gray-300 hover:bg-gray-800"
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-700 bg-[#1a1a2e] flex-shrink-0">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="font-bold">{user.name[0]}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{user.name}</p>
              <p className="text-sm text-gray-400 truncate">{getRoleName(user.role, 'ar')}</p>
            </div>
          </div>
          <button
            onClick={handleSignOut}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
          >
            <LogOut size={18} />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="lg:mr-64">
        {/* Top Bar */}
        <header className="bg-white shadow-sm sticky top-0 z-30">
          <div className="flex items-center justify-between px-6 py-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden text-gray-700"
            >
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            
            <div className="flex items-center gap-4">
              <Link
                to="/"
                target="_blank"
                className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
              >
                عرض الموقع ←
              </Link>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">
          <Suspense fallback={<AdminLoadingFallback />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
}