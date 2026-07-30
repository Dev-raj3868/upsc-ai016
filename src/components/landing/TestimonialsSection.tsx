import t1 from "@/assets/testimonial-1.jpg";
import t2 from "@/assets/testimonial-2.jpg";
import t3 from "@/assets/testimonial-3.jpg";

const testimonials = [
  { name: "Ananya Singh", role: "AIR 237, UPSC 2023", photo: t1, text: "Civitas AI evaluated my answers better than any coaching. It truly helped me improve my approach and score." },
  { name: "Rohit Sharma", role: "UPSC Aspirant", photo: t2, text: "The study planner keeps me consistent. Current affairs notes save me 2 hours every day." },
  { name: "Meera Nair", role: "UPSC Aspirant", photo: t3, text: "Mock test analysis is amazing! It shows exactly where I go wrong and how to improve." },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-background py-16">
      <div className="container">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-primary">Loved by Aspirants</p>
          <h2 className="text-3xl md:text-[2rem] font-bold">Real Aspirants. Real Results.</h2>
        </div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="flex gap-4 rounded-xl border border-border bg-card p-5 shadow-card">
              <img
                src={t.photo}
                alt={`${t.name}, UPSC aspirant`}
                width={512}
                height={512}
                loading="lazy"
                className="h-20 w-16 shrink-0 rounded-lg object-cover"
              />
              <div className="min-w-0">
                <p className="mb-3 text-[13px] leading-relaxed">"{t.text}"</p>
                <p className="text-[13px] font-bold">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-center gap-1.5">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={`h-1.5 rounded-full ${i === 0 ? "w-4 bg-primary" : "w-1.5 bg-border"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
