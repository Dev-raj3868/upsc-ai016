import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card py-12">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <img src={logo} alt="Civitas AI" className="h-12" />
            <p className="text-sm text-muted-foreground">
              Your AI-powered UPSC success mentor. Study smarter, achieve more.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3">Platform</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#features" className="hover:text-primary transition-colors duration-200">Features</a></li>
              <li><a href="#pricing" className="hover:text-primary transition-colors duration-200">Pricing</a></li>
              <li><Link to="/login" className="hover:text-primary transition-colors duration-200">Login</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#about" className="hover:text-primary transition-colors duration-200">About</a></li>
              <li><a href="#" className="hover:text-primary transition-colors duration-200">Contact</a></li>
              <li><a href="#" className="hover:text-primary transition-colors duration-200">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#faq" className="hover:text-primary transition-colors duration-200">FAQ</a></li>
              <li><a href="mailto:support@civitasai.com" className="hover:text-primary transition-colors duration-200">Email Support</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-border text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Civitas AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
