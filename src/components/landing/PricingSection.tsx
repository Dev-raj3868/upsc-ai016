import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";

const plans = [
  { name: "Free", price: "₹0", period: "forever", description: "Try before you commit", features: ["2 answer evaluations/day", "Basic study planner", "Current affairs summaries", "Limited mock test analysis"], cta: "Get Started Free", highlighted: false },
  { name: "Pro", price: "₹499", period: "/month", description: "For serious aspirants", features: ["Unlimited answer evaluations", "Adaptive study planner", "Full current affairs with MCQs", "Detailed mock test analytics", "AI doubt solver", "Progress tracking & reports", "Priority support"], cta: "Start Pro Trial", highlighted: true },
  { name: "Ultimate", price: "₹3,999", period: "/year", description: "Best value · Save 33%", features: ["Everything in Pro", "Mentorship session recordings", "Previous year analysis reports", "Custom study path", "Exam readiness score", "Dedicated support"], cta: "Go Ultimate", highlighted: false },
];

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 bg-background">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Simple, <span className="gradient-text">Transparent</span> Pricing
          </h2>
          <p className="text-muted-foreground text-lg">Start free. Upgrade when you're ready to go all in.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`rounded-2xl border p-8 flex flex-col hover:-translate-y-2 transition-all duration-300 animate-fade-in ${
                plan.highlighted ? "border-primary shadow-elevated relative hover:shadow-[0_20px_50px_-10px_rgba(37,99,235,0.2)]" : "border-border shadow-card hover:shadow-elevated hover:border-primary/20"
              }`}
              style={{ animationDelay: `${i * 150}ms` }}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 gradient-bg rounded-full px-4 py-1 text-xs font-bold text-primary-foreground">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-bold">{plan.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{plan.description}</p>
              <div className="mt-4 mb-6">
                <span className="text-4xl font-extrabold">{plan.price}</span>
                <span className="text-muted-foreground text-sm">{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                className={`${plan.highlighted ? "gradient-bg hover:opacity-90" : ""} hover:scale-105 transition-all duration-200`}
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
