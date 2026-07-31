import { UserRound, CalendarCheck, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal, RevealItem, Stagger } from "@/components/motion/primitives";

const steps = [
  { icon: UserRound, num: 1, title: "Create Your Account", desc: "Sign up in seconds and tell us about your UPSC preparation stage and goals." },
  { icon: CalendarCheck, num: 2, title: "Get Personalized Plan", desc: "Our AI creates a smart study plan, tracks your progress and adapts as you improve." },
  { icon: TrendingUp, num: 3, title: "Learn, Practice & Improve", desc: "Study with AI-powered tools, evaluate answers, take tests and achieve your dream." },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-background py-20">
      <div className="container">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-primary">How It Works</p>
          <h2 className="text-3xl md:text-[2.1rem] font-bold tracking-[-0.02em]">Your Success in 3 Simple Steps</h2>
        </Reveal>

        <div className="relative mx-auto max-w-4xl">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-[16%] right-[16%] top-7 hidden origin-left border-t border-dashed border-border md:block"
          />
          <Stagger className="relative grid gap-10 md:grid-cols-3" step={0.14}>
            {steps.map((s) => (
              <RevealItem key={s.title}>
                <div className="group flex flex-col items-center px-4 text-center">
                  <div className="relative mb-5">
                    <motion.div
                      whileHover={{ y: -6, scale: 1.06 }}
                      transition={{ type: "spring", stiffness: 300, damping: 18 }}
                      className="flex h-16 w-16 items-center justify-center rounded-full glass-strong shadow-card transition-shadow duration-300 group-hover:shadow-elevated"
                    >
                      <s.icon className="h-6 w-6 text-primary transition-transform duration-300 group-hover:rotate-6" />
                    </motion.div>
                    <span className="absolute -bottom-1 left-1/2 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                      {s.num}
                    </span>
                  </div>
                  <h3 className="mb-2 text-sm font-bold">{s.title}</h3>
                  <p className="max-w-[15rem] text-xs leading-relaxed text-muted-foreground">{s.desc}</p>
                </div>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
