import { Cloud, Zap, Shield, Gauge, Smartphone } from "lucide-react";
import { SiGooglecloud } from "react-icons/si";

export default function Technology() {
  return (
    <section id="technology" className="py-24 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="scroll-animate text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-secondary" data-testid="technology-title">
            Cutting-Edge <span className="text-primary">Technology</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="technology-subtitle">
            Built on scalable cloud-native architecture with the power of Google Cloud infrastructure for worldwide accessibility.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="scroll-animate bg-card rounded-2xl p-6 shadow-lg border border-border group hover:shadow-xl transition-all duration-300" data-testid="tech-google-cloud">
            <div className="bg-gradient-to-br from-primary/20 to-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <SiGooglecloud className="text-primary text-xl" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-secondary">Google Cloud Infrastructure</h3>
            <p className="text-muted-foreground">
              Leveraging Google Cloud's global network for ultra-low latency, 99.9% uptime, and seamless scaling to millions of users.
            </p>
          </div>
          
          <div className="scroll-animate bg-card rounded-2xl p-6 shadow-lg border border-border group hover:shadow-xl transition-all duration-300" data-testid="tech-cloud-native">
            <div className="bg-gradient-to-br from-primary/20 to-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Cloud className="text-primary text-xl" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-secondary">Cloud-Native AI</h3>
            <p className="text-muted-foreground">
              Microservices architecture with containerized AI models ensuring optimal resource utilization and lightning-fast responses.
            </p>
          </div>
          
          <div className="scroll-animate bg-card rounded-2xl p-6 shadow-lg border border-border group hover:shadow-xl transition-all duration-300" data-testid="tech-auto-scaling">
            <div className="bg-gradient-to-br from-primary/20 to-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Zap className="text-primary text-xl" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-secondary">Auto-Scaling</h3>
            <p className="text-muted-foreground">
              Dynamic resource allocation that automatically scales with demand, ensuring consistent performance during peak usage.
            </p>
          </div>
          
          <div className="scroll-animate bg-card rounded-2xl p-6 shadow-lg border border-border group hover:shadow-xl transition-all duration-300" data-testid="tech-security">
            <div className="bg-gradient-to-br from-primary/20 to-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Shield className="text-primary text-xl" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-secondary">Enterprise Security</h3>
            <p className="text-muted-foreground">
              End-to-end encryption, GDPR compliance, and enterprise-grade security protocols protecting user data and privacy.
            </p>
          </div>
          
          <div className="scroll-animate bg-card rounded-2xl p-6 shadow-lg border border-border group hover:shadow-xl transition-all duration-300" data-testid="tech-realtime">
            <div className="bg-gradient-to-br from-primary/20 to-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Gauge className="text-primary text-xl" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-secondary">Real-Time Processing</h3>
            <p className="text-muted-foreground">
              Advanced AI pipelines processing voice, text, and images in milliseconds for seamless interactive experiences.
            </p>
          </div>
          
          <div className="scroll-animate bg-card rounded-2xl p-6 shadow-lg border border-border group hover:shadow-xl transition-all duration-300" data-testid="tech-cross-platform">
            <div className="bg-gradient-to-br from-primary/20 to-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Smartphone className="text-primary text-xl" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-secondary">Cross-Platform</h3>
            <p className="text-muted-foreground">
              Optimized for web, mobile, and tablet experiences with Progressive Web App technology for offline capabilities.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
