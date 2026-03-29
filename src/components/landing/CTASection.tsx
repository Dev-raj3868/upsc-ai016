import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function CTASection() {
  return (
    <section id="about" className="py-20 bg-card">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center gradient-bg rounded-3xl p-12 md:p-16 relative overflow-hidden group">
          <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4 relative">
            Ready to Transform Your UPSC Preparation?
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8 relative">
            Join thousands of aspirants who are already studying smarter. Start your free evaluation today.
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="text-lg px-8 h-12 font-bold hover:scale-105 hover:shadow-elevated transition-all duration-300 relative"
            asChild
          >
            <Link to="/signup">
              Start Free Evaluation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
