-- BAEN Community Portal: new profile fields (Areas of Interest, networking goals, student info)
-- Run once in psql, connected to the "alumni" database as dbadmin:
--   \i C:/Users/inthe/untitled/backend/migrations/2026-10-connect-directory.sql
-- Safe to re-run: every statement checks whether it was already applied.

BEGIN;

ALTER TABLE alumni
  ADD COLUMN IF NOT EXISTS interests        TEXT[] NOT NULL DEFAULT '{}',  -- multi-select Areas of Interest
  ADD COLUMN IF NOT EXISTS networking_goals TEXT[] NOT NULL DEFAULT '{}',  -- "What are you looking to gain?"
  ADD COLUMN IF NOT EXISTS major            TEXT,                          -- students
  ADD COLUMN IF NOT EXISTS hometown         TEXT,                          -- students
  ADD COLUMN IF NOT EXISTS grad_year        TEXT;                          -- students: expected graduation

-- Start everyone's interests from the single Industry Category they already picked
UPDATE alumni
SET interests = ARRAY[industry_category]
WHERE industry_category IS NOT NULL AND industry_category <> '' AND interests = '{}';

COMMIT;

-- Check: \d alumni should now list the five new columns
