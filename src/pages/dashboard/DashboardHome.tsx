import { BookOpen, Sparkles, Newspaper, ClipboardCheck, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

const quickActions = [
  { title: "Evaluate Answer", description: "Submit an answer for AI evaluation", icon: Sparkles, href: "/dashboard/evaluator", color: "from-blue-500 to-blue-600" },
  { title: "Study Planner", description: "View today's study schedule", icon: BookOpen, href: "/dashboard/planner", color: "from-purple-500 to-purple-600" },
  { title: "Current Affairs", description: "Today's UPSC-relevant news", icon: Newspaper, href: "/dashboard/current-affairs", color: "from-emerald-500 to-emerald-600" },
  { title: "Mock Tests", description: "Take a practice test", icon: ClipboardCheck, href: "/dashboard/mock-tests", color: "from-orange-500 to-orange-600" },
];

const DashboardHome = () => {
  return (
    <div className="space-y-8 max-w-6xl">
      <div>
        <h1 className="text-2xl font-bold">Welcome back! 👋</h1>
        <p className="text-muted-foreground mt-1">Here's your preparation overview</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Answers Evaluated", value: "24", sub: "+3 today" },
          { label: "Study Streak", value: "7 days", sub: "Keep going!" },
          { label: "Mock Score Avg", value: "67%", sub: "+5% this week" },
          { label: "Topics Covered", value: "42", sub: "of 120" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-card p-5 shadow-card">
            <p className="text-sm text-muted-foreground">{s.label}</p>
            <p className="text-2xl font-bold mt-1">{s.value}</p>
            <p className="text-xs text-primary mt-1">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((a) => (
            <Link
              key={a.title}
              to={a.href}
              className="group rounded-xl border border-border bg-card p-5 shadow-card hover:shadow-elevated transition-all"
            >
              <div className={`rounded-lg bg-gradient-to-br ${a.color} p-2.5 w-fit mb-3`}>
                <a.icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-sm">{a.title}</h3>
              <p className="text-xs text-muted-foreground mt-1">{a.description}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Progress placeholder */}
      <div className="rounded-xl border border-border bg-card p-6 shadow-card">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-primary" />
          Weekly Progress
        </h2>
        <div className="h-48 flex items-center justify-center text-muted-foreground text-sm">
          <p>Connect backend to see your progress charts here</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
