import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import ReassuranceStep from "./steps/ReassuranceStep";
import TrialFormStep from "./steps/TrialFormStep";
import SetupProgressStep from "./steps/SetupProgressStep";
import FirstChoiceStep from "./steps/FirstChoiceStep";
import EmployeeDirectory from "./EmployeeDirectory";

interface HRMSTrialModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export type TrialStep = "reassurance" | "form" | "setup" | "choice" | "directory";

const HRMSTrialModal = ({ open, onOpenChange }: HRMSTrialModalProps) => {
  const [step, setStep] = useState<TrialStep>("reassurance");
  const [userRole, setUserRole] = useState<string>("");
  const [startMode, setStartMode] = useState<string>("sample");

  const handleClose = () => {
    onOpenChange(false);
    // Reset after animation
    setTimeout(() => setStep("reassurance"), 300);
  };

  const isFullScreen = step === "directory";

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent 
        className={`
          ${isFullScreen 
            ? "max-w-[95vw] w-full h-[90vh] p-0" 
            : "max-w-lg p-0"
          } 
          overflow-hidden border-none bg-background
        `}
      >
        {step === "reassurance" && (
          <ReassuranceStep onContinue={() => setStep("form")} />
        )}
        {step === "form" && (
          <TrialFormStep 
            onBack={() => setStep("reassurance")}
            onSubmit={(role) => {
              setUserRole(role);
              setStep("setup");
            }} 
          />
        )}
        {step === "setup" && (
          <SetupProgressStep onComplete={() => setStep("choice")} />
        )}
        {step === "choice" && (
          <FirstChoiceStep 
            onSelect={(mode) => {
              setStartMode(mode);
              setStep("directory");
            }} 
          />
        )}
        {step === "directory" && (
          <EmployeeDirectory 
            onClose={handleClose}
            startMode={startMode}
          />
        )}
      </DialogContent>
    </Dialog>
  );
};

export default HRMSTrialModal;
