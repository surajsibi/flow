import { Plus, AppWindow, Building2, Layers, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { BusinessSpace, Company, Division } from "./types";

interface BusinessMapCanvasProps {
  businessSpace: BusinessSpace;
  onAddCompany: () => void;
  onSelectCompany: (companyId: string) => void;
  onSelectDivision: (companyId: string, divisionId: string) => void;
  onAttachApp: (targetId: string, targetType: "company" | "division") => void;
  onAddBusinessUnit: (companyId: string, divisionId?: string) => void;
}

const BusinessMapCanvas = ({
  businessSpace,
  onAddCompany,
  onSelectCompany,
  onAttachApp,
  onAddBusinessUnit,
}: BusinessMapCanvasProps) => {
  return (
    <div className="min-h-full flex flex-col items-center pt-8">
      {/* Root Node - Business Space */}
      <div className="relative">
        <div className="px-6 py-4 rounded-2xl bg-primary text-primary-foreground font-display font-semibold shadow-lg">
          {businessSpace.name}
        </div>
        
        {/* Connector line down */}
        {businessSpace.companies.length > 0 && (
          <div className="absolute left-1/2 -translate-x-1/2 top-full w-px h-8 bg-border" />
        )}
      </div>

      {/* Companies Row */}
      {businessSpace.companies.length > 0 && (
        <div className="mt-8 relative">
          {/* Horizontal connector */}
          {businessSpace.companies.length > 1 && (
            <div 
              className="absolute top-0 left-0 right-0 h-px bg-border"
              style={{
                left: `calc(${100 / (businessSpace.companies.length * 2)}% + 40px)`,
                right: `calc(${100 / (businessSpace.companies.length * 2)}% + 40px)`,
              }}
            />
          )}
          
          <div className="flex gap-8 items-start">
            {businessSpace.companies.map((company) => (
              <CompanyNode
                key={company.id}
                company={company}
                onAddDivision={() => onSelectCompany(company.id)}
                onAttachApp={() => onAttachApp(company.id, "company")}
                onAddBusinessUnit={() => onAddBusinessUnit(company.id)}
              />
            ))}
            
            {/* Add Company Button */}
            <button
              onClick={onAddCompany}
              className="flex flex-col items-center gap-2 px-6 py-4 rounded-xl border-2 border-dashed border-border hover:border-primary/50 hover:bg-primary/5 transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <Plus className="w-5 h-5 text-muted-foreground group-hover:text-primary" />
              </div>
              <span className="text-sm text-muted-foreground group-hover:text-foreground">
                Add company
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const CompanyNode = ({
  company,
  onAddDivision,
  onAttachApp,
  onAddBusinessUnit,
}: {
  company: Company;
  onAddDivision: () => void;
  onAttachApp: () => void;
  onAddBusinessUnit: () => void;
}) => {
  const hasDivisions = company.divisions.length > 0;
  const hasApps = company.apps.length > 0;

  return (
    <div className="flex flex-col items-center">
      {/* Vertical connector from parent */}
      <div className="w-px h-4 bg-border" />
      
      {/* Company Card */}
      <div className="relative group">
        <div className="px-6 py-4 rounded-xl bg-card border border-border shadow-sm hover:shadow-md hover:border-primary/30 transition-all min-w-[200px]">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                <Building2 className="w-5 h-5 text-foreground" />
              </div>
              <div>
                <h4 className="font-medium text-foreground">{company.name}</h4>
                <p className="text-xs text-muted-foreground">{company.country}</p>
              </div>
            </div>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={onAddDivision}>
                  <Layers className="w-4 h-4 mr-2" />
                  Add division
                </DropdownMenuItem>
                <DropdownMenuItem onClick={onAddBusinessUnit}>
                  <Building2 className="w-4 h-4 mr-2" />
                  Add business unit
                </DropdownMenuItem>
                <DropdownMenuItem onClick={onAttachApp}>
                  <AppWindow className="w-4 h-4 mr-2" />
                  Attach app
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Apps attached */}
          {hasApps && (
            <div className="mt-3 pt-3 border-t border-border">
              <div className="flex flex-wrap gap-1">
                {company.apps.map((app) => (
                  <span
                    key={app.id}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-accent/50 text-xs"
                  >
                    <span>{app.icon}</span>
                    <span className="text-accent-foreground">{app.name}</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Quick actions on hover */}
        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={onAddDivision}
            className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-md hover:scale-110 transition-transform"
            title="Add division"
          >
            <Plus className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Divisions */}
      {hasDivisions && (
        <>
          <div className="w-px h-6 bg-border" />
          <div className="flex gap-4">
            {company.divisions.map((division, index) => (
              <DivisionNode
                key={division.id}
                division={division}
                onAttachApp={() => {}}
                isFirst={index === 0}
                isLast={index === company.divisions.length - 1}
                totalDivisions={company.divisions.length}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const DivisionNode = ({
  division,
  onAttachApp,
  isFirst,
  isLast,
  totalDivisions,
}: {
  division: Division;
  onAttachApp: () => void;
  isFirst: boolean;
  isLast: boolean;
  totalDivisions: number;
}) => {
  const hasApps = division.apps.length > 0;

  return (
    <div className="flex flex-col items-center relative">
      {/* Horizontal connector */}
      {totalDivisions > 1 && (
        <div
          className={`absolute top-0 h-px bg-border ${
            isFirst ? "left-1/2 right-0" : isLast ? "left-0 right-1/2" : "left-0 right-0"
          }`}
          style={{ width: isFirst || isLast ? "calc(50% + 16px)" : "100%" }}
        />
      )}
      
      {/* Vertical connector */}
      <div className="w-px h-4 bg-border" />

      {/* Division Card */}
      <div className="group px-4 py-3 rounded-lg bg-secondary/50 border border-border hover:border-primary/30 hover:bg-secondary transition-all min-w-[160px]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-background flex items-center justify-center">
            <Layers className="w-4 h-4 text-muted-foreground" />
          </div>
          <div>
            <h5 className="font-medium text-sm text-foreground">{division.name}</h5>
            <p className="text-xs text-muted-foreground">{division.country}</p>
          </div>
        </div>

        {hasApps && (
          <div className="mt-2 flex flex-wrap gap-1">
            {division.apps.map((app) => (
              <span
                key={app.id}
                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-background text-xs"
              >
                <span>{app.icon}</span>
              </span>
            ))}
          </div>
        )}

        {/* Quick attach app */}
        <button
          onClick={onAttachApp}
          className="mt-2 w-full py-1.5 rounded-md border border-dashed border-border text-xs text-muted-foreground hover:border-primary/50 hover:text-foreground transition-all opacity-0 group-hover:opacity-100"
        >
          + Attach app
        </button>
      </div>
    </div>
  );
};

export default BusinessMapCanvas;
