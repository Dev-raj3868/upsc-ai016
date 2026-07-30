import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sparkles, ClipboardCheck, CalendarDays, LineChart } from "lucide-react";
import dashboardPreview from "@/assets/dashboard-preview.png.asset.json";

const heroPills = [
  { icon: ClipboardCheck, title: "AI Answer Evaluation", desc: "Get detailed feedback like an examiner" },
  { icon: CalendarDays, title: "Smart Study Planner", desc: "Personalized plans that adapt to your progress" },
  { icon: LineChart, title: "Track & Improve", desc: "Monitor performance and boost scores" },
];

export function HeroSection() {
  return (
    <section className="hero-bg relative overflow-hidden">
      <div className="container relative py-14 md:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-primary">
              <Sparkles className="h-3 w-3" />
              AI Powered UPSC Mentor
            </div>

            <h1 className="text-4xl md:text-5xl xl:text-[3.4rem] font-extrabold leading-[1.12] tracking-tight">
              Study Smarter,
              <br />
              Not Harder for <span className="text-primary">UPSC</span>
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-muted-foreground">
              Civitas AI is your personal AI mentor that evaluates answers, builds smart study plans,
              simplifies current affairs, and helps you stay ahead in your UPSC journey.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button size="lg" className="h-11 px-6 text-sm font-semibold" asChild>
                <Link to="/signup">Start Free Evaluation</Link>
              </Button>
              <Button size="lg" variant="outline" className="h-11 border-border bg-card px-6 text-sm font-semibold" asChild>
                <a href="#features">Explore Features</a>
              </Button>
            </div>

            <div className="grid gap-6 pt-6 sm:grid-cols-3">
              {heroPills.map((p) => (
                <div key={p.title} className="space-y-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                    <p.icon className="h-4 w-4 text-primary" />
                  </div>
                  <p className="text-[13px] font-bold">{p.title}</p>
                  <p className="text-xs leading-relaxed text-muted-foreground">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <img
              src={dashboardPreview.url}
              alt="Civitas AI dashboard showing study streak, today's study plan and progress charts"
              width={1536}
              height={1024}
              className="w-full rounded-2xl border border-border bg-card shadow-elevated"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
