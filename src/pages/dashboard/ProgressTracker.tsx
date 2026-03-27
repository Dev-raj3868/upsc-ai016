import { TrendingUp, BookOpen, Target, Award } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";

const COLORS = ["hsl(217, 91%, 53%)", "hsl(263, 70%, 50%)", "hsl(142, 71%, 45%)", "hsl(38, 92%, 50%)"];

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
          { label: "Mock Tests", value: mockAttempts.length, icon: Award, color: "text-emerald-500" },
          { label: "Best Score", value: evaluations.length > 0 ? Math.max(...evaluations.map(e => Number(e.score) || 0)).toFixed(1) : "—", icon: TrendingUp, color: "text-amber-500" },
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
                <Line type="monotone" dataKey="score" stroke="hsl(217, 91%, 53%)" strokeWidth={2} dot={{ fill: "hsl(217, 91%, 53%)" }} />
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
                <Bar dataKey="score" fill="hsl(263, 70%, 50%)" radius={[4, 4, 0, 0]} />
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
