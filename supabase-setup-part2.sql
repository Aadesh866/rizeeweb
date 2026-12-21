-- ============================================
-- PART 2: Add indexes (run AFTER part 1)
-- ============================================

CREATE INDEX IF NOT EXISTS idx_applications_created_at ON applications(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_applications_position ON applications(position);
CREATE INDEX IF NOT EXISTS idx_applications_status ON applications(status);
