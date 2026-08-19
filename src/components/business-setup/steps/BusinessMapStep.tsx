import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus, Users, AppWindow, X, Settings, ChevronRight } from "lucide-react";
import { BusinessSpace, Company, Division, BusinessUnit, AttachedApp } from "../types";
import BusinessMapCanvas from "../BusinessMapCanvas";
import AddCompanyPanel from "../panels/AddCompanyPanel";
import AddDivisionPanel from "../panels/AddDivisionPanel";
import AddBusinessUnitPanel from "../panels/AddBusinessUnitPanel";
import AppAttachmentPanel from "../panels/AppAttachmentPanel";
import InviteUserPanel from "../panels/InviteUserPanel";
import BusinessControlsPanel from "../panels/BusinessControlsPanel";

interface BusinessMapStepProps {
  businessSpace: BusinessSpace;
  onAddCompany: (company: Company) => void;
  onAddDivision: (companyId: string, division: Division) => void;
  onAddBusinessUnit: (companyId: string, divisionId: string | null, unit: BusinessUnit) => void;
  onAttachApp: (targetId: string, targetType: "company" | "division", app: AttachedApp) => void;
  onClose: () => void;
}

type ActivePanel = 
  | null 
  | "add-company" 
  | "add-division" 
  | "add-business-unit" 
  | "attach-app" 
  | "invite-user"
  | "controls";

interface PanelContext {
  companyId?: string;
  divisionId?: string;
  targetId?: string;
  targetType?: "company" | "division";
}

const BusinessMapStep = ({
  businessSpace,
  onAddCompany,
  onAddDivision,
  onAddBusinessUnit,
  onAttachApp,
  onClose,
}: BusinessMapStepProps) => {
  const [activePanel, setActivePanel] = useState<ActivePanel>(null);
  const [panelContext, setPanelContext] = useState<PanelContext>({});

  const openPanel = (panel: ActivePanel, context: PanelContext = {}) => {
    setActivePanel(panel);
    setPanelContext(context);
  };

  const closePanel = () => {
    setActivePanel(null);
    setPanelContext({});
  };

  const handleCompanyAdded = (company: Company) => {
    onAddCompany(company);
    closePanel();
  };

  const handleDivisionAdded = (division: Division) => {
    if (panelContext.companyId) {
      onAddDivision(panelContext.companyId, division);
    }
    closePanel();
  };

  const handleBusinessUnitAdded = (unit: BusinessUnit) => {
    if (panelContext.companyId) {
      onAddBusinessUnit(panelContext.companyId, panelContext.divisionId || null, unit);
    }
    closePanel();
  };

  const handleAppAttached = (app: AttachedApp) => {
    if (panelContext.targetId && panelContext.targetType) {
      onAttachApp(panelContext.targetId, panelContext.targetType, app);
    }
    closePanel();
  };

  const isEmpty = businessSpace.companies.length === 0;

  return (
    <div className="flex h-full">
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-card">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <span className="text-lg">🏢</span>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-foreground">
                {businessSpace.name}
              </h2>
              <p className="text-sm text-muted-foreground">{businessSpace.country}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => openPanel("controls")}
              className="text-muted-foreground"
            >
              <Settings className="w-4 h-4 mr-2" />
              Business Rules
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => openPanel("invite-user")}
              className="text-muted-foreground"
            >
              <Users className="w-4 h-4 mr-2" />
              Invite People
            </Button>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Canvas Area */}
        <div className="flex-1 overflow-auto bg-gradient-to-b from-background to-secondary/20 p-6">
          {isEmpty ? (
            <EmptyState onAddCompany={() => openPanel("add-company")} />
          ) : (
            <BusinessMapCanvas
              businessSpace={businessSpace}
              onAddCompany={() => openPanel("add-company")}
              onSelectCompany={(companyId) => openPanel("add-division", { companyId })}
              onSelectDivision={(companyId, divisionId) => openPanel("add-business-unit", { companyId, divisionId })}
              onAttachApp={(targetId, targetType) => openPanel("attach-app", { targetId, targetType })}
              onAddBusinessUnit={(companyId) => openPanel("add-business-unit", { companyId })}
            />
          )}
        </div>
      </div>

      {/* Side Panels */}
      <PanelContainer isOpen={activePanel !== null} onClose={closePanel}>
        {activePanel === "add-company" && (
          <AddCompanyPanel
            defaultCountry={businessSpace.country}
            onAdd={handleCompanyAdded}
            onCancel={closePanel}
          />
        )}
        {activePanel === "add-division" && (
          <AddDivisionPanel
            defaultCountry={businessSpace.country}
            onAdd={handleDivisionAdded}
            onCancel={closePanel}
          />
        )}
        {activePanel === "add-business-unit" && (
          <AddBusinessUnitPanel
            onAdd={handleBusinessUnitAdded}
            onCancel={closePanel}
          />
        )}
        {activePanel === "attach-app" && (
          <AppAttachmentPanel
            onAttach={handleAppAttached}
            onCancel={closePanel}
          />
        )}
        {activePanel === "invite-user" && (
          <InviteUserPanel onClose={closePanel} />
        )}
        {activePanel === "controls" && (
          <BusinessControlsPanel onClose={closePanel} />
        )}
      </PanelContainer>
    </div>
  );
};

const EmptyState = ({ onAddCompany }: { onAddCompany: () => void }) => (
  <div className="flex flex-col items-center justify-center h-full text-center max-w-md mx-auto">
    {/* Visual Business Map Placeholder */}
    <div className="relative mb-8">
      <div className="w-40 h-24 rounded-2xl border-2 border-dashed border-primary/30 flex items-center justify-center bg-primary/5">
        <span className="font-display text-sm text-primary/50">Your Business Space</span>
      </div>
      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-px h-6 bg-border" />
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground/50 text-xs">
        (empty)
      </div>
    </div>

    <h3 className="font-display text-xl font-semibold text-foreground mb-2 mt-8">
      This is your business map
    </h3>
    <p className="text-muted-foreground mb-8">
      You'll grow it step by step — only what you need.
    </p>

    <div className="grid gap-3 w-full max-w-xs">
      <ActionCard
        icon={<Plus className="w-5 h-5" />}
        title="Add a company"
        description="Create your first legal entity or brand"
        onClick={onAddCompany}
        primary
      />
      <ActionCard
        icon={<AppWindow className="w-5 h-5" />}
        title="Use apps without structure"
        description="Start using apps right away"
        onClick={() => {}}
      />
      <ActionCard
        icon={<Users className="w-5 h-5" />}
        title="Invite someone"
        description="Add team members to your space"
        onClick={() => {}}
      />
    </div>
  </div>
);

const ActionCard = ({
  icon,
  title,
  description,
  onClick,
  primary = false,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
  primary?: boolean;
}) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-4 p-4 rounded-xl text-left transition-all group ${
      primary
        ? "bg-primary text-primary-foreground hover:bg-primary/90"
        : "bg-card border border-border hover:border-primary/30 hover:shadow-md"
    }`}
  >
    <div
      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
        primary ? "bg-primary-foreground/20" : "bg-secondary"
      }`}
    >
      {icon}
    </div>
    <div className="flex-1">
      <h4 className={`font-medium ${primary ? "" : "text-foreground"}`}>{title}</h4>
      <p className={`text-sm ${primary ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
        {description}
      </p>
    </div>
    <ChevronRight className={`w-5 h-5 transition-transform group-hover:translate-x-1 ${
      primary ? "text-primary-foreground/60" : "text-muted-foreground"
    }`} />
  </button>
);

const PanelContainer = ({
  isOpen,
  onClose,
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) => {
  if (!isOpen) return null;

  return (
    <div className="w-96 border-l border-border bg-card overflow-y-auto animate-slide-in-right">
      {children}
    </div>
  );
};

export default BusinessMapStep;
