import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import t1 from "@/assets/testimonial-1.jpg";
import t2 from "@/assets/testimonial-2.jpg";
import t3 from "@/assets/testimonial-3.jpg";
import { Reveal } from "@/components/motion/primitives";

const testimonials = [
  { name: "Ananya Singh", role: "AIR 237, UPSC 2023", photo: t1, text: "Civitas AI evaluated my answers better than any coaching. It truly helped me improve my approach and score." },
  { name: "Rohit Sharma", role: "UPSC Aspirant", photo: t2, text: "The study planner keeps me consistent. Current affairs notes save me 2 hours every day." },
  { name: "Meera Nair", role: "UPSC Aspirant", photo: t3, text: "Mock test analysis is amazing! It shows exactly where I go wrong and how to improve." },
];

export function TestimonialsSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % testimonials.length), 4200);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="testimonials" className="bg-background py-20">
      <div className="container">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-primary">Loved by Aspirants</p>
          <h2 className="text-3xl md:text-[2.1rem] font-bold tracking-[-0.02em]">Real Aspirants. Real Results.</h2>
        </Reveal>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 26, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              animate={{ scale: active === i ? 1.03 : 1 }}
              className="gpu"
            >
              <div
                className={`glass-sheen flex h-full gap-4 rounded-2xl glass p-5 transition-shadow duration-500 ${
                  active === i ? "shadow-elevated" : "shadow-card"
                }`}
              >
                <img
                  src={t.photo}
                  alt={`${t.name}, UPSC aspirant`}
                  width={512}
                  height={512}
                  loading="lazy"
                  className="h-20 w-16 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0">
                  <p className="mb-3 text-[13px] leading-relaxed">"{t.text}"</p>
                  <p className="text-[13px] font-bold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-7 flex items-center justify-center gap-1.5">
          <AnimatePresence initial={false}>
            {testimonials.map((_, i) => (
              <button
                key={i}
                aria-label={`Show testimonial ${i + 1}`}
                onClick={() => setActive(i)}
                className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? "w-5 bg-primary" : "w-1.5 bg-border hover:bg-primary/40"}`}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
