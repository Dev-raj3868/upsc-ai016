import { Users, FileSearch, Target, BarChart3 } from "lucide-react";
import { Counter, RevealItem, Stagger, TiltCard } from "@/components/motion/primitives";

const stats = [
  { icon: Users, value: "10,000+", label: "Active Aspirants" },
  { icon: FileSearch, value: "2M+", label: "Answers Evaluated" },
  { icon: Target, value: "95%", label: "User Satisfaction" },
  { icon: BarChart3, value: "4.8/5", label: "Average Rating" },
];

export function StatsSection() {
  return (
    <section className="bg-background py-12">
      <div className="container">
        <Stagger className="mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" step={0.1}>
          {stats.map((s) => (
            <RevealItem key={s.label}>
              <TiltCard intensity={6} className="flex h-full items-center justify-center gap-3 rounded-2xl glass px-5 py-7 shadow-card transition-shadow duration-300 hover:shadow-elevated">
                <s.icon className="h-7 w-7 shrink-0 text-primary" />
                <div>
                  <p className="text-2xl font-extrabold tracking-tight text-primary">
                    <Counter value={s.value} />
                  </p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              </TiltCard>
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
