import { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

interface IntentCardProps {
  variant: "business" | "developer" | "explore";
  icon: ReactNode;
  title: string;
  description: string;
  features: string[];
  onClick?: () => void;
}

const IntentCard = ({ variant, icon, title, description, features, onClick }: IntentCardProps) => {
  const variantClasses = {
    business: "intent-card-business hover:border-l-intent-business",
    developer: "intent-card-developer hover:border-l-intent-developer",
    explore: "intent-card-explore hover:border-l-intent-explore",
  };

  const iconColors = {
    business: "text-intent-business",
    developer: "text-intent-developer",
    explore: "text-intent-explore",
  };

  return (
    <button
      onClick={onClick}
      className={`intent-card ${variantClasses[variant]} text-left w-full group`}
    >
      <div className={`mb-4 ${iconColors[variant]}`}>
        {icon}
      </div>
      
      <h3 className="font-display text-xl font-semibold text-foreground mb-2">
        {title}
      </h3>
      
      <p className="text-muted-foreground mb-6 leading-relaxed">
        {description}
      </p>
      
      <ul className="space-y-2 mb-6">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className={`w-1.5 h-1.5 rounded-full ${
              variant === "business" ? "bg-intent-business" :
              variant === "developer" ? "bg-intent-developer" : "bg-intent-explore"
            }`} />
            {feature}
          </li>
        ))}
      </ul>
      
      <div className="flex items-center text-sm font-medium text-foreground group-hover:text-primary transition-colors">
        Explore
        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
      </div>
    </button>
  );
};

export default IntentCard;
