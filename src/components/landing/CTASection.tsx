import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function CTASection() {
  return (
    <section id="about" className="py-20 bg-card">
      <div className="container">
        <div className="group relative mx-auto max-w-4xl overflow-hidden rounded-3xl gradient-bg p-12 text-center md:p-16">
          <div className="absolute inset-0 bg-primary-foreground/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <h2 className="relative mb-4 text-3xl md:text-4xl font-bold text-primary-foreground">
            Ready to Transform Your UPSC Preparation?
          </h2>
          <p className="relative mx-auto mb-8 max-w-xl text-lg text-primary-foreground/80">
            Join thousands of aspirants who are already studying smarter. Start your free evaluation today — no credit card required.
          </p>
          <div className="relative flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" variant="secondary" className="h-12 px-8 text-base font-bold transition-all duration-300 hover:scale-105 hover:shadow-elevated" asChild>
              <Link to="/signup">
                Start Free Evaluation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 border-primary-foreground/40 bg-transparent px-8 text-base font-bold text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              asChild
            >
              <a href="#pricing">View Pricing</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
