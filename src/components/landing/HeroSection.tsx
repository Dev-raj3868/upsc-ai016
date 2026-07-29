import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Sparkles, BookOpen, TrendingUp, Bell, Flame, Clock, CheckCircle2,
} from "lucide-react";

const heroPills = [
  { icon: Sparkles, title: "AI Answer Evaluation", desc: "Get detailed feedback like an examiner" },
  { icon: BookOpen, title: "Smart Study Planner", desc: "Personalized plans that adapt to your progress" },
  { icon: TrendingUp, title: "Track & Improve", desc: "Monitor performance and boost scores" },
];

const sidebarItems = ["Dashboard", "Study Planner", "Answer Evaluator", "Current Affairs", "Mock Tests", "AI Mentor", "Progress", "Bookmarks", "Settings"];

const planRows = [
  { subject: "Polity", detail: "The Constitution", time: "9:00 AM - 11:00 AM", done: true },
  { subject: "Economy", detail: "Indian Economy", time: "11:30 AM - 1:30 PM", done: false },
  { subject: "Current Affairs", detail: "Daily News & Editorial", time: "4:00 PM - 5:00 PM", done: false },
  { subject: "Answer Writing", detail: "GS Paper 2 Practice", time: "7:00 PM - 8:30 PM", done: false },
];

const bars = [40, 65, 30, 80, 55, 90, 70];

export function HeroSection() {
  return (
    <section className="hero-bg relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/5 animate-float" />
        <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-accent/5 animate-float-delayed" />
      </div>

      <div className="container relative py-16 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left copy */}
          <div className="space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              AI Powered UPSC Mentor
            </div>

            <h1 className="text-4xl md:text-5xl xl:text-6xl font-extrabold leading-[1.1] tracking-tight">
              Study Smarter,
              <br />
              Not Harder for <span className="text-primary">UPSC</span>
            </h1>

            <p className="max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed">
              Civitas AI is your personal AI mentor that evaluates answers, builds smart study plans,
              simplifies current affairs, and helps you stay ahead in your UPSC journey.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="h-12 px-7 font-semibold hover:scale-105 hover:shadow-elevated transition-all duration-300" asChild>
                <Link to="/signup">Start Free Evaluation</Link>
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-7 font-semibold bg-card hover:bg-primary/5 hover:border-primary/30 transition-all duration-300" asChild>
                <a href="#features">Explore Features</a>
              </Button>
            </div>

            <div className="grid gap-6 pt-6 sm:grid-cols-3">
              {heroPills.map((p) => (
                <div key={p.title} className="space-y-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                    <p.icon className="h-4.5 w-4.5 text-primary" />
                  </div>
                  <p className="text-sm font-bold">{p.title}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right dashboard mockup */}
          <div className="animate-fade-in" style={{ animationDelay: "200ms" }}>
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-elevated">
              <div className="flex">
                {/* Mock sidebar */}
                <div className="hidden w-40 shrink-0 border-r border-border bg-secondary/40 p-3 sm:block">
                  <div className="mb-4 flex items-center gap-1.5 text-xs font-bold text-primary">
                    <div className="h-4 w-4 rounded bg-primary/20" />
                    Civitas AI
                  </div>
                  <div className="space-y-1">
                    {sidebarItems.map((s, i) => (
                      <div
                        key={s}
                        className={`rounded-md px-2 py-1.5 text-[10px] font-medium ${i === 0 ? "bg-primary/10 text-primary" : "text-muted-foreground"}`}
                      >
                        {s}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Mock main */}
                <div className="min-w-0 flex-1 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="h-3 w-4 rounded-sm bg-muted" />
                    <div className="flex items-center gap-2">
                      <Bell className="h-3.5 w-3.5 text-muted-foreground" />
                      <div className="h-6 w-6 rounded-full bg-primary/20" />
                    </div>
                  </div>

                  <p className="text-sm font-bold">Good Morning, Aspirant! 👋</p>
                  <p className="mb-3 text-[10px] text-muted-foreground">Let's achieve your UPSC dream today.</p>

                  <div className="mb-3 grid grid-cols-3 gap-2">
                    {[
                      { label: "Study Streak", value: "12", unit: "days", icon: Flame },
                      { label: "Study Hours", value: "4.6", unit: "hrs today", icon: Clock },
                      { label: "Tasks Completed", value: "8/12", unit: "today", icon: CheckCircle2 },
                    ].map((s) => (
                      <div key={s.label} className="rounded-lg border border-border p-2">
                        <p className="text-[9px] text-muted-foreground">{s.label}</p>
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-bold">{s.value}</p>
                          <s.icon className="h-3.5 w-3.5 text-primary" />
                        </div>
                        <p className="text-[8px] text-muted-foreground">{s.unit}</p>
                      </div>
                    ))}
                  </div>

                  <div className="grid gap-2 md:grid-cols-[1.4fr_1fr]">
                    <div className="rounded-lg border border-border p-2.5">
                      <p className="mb-2 text-[10px] font-bold">Today's Study Plan</p>
                      <div className="space-y-1.5">
                        {planRows.map((r) => (
                          <div key={r.subject} className="flex items-center gap-2 rounded-md border-l-2 border-primary bg-secondary/40 px-2 py-1">
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-[9px] font-semibold">{r.subject}</p>
                              <p className="truncate text-[8px] text-muted-foreground">{r.detail}</p>
                            </div>
                            <span className="whitespace-nowrap text-[8px] text-muted-foreground">{r.time}</span>
                            <div className={`h-2.5 w-2.5 rounded-full border ${r.done ? "border-primary bg-primary" : "border-border"}`} />
                          </div>
                        ))}
                      </div>
                      <p className="mt-2 text-[9px] font-semibold text-primary">View Full Plan →</p>
                    </div>

                    <div className="space-y-2">
                      <div className="rounded-lg border border-border p-2.5 text-center">
                        <p className="mb-1 text-[10px] font-bold">Overall Progress</p>
                        <div
                          className="mx-auto flex h-16 w-16 items-center justify-center rounded-full"
                          style={{ background: "conic-gradient(hsl(var(--primary)) 0% 68%, hsl(var(--muted)) 68% 100%)" }}
                        >
                          <div className="flex h-12 w-12 flex-col items-center justify-center rounded-full bg-card">
                            <span className="text-[11px] font-bold">68%</span>
                          </div>
                        </div>
                        <p className="mt-1 text-[8px] text-muted-foreground">Syllabus Completed</p>
                      </div>

                      <div className="rounded-lg border border-border p-2.5">
                        <p className="mb-1.5 text-[10px] font-bold">Weekly Progress</p>
                        <div className="flex h-12 items-end gap-1">
                          {bars.map((h, i) => (
                            <div key={i} className="flex-1 rounded-sm bg-primary/70" style={{ height: `${h}%` }} />
                          ))}
                        </div>
                        <div className="mt-1 flex justify-between text-[7px] text-muted-foreground">
                          {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <span key={i}>{d}</span>)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
