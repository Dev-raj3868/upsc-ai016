import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, BookOpen, Newspaper, BarChart3 } from "lucide-react";

export function HeroSection() {
  return (
    <section className="hero-bg relative overflow-hidden">
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-primary/5 animate-float" />
        <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-accent/5 animate-float-delayed" />
        <div className="absolute top-1/2 right-1/4 w-40 h-40 rounded-full bg-primary/3 animate-float-slow" />
      </div>

      <div className="container py-20 md:py-32 relative">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary animate-fade-in hover:bg-primary/10 transition-colors duration-300 cursor-default">
            <Sparkles className="h-4 w-4 animate-pulse" />
            AI-Powered UPSC Preparation
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight animate-fade-in" style={{ animationDelay: "150ms" }}>
            Study Smarter, Not Harder{" "}
            <span className="gradient-text">for UPSC</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "300ms" }}>
            Get personalized AI mentoring, smart study plans, answer evaluation, and current affairs — all in one platform built for serious UPSC aspirants.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-fade-in" style={{ animationDelay: "450ms" }}>
            <Button size="lg" className="gradient-bg text-lg px-8 h-12 hover:opacity-90 hover:scale-105 hover:shadow-elevated transition-all duration-300" asChild>
              <Link to="/signup">
                Start Free Evaluation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 h-12 hover:bg-primary/5 hover:border-primary/30 transition-all duration-300" asChild>
              <a href="#features">See How It Works</a>
            </Button>
          </div>

          <p className="text-sm text-muted-foreground pt-2 animate-fade-in" style={{ animationDelay: "550ms" }}>
            No credit card required · 2 free evaluations/day
          </p>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {[
            { icon: Sparkles, label: "AI Answer Evaluator" },
            { icon: BookOpen, label: "Smart Study Planner" },
            { icon: Newspaper, label: "Current Affairs AI" },
            { icon: BarChart3, label: "Mock Test Analysis" },
          ].map((f, i) => (
            <div
              key={f.label}
              className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-card hover:shadow-elevated hover:-translate-y-1 transition-all duration-300 animate-fade-in group cursor-default"
              style={{ animationDelay: `${600 + i * 100}ms` }}
            >
              <div className="rounded-lg gradient-bg p-2 group-hover:scale-110 transition-transform duration-300">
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
