import { useState } from "react";
import { Building2, Code2, Compass, ArrowRight, X } from "lucide-react";
import IntentCard from "./IntentCard";
import { Button } from "@/components/ui/button";
import BusinessSetupModal from "./business-setup/BusinessSetupModal";

type Intent = "business" | "developer" | "explore" | null;

interface BusinessOption {
  id: string;
  title: string;
  description: string;
}

const businessOptions: BusinessOption[] = [
  { id: "retail", title: "Retail / E-commerce", description: "Sell products online or in-store" },
  { id: "manufacturing", title: "Manufacturing", description: "Production and warehouse management" },
  { id: "services", title: "Services / Consulting", description: "Client and project management" },
  { id: "organization", title: "Organization / NGO", description: "Non-profit and trust management" },
];

const developerOptions: BusinessOption[] = [
  { id: "auth", title: "Authentication", description: "Secure user login and SSO" },
  { id: "apis", title: "APIs & Integrations", description: "Connect systems seamlessly" },
  { id: "notifications", title: "Notifications", description: "Email, SMS, and push" },
  { id: "other", title: "Something else", description: "Explore all developer tools" },
];

const HeroSection = () => {
  const [selectedIntent, setSelectedIntent] = useState<Intent>(null);
  const [showBusinessSetup, setShowBusinessSetup] = useState(false);

  const handleIntentSelect = (intent: Intent) => {
    setSelectedIntent(intent);
  };

  const handleBack = () => {
    setSelectedIntent(null);
  };

  const handleBusinessOptionClick = () => {
    setShowBusinessSetup(true);
  };

  return (
    <>
      <section className="min-h-screen flex flex-col justify-center pt-20 pb-16">
        <div className="container mx-auto px-6">
          {!selectedIntent ? (
            // Initial State - Intent Selection
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12 md:mb-16">
                <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 animate-fade-in">
                  What are you trying to
                  <span className="block gradient-text-warm">build or run?</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "100ms" }}>
                  Choose your path. We'll guide you to exactly what you need.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 animate-fade-in-up" style={{ animationDelay: "200ms" }}>
                <IntentCard
                  variant="business"
                  icon={<Building2 size={32} />}
                  title="Run a Business"
                  description="Manage operations, employees, sales, and growth with integrated tools."
                  features={["Sell products", "Manage employees", "Track operations"]}
                  onClick={() => handleIntentSelect("business")}
                />
                
                <IntentCard
                  variant="developer"
                  icon={<Code2 size={32} />}
                  title="Build a Product"
                  description="Infrastructure and APIs for your application. Authentication, notifications, and more."
                  features={["Authentication", "APIs & integrations", "Developer tools"]}
                  onClick={() => handleIntentSelect("developer")}
                />
                
                <IntentCard
                  variant="explore"
                  icon={<Compass size={32} />}
                  title="Explore Everything"
                  description="See the full platform. For decision-makers and enterprise buyers."
                  features={["Full product catalog", "Platform overview", "Enterprise solutions"]}
                  onClick={() => handleIntentSelect("explore")}
                />
              </div>
            </div>
          ) : (
            // Selected Intent - Show Options
            <div className="max-w-3xl mx-auto animate-fade-in">
              <button
                onClick={handleBack}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
              >
                <X size={16} />
                Start over
              </button>

              {selectedIntent === "business" && (
                <>
                  <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
                    What kind of business are you running?
                  </h2>
                  <p className="text-muted-foreground text-lg mb-10">
                    We'll customize your experience based on your industry.
                  </p>
                  
                  <div className="grid sm:grid-cols-2 gap-4">
                    {businessOptions.map((option, index) => (
                      <button
                        key={option.id}
                        onClick={handleBusinessOptionClick}
                        className="p-6 rounded-xl border border-border bg-card text-left hover:border-primary hover:shadow-medium transition-all group animate-fade-in-up"
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        <div className="font-display font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                          {option.title}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {option.description}
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="mt-8 pt-8 border-t border-border">
                    <Button 
                      variant="outline" 
                      size="lg" 
                      onClick={handleBusinessOptionClick}
                      className="w-full sm:w-auto"
                    >
                      Set up my business
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </>
              )}

              {selectedIntent === "developer" && (
                <>
                  <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
                    What do you need right now?
                  </h2>
                  <p className="text-muted-foreground text-lg mb-10">
                    Jump straight to developer tools without the business noise.
                  </p>
                  
                  <div className="grid sm:grid-cols-2 gap-4">
                    {developerOptions.map((option, index) => (
                      <button
                        key={option.id}
                        className="p-6 rounded-xl border border-border bg-card text-left hover:border-intent-developer hover:shadow-medium transition-all group animate-fade-in-up"
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        <div className="font-display font-semibold text-foreground mb-1 group-hover:text-intent-developer transition-colors">
                          {option.title}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {option.description}
                        </div>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {selectedIntent === "explore" && (
                <>
                  <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
                    Welcome to the full platform
                  </h2>
                  <p className="text-muted-foreground text-lg mb-10">
                    Explore our complete ecosystem at your own pace.
                  </p>
                  
                  <Button size="lg" className="group" onClick={handleBack}>
                    View Product Map
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </>
              )}
            </div>
          )}
        </div>
      </section>

      <BusinessSetupModal 
        isOpen={showBusinessSetup} 
        onClose={() => setShowBusinessSetup(false)}
        entryType="setup"
      />
    </>
  );
};

export default HeroSection;
