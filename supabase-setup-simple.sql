-- ============================================
-- RIZEEWEB HIRING SYSTEM - SIMPLE SETUP
-- Run this in parts if needed
-- ============================================

-- PART 1: Create the applications table
CREATE TABLE IF NOT EXISTS applications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  position TEXT NOT NULL,
  portfolio_url TEXT,
  cover_letter TEXT NOT NULL,
  resume_url TEXT NOT NULL,
  status TEXT DEFAULT 'new'
);
