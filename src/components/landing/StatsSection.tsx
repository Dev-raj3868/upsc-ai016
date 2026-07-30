import { Users, FileSearch, Target, BarChart3 } from "lucide-react";

const stats = [
  { icon: Users, value: "10,000+", label: "Active Aspirants" },
  { icon: FileSearch, value: "2M+", label: "Answers Evaluated" },
  { icon: Target, value: "95%", label: "User Satisfaction" },
  { icon: BarChart3, value: "4.8/5", label: "Average Rating" },
];

export function StatsSection() {
  return (
    <section className="bg-background py-10">
      <div className="container">
        <div className="mx-auto grid max-w-5xl grid-cols-1 divide-y divide-border rounded-2xl border border-border bg-secondary/40 px-6 py-8 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {stats.map((s) => (
            <div key={s.label} className="flex items-center justify-center gap-3 py-4 lg:py-0">
              <s.icon className="h-7 w-7 shrink-0 text-primary" />
              <div>
                <p className="text-2xl font-extrabold text-primary">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
