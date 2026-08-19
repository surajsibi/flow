import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowRight, Sparkles, Shield, Clock } from "lucide-react";
import { BusinessSpace } from "../types";

interface WelcomeStepProps {
  entryType: "explore" | "setup";
  onComplete: (space: BusinessSpace) => void;
}

const countries = [
  "United States",
  "United Kingdom", 
  "India",
  "Germany",
  "France",
  "Australia",
  "Canada",
  "Singapore",
  "Japan",
  "Brazil",
];

const WelcomeStep = ({ entryType, onComplete }: WelcomeStepProps) => {
  const [businessName, setBusinessName] = useState("");
  const [country, setCountry] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  const handleCreate = async () => {
    if (!businessName.trim() || !country) return;
    
    setIsCreating(true);
    
    // Simulate creation
    await new Promise((resolve) => setTimeout(resolve, 1200));
    
    const space: BusinessSpace = {
      id: crypto.randomUUID(),
      name: businessName.trim(),
      country,
      companies: [],
      users: [],
      createdAt: new Date(),
    };
    
    onComplete(space);
  };

  const isValid = businessName.trim().length >= 2 && country;

  return (
    <div className="flex h-full">
      {/* Left - Visual */}
      <div className="hidden lg:flex w-2/5 bg-gradient-to-br from-primary/5 via-accent/5 to-secondary items-center justify-center p-12">
        <div className="max-w-sm">
          <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-8">
            <Sparkles className="w-10 h-10 text-primary" />
          </div>
          <h3 className="font-display text-2xl font-bold text-foreground mb-4">
            Your business, your way
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Create a space that grows with you. Add companies, teams, and apps when you need them — not before.
          </p>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <div className="w-8 h-8 rounded-lg bg-accent/50 flex items-center justify-center">
                <Shield className="w-4 h-4 text-accent-foreground" />
              </div>
              <span>Everything is optional and reversible</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <div className="w-8 h-8 rounded-lg bg-accent/50 flex items-center justify-center">
                <Clock className="w-4 h-4 text-accent-foreground" />
              </div>
              <span>Change your structure anytime</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right - Form */}
      <div className="flex-1 flex flex-col justify-center p-8 lg:p-16">
        <div className="max-w-md mx-auto w-full">
          <div className="mb-8">
            <span className="pill pill-primary mb-4">
              {entryType === "explore" ? "Ready to explore" : "Getting started"}
            </span>
            <h1 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-3">
              Let's set up your business space
            </h1>
            <p className="text-muted-foreground text-lg">
              This space represents your business. You can add companies, teams, and apps — or change everything later.
            </p>
          </div>

          <div className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Business / Group Name
              </label>
              <Input
                placeholder="e.g., Acme Corporation"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="h-12 text-base"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Country
              </label>
              <Select value={country} onValueChange={setCountry}>
                <SelectTrigger className="h-12 text-base">
                  <SelectValue placeholder="Select your country" />
                </SelectTrigger>
                <SelectContent>
                  {countries.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button
            onClick={handleCreate}
            disabled={!isValid || isCreating}
            className="w-full h-12 mt-8 text-base font-medium group"
          >
            {isCreating ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                Creating your space...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                Create my business space
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            )}
          </Button>

          <p className="text-center text-sm text-muted-foreground mt-4">
            Don't worry — you can rename or restructure anytime.
          </p>
        </div>
      </div>
    </div>
  );
};

export default WelcomeStep;
