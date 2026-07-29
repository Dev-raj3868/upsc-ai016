import { UserPlus, Target, Rocket } from "lucide-react";

const steps = [
  { icon: UserPlus, num: "01", title: "Create Your Profile", desc: "Tell us your exam stage, optional subject, and available study hours so the AI understands your goals." },
  { icon: Target, num: "02", title: "Get Your AI Plan", desc: "Receive a personalized daily study plan, curated current affairs, and answer-writing targets instantly." },
  { icon: Rocket, num: "03", title: "Practice & Improve", desc: "Write answers, take mock tests, and let AI feedback sharpen your performance every single day." },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 bg-background">
      <div className="container">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl md:text-4xl font-bold">
            How <span className="gradient-text">Civitas AI</span> Works
          </h2>
          <p className="text-lg text-muted-foreground">Three simple steps to a smarter preparation routine.</p>
        </div>

        <div className="relative mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <div
              key={s.title}
              className="relative rounded-2xl border border-border bg-card p-7 shadow-card transition-all duration-300 hover:-translate-y-2 hover:border-primary/20 hover:shadow-elevated animate-fade-in"
              style={{ animationDelay: `${i * 120}ms` }}
            >
              <span className="absolute right-6 top-5 text-3xl font-extrabold text-primary/10">{s.num}</span>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <s.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-bold">{s.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
