import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Magnetic } from "@/components/motion/primitives";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "About Us", href: "#about" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-strong shadow-card" : "border-b border-transparent bg-background"
      }`}
    >
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Civitas AI" className="h-14" />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="story-link text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
          <span className="flex cursor-default items-center gap-1 text-sm text-muted-foreground">
            Resources <ChevronDown className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Button variant="outline" size="sm" className="h-9 rounded-lg px-5 font-medium" asChild>
            <Link to="/login">Login</Link>
          </Button>
          <Magnetic strength={0.25}>
            <Button size="sm" className="h-9 rounded-lg px-5 font-semibold shadow-[0_10px_26px_-12px_rgba(37,99,235,0.9)]" asChild>
              <Link to="/signup">Get Started Free</Link>
            </Button>
          </Magnetic>
        </div>

        <button className="p-2 md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="animate-fade-in space-y-3 border-t border-border glass-strong p-4 md:hidden">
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
    </motion.nav>
  );
}
