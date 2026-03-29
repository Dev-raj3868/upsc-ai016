import { Star } from "lucide-react";

const testimonials = [
  { name: "Priya Sharma", role: "CSE 2025 Aspirant", text: "Civitas AI transformed my preparation. The answer evaluator gives feedback better than most coaching institutes. My writing improved dramatically in 2 months.", rating: 5 },
  { name: "Rahul Verma", role: "Cleared Prelims 2024", text: "The study planner adapted to my pace perfectly. I stopped wasting time on what I already knew and focused on weak areas. Absolute game-changer.", rating: 5 },
  { name: "Ananya Gupta", role: "Working Professional", text: "As someone with limited study hours, the current affairs module saved me hours daily. Perfectly mapped to syllabus with practice questions.", rating: 5 },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 bg-card">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Loved by <span className="gradient-text">UPSC Aspirants</span>
          </h2>
          <p className="text-muted-foreground text-lg">Join thousands of aspirants who are studying smarter with AI.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="rounded-2xl border border-border bg-background p-6 shadow-card hover:shadow-elevated hover:-translate-y-2 hover:border-primary/20 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${i * 150}ms` }}
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">"{t.text}"</p>
              <div>
                <p className="font-semibold text-sm">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
