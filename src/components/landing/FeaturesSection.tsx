import {
  Sparkles, BookOpen, Newspaper, BarChart3, MessageCircle, TrendingUp,
} from "lucide-react";

const features = [
  { icon: Sparkles, title: "AI Answer Evaluator", description: "Submit your answers and get instant, UPSC-standard feedback with score, strengths, weaknesses, and improvement suggestions." },
  { icon: BookOpen, title: "Smart Study Planner", description: "Get a dynamic daily schedule that adapts to your exam stage, available time, and performance patterns." },
  { icon: Newspaper, title: "Current Affairs AI", description: "Daily news summaries mapped to UPSC syllabus with key points, PYQ connections, and practice MCQs." },
  { icon: BarChart3, title: "Mock Test Analysis", description: "Deep performance analytics highlighting weak areas, time management insights, and targeted improvement plans." },
  { icon: MessageCircle, title: "AI Doubt Solver", description: "Ask any UPSC-related doubt and get detailed, syllabus-aligned explanations with examples." },
  { icon: TrendingUp, title: "Progress Tracker", description: "Visual dashboards showing your journey — scores, streaks, subject mastery, and readiness indicators." },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-card">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything You Need to <span className="gradient-text">Crack UPSC</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Powered by AI, designed by UPSC experts. Every tool you need in one platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-border bg-background p-6 hover:shadow-elevated hover:-translate-y-2 hover:border-primary/20 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="rounded-xl gradient-bg p-3 w-fit mb-4 group-hover:scale-110 transition-transform duration-300">
                <f.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors duration-200">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
