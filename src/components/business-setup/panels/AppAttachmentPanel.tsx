import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AppWindow, X, Check, Sparkles } from "lucide-react";
import { AttachedApp, availableApps, AvailableApp } from "../types";

interface AppAttachmentPanelProps {
  onAttach: (app: AttachedApp) => void;
  onCancel: () => void;
}

const AppAttachmentPanel = ({ onAttach, onCancel }: AppAttachmentPanelProps) => {
  const [selectedApp, setSelectedApp] = useState<AvailableApp | null>(null);

  const platforms = availableApps.filter((app) => app.type === "platform");
  const applications = availableApps.filter((app) => app.type === "application");

  const handleAttach = () => {
    if (!selectedApp) return;

    const attachedApp: AttachedApp = {
      id: selectedApp.id,
      name: selectedApp.name,
      icon: selectedApp.icon,
      type: selectedApp.type,
    };

    onAttach(attachedApp);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <AppWindow className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-display font-semibold text-foreground">Attach an app</h3>
        </div>
        <Button variant="ghost" size="icon" onClick={onCancel}>
          <X className="w-5 h-5" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 space-y-4 overflow-auto">
        <div>
          <h4 className="font-medium text-foreground mb-1">What do you want to use here?</h4>
          <p className="text-sm text-muted-foreground">
            Apps can be used immediately with sample data and smart defaults.
          </p>
        </div>

        <Tabs defaultValue="platforms" className="w-full">
          <TabsList className="w-full grid grid-cols-2">
            <TabsTrigger value="platforms">Platforms</TabsTrigger>
            <TabsTrigger value="applications">Applications</TabsTrigger>
          </TabsList>

          <TabsContent value="platforms" className="mt-4 space-y-2">
            <p className="text-xs text-muted-foreground mb-3">
              Bundled suites with multiple integrated apps
            </p>
            {platforms.map((app) => (
              <AppCard
                key={app.id}
                app={app}
                isSelected={selectedApp?.id === app.id}
                onSelect={() => setSelectedApp(app)}
              />
            ))}
          </TabsContent>

          <TabsContent value="applications" className="mt-4 space-y-2">
            <p className="text-xs text-muted-foreground mb-3">
              Single apps for specific needs
            </p>
            {applications.map((app) => (
              <AppCard
                key={app.id}
                app={app}
                isSelected={selectedApp?.id === app.id}
                onSelect={() => setSelectedApp(app)}
              />
            ))}
          </TabsContent>
        </Tabs>

        {/* Ready message */}
        {selectedApp && (
          <div className="p-4 rounded-xl bg-accent/30 border border-accent">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-accent-foreground mt-0.5" />
              <div>
                <h4 className="font-medium text-foreground mb-1">App is ready</h4>
                <p className="text-sm text-muted-foreground">
                  You can refine structure later — or never. Start using it right away with sample data.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <Button onClick={handleAttach} disabled={!selectedApp} className="w-full">
          {selectedApp ? `Attach ${selectedApp.name}` : "Select an app"}
        </Button>
      </div>
    </div>
  );
};

const AppCard = ({
  app,
  isSelected,
  onSelect,
}: {
  app: AvailableApp;
  isSelected: boolean;
  onSelect: () => void;
}) => (
  <button
    onClick={onSelect}
    className={`w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all ${
      isSelected
        ? "bg-primary/10 border-2 border-primary"
        : "bg-card border border-border hover:border-primary/30"
    }`}
  >
    <div
      className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${
        isSelected ? "bg-primary/20" : "bg-secondary"
      }`}
    >
      {app.icon}
    </div>
    <div className="flex-1 min-w-0">
      <div className="flex items-center gap-2">
        <h4 className="font-medium text-foreground">{app.name}</h4>
        {app.type === "platform" && (
          <span className="px-1.5 py-0.5 rounded text-xs bg-primary/10 text-primary">Suite</span>
        )}
      </div>
      <p className="text-sm text-muted-foreground truncate">{app.description}</p>
    </div>
    {isSelected && (
      <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
        <Check className="w-4 h-4 text-primary-foreground" />
      </div>
    )}
  </button>
);

export default AppAttachmentPanel;
