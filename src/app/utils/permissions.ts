import { UserRole } from '../lib/types';

// Define all permissions in the system
export type Permission =
  | 'view_dashboard'
  | 'view_categories'
  | 'manage_categories'
  | 'view_projects'
  | 'manage_projects'
  | 'view_blog_categories'
  | 'manage_blog_categories'
  | 'view_blog_posts'
  | 'manage_blog_posts'
  | 'view_testimonials'
  | 'manage_testimonials'
  | 'view_careers'
  | 'manage_careers'
  | 'view_job_applications'
  | 'manage_job_applications'
  | 'view_contact_messages'
  | 'manage_contact_messages'
  | 'view_users'
  | 'manage_users'
  | 'view_settings'
  | 'manage_settings';

// Define permissions for each role
const rolePermissions: Record<UserRole, Permission[]> = {
  super_admin: [
    'view_dashboard',
    'view_categories',
    'manage_categories',
    'view_projects',
    'manage_projects',
    'view_blog_categories',
    'manage_blog_categories',
    'view_blog_posts',
    'manage_blog_posts',
    'view_testimonials',
    'manage_testimonials',
    'view_careers',
    'manage_careers',
    'view_job_applications',
    'manage_job_applications',
    'view_contact_messages',
    'manage_contact_messages',
    'view_users',
    'manage_users',
    'view_settings',
    'manage_settings',
  ],
  admin: [
    'view_dashboard',
    'view_categories',
    'manage_categories',
    'view_projects',
    'manage_projects',
    'view_blog_categories',
    'manage_blog_categories',
    'view_blog_posts',
    'manage_blog_posts',
    'view_testimonials',
    'manage_testimonials',
    'view_careers',
    'manage_careers',
    'view_job_applications',
    'manage_job_applications',
    'view_contact_messages',
    'manage_contact_messages',
    'view_settings',
  ],
  editor: [
    'view_dashboard',
    'view_blog_categories',
    'view_blog_posts',
    'manage_blog_posts',
    'view_testimonials',
  ],
  viewer: [
    'view_dashboard',
  ],
};

// Navigation items and their required permissions
export interface NavigationItem {
  path: string;
  icon: string;
  label: string;
  permission: Permission;
}

// Helper function to check if a role has a specific permission
export function hasPermission(role: UserRole, permission: Permission): boolean {
  return rolePermissions[role]?.includes(permission) || false;
}

// Helper function to check if a role has any of the permissions
export function hasAnyPermission(role: UserRole, permissions: Permission[]): boolean {
  return permissions.some(permission => hasPermission(role, permission));
}

// Helper function to check if a role has all of the permissions
export function hasAllPermissions(role: UserRole, permissions: Permission[]): boolean {
  return permissions.every(permission => hasPermission(role, permission));
}

// Get all permissions for a role
export function getRolePermissions(role: UserRole): Permission[] {
  return rolePermissions[role] || [];
}

// Check if user can view a section
export function canView(role: UserRole, section: string): boolean {
  const viewPermission = `view_${section}` as Permission;
  return hasPermission(role, viewPermission);
}

// Check if user can manage a section
export function canManage(role: UserRole, section: string): boolean {
  const managePermission = `manage_${section}` as Permission;
  return hasPermission(role, managePermission);
}

// Role display names
export const roleNames: Record<UserRole, { ar: string; en: string }> = {
  super_admin: { ar: 'مدير أعلى', en: 'Super Admin' },
  admin: { ar: 'مدير', en: 'Admin' },
  editor: { ar: 'محرر', en: 'Editor' },
  viewer: { ar: 'مشاهد', en: 'Viewer' },
};

// Get role display name
export function getRoleName(role: UserRole, language: 'ar' | 'en' = 'ar'): string {
  return roleNames[role]?.[language] || role;
}

// Get available roles for a user to assign (a user can only assign roles equal to or lower than their own)
export function getAssignableRoles(currentUserRole: UserRole): UserRole[] {
  const roleHierarchy: UserRole[] = ['super_admin', 'admin', 'editor', 'viewer'];
  const currentRoleIndex = roleHierarchy.indexOf(currentUserRole);
  
  // Return roles from current role and below
  return roleHierarchy.slice(currentRoleIndex);
}

// Role colors for UI
export const roleColors: Record<UserRole, string> = {
  super_admin: 'bg-red-100 text-red-800',
  admin: 'bg-purple-100 text-purple-800',
  editor: 'bg-blue-100 text-blue-800',
  viewer: 'bg-gray-100 text-gray-800',
};
