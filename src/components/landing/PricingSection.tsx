import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";

const plans = [
  {
    name: "Free", price: "₹0", period: "/month", description: "Perfect for getting started",
    features: ["2 Answer Evaluations / day", "Basic Study Planner", "Daily Current Affairs", "5 Mock Tests / month", "AI Doubt Solver (Limited)"],
    cta: "Get Started Free", highlighted: false,
  },
  {
    name: "Pro", price: "₹499", period: "/month", description: "Everything you need to excel",
    features: ["Unlimited Answer Evaluations", "Smart Study Planner (AI)", "Current Affairs AI (Full Access)", "Unlimited Mock Tests", "AI Doubt Solver (Unlimited)", "Progress Analytics"],
    cta: "Upgrade to Pro", highlighted: true,
  },
  {
    name: "Premium", price: "₹999", period: "/month", description: "For serious aspirants",
    features: ["Everything in Pro", "AI Interview Simulator (Beta)", "Essay Evaluation", "Priority Support", "Advanced Performance Insights"],
    cta: "Upgrade to Premium", highlighted: false,
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="bg-background py-16">
      <div className="container">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-primary">Simple &amp; Affordable</p>
          <h2 className="text-3xl md:text-[2rem] font-bold">Choose the Plan That Suits You</h2>
        </div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-5 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-xl border bg-card p-6 ${
                plan.highlighted ? "border-primary shadow-elevated md:-mt-3 md:pb-8" : "border-border shadow-card"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 right-5 rounded-md bg-primary px-3 py-1 text-[10px] font-bold text-primary-foreground">
                  Most Popular
                </div>
              )}
              <h3 className="text-lg font-bold">{plan.name}</h3>
              <div className="mt-2">
                <span className="text-3xl font-extrabold">{plan.price}</span>
                <span className="text-xs text-muted-foreground"> {plan.period}</span>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{plan.description}</p>
              <ul className="my-6 flex-1 space-y-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-xs">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                variant={plan.highlighted ? "default" : "outline"}
                className={plan.highlighted ? "w-full font-semibold" : "w-full border-primary/40 font-semibold text-primary hover:bg-primary/5"}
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
