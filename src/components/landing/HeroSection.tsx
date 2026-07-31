import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Sparkles, ClipboardCheck, CalendarDays, LineChart, BarChart3, Bell, CheckCircle2, Brain } from "lucide-react";
import heroAsset from "@/assets/hero-dashboard.png.asset.json";
import { BackgroundFX } from "@/components/landing/BackgroundFX";
import { Magnetic, Reveal, RevealItem, Stagger } from "@/components/motion/primitives";

const heroPills = [
  { icon: ClipboardCheck, title: "AI Answer Evaluation", desc: "Get detailed feedback like an examiner" },
  { icon: CalendarDays, title: "Smart Study Planner", desc: "Personalized plans that adapt to your progress" },
  { icon: LineChart, title: "Track & Improve", desc: "Monitor performance and boost scores" },
];

const floatingIcons = [
  { Icon: BarChart3, className: "-left-6 top-14", delay: 0 },
  { Icon: Bell, className: "-right-5 top-8", delay: 0.6 },
  { Icon: CheckCircle2, className: "-left-8 bottom-24", delay: 1.1 },
  { Icon: Brain, className: "-right-7 bottom-12", delay: 1.6 },
];

export function HeroSection() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), { stiffness: 140, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 140, damping: 18 });
  const shiftX = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 120, damping: 20 });
  const shiftY = useSpring(useTransform(my, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 20 });

  return (
    <section
      className="relative overflow-hidden bg-background"
      onPointerMove={(e) => {
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      }}
    >
      <BackgroundFX />

      <div className="container relative py-16 md:py-24">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.15fr]">
          <div className="space-y-7">
            <Reveal>
              <span className="inline-flex items-center gap-1.5 rounded-full glass px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-primary shadow-card">
                <Sparkles className="h-3 w-3" />
                AI Powered UPSC Mentor
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="text-4xl md:text-5xl xl:text-[3.5rem] font-extrabold leading-[1.1] tracking-[-0.03em]">
                Study Smarter,
                <br />
                Not Harder for <span className="text-primary">UPSC</span>
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="max-w-lg text-base leading-relaxed text-muted-foreground">
                Civitas AI is your personal AI mentor that evaluates answers, builds smart study plans,
                simplifies current affairs, and helps you stay ahead in your UPSC journey.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Magnetic>
                  <Button size="lg" className="h-12 rounded-xl px-7 text-sm font-semibold shadow-[0_12px_30px_-12px_rgba(37,99,235,0.7)] transition-shadow hover:shadow-[0_18px_44px_-14px_rgba(37,99,235,0.8)]" asChild>
                    <Link to="/signup">Start Free Evaluation</Link>
                  </Button>
                </Magnetic>
                <Magnetic strength={0.25}>
                  <Button size="lg" variant="outline" className="h-12 rounded-xl border-border bg-card/70 px-7 text-sm font-semibold backdrop-blur transition-colors hover:border-primary/40 hover:text-primary" asChild>
                    <a href="#features">Explore Features</a>
                  </Button>
                </Magnetic>
              </div>
            </Reveal>

            <Stagger className="grid gap-7 pt-6 sm:grid-cols-3" delay={0.3}>
              {heroPills.map((p) => (
                <RevealItem key={p.title} className="space-y-2">
                  <motion.div
                    whileHover={{ rotate: -8, scale: 1.08 }}
                    transition={{ type: "spring", stiffness: 320, damping: 14 }}
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary"
                  >
                    <p.icon className="h-4.5 w-4.5" />
                  </motion.div>
                  <p className="text-[13px] font-bold">{p.title}</p>
                  <p className="text-xs leading-relaxed text-muted-foreground">{p.desc}</p>
                </RevealItem>
              ))}
            </Stagger>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40, filter: "blur(14px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="relative"
            style={{ perspective: 1400 }}
          >
            <div className="absolute inset-8 rounded-[2rem] bg-primary/25 blur-[90px]" aria-hidden="true" />

            <motion.div
              style={{ rotateX, rotateY, x: shiftX, y: shiftY, transformStyle: "preserve-3d" }}
              className="relative gpu"
            >
              <motion.div
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="glass-sheen relative overflow-hidden rounded-2xl border border-border/70 bg-card shadow-elevated"
              >
                <img
                  src={heroAsset.url}
                  alt="Civitas AI dashboard showing study streak, today's study plan, overall progress and weekly charts"
                  width={1536}
                  height={1024}
                  className="w-full"
                />
              </motion.div>

              {/* Floating glass analytics card */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                style={{ transform: "translateZ(70px)" }}
                className="absolute -left-6 bottom-10 hidden rounded-2xl glass-strong px-4 py-3 shadow-elevated md:block"
              >
                <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Accuracy</p>
                <p className="text-xl font-extrabold text-primary">+32%</p>
                <div className="mt-2 flex h-6 items-end gap-1">
                  {[40, 70, 55, 90, 65, 100].map((v, i) => (
                    <motion.span
                      key={i}
                      initial={{ height: 2 }}
                      animate={{ height: `${v}%` }}
                      transition={{ duration: 1, delay: 0.6 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                      className="w-1.5 rounded-full bg-primary/70"
                    />
                  ))}
                </div>
              </motion.div>

              {floatingIcons.map(({ Icon, className, delay }, i) => (
                <motion.div
                  key={i}
                  animate={{ y: [0, -16, 0] }}
                  transition={{ duration: 7 + i, repeat: Infinity, ease: "easeInOut", delay }}
                  style={{ transform: "translateZ(90px)" }}
                  className={`absolute hidden h-11 w-11 items-center justify-center rounded-2xl glass-strong text-primary shadow-card lg:flex ${className}`}
                >
                  <Icon className="h-4.5 w-4.5" />
                </motion.div>
              ))}
            </motion.div>

            {/* Laptop depth reflection */}
            <div className="mx-auto mt-3 h-6 w-[78%] rounded-[50%] bg-foreground/10 blur-2xl" aria-hidden="true" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
