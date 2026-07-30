import { FileCheck2, CalendarRange, Newspaper, BarChart3, MessagesSquare, HeartPulse } from "lucide-react";

const features = [
  { icon: FileCheck2, title: "AI Answer Evaluator", tint: "bg-blue-50 text-primary", description: "Get in-depth evaluation, marks prediction, and personalized improvement suggestions." },
  { icon: CalendarRange, title: "Smart Study Planner", tint: "bg-green-50 text-green-600", description: "AI creates a custom study plan based on your time, syllabus and performance analysis." },
  { icon: Newspaper, title: "Current Affairs AI", tint: "bg-orange-50 text-orange-500", description: "Important news, detailed notes, GS mapping, MCQs and mains questions daily." },
  { icon: BarChart3, title: "Mock Test Analysis", tint: "bg-purple-50 text-accent", description: "Attempt tests and get detailed analysis with weak areas and smart recommendations." },
  { icon: MessagesSquare, title: "AI Doubt Solver", tint: "bg-teal-50 text-teal-600", description: "Ask any UPSC doubt and get instant, accurate answers backed by reliable sources." },
  { icon: HeartPulse, title: "Progress Tracking", tint: "bg-rose-50 text-rose-500", description: "Track your performance, study hours, accuracy, and overall improvement visually." },
];

export function FeaturesSection() {
  return (
    <section id="features" className="bg-background py-16">
      <div className="container">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-primary">Powerful Features</p>
          <h2 className="text-3xl md:text-[2rem] font-bold">Everything You Need to Crack UPSC</h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated"
            >
              <div className={`mb-4 flex h-9 w-9 items-center justify-center rounded-lg ${f.tint}`}>
                <f.icon className="h-4.5 w-4.5" />
              </div>
              <h3 className="mb-2 text-sm font-bold">{f.title}</h3>
              <p className="text-xs leading-relaxed text-muted-foreground">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
