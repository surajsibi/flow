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
import { Layers, X, HelpCircle } from "lucide-react";
import { Division } from "../types";

interface AddDivisionPanelProps {
  defaultCountry: string;
  onAdd: (division: Division) => void;
  onCancel: () => void;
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

const exampleDivisions = [
  "Reliance Digital",
  "Reliance Trends",
  "Reliance Jewels",
  "Acme North America",
  "Acme Europe",
];

const AddDivisionPanel = ({ defaultCountry, onAdd, onCancel }: AddDivisionPanelProps) => {
  const [name, setName] = useState("");
  const [country, setCountry] = useState(defaultCountry);
  const [showSkip, setShowSkip] = useState(true);

  const handleSubmit = () => {
    if (!name.trim()) return;

    const division: Division = {
      id: crypto.randomUUID(),
      name: name.trim(),
      country,
      businessUnits: [],
      apps: [],
    };

    onAdd(division);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
            <Layers className="w-5 h-5 text-accent-foreground" />
          </div>
          <h3 className="font-display font-semibold text-foreground">Add a division</h3>
        </div>
        <Button variant="ghost" size="icon" onClick={onCancel}>
          <X className="w-5 h-5" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 space-y-6 overflow-auto">
        {/* Question prompt */}
        <div className="p-4 rounded-xl bg-secondary/50 border border-border">
          <div className="flex items-start gap-3">
            <HelpCircle className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <h4 className="font-medium text-foreground mb-1">
                Does this company have independent brands or divisions?
              </h4>
              <p className="text-sm text-muted-foreground">
                Divisions help when you have separate brands, regions, or business lines that need their own apps and teams.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Division name</label>
            <Input
              placeholder="e.g., Reliance Digital"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setShowSkip(false);
              }}
              className="h-11"
              autoFocus
            />
            <div className="flex flex-wrap gap-2 mt-2">
              {exampleDivisions.slice(0, 3).map((example) => (
                <button
                  key={example}
                  onClick={() => {
                    setName(example);
                    setShowSkip(false);
                  }}
                  className="px-2 py-1 rounded-md bg-secondary text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Country</label>
            <Select value={country} onValueChange={setCountry}>
              <SelectTrigger className="h-11">
                <SelectValue />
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

        {/* Visual update preview */}
        <div className="p-4 rounded-xl bg-muted/50 border border-border">
          <p className="text-xs text-muted-foreground mb-3">Your business map will update:</p>
          <div className="flex flex-col items-center gap-2 text-sm">
            <div className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary font-medium">
              Company
            </div>
            <div className="w-px h-4 bg-border" />
            <div className="flex gap-2">
              {name ? (
                <div className="px-3 py-1.5 rounded-lg bg-accent text-accent-foreground font-medium text-xs">
                  {name}
                </div>
              ) : (
                <div className="px-3 py-1.5 rounded-lg border-2 border-dashed border-border text-muted-foreground text-xs">
                  New division
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-border space-y-2">
        <Button onClick={handleSubmit} disabled={!name.trim()} className="w-full">
          Add division
        </Button>
        {showSkip && (
          <Button variant="ghost" onClick={onCancel} className="w-full text-muted-foreground">
            Skip for now
          </Button>
        )}
      </div>
    </div>
  );
};

export default AddDivisionPanel;
