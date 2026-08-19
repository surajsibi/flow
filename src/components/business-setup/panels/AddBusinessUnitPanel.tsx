import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Building2, X, Info } from "lucide-react";
import { BusinessUnit } from "../types";

interface AddBusinessUnitPanelProps {
  onAdd: (unit: BusinessUnit) => void;
  onCancel: () => void;
}

const exampleUnits = [
  { name: "Online Sales", desc: "E-commerce operations" },
  { name: "Offline Stores", desc: "Physical retail locations" },
  { name: "Warehouse Ops", desc: "Inventory & fulfillment" },
  { name: "Corporate", desc: "HQ functions" },
];

const AddBusinessUnitPanel = ({ onAdd, onCancel }: AddBusinessUnitPanelProps) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = () => {
    if (!name.trim()) return;

    const unit: BusinessUnit = {
      id: crypto.randomUUID(),
      name: name.trim(),
      description: description.trim() || undefined,
    };

    onAdd(unit);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
            <Building2 className="w-5 h-5 text-foreground" />
          </div>
          <h3 className="font-display font-semibold text-foreground">Business Unit</h3>
        </div>
        <Button variant="ghost" size="icon" onClick={onCancel}>
          <X className="w-5 h-5" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 space-y-6 overflow-auto">
        {/* Info banner */}
        <div className="p-4 rounded-xl bg-accent/30 border border-accent">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-accent-foreground mt-0.5" />
            <div>
              <h4 className="font-medium text-foreground mb-1">
                Need finer control inside this company?
              </h4>
              <p className="text-sm text-muted-foreground">
                Business Units help when teams operate independently, workflows differ, or reporting needs separation.
              </p>
            </div>
          </div>
        </div>

        {/* Clarification */}
        <div className="flex flex-col gap-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-foreground" />
            Business Units are optional
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-foreground" />
            Apps are NOT attached to Business Units
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-foreground" />
            Used for internal operations & reporting
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Unit name</label>
            <Input
              placeholder="e.g., Online Sales"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-11"
              autoFocus
            />
            <div className="flex flex-wrap gap-2 mt-2">
              {exampleUnits.map((example) => (
                <button
                  key={example.name}
                  onClick={() => {
                    setName(example.name);
                    setDescription(example.desc);
                  }}
                  className="px-2 py-1 rounded-md bg-secondary text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  {example.name}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Description <span className="text-muted-foreground font-normal">(optional)</span>
            </label>
            <Textarea
              placeholder="What does this unit do?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="resize-none"
              rows={3}
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-border space-y-2">
        <Button onClick={handleSubmit} disabled={!name.trim()} className="w-full">
          Add Business Unit
        </Button>
        <Button variant="ghost" onClick={onCancel} className="w-full text-muted-foreground">
          Skip (recommended for small teams)
        </Button>
      </div>
    </div>
  );
};

export default AddBusinessUnitPanel;
