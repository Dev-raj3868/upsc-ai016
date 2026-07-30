import { Landmark, GraduationCap, BookOpen, Flame, Building2, Award } from "lucide-react";

const institutions = [
  { name: "IIT Bombay", icon: Landmark },
  { name: "Delhi University", icon: GraduationCap },
  { name: "JNU", icon: BookOpen },
  { name: "BHU", icon: Flame },
  { name: "Jamia Millia Islamia", icon: Building2 },
  { name: "IIM Bangalore", icon: Award },
];

export function TrustSection() {
  return (
    <section className="bg-background py-12">
      <div className="container">
        <p className="mb-8 text-center text-sm text-muted-foreground">
          Trusted by Thousands of UPSC Aspirants Across India
        </p>
        <div className="flex flex-wrap items-start justify-center gap-x-16 gap-y-8">
          {institutions.map((inst) => (
            <div key={inst.name} className="flex w-28 flex-col items-center gap-2 text-center">
              <inst.icon className="h-8 w-8 text-primary/70" />
              <span className="text-xs text-muted-foreground">{inst.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
