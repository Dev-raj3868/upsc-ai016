import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import illustration from "@/assets/cta-illustration.png";

export function CTASection() {
  return (
    <section id="about" className="bg-background py-16">
      <div className="container">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 rounded-2xl border border-border bg-secondary/40 px-8 py-8 md:flex-row">
          <img
            src={illustration}
            alt="Aspirant studying with Civitas AI"
            width={768}
            height={512}
            loading="lazy"
            className="w-56 shrink-0"
          />
          <div className="flex-1 text-center md:text-left">
            <h2 className="mb-2 text-2xl font-bold">Start Your UPSC Journey the Smart Way</h2>
            <p className="mb-5 text-sm text-muted-foreground">
              Join thousands of aspirants who are already learning smarter with Civitas AI.
            </p>
            <Button className="font-semibold" asChild>
              <Link to="/signup">
                Start Free Evaluation Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
