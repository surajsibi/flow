import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import WelcomeStep from "./steps/WelcomeStep";
import BusinessMapStep from "./steps/BusinessMapStep";
import { BusinessSpace, Company, Division, BusinessUnit, AttachedApp } from "./types";

interface BusinessSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  entryType?: "explore" | "setup";
}

export type SetupStep = "welcome" | "business-map";

const BusinessSetupModal = ({ isOpen, onClose, entryType = "explore" }: BusinessSetupModalProps) => {
  const [currentStep, setCurrentStep] = useState<SetupStep>("welcome");
  const [businessSpace, setBusinessSpace] = useState<BusinessSpace | null>(null);

  const handleWelcomeComplete = (space: BusinessSpace) => {
    setBusinessSpace(space);
    setCurrentStep("business-map");
  };

  const handleAddCompany = (company: Company) => {
    if (!businessSpace) return;
    setBusinessSpace({
      ...businessSpace,
      companies: [...businessSpace.companies, company],
    });
  };

  const handleAddDivision = (companyId: string, division: Division) => {
    if (!businessSpace) return;
    setBusinessSpace({
      ...businessSpace,
      companies: businessSpace.companies.map((c) =>
        c.id === companyId
          ? { ...c, divisions: [...c.divisions, division] }
          : c
      ),
    });
  };

  const handleAddBusinessUnit = (companyId: string, divisionId: string | null, unit: BusinessUnit) => {
    if (!businessSpace) return;
    setBusinessSpace({
      ...businessSpace,
      companies: businessSpace.companies.map((c) =>
        c.id === companyId
          ? {
              ...c,
              businessUnits: divisionId ? c.businessUnits : [...c.businessUnits, unit],
              divisions: c.divisions.map((d) =>
                d.id === divisionId
                  ? { ...d, businessUnits: [...d.businessUnits, unit] }
                  : d
              ),
            }
          : c
      ),
    });
  };

  const handleAttachApp = (targetId: string, targetType: "company" | "division", app: AttachedApp) => {
    if (!businessSpace) return;
    setBusinessSpace({
      ...businessSpace,
      companies: businessSpace.companies.map((c) => {
        if (targetType === "company" && c.id === targetId) {
          return { ...c, apps: [...c.apps, app] };
        }
        return {
          ...c,
          divisions: c.divisions.map((d) =>
            d.id === targetId ? { ...d, apps: [...d.apps, app] } : d
          ),
        };
      }),
    });
  };

  const handleClose = () => {
    onClose();
    // Reset after animation
    setTimeout(() => {
      setCurrentStep("welcome");
      setBusinessSpace(null);
    }, 300);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-6xl h-[90vh] p-0 gap-0 overflow-hidden bg-background border-border">
        {currentStep === "welcome" && (
          <WelcomeStep
            entryType={entryType}
            onComplete={handleWelcomeComplete}
          />
        )}
        {currentStep === "business-map" && businessSpace && (
          <BusinessMapStep
            businessSpace={businessSpace}
            onAddCompany={handleAddCompany}
            onAddDivision={handleAddDivision}
            onAddBusinessUnit={handleAddBusinessUnit}
            onAttachApp={handleAttachApp}
            onClose={handleClose}
          />
        )}
      </DialogContent>
    </Dialog>
  );
};

export default BusinessSetupModal;
