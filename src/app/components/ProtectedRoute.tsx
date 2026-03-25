import { ReactNode } from "react";
import { useAuth } from "../context/AuthContext";
import { Permission } from "../utils/permissions";
import { AlertTriangle } from "lucide-react";

interface ProtectedRouteProps {
  children: ReactNode;
  permission?: Permission;
  requireAdmin?: boolean;
  requireSuperAdmin?: boolean;
}

export function ProtectedRoute({ 
  children, 
  permission,
  requireAdmin = false,
  requireSuperAdmin = false
}: ProtectedRouteProps) {
  const { user, hasPermission: checkPermission, isAdmin, isSuperAdmin } = useAuth();

  // If no user, show unauthorized
  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">غير مصرح</h2>
          <p className="text-gray-600">يجب تسجيل الدخول للوصول إلى هذه الصفحة</p>
        </div>
      </div>
    );
  }

  // Check super admin requirement
  if (requireSuperAdmin && !isSuperAdmin) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">غير مصرح</h2>
          <p className="text-gray-600">هذه الصفحة متاحة فقط للمديرين الأعلى</p>
        </div>
      </div>
    );
  }

  // Check admin requirement
  if (requireAdmin && !isAdmin) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">غير مصرح</h2>
          <p className="text-gray-600">هذه الصفحة متاحة فقط للمديرين</p>
        </div>
      </div>
    );
  }

  // Check specific permission
  if (permission && !checkPermission(permission)) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">غير مصرح</h2>
          <p className="text-gray-600">ليس لديك صلاحية للوصول إلى هذه الصفحة</p>
          <p className="text-sm text-gray-500 mt-2">الصلاحية المطلوبة: {permission}</p>
        </div>
      </div>
    );
  }

  // If all checks pass, render children
  return <>{children}</>;
}
