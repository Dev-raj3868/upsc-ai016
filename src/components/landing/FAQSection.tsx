import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "How does the AI Answer Evaluator work?", a: "You type or upload your answer, select the question type (GS/Essay/Optional), and our AI evaluates it against UPSC standards — giving you a score, detailed strengths, weaknesses, and specific suggestions for improvement." },
  { q: "Is the free plan really free?", a: "Yes! The free plan gives you 2 answer evaluations per day, basic study planning, and current affairs summaries — no credit card required, no time limit." },
  { q: "How does the Study Planner adapt?", a: "It uses your exam stage (Prelims/Mains), selected subjects, available study hours, and your performance data to create and dynamically adjust your daily schedule." },
  { q: "Can I use Civitas AI on mobile?", a: "Absolutely. The platform is fully responsive and works seamlessly on desktop, tablet, and mobile devices." },
  { q: "How accurate is the AI evaluation?", a: "Our AI is trained on UPSC evaluation patterns and continuously improved. While no AI is perfect, our evaluations closely align with UPSC standards and provide actionable feedback." },
  { q: "Can I cancel my subscription anytime?", a: "Yes, you can cancel anytime from your dashboard settings. You'll retain access until the end of your billing period." },
];

export function FAQSection() {
  return (
    <section id="faq" className="py-20 bg-background">
      <div className="container max-w-3xl">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="rounded-xl border border-border bg-card px-6 shadow-card hover:shadow-elevated hover:border-primary/20 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <AccordionTrigger className="text-left font-semibold text-sm hover:no-underline hover:text-primary transition-colors duration-200">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
