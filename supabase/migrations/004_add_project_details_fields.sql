-- Add new fields to projects table for project details page
ALTER TABLE projects 
ADD COLUMN IF NOT EXISTS gallery_images TEXT[],
ADD COLUMN IF NOT EXISTS key_features TEXT[];

-- Update existing projects to have empty arrays if null
UPDATE projects 
SET 
  gallery_images = COALESCE(gallery_images, ARRAY[]::TEXT[]),
  key_features = COALESCE(key_features, ARRAY[]::TEXT[])
WHERE gallery_images IS NULL OR key_features IS NULL;
