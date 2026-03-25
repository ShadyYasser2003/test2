import { Link } from "react-router";
import { Home, AlertCircle } from "lucide-react";

export function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-gray-50">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="text-blue-600 mb-6 flex justify-center">
            <AlertCircle size={80} />
          </div>
          <h1 className="text-6xl md:text-8xl mb-6 text-gray-800">404</h1>
          <h2 className="text-3xl md:text-4xl mb-6">الصفحة غير موجودة</h2>
          <p className="text-gray-600 text-lg mb-8">
            عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها إلى موقع آخر
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              <Home size={20} />
              <span>العودة إلى الصفحة الرئيسية</span>
            </Link>
            <Link
              to="/contact-us"
              className="inline-flex items-center justify-center gap-2 bg-white text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-lg hover:bg-blue-50 transition-colors font-medium"
            >
              <span>اتصل بنا</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}