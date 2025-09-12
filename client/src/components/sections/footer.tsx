import { Twitter, Linkedin, Github, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-3 mb-6" data-testid="footer-logo">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">🍓</span>
            </div>
            <span className="text-2xl font-bold">Strawberry Studios</span>
          </div>
          <p className="text-muted-foreground mb-8" data-testid="footer-tagline">
            Building Scalable Human-Centric AI for Education & Beyond
          </p>
          
          <div className="flex justify-center space-x-6 mb-8" data-testid="social-links">
            <a 
              href="#" 
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="social-twitter"
            >
              <Twitter className="h-5 w-5" />
            </a>
            <a 
              href="#" 
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="social-linkedin"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a 
              href="#" 
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="social-github"
            >
              <Github className="h-5 w-5" />
            </a>
            <a 
              href="#" 
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="social-youtube"
            >
              <Youtube className="h-5 w-5" />
            </a>
          </div>
          
          <div className="border-t border-border pt-8">
            <p className="text-sm text-muted-foreground" data-testid="copyright">
              © 2025 Strawberry Studios. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
