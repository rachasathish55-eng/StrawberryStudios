import { SiIcons8, SiGithub, SiJetbrains, SiNotion } from "react-icons/si";

export default function Partners() {
  const partners = [
    { name: "Icons8", icon: SiIcons8, color: "text-blue-500" },
    { name: "GitHub", icon: SiGithub, color: "text-gray-900 dark:text-white" },
    { name: "JetBrains", icon: SiJetbrains, color: "text-purple-600" },
    { name: "Notion", icon: SiNotion, color: "text-gray-900 dark:text-white" },
  ];

  const textPartners = [
    { name: "name.com", bgColor: "bg-blue-600" },
    { name: "educative", bgColor: "bg-orange-500" },
    { name: "termius", bgColor: "bg-gray-900" },
    { name: "cryptolens", bgColor: "bg-indigo-600" },
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="scroll-animate text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-secondary" data-testid="partners-title">
            Our <span className="text-primary">Partners</span>
          </h2>
          <p className="text-xl text-muted-foreground" data-testid="partners-subtitle">
            Trusted by industry-leading companies and platforms.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center">
          {partners.map((partner) => {
            const IconComponent = partner.icon;
            return (
              <div key={partner.name} className="scroll-animate flex justify-center" data-testid={`partner-${partner.name.toLowerCase()}`}>
                <IconComponent className={`h-16 w-16 partner-logo ${partner.color}`} />
              </div>
            );
          })}
          
          {textPartners.map((partner) => (
            <div key={partner.name} className="scroll-animate flex justify-center" data-testid={`partner-${partner.name.replace('.', '-')}`}>
              <div className={`${partner.bgColor} text-white px-4 py-2 rounded-lg font-bold text-sm partner-logo`}>
                {partner.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
