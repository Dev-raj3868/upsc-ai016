import { TrendingUp, BookOpen, Target, Award, Flame, Medal, Sparkles, Lock } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";

const COLORS = ["hsl(var(--primary))", "hsl(var(--accent))", "hsl(var(--ring))", "hsl(var(--muted-foreground))"];

const STREAK_BADGES = [
  { days: 3, label: "Warm-Up", description: "You’ve built your first consistent study rhythm.", icon: Sparkles },
  { days: 7, label: "Weekly Warrior", description: "A full week of focused effort — keep the momentum going.", icon: Medal },
  { days: 14, label: "Consistency Champ", description: "Two straight weeks of discipline. That’s exam-winning behavior.", icon: Award },
  { days: 30, label: "UPSC Iron Will", description: "A 30-day run proves your preparation habits are locked in.", icon: Flame },
];

const formatDayKey = (dateString: string) => new Date(dateString).toLocaleDateString("en-CA");

const calculateStudyStreak = (dates: string[]) => {
  const uniqueDays = [...new Set(dates.map(formatDayKey))].sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
  if (uniqueDays.length === 0) return 0;

  const today = formatDayKey(new Date().toISOString());
  const yesterday = formatDayKey(new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString());

  if (uniqueDays[0] !== today && uniqueDays[0] !== yesterday) return 0;

  let streak = 1;
  for (let i = 1; i < uniqueDays.length; i += 1) {
    const previousDay = new Date(uniqueDays[i - 1]);
    const currentDay = new Date(uniqueDays[i]);
    const diffInDays = Math.round((previousDay.getTime() - currentDay.getTime()) / (24 * 60 * 60 * 1000));

    if (diffInDays === 1) {
      streak += 1;
    } else if (diffInDays > 1) {
      break;
    }
  }

  return streak;
};

const ProgressTracker = () => {
  const { user } = useAuth();

  const { data: evaluations = [] } = useQuery({
    queryKey: ["evaluations", user?.id],
    queryFn: async () => {
      const { data } = await supabase
        .from("evaluations")
        .select("score, question_type, created_at")
        .eq("user_id", user!.id)
        .order("created_at", { ascending: true });
      return data || [];
    },
    enabled: !!user,
  });

  const { data: mockAttempts = [] } = useQuery({
    queryKey: ["mock_attempts", user?.id],
    queryFn: async () => {
      const { data } = await supabase
        .from("mock_test_attempts")
        .select("score, total_questions, test_title, created_at")
        .eq("user_id", user!.id)
        .eq("completed", true)
        .order("created_at", { ascending: true });
      return data || [];
    },
    enabled: !!user,
  });

  const { data: doubtActivity = [] } = useQuery({
    queryKey: ["doubt_activity", user?.id],
    queryFn: async () => {
      const { data } = await supabase
        .from("doubt_conversations")
        .select("updated_at")
        .eq("user_id", user!.id)
        .order("updated_at", { ascending: true });
      return data || [];
    },
    enabled: !!user,
  });

  const scoreOverTime = evaluations.map((e, i) => ({
    name: `#${i + 1}`,
    score: Number(e.score) || 0,
  }));

  const typeBreakdown = evaluations.reduce((acc: Record<string, number>, e) => {
    acc[e.question_type] = (acc[e.question_type] || 0) + 1;
    return acc;
  }, {});

  const pieData = Object.entries(typeBreakdown).map(([name, value]) => ({ name, value }));

  const avgScore = evaluations.length > 0
    ? (evaluations.reduce((sum, e) => sum + (Number(e.score) || 0), 0) / evaluations.length).toFixed(1)
    : "—";

  const mockScoreData = mockAttempts.map((m, i) => ({
    name: `Test ${i + 1}`,
    score: m.score && m.total_questions ? Math.round((m.score / m.total_questions) * 100) : 0,
  }));

  const studyStreak = calculateStudyStreak([
    ...evaluations.map((entry) => entry.created_at),
    ...mockAttempts.map((entry) => entry.created_at),
    ...doubtActivity.map((entry) => entry.updated_at),
  ]);

  const earnedBadges = STREAK_BADGES.filter((badge) => studyStreak >= badge.days).length;

  const motivationMessage =
    studyStreak >= 30
      ? "You’re in elite form — protect your streak and keep refining answers daily."
      : studyStreak >= 7
        ? "Great consistency. One focused session today keeps the chain unbroken."
        : studyStreak > 0
          ? "Nice start — come back tomorrow to build a serious streak."
          : "Start with one focused study action today to ignite your streak.";

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <TrendingUp className="h-6 w-6 text-primary" />
          Progress Tracker
        </h1>
        <p className="text-muted-foreground mt-1">Track your UPSC preparation journey</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Evaluations", value: evaluations.length, icon: BookOpen, color: "text-primary" },
          { label: "Avg Score", value: avgScore, icon: Target, color: "text-accent" },
          { label: "Study Streak", value: `${studyStreak} day${studyStreak === 1 ? "" : "s"}`, icon: Flame, color: "text-primary" },
          { label: "Best Score", value: evaluations.length > 0 ? Math.max(...evaluations.map((e) => Number(e.score) || 0)).toFixed(1) : "—", icon: TrendingUp, color: "text-accent" },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-border bg-card p-5 shadow-card">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{stat.label}</span>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </div>
            <p className="text-2xl font-bold mt-2">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6">
        <div className="rounded-xl border border-border bg-card p-5 shadow-card">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-semibold flex items-center gap-2">
                <Flame className="h-5 w-5 text-primary" />
                Study Streak Tracker
              </h3>
              <p className="text-sm text-muted-foreground mt-1">Your streak counts any day you evaluate an answer, finish a mock test, or actively solve doubts.</p>
            </div>
            <div className="rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
              {studyStreak} day{studyStreak === 1 ? "" : "s"}
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-border bg-background/60 p-4">
            <p className="text-sm font-medium">Today’s motivation</p>
            <p className="mt-2 text-sm text-muted-foreground">{motivationMessage}</p>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 shadow-card">
          <h3 className="font-semibold flex items-center gap-2">
            <Medal className="h-5 w-5 text-primary" />
            Motivational Badges
          </h3>
          <p className="text-sm text-muted-foreground mt-1">Earn badges as you keep showing up consistently.</p>
          <div className="mt-4 space-y-3">
            {STREAK_BADGES.map((badge) => {
              const unlocked = studyStreak >= badge.days;
              const Icon = badge.icon;

              return (
                <div
                  key={badge.label}
                  className={`rounded-xl border p-4 transition-all ${
                    unlocked
                      ? "border-primary/20 bg-primary/10"
                      : "border-border bg-background/60"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full ${
                        unlocked ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {unlocked ? <Icon className="h-5 w-5" /> : <Lock className="h-4 w-4" />}
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{badge.label}</p>
                        <span className="rounded-full border border-border px-2 py-0.5 text-xs text-muted-foreground">
                          {badge.days} days
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{badge.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 rounded-xl border border-border bg-background/60 p-3 text-sm text-muted-foreground">
            Badges earned: <span className="font-semibold text-foreground">{earnedBadges}/{STREAK_BADGES.length}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-border bg-card p-5 shadow-card">
          <h3 className="font-semibold mb-4">Score Trend</h3>
          {scoreOverTime.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={scoreOverTime}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 10]} />
                <Tooltip />
                <Line type="monotone" dataKey="score" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ fill: "hsl(var(--primary))" }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[250px] flex items-center justify-center text-muted-foreground text-sm">No evaluations yet</div>
          )}
        </div>

        <div className="rounded-xl border border-border bg-card p-5 shadow-card">
          <h3 className="font-semibold mb-4">Question Types</h3>
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                  {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[250px] flex items-center justify-center text-muted-foreground text-sm">No data yet</div>
          )}
        </div>

        <div className="rounded-xl border border-border bg-card p-5 shadow-card lg:col-span-2">
          <h3 className="font-semibold mb-4">Mock Test Performance</h3>
          {mockScoreData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={mockScoreData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="score" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[250px] flex items-center justify-center text-muted-foreground text-sm">No mock tests completed yet</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;
