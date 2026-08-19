import { useEffect, useState } from "react";
import { Check } from "lucide-react";

interface SetupProgressStepProps {
  onComplete: () => void;
}

const setupSteps = [
  { id: 1, text: "Creating your workspace", duration: 600 },
  { id: 2, text: "Setting up organisation", duration: 500 },
  { id: 3, text: "Activating HRMS modules", duration: 700 },
  { id: 4, text: "Loading sample employees", duration: 800 },
  { id: 5, text: "Preparing your dashboard", duration: 400 },
];

const SetupProgressStep = ({ onComplete }: SetupProgressStepProps) => {
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    let totalDelay = 0;
    
    setupSteps.forEach((step, index) => {
      totalDelay += step.duration;
      
      setTimeout(() => {
        setCurrentStep(index + 1);
        setCompletedSteps(prev => [...prev, step.id]);
      }, totalDelay);
    });

    // Complete after all steps
    setTimeout(() => {
      onComplete();
    }, totalDelay + 500);
  }, [onComplete]);

  const progress = (completedSteps.length / setupSteps.length) * 100;

  return (
    <div className="p-8 md:p-12">
      {/* Header */}
      <div className="text-center mb-10">
        <h2 className="font-display text-2xl font-bold text-foreground mb-2">
          Preparing your HRMS workspace
        </h2>
        <p className="text-muted-foreground">
          This will only take a moment
        </p>
      </div>

      {/* Progress bar */}
      <div className="mb-8">
        <div className="h-2 bg-secondary rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-500 ease-out rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-sm text-muted-foreground text-center mt-3">
          {Math.round(progress)}% complete
        </p>
      </div>

      {/* Steps */}
      <div className="space-y-3">
        {setupSteps.map((step, index) => {
          const isCompleted = completedSteps.includes(step.id);
          const isCurrent = currentStep === index && !isCompleted;
          
          return (
            <div 
              key={step.id}
              className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
                isCompleted 
                  ? "bg-primary/5" 
                  : isCurrent 
                    ? "bg-secondary" 
                    : "opacity-40"
              }`}
            >
              <div className={`
                flex items-center justify-center w-6 h-6 rounded-full transition-all duration-300
                ${isCompleted 
                  ? "bg-primary text-primary-foreground" 
                  : isCurrent 
                    ? "bg-primary/20 text-primary" 
                    : "bg-muted text-muted-foreground"
                }
              `}>
                {isCompleted ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <span className="text-xs font-medium">{step.id}</span>
                )}
              </div>
              <span className={`text-sm font-medium ${
                isCompleted || isCurrent ? "text-foreground" : "text-muted-foreground"
              }`}>
                {step.text}
              </span>
              {isCurrent && (
                <div className="ml-auto flex gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" style={{ animationDelay: "150ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" style={{ animationDelay: "300ms" }} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SetupProgressStep;
