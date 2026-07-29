import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";
import { Mail, Twitter, Linkedin, Youtube } from "lucide-react";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "How It Works", href: "#how-it-works" },
      { label: "Pricing", href: "#pricing" },
      { label: "Testimonials", href: "#testimonials" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Contact", href: "mailto:support@civitasai.com" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "FAQ", href: "#faq" },
      { label: "Email Support", href: "mailto:support@civitasai.com" },
      { label: "Help Center", href: "#faq" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-14">
      <div className="container">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2 space-y-4">
            <img src={logo} alt="Civitas AI" className="h-14" />
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Your AI-powered UPSC success mentor. Study smarter, stay consistent, and achieve more.
            </p>
            <div className="flex gap-3">
              {[Twitter, Linkedin, Youtube, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Civitas AI social link"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors duration-200 hover:border-primary/30 hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-3 text-sm font-semibold">{col.title}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="transition-colors duration-200 hover:text-primary">{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-sm text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} Civitas AI. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/login" className="transition-colors duration-200 hover:text-primary">Log in</Link>
            <Link to="/signup" className="transition-colors duration-200 hover:text-primary">Get Started</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
