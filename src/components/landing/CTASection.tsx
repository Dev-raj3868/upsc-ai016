import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import illustration from "@/assets/cta-illustration.png";
import { Magnetic, Reveal } from "@/components/motion/primitives";

export function CTASection() {
  return (
    <section id="about" className="bg-background py-20">
      <div className="container">
        <Reveal>
          <div className="glass-sheen relative mx-auto flex max-w-5xl flex-col items-center gap-8 overflow-hidden rounded-[1.75rem] glass px-8 py-10 shadow-elevated md:flex-row">
            <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-primary/10 blur-[90px]" aria-hidden="true" />
            <motion.img
              src={illustration}
              alt="Aspirant studying with Civitas AI"
              width={768}
              height={512}
              loading="lazy"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-56 shrink-0 gpu"
            />
            <div className="relative flex-1 text-center md:text-left">
              <h2 className="mb-2 text-2xl font-bold tracking-[-0.02em]">Start Your UPSC Journey the Smart Way</h2>
              <p className="mb-6 text-sm text-muted-foreground">
                Join thousands of aspirants who are already learning smarter with Civitas AI.
              </p>
              <Magnetic>
                <Button className="h-11 rounded-xl px-6 font-semibold shadow-[0_14px_34px_-14px_rgba(37,99,235,0.85)]" asChild>
                  <Link to="/signup">
                    Start Free Evaluation Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </Magnetic>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
