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
import { Building2, X } from "lucide-react";
import { Company } from "../types";

interface AddCompanyPanelProps {
  defaultCountry: string;
  onAdd: (company: Company) => void;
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

const AddCompanyPanel = ({ defaultCountry, onAdd, onCancel }: AddCompanyPanelProps) => {
  const [name, setName] = useState("");
  const [country, setCountry] = useState(defaultCountry);

  const handleSubmit = () => {
    if (!name.trim()) return;

    const company: Company = {
      id: crypto.randomUUID(),
      name: name.trim(),
      country,
      divisions: [],
      businessUnits: [],
      apps: [],
    };

    onAdd(company);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Building2 className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-display font-semibold text-foreground">Add a company</h3>
        </div>
        <Button variant="ghost" size="icon" onClick={onCancel}>
          <X className="w-5 h-5" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 space-y-6">
        <div>
          <h4 className="font-medium text-foreground mb-1">Tell us about this company</h4>
          <p className="text-sm text-muted-foreground">
            A company can be a legal entity, brand, or operating unit.
          </p>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Company name</label>
            <Input
              placeholder="e.g., Reliance Industries"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-11"
              autoFocus
            />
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
            <p className="text-xs text-muted-foreground">
              Auto-filled from your business space. You can change it.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <Button onClick={handleSubmit} disabled={!name.trim()} className="w-full">
          Add company
        </Button>
      </div>
    </div>
  );
};

export default AddCompanyPanel;
