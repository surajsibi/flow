import { ArrowRight, Clock, CreditCard, Database } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ReassuranceStepProps {
  onContinue: () => void;
}

const ReassuranceStep = ({ onContinue }: ReassuranceStepProps) => {
  const benefits = [
    { icon: CreditCard, text: "No credit card required" },
    { icon: Clock, text: "Setup in under 2 minutes" },
    { icon: Database, text: "Sample data included" },
  ];

  return (
    <div className="p-8 md:p-12 text-center">
      {/* Header */}
      <div className="mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6">
          <svg 
            className="w-8 h-8 text-primary" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2"
          >
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
        </div>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3">
          Try HRMS instantly
        </h2>
        <p className="text-muted-foreground text-lg max-w-sm mx-auto">
          Experience a fully functional HR workspace with real workflows
        </p>
      </div>

      {/* Benefits */}
      <div className="space-y-3 mb-10">
        {benefits.map((benefit, index) => (
          <div 
            key={index}
            className="flex items-center justify-center gap-3 text-foreground/80"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-accent/50">
              <benefit.icon className="w-4 h-4 text-primary" />
            </div>
            <span className="text-sm font-medium">{benefit.text}</span>
          </div>
        ))}
      </div>

      {/* CTA */}
      <Button 
        size="lg" 
        onClick={onContinue}
        className="w-full max-w-xs group"
      >
        Continue
        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </Button>

      <p className="mt-6 text-xs text-muted-foreground">
        By continuing, you agree to our Terms of Service
      </p>
    </div>
  );
};

export default ReassuranceStep;
