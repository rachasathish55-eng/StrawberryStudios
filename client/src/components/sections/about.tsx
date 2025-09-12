import { Brain, Users, Globe } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="scroll-animate text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-secondary" data-testid="about-title">
            About <span className="text-primary">Strawberry Studios</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="about-subtitle">
            We're passionate innovators dedicated to transforming education through cutting-edge AI technology.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="scroll-animate">
            <h3 className="text-2xl font-bold mb-6 text-secondary" data-testid="mission-title">Our Mission</h3>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed" data-testid="mission-text-1">
              At Strawberry Studios, we believe that learning should be personalized, engaging, and accessible to everyone. Our mission is to democratize quality education through innovative AI-powered solutions that adapt to each learner's unique needs and learning style.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed" data-testid="mission-text-2">
              We're building the future of education where AI tutors don't replace human teachers but enhance the learning experience, making it more interactive, visual, and effective than ever before.
            </p>
          </div>
          
          <div className="scroll-animate">
            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
              <h3 className="text-2xl font-bold mb-6 text-secondary" data-testid="why-choose-title">Why Choose Us?</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4" data-testid="feature-ai-powered">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <Brain className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-secondary">AI-Powered Learning</h4>
                    <p className="text-muted-foreground">Advanced AI that understands and adapts to individual learning patterns</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4" data-testid="feature-human-centric">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-secondary">Human-Centric Design</h4>
                    <p className="text-muted-foreground">Technology designed with empathy and understanding of human needs</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4" data-testid="feature-global">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <Globe className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-secondary">Global Accessibility</h4>
                    <p className="text-muted-foreground">Scalable solutions accessible to learners worldwide</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
