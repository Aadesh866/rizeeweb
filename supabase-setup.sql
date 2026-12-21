-- ============================================
-- RIZEEWEB HIRING SYSTEM - DATABASE SETUP
-- ============================================
-- Run this in Supabase SQL Editor:
-- Dashboard -> SQL Editor -> New Query -> Paste & Run
-- ============================================

-- Create applications table
CREATE TABLE IF NOT EXISTS applications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  position TEXT NOT NULL CHECK (position IN ('AI Front-End Developer', 'Sales Representative')),
  portfolio_url TEXT,
  cover_letter TEXT NOT NULL,
  resume_url TEXT NOT NULL,
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'reviewing', 'shortlisted', 'rejected', 'interviewed', 'hired'))
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_applications_created_at ON applications(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_applications_position ON applications(position);
CREATE INDEX IF NOT EXISTS idx_applications_status ON applications(status);

-- Enable Row Level Security (RLS)
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;

-- Policy: Allow public to INSERT (so anyone can apply)
CREATE POLICY "Anyone can submit applications"
  ON applications
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Policy: Only authenticated users can SELECT (for admin dashboard)
CREATE POLICY "Authenticated users can view applications"
  ON applications
  FOR SELECT
  TO authenticated
  USING (true);

-- Policy: Only authenticated users can UPDATE status
CREATE POLICY "Authenticated users can update applications"
  ON applications
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- ============================================
-- STORAGE BUCKET SETUP (Do this in Dashboard)
-- ============================================
-- 1. Go to Storage in left sidebar
-- 2. Click "New Bucket"
-- 3. Name: "resumes"
-- 4. Set to PUBLIC (so we can access resume links)
-- 5. Max file size: 5MB
-- ============================================

-- Create storage bucket (run after creating it in UI)
INSERT INTO storage.buckets (id, name, public)
VALUES ('resumes', 'resumes', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policy: Allow public uploads
CREATE POLICY "Anyone can upload resumes"
  ON storage.objects
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (bucket_id = 'resumes');

-- Storage policy: Public read access
CREATE POLICY "Public read access for resumes"
  ON storage.objects
  FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'resumes');
