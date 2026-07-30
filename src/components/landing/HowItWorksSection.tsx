import { UserRound, CalendarCheck, TrendingUp } from "lucide-react";

const steps = [
  { icon: UserRound, num: 1, title: "Create Your Account", desc: "Sign up in seconds and tell us about your UPSC preparation stage and goals." },
  { icon: CalendarCheck, num: 2, title: "Get Personalized Plan", desc: "Our AI creates a smart study plan, tracks your progress and adapts as you improve." },
  { icon: TrendingUp, num: 3, title: "Learn, Practice & Improve", desc: "Study with AI-powered tools, evaluate answers, take tests and achieve your dream." },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-background py-16">
      <div className="container">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-primary">How It Works</p>
          <h2 className="text-3xl md:text-[2rem] font-bold">Your Success in 3 Simple Steps</h2>
        </div>

        <div className="relative mx-auto max-w-4xl">
          <div className="absolute left-[16%] right-[16%] top-7 hidden border-t border-dashed border-border md:block" />
          <div className="relative grid gap-10 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.title} className="flex flex-col items-center px-4 text-center">
                <div className="relative mb-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-border bg-card shadow-card">
                    <s.icon className="h-6 w-6 text-primary" />
                  </div>
                  <span className="absolute -bottom-1 left-1/2 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                    {s.num}
                  </span>
                </div>
                <h3 className="mb-2 text-sm font-bold">{s.title}</h3>
                <p className="max-w-[15rem] text-xs leading-relaxed text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
