
-- Create a leaderboard_profiles table for public display
CREATE TABLE public.leaderboard_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE,
  display_name text NOT NULL DEFAULT 'Aspirant',
  mock_best_score integer NOT NULL DEFAULT 0,
  mock_tests_taken integer NOT NULL DEFAULT 0,
  study_streak integer NOT NULL DEFAULT 0,
  total_evaluations integer NOT NULL DEFAULT 0,
  opt_in boolean NOT NULL DEFAULT true,
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

ALTER TABLE public.leaderboard_profiles ENABLE ROW LEVEL SECURITY;

-- Anyone authenticated can view opted-in profiles
CREATE POLICY "Anyone can view opted-in leaderboard" ON public.leaderboard_profiles
  FOR SELECT TO authenticated
  USING (opt_in = true);

-- Users can insert their own row
CREATE POLICY "Users can insert own leaderboard profile" ON public.leaderboard_profiles
  FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Users can update their own row
CREATE POLICY "Users can update own leaderboard profile" ON public.leaderboard_profiles
  FOR UPDATE TO authenticated
  USING (auth.uid() = user_id);
