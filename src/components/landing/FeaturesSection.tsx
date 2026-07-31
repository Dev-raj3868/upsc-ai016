import { FileCheck2, CalendarRange, Newspaper, BarChart3, MessagesSquare, HeartPulse } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal, RevealItem, Stagger, TiltCard } from "@/components/motion/primitives";

const features = [
  { icon: FileCheck2, title: "AI Answer Evaluator", description: "Get in-depth evaluation, marks prediction, and personalized improvement suggestions." },
  { icon: CalendarRange, title: "Smart Study Planner", description: "AI creates a custom study plan based on your time, syllabus and performance analysis." },
  { icon: Newspaper, title: "Current Affairs AI", description: "Important news, detailed notes, GS mapping, MCQs and mains questions daily." },
  { icon: BarChart3, title: "Mock Test Analysis", description: "Attempt tests and get detailed analysis with weak areas and smart recommendations." },
  { icon: MessagesSquare, title: "AI Doubt Solver", description: "Ask any UPSC doubt and get instant, accurate answers backed by reliable sources." },
  { icon: HeartPulse, title: "Progress Tracking", description: "Track your performance, study hours, accuracy, and overall improvement visually." },
];

export function FeaturesSection() {
  return (
    <section id="features" className="relative bg-background py-20">
      <div className="container">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-primary">Powerful Features</p>
          <h2 className="text-3xl md:text-[2.1rem] font-bold tracking-[-0.02em]">Everything You Need to Crack UPSC</h2>
        </Reveal>

        <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {features.map((f) => (
            <RevealItem key={f.title}>
              <TiltCard className="group relative h-full rounded-2xl glass p-5 shadow-card transition-shadow duration-300 hover:shadow-elevated">
                <span className="pointer-events-none absolute inset-0 rounded-2xl border border-primary/0 transition-colors duration-500 group-hover:border-primary/30" />
                <motion.div
                  whileHover={{ rotate: -10, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 320, damping: 14 }}
                  className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary"
                >
                  <f.icon className="h-4.5 w-4.5" />
                </motion.div>
                <h3 className="mb-2 text-sm font-bold">{f.title}</h3>
                <p className="text-xs leading-relaxed text-muted-foreground">{f.description}</p>
              </TiltCard>
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
