-- Allow users to read their own leaderboard_profiles row (regardless of opt_in)
DROP POLICY IF EXISTS "Users can view own leaderboard profile" ON public.leaderboard_profiles;
CREATE POLICY "Users can view own leaderboard profile"
  ON public.leaderboard_profiles
  FOR SELECT
  USING (auth.uid() = user_id);

-- Strengthen UPDATE policy with WITH CHECK so upsert-as-update succeeds
DROP POLICY IF EXISTS "Users can update own leaderboard profile" ON public.leaderboard_profiles;
CREATE POLICY "Users can update own leaderboard profile"
  ON public.leaderboard_profiles
  FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
