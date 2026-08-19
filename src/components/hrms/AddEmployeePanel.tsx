import { useState } from "react";
import { X, ArrowRight, Building2, Calendar, Briefcase } from "lucide-react";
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
import { departments } from "./sampleData";

interface AddEmployeePanelProps {
  onClose: () => void;
}

const AddEmployeePanel = ({ onClose }: AddEmployeePanelProps) => {
  const [step, setStep] = useState<"setup" | "employee">("setup");
  const [companyName, setCompanyName] = useState("");
  const [workingDays, setWorkingDays] = useState("mon-fri");
  
  // Employee fields
  const [employeeName, setEmployeeName] = useState("");
  const [employeeEmail, setEmployeeEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [designation, setDesignation] = useState("");

  const handleSetupComplete = () => {
    setStep("employee");
  };

  const handleAddEmployee = () => {
    // In a real app, this would save the employee
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Panel */}
      <div className="relative w-full max-w-md bg-card border-l border-border shadow-xl animate-in slide-in-from-right duration-300">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div>
              <h2 className="font-display text-xl font-semibold text-foreground">
                {step === "setup" ? "Quick Setup" : "Add Employee"}
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                {step === "setup" 
                  ? "A few details to personalize your HRMS" 
                  : "Enter your first team member's details"
                }
              </p>
            </div>
            <button 
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-auto p-6">
            {step === "setup" ? (
              <div className="space-y-6">
                {/* Info Banner */}
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
                  <p className="text-sm text-foreground/80">
                    Before adding your first employee, let's set up a few basics. This takes less than a minute.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="company" className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-muted-foreground" />
                      Company Name
                    </Label>
                    <Input
                      id="company"
                      placeholder="Acme Inc."
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="h-12"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="working-days" className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      Working Days
                    </Label>
                    <Select value={workingDays} onValueChange={setWorkingDays}>
                      <SelectTrigger id="working-days" className="h-12">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mon-fri">Monday to Friday</SelectItem>
                        <SelectItem value="mon-sat">Monday to Saturday</SelectItem>
                        <SelectItem value="custom">Custom schedule</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="payroll-start" className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-muted-foreground" />
                      Payroll Month Starts
                    </Label>
                    <Select defaultValue="1">
                      <SelectTrigger id="payroll-start" className="h-12">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1st of the month</SelectItem>
                        <SelectItem value="15">15th of the month</SelectItem>
                        <SelectItem value="25">25th of the month</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="emp-name">Full Name</Label>
                  <Input
                    id="emp-name"
                    placeholder="John Doe"
                    value={employeeName}
                    onChange={(e) => setEmployeeName(e.target.value)}
                    className="h-12"
                    autoFocus
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="emp-email">Work Email</Label>
                  <Input
                    id="emp-email"
                    type="email"
                    placeholder="john@company.com"
                    value={employeeEmail}
                    onChange={(e) => setEmployeeEmail(e.target.value)}
                    className="h-12"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="emp-dept">Department</Label>
                  <Select value={department} onValueChange={setDepartment}>
                    <SelectTrigger id="emp-dept" className="h-12">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept) => (
                        <SelectItem key={dept.id} value={dept.name}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="emp-designation">Designation</Label>
                  <Input
                    id="emp-designation"
                    placeholder="Software Engineer"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    className="h-12"
                  />
                </div>

                <p className="text-sm text-muted-foreground pt-2">
                  You can add more details like salary, documents, and reporting structure later.
                </p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-border">
            {step === "setup" ? (
              <Button 
                onClick={handleSetupComplete}
                className="w-full group"
                disabled={!companyName}
              >
                Continue
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
            ) : (
              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  onClick={() => setStep("setup")}
                  className="flex-1"
                >
                  Back
                </Button>
                <Button 
                  onClick={handleAddEmployee}
                  className="flex-1 group"
                  disabled={!employeeName || !employeeEmail}
                >
                  Add Employee
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddEmployeePanel;
