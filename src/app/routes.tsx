import { createBrowserRouter } from "react-router";
import { lazy } from "react";

// Eager load critical components
import { Layout } from "./components/Layout.tsx";
import { AdminLayout } from "./components/AdminLayout.tsx";

// Lazy load all pages for better performance
const Home = lazy(() => import("./pages/Home.tsx").then(m => ({ default: m.Home })));
const About = lazy(() => import("./pages/About.tsx").then(m => ({ default: m.About })));
const Services = lazy(() => import("./pages/Services.tsx").then(m => ({ default: m.Services })));
const Portfolio = lazy(() => import("./pages/Portfolio.tsx").then(m => ({ default: m.Portfolio })));
const ProjectDetails = lazy(() => import("./pages/ProjectDetails.tsx").then(m => ({ default: m.ProjectDetails })));
const CategoryDetail = lazy(() => import("./pages/CategoryDetail.tsx").then(m => ({ default: m.CategoryDetail })));
const Testimonials = lazy(() => import("./pages/Testimonials.tsx").then(m => ({ default: m.Testimonials })));
const Blog = lazy(() => import("./pages/Blog.tsx").then(m => ({ default: m.Blog })));
const BlogDetails = lazy(() => import("./pages/BlogDetails.tsx").then(m => ({ default: m.BlogDetails })));
const JoinUs = lazy(() => import("./pages/JoinUs.tsx").then(m => ({ default: m.JoinUs })));
const ContactUs = lazy(() => import("./pages/ContactUs").then(m => ({ default: m.default })));
const NotFound = lazy(() => import("./pages/NotFound.tsx").then(m => ({ default: m.NotFound })));

// Lazy load admin pages
const AdminLogin = lazy(() => import("./pages/admin/AdminLogin.tsx").then(m => ({ default: m.AdminLogin })));
const Dashboard = lazy(() => import("./pages/admin/Dashboard.tsx").then(m => ({ default: m.Dashboard })));
const Categories = lazy(() => import("./pages/admin/Categories.tsx").then(m => ({ default: m.Categories })));
const Projects = lazy(() => import("./pages/admin/Projects.tsx").then(m => ({ default: m.Projects })));
const Settings = lazy(() => import("./pages/admin/Settings.tsx").then(m => ({ default: m.Settings })));
const Users = lazy(() => import("./pages/admin/Users.tsx").then(m => ({ default: m.Users })));
const TestimonialsList = lazy(() => import("./pages/admin/TestimonialsList.tsx").then(m => ({ default: m.TestimonialsList })));
const TestimonialsForm = lazy(() => import("./pages/admin/TestimonialsForm.tsx").then(m => ({ default: m.TestimonialsForm })));
const BlogCategories = lazy(() => import("./pages/admin/BlogCategories.tsx").then(m => ({ default: m.BlogCategories })));
const BlogPosts = lazy(() => import("./pages/admin/BlogPosts.tsx").then(m => ({ default: m.BlogPosts })));
const BlogPostForm = lazy(() => import("./pages/admin/BlogPostForm.tsx").then(m => ({ default: m.BlogPostForm })));
const Careers = lazy(() => import("./pages/admin/Careers.tsx").then(m => ({ default: m.Careers })));
const JobApplications = lazy(() => import("./pages/admin/JobApplications.tsx").then(m => ({ default: m.JobApplications })));
const ContactMessages = lazy(() => import("./pages/admin/ContactMessages").then(m => ({ default: m.default })));

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "services", Component: Services },
      { path: "portfolio", Component: Portfolio },
      { path: "portfolio/:slug", Component: ProjectDetails },
      { path: "category/:slug", Component: CategoryDetail },
      { path: "testimonials", Component: Testimonials },
      { path: "blog", Component: Blog },
      { path: "blog/:slug", Component: BlogDetails },
      { path: "join-us", Component: JoinUs },
      { path: "contact-us", Component: ContactUs },
      { path: "*", Component: NotFound },
    ],
  },
  {
    path: "/admin/login",
    Component: AdminLogin,
  },
  {
    path: "/admin",
    Component: AdminLayout,
    children: [
      { index: true, Component: Dashboard },
      { path: "dashboard", Component: Dashboard },
      { path: "categories", Component: Categories },
      { path: "projects", Component: Projects },
      { path: "settings", Component: Settings },
      { path: "users", Component: Users },
      { path: "testimonials", Component: TestimonialsList },
      { path: "testimonials/new", Component: TestimonialsForm },
      { path: "testimonials/edit/:id", Component: TestimonialsForm },
      { path: "blog-categories", Component: BlogCategories },
      { path: "blog-posts", Component: BlogPosts },
      { path: "blog-posts/new", Component: BlogPostForm },
      { path: "blog-posts/edit/:id", Component: BlogPostForm },
      { path: "careers", Component: Careers },
      { path: "job-applications", Component: JobApplications },
      { path: "contact-messages", Component: ContactMessages },
    ],
  },
]);