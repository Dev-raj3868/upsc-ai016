import { Trophy, Medal, Flame, Target, Crown, User } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";

const Leaderboard = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // Upsert the current user's leaderboard profile on mount
  const upsertMutation = useMutation({
    mutationFn: async () => {
      if (!user) return;
      const [evalsRes, testsRes, doubtsRes] = await Promise.all([
        supabase.from("evaluations").select("score, created_at").eq("user_id", user.id),
        supabase.from("mock_test_attempts").select("score, total_questions, created_at, completed").eq("user_id", user.id).eq("completed", true),
        supabase.from("doubt_conversations").select("updated_at").eq("user_id", user.id),
      ]);

      const evals = evalsRes.data || [];
      const tests = testsRes.data || [];
      const doubts = doubtsRes.data || [];

      const bestScore = tests.length > 0
        ? Math.max(...tests.map((t) => Math.round(((t.score || 0) / t.total_questions) * 100)))
        : 0;

      // Calculate streak
      const allDates = new Set<string>();
      [...evals, ...tests, ...doubts].forEach((item: any) => {
        const d = item.created_at || item.updated_at;
        if (d) allDates.add(new Date(d).toDateString());
      });
      let streak = 0;
      const check = new Date();
      if (!allDates.has(check.toDateString())) check.setDate(check.getDate() - 1);
      while (allDates.has(check.toDateString())) { streak++; check.setDate(check.getDate() - 1); }

      const displayName = user.user_metadata?.full_name || user.user_metadata?.name || "Aspirant";

      const { data: existing } = await supabase
        .from("leaderboard_profiles")
        .select("id")
        .eq("user_id", user.id)
        .maybeSingle();

      if (existing) {
        await supabase.from("leaderboard_profiles").update({
          display_name: displayName,
          mock_best_score: bestScore,
          mock_tests_taken: tests.length,
          study_streak: streak,
          total_evaluations: evals.length,
          updated_at: new Date().toISOString(),
        }).eq("user_id", user.id);
      } else {
        await supabase.from("leaderboard_profiles").insert({
          user_id: user.id,
          display_name: displayName,
          mock_best_score: bestScore,
          mock_tests_taken: tests.length,
          study_streak: streak,
          total_evaluations: evals.length,
        });
      }
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["leaderboard"] }),
  });

  useEffect(() => {
    if (user) upsertMutation.mutate();
  }, [user]);

  const { data: leaders = [], isLoading } = useQuery({
    queryKey: ["leaderboard"],
    queryFn: async () => {
      const { data } = await supabase
        .from("leaderboard_profiles")
        .select("*")
        .eq("opt_in", true)
        .order("mock_best_score", { ascending: false })
        .limit(50);
      return data || [];
    },
    enabled: !!user,
  });

  const getRankIcon = (index: number) => {
    if (index === 0) return <Crown className="h-5 w-5 text-yellow-500" />;
    if (index === 1) return <Medal className="h-5 w-5 text-gray-400" />;
    if (index === 2) return <Medal className="h-5 w-5 text-amber-600" />;
    return <span className="text-sm font-bold text-muted-foreground w-5 text-center">{index + 1}</span>;
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Trophy className="h-6 w-6 text-primary" />
          Leaderboard
        </h1>
        <p className="text-muted-foreground mt-1">Compare your progress with fellow aspirants</p>
      </div>

      <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
        <div className="grid grid-cols-[3rem_1fr_5rem_5rem_5rem_5rem] gap-2 px-4 py-3 bg-muted/50 text-xs font-semibold text-muted-foreground border-b border-border">
          <span>#</span>
          <span>Name</span>
          <span className="text-center">Best %</span>
          <span className="text-center">Tests</span>
          <span className="text-center">Streak</span>
          <span className="text-center">Evals</span>
        </div>

        {isLoading ? (
          <div className="p-8 text-center text-muted-foreground text-sm">Loading...</div>
        ) : leaders.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground text-sm">No aspirants on the leaderboard yet. Complete a mock test to appear here!</div>
        ) : (
          leaders.map((l: any, i: number) => {
            const isMe = l.user_id === user?.id;
            return (
              <div
                key={l.id}
                className={`grid grid-cols-[3rem_1fr_5rem_5rem_5rem_5rem] gap-2 px-4 py-3 items-center text-sm transition-colors
                  ${isMe ? "bg-primary/5 border-l-2 border-l-primary" : "hover:bg-muted/30"}
                  ${i < leaders.length - 1 ? "border-b border-border" : ""}`}
              >
                <div className="flex items-center justify-center">{getRankIcon(i)}</div>
                <div className="flex items-center gap-2 min-w-0">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary shrink-0">
                    <User className="h-3.5 w-3.5" />
                  </div>
                  <span className={`truncate ${isMe ? "font-semibold text-primary" : ""}`}>
                    {l.display_name} {isMe && "(You)"}
                  </span>
                </div>
                <span className="text-center font-bold">{l.mock_best_score}%</span>
                <span className="text-center">{l.mock_tests_taken}</span>
                <span className="text-center flex items-center justify-center gap-1">
                  <Flame className="h-3.5 w-3.5 text-orange-500" />{l.study_streak}
                </span>
                <span className="text-center">{l.total_evaluations}</span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Leaderboard;
