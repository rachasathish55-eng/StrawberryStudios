import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHomePage = location === '/';

  const scrollToSection = (sectionId: string) => {
    if (isHomePage) {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
      }
    } else {
      // Navigate to home page with hash for section
      window.location.href = `/#${sectionId}`;
    }
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-background/80 backdrop-blur-md border-b border-border shadow-sm' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-3" data-testid="navbar-logo">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">🍓</span>
            </div>
            <span className="text-xl font-bold text-secondary">Strawberry Studios</span>
          </Link>
          
          <div className="hidden md:flex space-x-8">
            <button 
              onClick={() => scrollToSection('about')}
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="nav-about"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('cocomam')}
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="nav-cocomam"
            >
              CocoMam
            </button>
            <button 
              onClick={() => scrollToSection('technology')}
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="nav-technology"
            >
              Technology
            </button>
            <button 
              onClick={() => scrollToSection('team')}
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="nav-team"
            >
              Team
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="nav-contact"
            >
              Contact
            </button>
            <Link
              to="/blog"
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="nav-blog"
            >
              Blog
            </Link>
          </div>
          
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              data-testid="mobile-menu-button"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
        
        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden bg-background border-t border-border">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button 
                onClick={() => scrollToSection('about')}
                className="block px-3 py-2 text-muted-foreground hover:text-foreground"
                data-testid="mobile-nav-about"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('cocomam')}
                className="block px-3 py-2 text-muted-foreground hover:text-foreground"
                data-testid="mobile-nav-cocomam"
              >
                CocoMam
              </button>
              <button 
                onClick={() => scrollToSection('technology')}
                className="block px-3 py-2 text-muted-foreground hover:text-foreground"
                data-testid="mobile-nav-technology"
              >
                Technology
              </button>
              <button 
                onClick={() => scrollToSection('team')}
                className="block px-3 py-2 text-muted-foreground hover:text-foreground"
                data-testid="mobile-nav-team"
              >
                Team
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="block px-3 py-2 text-muted-foreground hover:text-foreground"
                data-testid="mobile-nav-contact"
              >
                Contact
              </button>
              <Link
                to="/blog"
                className="block px-3 py-2 text-muted-foreground hover:text-foreground"
                data-testid="mobile-nav-blog"
                onClick={() => setIsOpen(false)}
              >
                Blog
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
