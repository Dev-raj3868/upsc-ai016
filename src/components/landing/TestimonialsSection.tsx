import { Star } from "lucide-react";

const testimonials = [
  { name: "Priya Sharma", role: "AIR 45, CSE 2024", initials: "PS", text: "Civitas AI transformed my preparation. The answer evaluator gives feedback better than most coaching institutes. My writing improved dramatically in two months.", rating: 5 },
  { name: "Rahul Verma", role: "AIR 112, CSE 2024", initials: "RV", text: "The study planner adapted to my pace perfectly. I stopped wasting time on what I already knew and focused on weak areas. An absolute game-changer.", rating: 5 },
  { name: "Ananya Gupta", role: "Working Professional", initials: "AG", text: "With limited study hours, the current affairs module saved me hours daily. Perfectly mapped to the syllabus with practice questions.", rating: 5 },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 bg-card">
      <div className="container">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl md:text-4xl font-bold">
            Loved by <span className="gradient-text">UPSC Aspirants</span>
          </h2>
          <p className="text-lg text-muted-foreground">Thousands of aspirants are already studying smarter with AI.</p>
        </div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="rounded-2xl border border-border bg-background p-6 shadow-card transition-all duration-300 hover:-translate-y-2 hover:border-primary/20 hover:shadow-elevated animate-fade-in"
              style={{ animationDelay: `${i * 130}ms` }}
            >
              <div className="mb-4 flex gap-1">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="mb-6 text-sm leading-relaxed text-muted-foreground">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
