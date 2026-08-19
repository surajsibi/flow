import { useState } from "react";
import { ArrowRight, Users, Building2, Factory } from "lucide-react";
import { Button } from "@/components/ui/button";
import HRMSTrialModal from "./hrms/HRMSTrialModal";

interface ApplicationCardProps {
  title: string;
  tagline: string;
  description: string;
  usedBy: string[];
  worksWith: string[];
  delay?: number;
}

const iconMap: { [key: string]: React.ReactNode } = {
  "Retailers": <Users className="h-4 w-4" />,
  "Warehouses": <Building2 className="h-4 w-4" />,
  "Manufacturers": <Factory className="h-4 w-4" />,
  "Small businesses": <Users className="h-4 w-4" />,
  "Growing teams": <Users className="h-4 w-4" />,
  "Enterprises": <Building2 className="h-4 w-4" />,
};

const ApplicationCard = ({ title, tagline, description, usedBy, worksWith, delay = 0 }: ApplicationCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showHRMSTrial, setShowHRMSTrial] = useState(false);

  const handleTryIt = () => {
    if (title === "HRMS") {
      setShowHRMSTrial(true);
    }
    // Other applications would have their own trial flows
  };

  return (
    <>
      <div 
        className="story-card group"
        style={{ animationDelay: `${delay}ms` }}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="mb-4">
            <h3 className="font-display text-xl font-semibold text-foreground mb-1">
              {title}
            </h3>
            <p className="text-primary font-medium text-sm">
              {tagline}
            </p>
          </div>

          {/* Description */}
          <p className="text-muted-foreground leading-relaxed mb-6">
            {description}
          </p>

          {/* Expandable Section */}
          <div 
            className={`overflow-hidden transition-all duration-300 ${
              isExpanded ? "max-h-96 opacity-100 mb-6" : "max-h-0 opacity-0"
            }`}
          >
            <div className="pt-4 border-t border-border space-y-4">
              {/* Used By */}
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                  Used by
                </div>
                <div className="flex flex-wrap gap-2">
                  {usedBy.map((user, index) => (
                    <span key={index} className="pill text-xs flex items-center gap-1.5">
                      {iconMap[user]}
                      {user}
                    </span>
                  ))}
                </div>
              </div>

              {/* Works With */}
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                  Works great with
                </div>
                <div className="flex flex-wrap gap-2">
                  {worksWith.map((app, index) => (
                    <span key={index} className="pill text-xs">
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-auto pt-4 flex items-center justify-between">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {isExpanded ? "Show less" : "Learn how it fits"}
            </button>
            
            <Button size="sm" className="group/btn" onClick={handleTryIt}>
              Try it
              <ArrowRight className="ml-1 h-3 w-3 transition-transform group-hover/btn:translate-x-0.5" />
            </Button>
          </div>
        </div>
      </div>

      {/* HRMS Trial Modal */}
      <HRMSTrialModal 
        open={showHRMSTrial} 
        onOpenChange={setShowHRMSTrial} 
      />
    </>
  );
};

export default ApplicationCard;
