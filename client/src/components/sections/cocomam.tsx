import { Presentation, MessageSquare, GraduationCap, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Cocomam() {
  return (
    <section id="cocomam" className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="scroll-animate text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="cocomam-title">
            Meet <span className="text-primary">CocoMam.app</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="cocomam-subtitle">
            The world's first 24/7 Interactive 2D AI Teacher that revolutionizes learning through dynamic animations and real-time engagement.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          <div className="scroll-animate bg-card rounded-2xl p-8 shadow-lg border border-border hover:shadow-xl transition-all duration-300" data-testid="feature-interactive-teaching">
            <div className="bg-primary/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
              <Presentation className="text-primary text-2xl" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-secondary">Interactive Teaching</h3>
            <p className="text-muted-foreground">
              Live2D-powered AI teacher with expressive animations, voice synthesis, and lip-sync technology for immersive learning experiences.
            </p>
          </div>
          
          <div className="scroll-animate bg-card rounded-2xl p-8 shadow-lg border border-border hover:shadow-xl transition-all duration-300" data-testid="feature-multimodal">
            <div className="bg-primary/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
              <MessageSquare className="text-primary text-2xl" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-secondary">Multi-Modal Interaction</h3>
            <p className="text-muted-foreground">
              Students can interact through text, voice, or image uploads. The AI teacher reads homework, explains concepts, and provides animated demonstrations.
            </p>
          </div>
          
          <div className="scroll-animate bg-card rounded-2xl p-8 shadow-lg border border-border hover:shadow-xl transition-all duration-300" data-testid="feature-comprehensive">
            <div className="bg-primary/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
              <GraduationCap className="text-primary text-2xl" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-secondary">Comprehensive Subjects</h3>
            <p className="text-muted-foreground">
              Covers Math, Science, Biology, History, and more with subject-specific animations and step-by-step explanations tailored to each learner.
            </p>
          </div>
        </div>
        
        <div className="scroll-animate bg-gradient-to-r from-primary/5 to-primary/10 rounded-3xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6 text-secondary" data-testid="features-title">Revolutionary Features</h3>
              <ul className="space-y-4">
                <li className="flex items-center space-x-3" data-testid="feature-availability">
                  <CheckCircle className="text-primary h-5 w-5" />
                  <span className="text-lg">24/7 availability with instant responses</span>
                </li>
                <li className="flex items-center space-x-3" data-testid="feature-experiments">
                  <CheckCircle className="text-primary h-5 w-5" />
                  <span className="text-lg">Animated science experiments and demonstrations</span>
                </li>
                <li className="flex items-center space-x-3" data-testid="feature-homework">
                  <CheckCircle className="text-primary h-5 w-5" />
                  <span className="text-lg">Homework scanning and detailed explanations</span>
                </li>
                <li className="flex items-center space-x-3" data-testid="feature-personalized">
                  <CheckCircle className="text-primary h-5 w-5" />
                  <span className="text-lg">Personalized learning paths and psychology analysis</span>
                </li>
                <li className="flex items-center space-x-3" data-testid="feature-quizzes">
                  <CheckCircle className="text-primary h-5 w-5" />
                  <span className="text-lg">Real-time quizzes and interactive assessments</span>
                </li>
              </ul>
            </div>
            <div className="text-center">
              <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
                <div className="text-6xl mb-4">🎓</div>
                <h4 className="text-2xl font-bold mb-2 text-secondary" data-testid="coming-soon-title">Coming Soon</h4>
                <p className="text-muted-foreground mb-6" data-testid="coming-soon-text">
                  CocoMam.app is currently in development with exciting beta features ready for early access.
                </p>
                <Button 
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 font-semibold transition-all duration-300"
                  data-testid="button-join-waitlist"
                >
                  Join Waitlist
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
