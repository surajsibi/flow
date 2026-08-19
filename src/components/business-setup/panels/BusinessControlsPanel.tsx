import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Settings, X, ChevronRight, Building2, Users, Workflow, Globe } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface BusinessControlsPanelProps {
  onClose: () => void;
}

const hierarchyTypes = [
  { id: "territory", name: "Territory", example: "North, South, East, West" },
  { id: "department", name: "Department", example: "HR, Finance, Engineering" },
  { id: "designation", name: "Designation", example: "Manager, Executive, Lead" },
  { id: "function", name: "Business Function", example: "Sales, Support, Operations" },
];

const roleTemplates = [
  { id: "org-admin", name: "Organisation Admin", users: 1 },
  { id: "hr-manager", name: "HR Manager", users: 0 },
  { id: "finance-manager", name: "Finance Manager", users: 0 },
  { id: "employee", name: "Employee", users: 0 },
];

const decisionFlows = [
  { id: "leave", name: "Leave Requests", status: "Not configured" },
  { id: "expense", name: "Expense Approvals", status: "Not configured" },
  { id: "purchase", name: "Purchase Orders", status: "Not configured" },
  { id: "recruitment", name: "Recruitment", status: "Not configured" },
];

const BusinessControlsPanel = ({ onClose }: BusinessControlsPanelProps) => {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
            <Settings className="w-5 h-5 text-foreground" />
          </div>
          <div>
            <h3 className="font-display font-semibold text-foreground">Business Rules</h3>
            <p className="text-xs text-muted-foreground">All optional, all defaulted</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="w-5 h-5" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        <Accordion type="single" collapsible className="w-full">
          {/* Structure */}
          <AccordionItem value="structure" className="border-b-0">
            <AccordionTrigger className="px-4 py-4 hover:no-underline hover:bg-secondary/50">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent/50 flex items-center justify-center">
                  <Building2 className="w-4 h-4 text-accent-foreground" />
                </div>
                <div className="text-left">
                  <p className="font-medium text-foreground">Structure</p>
                  <p className="text-xs text-muted-foreground">Hierarchy types & vocabulary</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <p className="text-sm text-muted-foreground mb-4">
                Define how your organization is structured. These are labels, not architecture.
              </p>
              <div className="space-y-2">
                {hierarchyTypes.map((type) => (
                  <div
                    key={type.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 group hover:bg-secondary transition-colors cursor-pointer"
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">{type.name}</p>
                      <p className="text-xs text-muted-foreground">{type.example}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                ))}
              </div>
              <Button variant="ghost" size="sm" className="mt-3 text-primary">
                + Add custom type
              </Button>
            </AccordionContent>
          </AccordionItem>

          {/* People & Access */}
          <AccordionItem value="people" className="border-b-0">
            <AccordionTrigger className="px-4 py-4 hover:no-underline hover:bg-secondary/50">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent/50 flex items-center justify-center">
                  <Users className="w-4 h-4 text-accent-foreground" />
                </div>
                <div className="text-left">
                  <p className="font-medium text-foreground">People & Access</p>
                  <p className="text-xs text-muted-foreground">Roles & permissions</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <p className="text-sm text-muted-foreground mb-4">
                Start with templates. Duplicate, rename, or customize as needed.
              </p>
              <div className="space-y-2">
                {roleTemplates.map((role) => (
                  <div
                    key={role.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 group hover:bg-secondary transition-colors cursor-pointer"
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">{role.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {role.users} user{role.users !== 1 ? "s" : ""}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Decision Flows */}
          <AccordionItem value="decisions" className="border-b-0">
            <AccordionTrigger className="px-4 py-4 hover:no-underline hover:bg-secondary/50">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent/50 flex items-center justify-center">
                  <Workflow className="w-4 h-4 text-accent-foreground" />
                </div>
                <div className="text-left">
                  <p className="font-medium text-foreground">Decisions</p>
                  <p className="text-xs text-muted-foreground">Approval workflows</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <p className="text-sm text-muted-foreground mb-4">
                Select a scenario and we'll recommend a flow. You can customize it.
              </p>
              <div className="space-y-2">
                {decisionFlows.map((flow) => (
                  <div
                    key={flow.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 group hover:bg-secondary transition-colors cursor-pointer"
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">{flow.name}</p>
                      <p className="text-xs text-muted-foreground">{flow.status}</p>
                    </div>
                    <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                      Configure
                    </Button>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Platform Settings */}
          <AccordionItem value="platform" className="border-b-0">
            <AccordionTrigger className="px-4 py-4 hover:no-underline hover:bg-secondary/50">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent/50 flex items-center justify-center">
                  <Globe className="w-4 h-4 text-accent-foreground" />
                </div>
                <div className="text-left">
                  <p className="font-medium text-foreground">Platform Settings</p>
                  <p className="text-xs text-muted-foreground">Timezone, currency, compliance</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <p className="text-sm text-muted-foreground mb-4">
                Global settings that affect multiple apps.
              </p>
              <div className="p-3 rounded-lg bg-secondary/50">
                <p className="text-xs text-muted-foreground mb-2">Used by:</p>
                <div className="flex flex-wrap gap-1">
                  <span className="px-2 py-1 rounded bg-background text-xs">HRMS</span>
                  <span className="px-2 py-1 rounded bg-background text-xs">Payroll</span>
                  <span className="px-2 py-1 rounded bg-background text-xs">Inventory</span>
                </div>
              </div>
              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground">Timezone</span>
                  <span className="text-sm text-muted-foreground">UTC +5:30 (India)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground">Currency</span>
                  <span className="text-sm text-muted-foreground">INR (₹)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground">Fiscal Year</span>
                  <span className="text-sm text-muted-foreground">April - March</span>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <Button variant="ghost" onClick={onClose} className="w-full">
          Done
        </Button>
      </div>
    </div>
  );
};

export default BusinessControlsPanel;
