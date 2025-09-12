import { Button } from "@/components/ui/button";

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-muted/30 to-background">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full animate-float"></div>
      <div className="absolute top-40 right-20 w-16 h-16 bg-primary/15 rounded-full animate-float-delayed"></div>
      <div className="absolute bottom-20 left-20 w-24 h-24 bg-primary/8 rounded-full animate-float"></div>
      
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="scroll-animate">
          <div className="mb-8">
            <div className="w-24 h-24 mx-auto mb-6 bg-primary rounded-full flex items-center justify-center text-4xl animate-pulse">
              🍓
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6" data-testid="hero-title">
            <span className="gradient-text">Building Scalable</span><br/>
            <span className="text-secondary">Human-Centric AI</span><br/>
            <span className="text-primary">for Education & Beyond</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed" data-testid="hero-subtitle">
            Revolutionizing education through interactive AI-powered teaching solutions that adapt, engage, and inspire learners worldwide.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button 
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold h-auto transition-all duration-300 hover:scale-105 hover:shadow-lg"
              onClick={() => scrollToSection('cocomam')}
              data-testid="button-explore-cocomam"
            >
              Explore CocoMam.app
            </Button>
            <Button 
              variant="outline"
              className="px-8 py-4 text-lg font-semibold h-auto transition-all duration-300 hover:scale-105"
              onClick={() => scrollToSection('about')}
              data-testid="button-learn-more"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
