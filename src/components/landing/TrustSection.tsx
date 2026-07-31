import { Landmark, GraduationCap, BookOpen, Flame, Building2, Award } from "lucide-react";
import { Reveal, RevealItem, Stagger } from "@/components/motion/primitives";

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
    <section className="bg-background py-14">
      <div className="container">
        <Reveal>
          <p className="mb-9 text-center text-sm text-muted-foreground">
            Trusted by Thousands of UPSC Aspirants Across India
          </p>
        </Reveal>
        <Stagger className="flex flex-wrap items-start justify-center gap-x-16 gap-y-8" step={0.07}>
          {institutions.map((inst) => (
            <RevealItem key={inst.name}>
              <div className="group flex w-28 flex-col items-center gap-2 text-center">
                <inst.icon className="h-8 w-8 text-muted-foreground/60 transition-all duration-300 group-hover:scale-110 group-hover:text-primary" />
                <span className="text-xs text-muted-foreground transition-colors group-hover:text-foreground">{inst.name}</span>
              </div>
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
