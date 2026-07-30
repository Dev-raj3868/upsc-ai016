import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "About Us", href: "#about" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-card/90 backdrop-blur-lg">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Civitas AI" className="h-14" />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <a key={l.label} href={l.href} className="text-sm text-foreground/80 transition-colors hover:text-primary">
              {l.label}
            </a>
          ))}
          <span className="flex cursor-default items-center gap-1 text-sm text-foreground/80">
            Resources <ChevronDown className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Button variant="outline" size="sm" className="h-9 px-5 font-medium" asChild>
            <Link to="/login">Login</Link>
          </Button>
          <Button size="sm" className="h-9 px-5 font-semibold" asChild>
            <Link to="/signup">Get Started Free</Link>
          </Button>
        </div>

        <button className="p-2 md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="space-y-3 border-t border-border bg-card p-4 md:hidden">
          {navLinks.map((l) => (
            <a key={l.label} href={l.href} className="block py-2 text-sm text-muted-foreground" onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <div className="flex flex-col gap-2 pt-2">
            <Button variant="outline" asChild><Link to="/login">Login</Link></Button>
            <Button asChild><Link to="/signup">Get Started Free</Link></Button>
          </div>
        </div>
      )}
    </nav>
  );
}
