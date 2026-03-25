import { createContext, useContext, useState, useEffect, ReactNode, useMemo, useCallback } from "react";
import { supabase } from "../../lib/supabase.ts";
import { toast } from "sonner";
import { UserRole } from "../../lib/types";
import { hasPermission, Permission } from "../utils/permissions";

interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

interface AuthContextType {
  user: AuthUser | null;
  accessToken: string | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => void;
  isAdmin: boolean;
  isSuperAdmin: boolean;
  hasPermission: (permission: Permission) => boolean;
}

// Create a default context value for better error handling
const defaultAuthContext: AuthContextType = {
  user: null,
  accessToken: null,
  isLoading: true,
  signIn: async () => {
    throw new Error("AuthProvider not initialized");
  },
  signOut: () => {
    throw new Error("AuthProvider not initialized");
  },
  isAdmin: false,
  isSuperAdmin: false,
  hasPermission: () => false,
};

const AuthContext = createContext<AuthContextType>(defaultAuthContext);

// Default demo users for fallback with all roles
const DEMO_USERS = [
  {
    id: '1',
    email: 'superadmin@sofcore.com',
    password: 'super123',
    name: 'المدير الأعلى',
    role: 'super_admin' as UserRole
  },
  {
    id: '2',
    email: 'admin@sofcore.com',
    password: 'admin123',
    name: 'مدير النظام',
    role: 'admin' as UserRole
  },
  {
    id: '3',
    email: 'editor@sofcore.com',
    password: 'editor123',
    name: 'محرر المحتوى',
    role: 'editor' as UserRole
  },
  {
    id: '4',
    email: 'viewer@sofcore.com',
    password: 'viewer123',
    name: 'مشاهد',
    role: 'viewer' as UserRole
  }
];

// Check if Supabase is connected
let supabaseAvailable = false;
let supabaseChecked = false;

async function checkSupabaseConnection(): Promise<boolean> {
  if (supabaseChecked) return supabaseAvailable;
  
  try {
    // Just check if we can connect to Supabase, don't query cms_users
    const { error } = await supabase.from('categories').select('id').limit(1);
    supabaseAvailable = !error;
    supabaseChecked = true;
    return supabaseAvailable;
  } catch (err) {
    supabaseAvailable = false;
    supabaseChecked = true;
    return false;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored auth data
    const storedToken = localStorage.getItem('cms_access_token');
    const storedUser = localStorage.getItem('cms_user');
    
    if (storedToken && storedUser) {
      setAccessToken(storedToken);
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    try {
      // First, try demo authentication (prioritize fallback for reliability)
      const demoUser = DEMO_USERS.find(
        u => u.email === email && u.password === password
      );
      
      if (demoUser) {
        // Use demo authentication
        const authUser: AuthUser = {
          id: demoUser.id,
          email: demoUser.email,
          name: demoUser.name,
          role: demoUser.role
        };
        
        const token = 'demo_token_' + Date.now();
        
        setAccessToken(token);
        setUser(authUser);
        
        localStorage.setItem('cms_access_token', token);
        localStorage.setItem('cms_user', JSON.stringify(authUser));
        
        toast.success('تم تسجيل الدخول بنجاح');
        return;
      }
      
      // If not a demo user, try Supabase
      const isConnected = await checkSupabaseConnection();
      
      if (!isConnected) {
        throw new Error('بيانات الدخول غير صحيحة');
      }

      // Try to authenticate from cms_users table with bcrypt
      const { data: userData, error: userError } = await supabase
        .from('cms_users')
        .select('id, email, name, role, is_active, password_hash')
        .eq('email', email)
        .single();

      if (userError || !userData) {
        // If user not found in cms_users, try Supabase Auth as fallback
        const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
          email,
          password
        });

        if (authError || !authData.user || !authData.session) {
          throw new Error('بيانات الدخول غير صحيحة');
        }

        // Get user data from cms_users for Auth users
        const { data: authUserData, error: authUserError } = await supabase
          .from('cms_users')
          .select('id, email, name, role, is_active')
          .eq('email', email)
          .single();

        if (authUserError || !authUserData) {
          throw new Error('بيانات الدخول غير صحيحة');
        }

        if (!authUserData.is_active) {
          throw new Error('هذا الحساب غير نشط');
        }

        const authUser: AuthUser = {
          id: authUserData.id,
          email: authUserData.email,
          name: authUserData.name,
          role: authUserData.role
        };

        setAccessToken(authData.session.access_token);
        setUser(authUser);
        
        localStorage.setItem('cms_access_token', authData.session.access_token);
        localStorage.setItem('cms_user', JSON.stringify(authUser));
        
        toast.success('تم تسجيل الدخول بنجاح');
        return;
      }

      // Check if user is active
      if (!userData.is_active) {
        throw new Error('هذا الحساب غير نشط');
      }

      // If password_hash exists, verify with bcrypt
      if (userData.password_hash) {
        const bcrypt = await import('bcryptjs');
        const isValid = await bcrypt.compare(password, userData.password_hash);
        
        if (!isValid) {
          throw new Error('بيانات الدخول غير صحيحة');
        }

        // Authentication successful
        const authUser: AuthUser = {
          id: userData.id,
          email: userData.email,
          name: userData.name,
          role: userData.role
        };

        const token = 'local_token_' + Date.now();
        
        setAccessToken(token);
        setUser(authUser);
        
        localStorage.setItem('cms_access_token', token);
        localStorage.setItem('cms_user', JSON.stringify(authUser));
        
        toast.success('تم تسجيل الدخول بنجاح');
        return;
      }

      // No password_hash, try Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (authError || !authData.user || !authData.session) {
        throw new Error('بيانات الدخول غير صحيحة');
      }

      const authUser: AuthUser = {
        id: userData.id,
        email: userData.email,
        name: userData.name,
        role: userData.role
      };

      setAccessToken(authData.session.access_token);
      setUser(authUser);
      
      localStorage.setItem('cms_access_token', authData.session.access_token);
      localStorage.setItem('cms_user', JSON.stringify(authUser));
      
      toast.success('تم تسجيل الدخول بنجاح');
    } catch (error: any) {
      console.error('Sign in error:', error);
      const errorMessage = error.message || 'بيانات الدخول غير صحيحة';
      toast.error(errorMessage);
      throw new Error(errorMessage);
    }
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
    setAccessToken(null);
    localStorage.removeItem('cms_access_token');
    localStorage.removeItem('cms_user');
    supabase.auth.signOut().catch(console.error);
    toast.success('تم تسجيل الخروج بنجاح');
  }, []);

  const checkUserPermission = useCallback((permission: Permission): boolean => {
    if (!user) return false;
    return hasPermission(user.role, permission);
  }, [user]);

  const contextValue = useMemo(
    () => ({
      user,
      accessToken,
      isLoading,
      signIn,
      signOut,
      isAdmin: user?.role === 'admin' || user?.role === 'super_admin',
      isSuperAdmin: user?.role === 'super_admin',
      hasPermission: checkUserPermission,
    }),
    [user, accessToken, isLoading, signIn, signOut, checkUserPermission]
  );

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  // With the default context value, we should never get undefined
  // But we can check if the provider is properly initialized
  if (context === defaultAuthContext) {
    console.warn("useAuth called but AuthProvider may not be properly initialized");
  }
  return context;
}