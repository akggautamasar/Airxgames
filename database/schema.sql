-- AirBrain — Optional Cloud Sync Database Schema (PostgreSQL / Supabase)
-- Local-first by default; cloud sync is strictly opt-in.

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS user_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_uid UUID UNIQUE,
  display_name TEXT NOT NULL DEFAULT 'Learner',
  age_group TEXT NOT NULL DEFAULT 'adult' CHECK (age_group IN ('youth', 'adult', 'older_adult')),
  theme TEXT NOT NULL DEFAULT 'light',
  accessibility JSONB NOT NULL DEFAULT '{"reducedMotion":false,"highContrast":false,"dyslexiaFont":false,"sound":true,"dailyLimitMin":30,"breakIntervalMin":15}'::jsonb,
  xp INTEGER NOT NULL DEFAULT 0,
  level INTEGER NOT NULL DEFAULT 1,
  streak_days INTEGER NOT NULL DEFAULT 0,
  telemetry_consent BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS game_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  game_id INTEGER NOT NULL CHECK (game_id BETWEEN 1 AND 100),
  category TEXT NOT NULL,
  mode TEXT NOT NULL,
  difficulty_level NUMERIC(4,1) NOT NULL,
  accuracy NUMERIC(5,4) NOT NULL CHECK (accuracy BETWEEN 0 AND 1),
  avg_reaction_ms INTEGER,
  max_sequence_length INTEGER,
  normalized_score INTEGER NOT NULL CHECK (normalized_score BETWEEN 0 AND 100),
  duration_sec INTEGER NOT NULL,
  is_unfamiliar_transfer BOOLEAN NOT NULL DEFAULT FALSE,
  played_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS adaptive_states (
  user_id UUID NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  game_id INTEGER NOT NULL CHECK (game_id BETWEEN 1 AND 100),
  mode TEXT NOT NULL DEFAULT 'intermediate',
  current_level NUMERIC(4,1) NOT NULL DEFAULT 3.0,
  best_level NUMERIC(4,1) NOT NULL DEFAULT 3.0,
  best_score INTEGER NOT NULL DEFAULT 0,
  error_patterns JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, game_id)
);

CREATE TABLE IF NOT EXISTS baseline_assessments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  form_version TEXT NOT NULL CHECK (form_version IN ('A', 'B')),
  domain_scores JSONB NOT NULL,
  taken_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  next_recommended_at TIMESTAMPTZ NOT NULL DEFAULT (NOW() + INTERVAL '30 days')
);

CREATE TABLE IF NOT EXISTS memory_palaces (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  subject TEXT NOT NULL DEFAULT 'General',
  environment_type TEXT NOT NULL DEFAULT 'house',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS palace_stations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  palace_id UUID NOT NULL REFERENCES memory_palaces(id) ON DELETE CASCADE,
  order_index INTEGER NOT NULL,
  location_name TEXT NOT NULL,
  cue_item TEXT NOT NULL,
  association_image TEXT,
  study_note TEXT,
  x_percent NUMERIC(5,2),
  y_percent NUMERIC(5,2)
);

CREATE TABLE IF NOT EXISTS flashcards_fsrs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  deck TEXT NOT NULL DEFAULT 'General',
  front TEXT NOT NULL,
  back TEXT NOT NULL,
  stability NUMERIC(8,3) NOT NULL DEFAULT 0,
  difficulty NUMERIC(5,3) NOT NULL DEFAULT 5.0,
  reps INTEGER NOT NULL DEFAULT 0,
  lapses INTEGER NOT NULL DEFAULT 0,
  leitner_box INTEGER NOT NULL DEFAULT 1,
  state TEXT NOT NULL DEFAULT 'new',
  due_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_reviewed_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS academy_mastery (
  user_id UUID NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  technique_id TEXT NOT NULL,
  mastery_percent INTEGER NOT NULL DEFAULT 0 CHECK (mastery_percent BETWEEN 0 AND 100),
  completed_exercises INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, technique_id)
);

CREATE TABLE IF NOT EXISTS real_world_exercise_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  exercise_id TEXT NOT NULL,
  duration_min INTEGER NOT NULL,
  self_rating INTEGER CHECK (self_rating BETWEEN 1 AND 5),
  reflection TEXT,
  logged_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS research_papers (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  authors TEXT NOT NULL,
  publication_year INTEGER NOT NULL,
  journal TEXT NOT NULL,
  doi TEXT NOT NULL,
  source_url TEXT NOT NULL,
  study_design TEXT NOT NULL,
  evidence_level TEXT NOT NULL,
  findings TEXT NOT NULL,
  limitations TEXT NOT NULL
);

-- Row-Level Security (Supabase)
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE game_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE adaptive_states ENABLE ROW LEVEL SECURITY;
ALTER TABLE baseline_assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE memory_palaces ENABLE ROW LEVEL SECURITY;
ALTER TABLE flashcards_fsrs ENABLE ROW LEVEL SECURITY;
ALTER TABLE academy_mastery ENABLE ROW LEVEL SECURITY;
ALTER TABLE real_world_exercise_logs ENABLE ROW LEVEL SECURITY;
