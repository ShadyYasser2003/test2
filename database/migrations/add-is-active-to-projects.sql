-- Add is_active column to projects table if not exists
-- This allows hiding/showing projects without changing their published status

-- Add is_active column
ALTER TABLE projects 
ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT true;

-- Add comment to explain the field
COMMENT ON COLUMN projects.is_active IS 'Whether the project is visible to public (different from draft/published status)';

-- Create index for better performance
CREATE INDEX IF NOT EXISTS idx_projects_active ON projects(is_active);
