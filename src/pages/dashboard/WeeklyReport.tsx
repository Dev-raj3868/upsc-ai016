import { BarChart3, BookOpen, AlertTriangle, Clock, TrendingUp, Calendar } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import { Progress } from "@/components/ui/progress";

const getWeekRange = () => {
  const now = new Date();
  const dayOfWeek = now.getDay();
  const monday = new Date(now);
  monday.setDate(now.getDate() - ((dayOfWeek + 6) % 7));
  monday.setHours(0, 0, 0, 0);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  sunday.setHours(23, 59, 59, 999);
  return { start: monday.toISOString(), end: sunday.toISOString(), startDate: monday, endDate: sunday };
};

const WeeklyReport = () => {
  const { user } = useAuth();
  const week = getWeekRange();

  const { data: weekEvals = [] } = useQuery({
    queryKey: ["week_evals", user?.id, week.start],
    queryFn: async () => {
      const { data } = await supabase
        .from("evaluations")
        .select("score, question_type, created_at")
        .eq("user_id", user!.id)
        .gte("created_at", week.start)
        .lte("created_at", week.end);
      return data || [];
    },
    enabled: !!user,
  });

  const { data: weekTests = [] } = useQuery({
    queryKey: ["week_tests", user?.id, week.start],
    queryFn: async () => {
      const { data } = await supabase
        .from("mock_test_attempts")
        .select("score, total_questions, test_title, created_at, completed")
        .eq("user_id", user!.id)
        .eq("completed", true)
        .gte("created_at", week.start)
        .lte("created_at", week.end);
      return data || [];
    },
    enabled: !!user,
  });

  const { data: weekDoubts = [] } = useQuery({
    queryKey: ["week_doubts", user?.id, week.start],
    queryFn: async () => {
      const { data } = await supabase
        .from("doubt_conversations")
        .select("created_at")
        .eq("user_id", user!.id)
        .gte("created_at", week.start)
        .lte("created_at", week.end);
      return data || [];
    },
    enabled: !!user,
  });

  // Subjects covered from question types
  const subjectsCovered = [...new Set(weekEvals.map((e) => e.question_type))];

  // Active days this week
  const activeDays = new Set<string>();
  [...weekEvals, ...weekTests, ...weekDoubts].forEach((item: any) => {
    const d = item.created_at;
    if (d) activeDays.add(new Date(d).toDateString());
  });

  // Estimated study hours (rough: 30 min per eval, 20 min per test, 10 min per doubt)
  const estHours = ((weekEvals.length * 30 + weekTests.length * 20 + weekDoubts.length * 10) / 60).toFixed(1);

  // Avg eval score
  const avgEvalScore = weekEvals.length > 0
    ? (weekEvals.reduce((s, e) => s + (Number(e.score) || 0), 0) / weekEvals.length).toFixed(1)
    : "—";

  // Weak areas from mock tests (tests with <50% score)
  const weakTests = weekTests
    .filter((t) => t.score != null && t.total_questions > 0 && (t.score / t.total_questions) < 0.5)
    .map((t) => t.test_title);
  const weakAreas = [...new Set(weakTests)];

  // Mock avg
  const mockAvg = weekTests.length > 0
    ? Math.round(weekTests.reduce((s, t) => s + ((t.score || 0) / t.total_questions) * 100, 0) / weekTests.length)
    : 0;

  const weekLabel = `${week.startDate.toLocaleDateString("en-IN", { day: "numeric", month: "short" })} – ${week.endDate.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}`;

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <BarChart3 className="h-6 w-6 text-primary" />
          Weekly Study Report
        </h1>
        <p className="text-muted-foreground mt-1 flex items-center gap-1">
          <Calendar className="h-4 w-4" /> {weekLabel}
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Est. Study Hours", value: estHours, icon: Clock, color: "text-blue-500" },
          { label: "Active Days", value: `${activeDays.size}/7`, icon: Calendar, color: "text-emerald-500" },
          { label: "Avg Eval Score", value: avgEvalScore, icon: TrendingUp, color: "text-primary" },
          { label: "Mock Avg", value: `${mockAvg}%`, icon: BarChart3, color: "text-orange-500" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-card p-5 shadow-card">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{s.label}</span>
              <s.icon className={`h-5 w-5 ${s.color}`} />
            </div>
            <p className="text-2xl font-bold mt-2">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Activity breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-border bg-card p-5 shadow-card space-y-4">
          <h3 className="font-semibold flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            Activity Breakdown
          </h3>
          {[
            { label: "Answers Evaluated", count: weekEvals.length, max: 20 },
            { label: "Mock Tests Completed", count: weekTests.length, max: 5 },
            { label: "Doubts Discussed", count: weekDoubts.length, max: 10 },
          ].map((a) => (
            <div key={a.label} className="space-y-1">
              <div className="flex justify-between text-sm">
                <span>{a.label}</span>
                <span className="font-semibold">{a.count}</span>
              </div>
              <Progress value={Math.min((a.count / a.max) * 100, 100)} className="h-2" />
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-border bg-card p-5 shadow-card space-y-4">
          <h3 className="font-semibold flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            Subjects Covered
          </h3>
          {subjectsCovered.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {subjectsCovered.map((s) => (
                <span key={s} className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary capitalize">
                  {s}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No evaluations this week yet.</p>
          )}

          <h3 className="font-semibold flex items-center gap-2 pt-2">
            <AlertTriangle className="h-5 w-5 text-orange-500" />
            Weak Areas (from Mock Tests)
          </h3>
          {weakAreas.length > 0 ? (
            <div className="space-y-2">
              {weakAreas.map((w) => (
                <div key={w} className="rounded-lg border border-orange-500/20 bg-orange-500/5 px-3 py-2 text-sm">
                  {w} — scored below 50%
                </div>
              ))}
              <p className="text-xs text-muted-foreground">💡 Increase study time for these areas next week.</p>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              {weekTests.length > 0 ? "Great job! No weak areas identified." : "Take mock tests to identify weak areas."}
            </p>
          )}
        </div>
      </div>

      {/* Recommendations */}
      <div className="rounded-xl border border-border bg-gradient-to-br from-primary/5 to-accent/5 p-5 shadow-card">
        <h3 className="font-semibold mb-3">📌 Recommendations for Next Week</h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          {activeDays.size < 5 && <li>• Try to study at least 5 days next week for better consistency.</li>}
          {weekEvals.length < 5 && <li>• Aim for at least 5 answer evaluations to build writing skills.</li>}
          {weekTests.length === 0 && <li>• Take at least 1 mock test to track your exam readiness.</li>}
          {weakAreas.length > 0 && <li>• Spend extra time on: {weakAreas.join(", ")}.</li>}
          {subjectsCovered.length < 3 && <li>• Cover more subjects — diversify your preparation.</li>}
          <li>• Keep your streak alive by doing at least one study action daily.</li>
        </ul>
      </div>
    </div>
  );
};

export default WeeklyReport;
