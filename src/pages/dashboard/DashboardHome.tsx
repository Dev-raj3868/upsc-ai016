import { useState, useEffect } from "react";
import { BookOpen, Sparkles, Newspaper, ClipboardCheck, TrendingUp, MessageCircle, Calendar, Award, Target, ArrowRight, Flame, Trophy, Mic, Brain } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Progress } from "@/components/ui/progress";

const quickActions = [
  { title: "Evaluate Answer", description: "Submit an answer for AI evaluation", icon: Sparkles, href: "/dashboard/evaluator", color: "from-blue-500 to-blue-600" },
  { title: "Study Planner", description: "View today's study schedule", icon: BookOpen, href: "/dashboard/planner", color: "from-purple-500 to-purple-600" },
  { title: "Current Affairs", description: "Today's UPSC-relevant news", icon: Newspaper, href: "/dashboard/current-affairs", color: "from-emerald-500 to-emerald-600" },
  { title: "Mock Tests", description: "Take a practice test", icon: ClipboardCheck, href: "/dashboard/mock-tests", color: "from-orange-500 to-orange-600" },
  { title: "Doubt Solver", description: "Ask AI any UPSC doubt", icon: MessageCircle, href: "/dashboard/doubts", color: "from-pink-500 to-pink-600" },
  { title: "Progress Tracker", description: "View your performance", icon: TrendingUp, href: "/dashboard/progress", color: "from-cyan-500 to-cyan-600" },
];

const badges = [
  { days: 3, label: "3-Day Starter", emoji: "🔥" },
  { days: 7, label: "Weekly Warrior", emoji: "⚡" },
  { days: 14, label: "Fortnight Force", emoji: "🏅" },
  { days: 30, label: "Monthly Master", emoji: "🏆" },
];

function getWeekDays() {
  const today = new Date();
  const days: Date[] = [];
  const dayOfWeek = today.getDay();
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((dayOfWeek + 6) % 7));
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    days.push(d);
  }
  return days;
}

const dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const DashboardHome = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ evaluations: 0, mockTests: 0, avgScore: 0, doubts: 0, interviews: 0, interviewAvg: 0, smartStudyCount: 0, smartStudyQuizzes: 0 });
  const [recentEvals, setRecentEvals] = useState<any[]>([]);
  const [recentTests, setRecentTests] = useState<any[]>([]);
  const [streak, setStreak] = useState(0);
  const [weekActivity, setWeekActivity] = useState<Set<string>>(new Set());
  const userName = user?.user_metadata?.full_name || user?.user_metadata?.name || "Aspirant";

  useEffect(() => {
    if (!user) return;
    const fetchData = async () => {
      const [evalsRes, testsRes, doubtsRes, interviewRes, smartRes] = await Promise.all([
        supabase.from("evaluations").select("id, score, question_type, created_at").eq("user_id", user.id).order("created_at", { ascending: false }).limit(50),
        supabase.from("mock_test_attempts").select("id, test_title, score, total_questions, created_at, completed").eq("user_id", user.id).order("created_at", { ascending: false }).limit(50),
        supabase.from("doubt_conversations").select("id, created_at").eq("user_id", user.id),
        supabase.from("interview_sessions").select("id, score, created_at").eq("user_id", user.id),
        supabase.from("smart_study_analyses").select("id, quiz_feedback, created_at").eq("user_id", user.id),
      ]);

      const evals = evalsRes.data || [];
      const tests = testsRes.data || [];
      const doubts = doubtsRes.data || [];
      const completedTests = tests.filter((t) => t.completed);
      const avgScore = completedTests.length
        ? Math.round(completedTests.reduce((sum, t) => sum + ((t.score || 0) / t.total_questions) * 100, 0) / completedTests.length)
        : 0;

      const interviews = interviewRes.data || [];
      const scoredInterviews = interviews.filter((iv) => iv.score != null);
      const interviewAvg = scoredInterviews.length
        ? Math.round(scoredInterviews.reduce((sum, iv) => sum + Number(iv.score || 0), 0) / scoredInterviews.length * 10) / 10
        : 0;

      const smartAnalyses = smartRes.data || [];
      const smartQuizzes = smartAnalyses.filter((s: any) => s.quiz_feedback && Object.keys(s.quiz_feedback).length > 0).length;

      setStats({ evaluations: evals.length, mockTests: completedTests.length, avgScore, doubts: doubts.length, interviews: interviews.length, interviewAvg, smartStudyCount: smartAnalyses.length, smartStudyQuizzes: smartQuizzes });
      setRecentEvals(evals.slice(0, 3));
      setRecentTests(completedTests.slice(0, 3));

      // Calculate streak & weekly activity
      const allDates = new Set<string>();
      [...evals, ...tests, ...doubts].forEach((item) => {
        if (item.created_at) allDates.add(new Date(item.created_at).toDateString());
      });

      // Weekly dots
      const week = getWeekDays();
      const active = new Set<string>();
      week.forEach((d) => { if (allDates.has(d.toDateString())) active.add(d.toDateString()); });
      setWeekActivity(active);

      // Consecutive streak ending today or yesterday
      let s = 0;
      const check = new Date();
      if (!allDates.has(check.toDateString())) check.setDate(check.getDate() - 1);
      while (allDates.has(check.toDateString())) { s++; check.setDate(check.getDate() - 1); }
      setStreak(s);
    };
    fetchData();
  }, [user]);

  const nextBadge = badges.find((b) => b.days > streak) || badges[badges.length - 1];
  const prevBadgeDays = badges.filter((b) => b.days <= streak).pop()?.days || 0;
  const progressToNext = nextBadge.days > streak
    ? ((streak - prevBadgeDays) / (nextBadge.days - prevBadgeDays)) * 100
    : 100;
  const weekDays = getWeekDays();

  // Daily study goals based on today's activity
  const todayStr = new Date().toDateString();
  const didEvalToday = recentEvals.some((e) => new Date(e.created_at).toDateString() === todayStr);
  const didTestToday = recentTests.some((t) => new Date(t.created_at).toDateString() === todayStr);
  const didCurrentAffairs = weekActivity.has(todayStr); // proxy: any activity today
  const didRevision = stats.evaluations > 0 && didEvalToday;

  const dailyGoals = [
    { label: "Answer Writing", icon: Sparkles, done: didEvalToday },
    { label: "Mock Test", icon: ClipboardCheck, done: didTestToday },
    { label: "Current Affairs", icon: Newspaper, done: didCurrentAffairs && !didEvalToday && !didTestToday ? false : didCurrentAffairs },
    { label: "Revision", icon: Calendar, done: didRevision },
  ];
  const dailyGoalPct = (dailyGoals.filter((g) => g.done).length / dailyGoals.length) * 100;

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="animate-fade-in">
        <h1 className="text-2xl font-bold">Welcome back, {userName}! 👋</h1>
        <p className="text-muted-foreground mt-1">Here's your preparation overview</p>
      </div>

      {/* Streak Widget */}
      <div className="rounded-xl border border-border bg-gradient-to-br from-orange-500/10 to-amber-500/10 p-6 shadow-card animate-fade-in">
        <div className="flex flex-col md:flex-row md:items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="rounded-full bg-gradient-to-br from-orange-500 to-amber-500 p-3 animate-pulse">
              <Flame className="h-7 w-7 text-white" />
            </div>
            <div>
              <p className="text-3xl font-bold">{streak}</p>
              <p className="text-sm text-muted-foreground">Day Streak</p>
            </div>
          </div>

          {/* Weekly dots */}
          <div className="flex gap-2">
            {weekDays.map((d, i) => {
              const active = weekActivity.has(d.toDateString());
              const isToday = d.toDateString() === new Date().toDateString();
              return (
                <div key={i} className="flex flex-col items-center gap-1">
                  <span className="text-[10px] text-muted-foreground">{dayLabels[i]}</span>
                  <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300
                    ${active ? "bg-gradient-to-br from-orange-500 to-amber-500 text-white scale-110 shadow-md" : "bg-muted text-muted-foreground"}
                    ${isToday && !active ? "ring-2 ring-primary" : ""}`}>
                    {active ? "✓" : d.getDate()}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Next badge progress */}
          <div className="flex-1 min-w-0 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-1.5">
                <Trophy className="h-4 w-4 text-amber-500" />
                Next: <span className="font-semibold">{nextBadge.emoji} {nextBadge.label}</span>
              </span>
              <span className="text-muted-foreground">{streak}/{nextBadge.days} days</span>
            </div>
            <Progress value={progressToNext} className="h-2" />
            <div className="flex gap-2 flex-wrap">
              {badges.map((b) => (
                <span key={b.days} className={`text-xs px-2 py-0.5 rounded-full transition-all ${streak >= b.days ? "bg-amber-500/20 text-amber-600 font-medium" : "bg-muted text-muted-foreground"}`}>
                  {b.emoji} {b.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Daily Study Goal Tracker */}
      <div className="rounded-xl border border-border bg-card p-6 shadow-card animate-fade-in">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Target className="h-5 w-5 text-primary" /> Today's Study Goals
          </h2>
          <span className="text-sm font-bold text-primary">{Math.round(dailyGoalPct)}% Complete</span>
        </div>
        <Progress value={dailyGoalPct} className="h-3 mb-4" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {dailyGoals.map((g, i) => (
            <div key={i} className={`rounded-lg border p-3 text-center transition-all duration-300 ${g.done ? "border-emerald-500/50 bg-emerald-500/10" : "border-border bg-muted/30"}`}>
              <g.icon className={`h-5 w-5 mx-auto mb-1 ${g.done ? "text-emerald-500" : "text-muted-foreground"}`} />
              <p className="text-xs font-medium">{g.label}</p>
              <p className={`text-[10px] mt-0.5 ${g.done ? "text-emerald-600" : "text-muted-foreground"}`}>{g.done ? "✓ Done" : "Pending"}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { label: "Answers Evaluated", value: stats.evaluations, icon: Sparkles, color: "text-blue-500" },
          { label: "Mock Tests Taken", value: stats.mockTests, icon: ClipboardCheck, color: "text-orange-500" },
          { label: "Mock Score Avg", value: `${stats.avgScore}%`, icon: Award, color: "text-emerald-500" },
          { label: "Doubts Resolved", value: stats.doubts, icon: MessageCircle, color: "text-pink-500" },
          { label: "Interviews Done", value: stats.interviews, icon: Mic, color: "text-violet-500" },
          { label: "Interview Avg", value: `${stats.interviewAvg}/10`, icon: Award, color: "text-violet-500" },
          { label: "Materials Analyzed", value: stats.smartStudyCount, icon: Brain, color: "text-indigo-500" },
          { label: "Quizzes Taken", value: stats.smartStudyQuizzes, icon: Sparkles, color: "text-indigo-500" },
        ].map((s, i) => (
          <div key={s.label} className="rounded-xl border border-border bg-card p-5 shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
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
            <Link key={a.title} to={a.href} className="group rounded-xl border border-border bg-card p-5 shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 animate-fade-in" style={{ animationDelay: `${i * 80}ms` }}>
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
            <Sparkles className="h-5 w-5 text-primary" /> Recent Evaluations
          </h2>
          {recentEvals.length > 0 ? (
            <div className="space-y-3">
              {recentEvals.map((e) => (
                <div key={e.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <div>
                    <p className="text-sm font-medium capitalize">{e.question_type} Question</p>
                    <p className="text-xs text-muted-foreground">{new Date(e.created_at).toLocaleDateString()}</p>
                  </div>
                  {e.score != null && <span className="text-sm font-bold text-primary">{e.score}/10</span>}
                </div>
              ))}
              <Link to="/dashboard/evaluator" className="text-sm text-primary hover:underline flex items-center gap-1 pt-1">View all <ArrowRight className="h-3.5 w-3.5" /></Link>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No evaluations yet. Start by evaluating an answer!</p>
          )}
        </div>

        <div className="rounded-xl border border-border bg-card p-6 shadow-card animate-fade-in">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <ClipboardCheck className="h-5 w-5 text-primary" /> Recent Mock Tests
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
              <Link to="/dashboard/mock-tests" className="text-sm text-primary hover:underline flex items-center gap-1 pt-1">View all <ArrowRight className="h-3.5 w-3.5" /></Link>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No mock tests taken yet. Take your first test!</p>
          )}
        </div>
      </div>

      {/* Daily Tips */}
      <div className="rounded-xl border border-border bg-gradient-to-br from-primary/5 to-accent/5 p-6 shadow-card animate-fade-in">
        <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
          <Target className="h-5 w-5 text-primary" /> Daily UPSC Tips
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
