import { useState } from "react";
import { ArrowLeft, ArrowRight, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface TrialFormStepProps {
  onBack: () => void;
  onSubmit: (role: string) => void;
}

const roles = [
  { value: "hr", label: "HR Professional" },
  { value: "founder", label: "Founder / CEO" },
  { value: "manager", label: "Team Manager" },
  { value: "exploring", label: "Just exploring" },
];

const countries = [
  { value: "in", label: "India" },
  { value: "us", label: "United States" },
  { value: "uk", label: "United Kingdom" },
  { value: "ae", label: "UAE" },
  { value: "sg", label: "Singapore" },
  { value: "other", label: "Other" },
];

const TrialFormStep = ({ onBack, onSubmit }: TrialFormStepProps) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [country, setCountry] = useState("");
  const [role, setRole] = useState("");

  const isValid = email && password && country;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isValid) {
      onSubmit(role);
    }
  };

  return (
    <div className="p-8 md:p-12">
      {/* Back button */}
      <button 
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      {/* Header */}
      <div className="mb-8">
        <h2 className="font-display text-2xl font-bold text-foreground mb-2">
          Create your workspace
        </h2>
        <p className="text-muted-foreground">
          30 seconds to start managing your team
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="email">Work email</Label>
          <Input
            id="email"
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-12"
            autoFocus
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Create password</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-12 pr-12"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="country">Country / Region</Label>
          <Select value={country} onValueChange={setCountry}>
            <SelectTrigger id="country" className="h-12">
              <SelectValue placeholder="Select your country" />
            </SelectTrigger>
            <SelectContent>
              {countries.map((c) => (
                <SelectItem key={c.value} value={c.value}>
                  {c.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-xs text-muted-foreground">
            Used for compliance and payroll defaults
          </p>
        </div>

        {/* Optional role */}
        <div className="space-y-2 pt-2">
          <Label htmlFor="role" className="text-muted-foreground">
            What's your role? <span className="text-xs">(optional)</span>
          </Label>
          <div className="flex flex-wrap gap-2">
            {roles.map((r) => (
              <button
                key={r.value}
                type="button"
                onClick={() => setRole(role === r.value ? "" : r.value)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  role === r.value
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <Button 
          type="submit" 
          size="lg" 
          className="w-full mt-6 group"
          disabled={!isValid}
        >
          Start HRMS Trial
          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Button>
      </form>
    </div>
  );
};

export default TrialFormStep;
