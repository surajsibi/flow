import { Shield, Zap, Globe, Lock } from "lucide-react";

const trustPoints = [
  {
    icon: <Shield className="h-5 w-5" />,
    title: "Enterprise-grade security",
    description: "SOC 2 compliant with end-to-end encryption",
  },
  {
    icon: <Zap className="h-5 w-5" />,
    title: "99.99% uptime SLA",
    description: "Built on reliable global infrastructure",
  },
  {
    icon: <Globe className="h-5 w-5" />,
    title: "Multi-region deployment",
    description: "Data residency options for compliance",
  },
  {
    icon: <Lock className="h-5 w-5" />,
    title: "Role-based access",
    description: "Granular permissions at every level",
  },
];

const TrustSection = () => {
  return (
    <section className="py-16 border-y border-border">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {trustPoints.map((point, index) => (
            <div 
              key={point.title} 
              className="text-center md:text-left animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-secondary text-secondary-foreground mb-3">
                {point.icon}
              </div>
              <h3 className="font-medium text-foreground mb-1 text-sm">
                {point.title}
              </h3>
              <p className="text-xs text-muted-foreground">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
