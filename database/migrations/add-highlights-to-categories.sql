-- Add highlights fields to categories table
-- This migration adds support for storing category highlights in both Arabic and English

-- Add highlights_ar column
ALTER TABLE categories 
ADD COLUMN IF NOT EXISTS highlights_ar TEXT;

-- Add highlights_en column
ALTER TABLE categories 
ADD COLUMN IF NOT EXISTS highlights_en TEXT;

-- Add comment to explain the fields
COMMENT ON COLUMN categories.highlights_ar IS 'Arabic highlights/features for the category (one per line)';
COMMENT ON COLUMN categories.highlights_en IS 'English highlights/features for the category (one per line)';
