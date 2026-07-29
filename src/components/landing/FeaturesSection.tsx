import {
  Sparkles, BookOpen, Newspaper, ClipboardCheck, MessageCircle, TrendingUp,
} from "lucide-react";

const features = [
  { icon: Sparkles, title: "AI Answer Evaluator", description: "Submit answers and get instant UPSC-standard feedback with score, strengths, weaknesses, and model improvements." },
  { icon: BookOpen, title: "Smart Study Planner", description: "A dynamic daily schedule that adapts to your exam stage, available hours, and performance patterns." },
  { icon: Newspaper, title: "Current Affairs AI", description: "Daily news summaries mapped to the syllabus with key points, PYQ links, and practice MCQs." },
  { icon: ClipboardCheck, title: "Mock Test Analysis", description: "Deep analytics that surface weak areas, timing issues, and targeted improvement plans." },
  { icon: MessageCircle, title: "AI Doubt Solver", description: "Ask any UPSC doubt and get detailed, syllabus-aligned explanations with real examples." },
  { icon: TrendingUp, title: "Progress Tracker", description: "Visual dashboards for scores, streaks, subject mastery, and exam readiness indicators." },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-card">
      <div className="container">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl md:text-4xl font-bold">
            Everything You Need to <span className="gradient-text">Crack UPSC</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Powered by AI, designed with UPSC experts. Every tool you need in one platform.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-2 hover:border-primary/20 hover:shadow-elevated animate-fade-in"
              style={{ animationDelay: `${i * 90}ms` }}
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-transform duration-300 group-hover:scale-110">
                <f.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-bold transition-colors duration-200 group-hover:text-primary">{f.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
