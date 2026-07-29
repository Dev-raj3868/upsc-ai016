import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";

const plans = [
  {
    name: "Free", price: "₹0", period: "/forever", description: "Perfect to get started",
    features: ["2 answer evaluations per day", "Basic study planner", "Daily current affairs summaries", "Limited mock test analysis"],
    cta: "Get Started Free", highlighted: false,
  },
  {
    name: "Pro", price: "₹499", period: "/month", description: "For serious aspirants",
    features: ["Unlimited answer evaluations", "Adaptive AI study planner", "Full current affairs with MCQs", "Detailed mock test analytics", "AI doubt solver", "Progress tracking & reports"],
    cta: "Start Pro Trial", highlighted: true,
  },
  {
    name: "Premium", price: "₹3,999", period: "/year", description: "Best value · Save 33%",
    features: ["Everything in Pro", "AI interview preparation", "Previous year analysis reports", "Custom study path", "Exam readiness score", "Priority dedicated support"],
    cta: "Go Premium", highlighted: false,
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 bg-background">
      <div className="container">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl md:text-4xl font-bold">
            Simple, <span className="gradient-text">Transparent</span> Pricing
          </h2>
          <p className="text-lg text-muted-foreground">Start free. Upgrade when you're ready to go all in.</p>
        </div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl border bg-card p-8 transition-all duration-300 hover:-translate-y-2 animate-fade-in ${
                plan.highlighted
                  ? "border-primary shadow-elevated md:scale-[1.03]"
                  : "border-border shadow-card hover:border-primary/20 hover:shadow-elevated"
              }`}
              style={{ animationDelay: `${i * 130}ms` }}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full gradient-bg px-4 py-1 text-xs font-bold text-primary-foreground">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-bold">{plan.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
              <div className="mb-6 mt-4">
                <span className="text-4xl font-extrabold">{plan.price}</span>
                <span className="text-sm text-muted-foreground">{plan.period}</span>
              </div>
              <ul className="mb-8 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                className={`h-11 font-semibold transition-all duration-200 hover:scale-105 ${plan.highlighted ? "gradient-bg hover:opacity-90" : ""}`}
                variant={plan.highlighted ? "default" : "outline"}
                asChild
              >
                <Link to="/signup">{plan.cta}</Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
