import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, BookOpen, Newspaper, BarChart3 } from "lucide-react";

export function HeroSection() {
  return (
    <section className="hero-bg relative overflow-hidden">
      <div className="container py-20 md:py-32">
        <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-in">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4" />
            AI-Powered UPSC Preparation
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
            Study Smarter, Not Harder{" "}
            <span className="gradient-text">for UPSC</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Get personalized AI mentoring, smart study plans, answer evaluation, and current affairs — all in one platform built for serious UPSC aspirants.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" className="gradient-bg text-lg px-8 h-12" asChild>
              <Link to="/signup">
                Start Free Evaluation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 h-12" asChild>
              <a href="#features">See How It Works</a>
            </Button>
          </div>

          <p className="text-sm text-muted-foreground pt-2">
            No credit card required · 2 free evaluations/day
          </p>
        </div>

        {/* Feature pills */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {[
            { icon: Sparkles, label: "AI Answer Evaluator" },
            { icon: BookOpen, label: "Smart Study Planner" },
            { icon: Newspaper, label: "Current Affairs AI" },
            { icon: BarChart3, label: "Mock Test Analysis" },
          ].map((f) => (
            <div
              key={f.label}
              className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-card hover:shadow-elevated transition-shadow"
            >
              <div className="rounded-lg gradient-bg p-2">
                <f.icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-sm font-semibold">{f.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
