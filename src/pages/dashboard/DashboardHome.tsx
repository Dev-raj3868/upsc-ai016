import { useState, useEffect } from "react";
import { BookOpen, Sparkles, Newspaper, ClipboardCheck, TrendingUp, MessageCircle, Calendar, Award, Target, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

const quickActions = [
  { title: "Evaluate Answer", description: "Submit an answer for AI evaluation", icon: Sparkles, href: "/dashboard/evaluator", color: "from-blue-500 to-blue-600" },
  { title: "Study Planner", description: "View today's study schedule", icon: BookOpen, href: "/dashboard/planner", color: "from-purple-500 to-purple-600" },
  { title: "Current Affairs", description: "Today's UPSC-relevant news", icon: Newspaper, href: "/dashboard/current-affairs", color: "from-emerald-500 to-emerald-600" },
  { title: "Mock Tests", description: "Take a practice test", icon: ClipboardCheck, href: "/dashboard/mock-tests", color: "from-orange-500 to-orange-600" },
  { title: "Doubt Solver", description: "Ask AI any UPSC doubt", icon: MessageCircle, href: "/dashboard/doubts", color: "from-pink-500 to-pink-600" },
  { title: "Progress Tracker", description: "View your performance", icon: TrendingUp, href: "/dashboard/progress", color: "from-cyan-500 to-cyan-600" },
];

const DashboardHome = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ evaluations: 0, mockTests: 0, avgScore: 0, doubts: 0 });
  const [recentEvals, setRecentEvals] = useState<any[]>([]);
  const [recentTests, setRecentTests] = useState<any[]>([]);
  const userName = user?.user_metadata?.full_name || user?.user_metadata?.name || "Aspirant";

  useEffect(() => {
    if (!user) return;
    const fetchStats = async () => {
      const [evalsRes, testsRes, doubtsRes] = await Promise.all([
        supabase.from("evaluations").select("id, score, question_type, created_at").eq("user_id", user.id).order("created_at", { ascending: false }).limit(5),
        supabase.from("mock_test_attempts").select("id, test_title, score, total_questions, created_at, completed").eq("user_id", user.id).order("created_at", { ascending: false }).limit(5),
        supabase.from("doubt_conversations").select("id").eq("user_id", user.id),
      ]);

      const evals = evalsRes.data || [];
      const tests = testsRes.data || [];
      const doubts = doubtsRes.data || [];

      const completedTests = tests.filter((t) => t.completed);
      const avgScore = completedTests.length
        ? Math.round(completedTests.reduce((sum, t) => sum + ((t.score || 0) / t.total_questions) * 100, 0) / completedTests.length)
        : 0;

      setStats({ evaluations: evals.length, mockTests: completedTests.length, avgScore, doubts: doubts.length });
      setRecentEvals(evals.slice(0, 3));
      setRecentTests(tests.filter((t) => t.completed).slice(0, 3));
    };
    fetchStats();
  }, [user]);

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="animate-fade-in">
        <h1 className="text-2xl font-bold">Welcome back, {userName}! 👋</h1>
        <p className="text-muted-foreground mt-1">Here's your preparation overview</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Answers Evaluated", value: stats.evaluations, icon: Sparkles, color: "text-blue-500" },
          { label: "Mock Tests Taken", value: stats.mockTests, icon: ClipboardCheck, color: "text-orange-500" },
          { label: "Mock Score Avg", value: `${stats.avgScore}%`, icon: Award, color: "text-emerald-500" },
          { label: "Doubts Resolved", value: stats.doubts, icon: MessageCircle, color: "text-pink-500" },
        ].map((s, i) => (
          <div
            key={s.label}
            className="rounded-xl border border-border bg-card p-5 shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 animate-fade-in"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <s.icon className={`h-5 w-5 ${s.color}`} />
            </div>
            <p className="text-2xl font-bold mt-2">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickActions.map((a, i) => (
            <Link
              key={a.title}
              to={a.href}
              className="group rounded-xl border border-border bg-card p-5 shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 animate-fade-in"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className={`rounded-lg bg-gradient-to-br ${a.color} p-2.5 w-fit mb-3 group-hover:scale-110 transition-transform duration-300`}>
                <a.icon className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-semibold text-sm flex items-center gap-1">
                {a.title}
                <ArrowRight className="h-3.5 w-3.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
              </h3>
              <p className="text-xs text-muted-foreground mt-1">{a.description}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-border bg-card p-6 shadow-card animate-fade-in">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            Recent Evaluations
          </h2>
          {recentEvals.length > 0 ? (
            <div className="space-y-3">
              {recentEvals.map((e) => (
                <div key={e.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <div>
                    <p className="text-sm font-medium capitalize">{e.question_type} Question</p>
                    <p className="text-xs text-muted-foreground">{new Date(e.created_at).toLocaleDateString()}</p>
                  </div>
                  {e.score != null && (
                    <span className="text-sm font-bold text-primary">{e.score}/10</span>
                  )}
                </div>
              ))}
              <Link to="/dashboard/evaluator" className="text-sm text-primary hover:underline flex items-center gap-1 pt-1">
                View all <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No evaluations yet. Start by evaluating an answer!</p>
          )}
        </div>

        <div className="rounded-xl border border-border bg-card p-6 shadow-card animate-fade-in">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <ClipboardCheck className="h-5 w-5 text-primary" />
            Recent Mock Tests
          </h2>
          {recentTests.length > 0 ? (
            <div className="space-y-3">
              {recentTests.map((t) => (
                <div key={t.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <div>
                    <p className="text-sm font-medium">{t.test_title}</p>
                    <p className="text-xs text-muted-foreground">{new Date(t.created_at).toLocaleDateString()}</p>
                  </div>
                  <span className="text-sm font-bold text-primary">{t.score}/{t.total_questions}</span>
                </div>
              ))}
              <Link to="/dashboard/mock-tests" className="text-sm text-primary hover:underline flex items-center gap-1 pt-1">
                View all <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No mock tests taken yet. Take your first test!</p>
          )}
        </div>
      </div>

      {/* Daily Tips */}
      <div className="rounded-xl border border-border bg-gradient-to-br from-primary/5 to-accent/5 p-6 shadow-card animate-fade-in">
        <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
          <Target className="h-5 w-5 text-primary" />
          Daily UPSC Tips
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { tip: "Practice answer writing daily — even 2 answers per day builds strong writing skills over time.", icon: "✍️" },
            { tip: "Read newspaper editorials and map them to the UPSC syllabus for better retention.", icon: "📰" },
            { tip: "Revise previous year questions regularly — they reveal the examiner's mindset.", icon: "📚" },
          ].map((item, i) => (
            <div key={i} className="rounded-lg bg-card border border-border p-4">
              <span className="text-2xl mb-2 block">{item.icon}</span>
              <p className="text-sm text-muted-foreground">{item.tip}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
