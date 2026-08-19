import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

const TrialFlow = () => {
  const [email, setEmail] = useState("");
  const [step, setStep] = useState<"initial" | "loading" | "success">("initial");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setStep("loading");
    
    // Simulate API call
    setTimeout(() => {
      setStep("success");
    }, 1500);
  };

  return (
    <section className="py-24 md:py-32 surface-sunken">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto">
          {step === "initial" && (
            <div className="text-center animate-fade-in">
              <div className="inline-flex items-center gap-2 pill pill-primary mb-6">
                <Sparkles className="h-4 w-4" />
                Start in 30 seconds
              </div>
              
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Ready to explore?
              </h2>
              
              <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
                No credit card. No long forms. Just your email and you're in.
              </p>

              <form onSubmit={handleSubmit} className="max-w-md mx-auto">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex-1 relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your work email"
                      className="w-full px-5 py-4 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      required
                    />
                  </div>
                  <Button type="submit" size="lg" className="group px-6">
                    Start free trial
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </div>
                
                <p className="text-xs text-muted-foreground mt-4">
                  You can add business details later. We respect your time.
                </p>
              </form>
            </div>
          )}

          {step === "loading" && (
            <div className="text-center animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                Setting up your workspace...
              </h2>
              <p className="text-muted-foreground">
                This only takes a moment
              </p>
            </div>
          )}

          {step === "success" && (
            <div className="text-center animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="h-8 w-8 text-accent-foreground" />
              </div>
              
              <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                You're all set!
              </h2>
              
              <p className="text-muted-foreground mb-8">
                Check your email for the magic link, or continue here.
              </p>

              <div className="max-w-md mx-auto">
                <p className="text-sm text-muted-foreground mb-4">
                  What would you like to do first?
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button className="p-4 rounded-xl border border-border bg-card hover:border-primary hover:shadow-medium transition-all text-left group">
                    <div className="font-medium text-foreground mb-1 group-hover:text-primary transition-colors">
                      Explore with sample data
                    </div>
                    <div className="text-sm text-muted-foreground">
                      See how it works
                    </div>
                  </button>
                  
                  <button className="p-4 rounded-xl border border-border bg-card hover:border-primary hover:shadow-medium transition-all text-left group">
                    <div className="font-medium text-foreground mb-1 group-hover:text-primary transition-colors">
                      Set up my business
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Start with real data
                    </div>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TrialFlow;
