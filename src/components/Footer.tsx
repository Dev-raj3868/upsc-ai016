import logo from "@/assets/logo.png";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Facebook, Twitter, Youtube, Send } from "lucide-react";

const columns = [
  {
    title: "Product",
    links: ["Features", "Study Planner", "Answer Evaluator", "Mock Tests", "Pricing"],
  },
  {
    title: "Resources",
    links: ["Blog", "UPSC Syllabus", "Preparation Strategy", "Current Affairs", "Download App"],
  },
  {
    title: "Company",
    links: ["About Us", "Careers", "Privacy Policy", "Terms of Service", "Contact Us"],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-12">
      <div className="container">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2 space-y-4 md:col-span-1">
            <img src={logo} alt="Civitas AI" className="h-12" />
            <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
              AI-powered mentorship platform designed to help UPSC aspirants study smarter and achieve more.
            </p>
            <div className="flex gap-3 text-muted-foreground">
              {[Facebook, Twitter, Youtube, Send].map((Icon, i) => (
                <a key={i} href="#" aria-label="Civitas AI social link" className="transition-colors hover:text-primary">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-3 text-sm font-bold">{col.title}</h4>
              <ul className="space-y-2 text-xs text-muted-foreground">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="transition-colors hover:text-primary">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="mb-3 text-sm font-bold">Newsletter</h4>
            <p className="mb-3 text-xs text-muted-foreground">
              Stay updated with the latest UPSC tips and resources.
            </p>
            <Input placeholder="Enter your email" className="mb-2 h-9 text-xs" aria-label="Email address" />
            <Button size="sm" className="w-full font-semibold">Subscribe</Button>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Civitas AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
