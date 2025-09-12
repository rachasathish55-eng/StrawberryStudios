import { User, Mail } from "lucide-react";

export default function Team() {
  return (
    <section id="team" className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="scroll-animate text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-secondary" data-testid="team-title">
            Meet Our <span className="text-primary">Team</span>
          </h2>
          <p className="text-xl text-muted-foreground" data-testid="team-subtitle">
            Passionate innovators dedicated to transforming education through AI technology.
          </p>
        </div>
        
        <div className="flex justify-center">
          <div className="scroll-animate bg-card rounded-3xl p-8 shadow-lg border border-border max-w-md text-center group hover:shadow-xl transition-all duration-300" data-testid="founder-card">
            <div className="w-32 h-32 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full mx-auto mb-6 flex items-center justify-center text-4xl font-bold text-primary group-hover:scale-110 transition-transform">
              <User className="h-16 w-16" />
            </div>
            <h3 className="text-2xl font-bold mb-2 text-secondary" data-testid="founder-title">Founder & CEO</h3>
            <p className="text-primary font-semibold mb-4" data-testid="founder-company">Strawberry Studios</p>
            <p className="text-muted-foreground mb-6" data-testid="founder-description">
              Visionary leader driving innovation in AI-powered education technology with a passion for democratizing quality learning experiences worldwide.
            </p>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground flex items-center justify-center space-x-2" data-testid="founder-email">
                <Mail className="h-4 w-4 text-primary" />
                <span>founder@strawberrystudios.tech</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
