import { useState } from "react";
import { ArrowRight, Users, Building2, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FirstChoiceStepProps {
  onSelect: (mode: string) => void;
}

const options = [
  {
    id: "sample",
    icon: Users,
    title: "Explore with sample employees",
    description: "See real workflows with pre-loaded team data",
    recommended: true,
  },
  {
    id: "setup",
    icon: Building2,
    title: "Set up my real organisation",
    description: "Start fresh with your actual company details",
    recommended: false,
  },
  {
    id: "explore",
    icon: Compass,
    title: "Just explore freely",
    description: "Browse features at your own pace",
    recommended: false,
  },
];

const FirstChoiceStep = ({ onSelect }: FirstChoiceStepProps) => {
  const [selected, setSelected] = useState("sample");

  return (
    <div className="p-8 md:p-12">
      {/* Success indicator */}
      <div className="flex items-center justify-center mb-6">
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 text-green-600">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <span className="text-sm font-medium">Workspace ready</span>
        </div>
      </div>

      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="font-display text-2xl font-bold text-foreground mb-2">
          How would you like to start?
        </h2>
        <p className="text-muted-foreground">
          You can change this anytime
        </p>
      </div>

      {/* Options */}
      <div className="space-y-3 mb-8">
        {options.map((option) => (
          <button
            key={option.id}
            onClick={() => setSelected(option.id)}
            className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-200 ${
              selected === option.id
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/30 bg-background"
            }`}
          >
            <div className="flex items-start gap-4">
              <div className={`
                flex items-center justify-center w-10 h-10 rounded-lg transition-colors
                ${selected === option.id ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}
              `}>
                <option.icon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-foreground">
                    {option.title}
                  </h3>
                  {option.recommended && (
                    <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
                      Recommended
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mt-0.5">
                  {option.description}
                </p>
              </div>
              <div className={`
                w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors
                ${selected === option.id ? "border-primary bg-primary" : "border-muted-foreground/30"}
              `}>
                {selected === option.id && (
                  <div className="w-2 h-2 rounded-full bg-primary-foreground" />
                )}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Continue */}
      <Button 
        size="lg" 
        onClick={() => onSelect(selected)}
        className="w-full group"
      >
        Continue to HRMS
        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </Button>
    </div>
  );
};

export default FirstChoiceStep;
