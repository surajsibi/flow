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
import { Users, X, Mail, Info, UserPlus } from "lucide-react";

interface InviteUserPanelProps {
  onClose: () => void;
}

const roles = [
  { value: "admin", label: "Admin", description: "Full access to everything" },
  { value: "hr-manager", label: "HR Manager", description: "Manage people & policies" },
  { value: "finance-manager", label: "Finance Manager", description: "Payroll & expenses" },
  { value: "member", label: "Team Member", description: "Limited access" },
];

const InviteUserPanel = ({ onClose }: InviteUserPanelProps) => {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [invites, setInvites] = useState<Array<{ email: string; role: string }>>([]);

  const handleAddInvite = () => {
    if (!email.trim() || !role) return;
    setInvites([...invites, { email: email.trim(), role }]);
    setEmail("");
    setRole("");
  };

  const handleRemoveInvite = (index: number) => {
    setInvites(invites.filter((_, i) => i !== index));
  };

  const handleSendInvites = () => {
    // In real app, would send invites
    onClose();
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Users className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-display font-semibold text-foreground">Invite people</h3>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="w-5 h-5" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 space-y-6 overflow-auto">
        <div>
          <p className="text-sm text-muted-foreground">
            Add team members to your business space. They can be assigned to specific companies or divisions later.
          </p>
        </div>

        {/* Info about temporary access */}
        <div className="p-3 rounded-lg bg-accent/30 border border-accent">
          <div className="flex items-start gap-2">
            <Info className="w-4 h-4 text-accent-foreground mt-0.5 shrink-0" />
            <p className="text-xs text-muted-foreground">
              Temporary access assigned. You can refine their permissions later.
            </p>
          </div>
        </div>

        {/* Add invite form */}
        <div className="space-y-3">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Email address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="email"
                placeholder="colleague@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 pl-10"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Role</label>
            <Select value={role} onValueChange={setRole}>
              <SelectTrigger className="h-11">
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>
              <SelectContent>
                {roles.map((r) => (
                  <SelectItem key={r.value} value={r.value}>
                    <div className="flex flex-col">
                      <span>{r.label}</span>
                      <span className="text-xs text-muted-foreground">{r.description}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button
            variant="outline"
            onClick={handleAddInvite}
            disabled={!email.trim() || !role}
            className="w-full"
          >
            <UserPlus className="w-4 h-4 mr-2" />
            Add to invite list
          </Button>
        </div>

        {/* Pending invites */}
        {invites.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-foreground">Pending invites</h4>
            <div className="space-y-2">
              {invites.map((invite, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg bg-secondary/50"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">{invite.email}</p>
                    <p className="text-xs text-muted-foreground">
                      {roles.find((r) => r.value === invite.role)?.label}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveInvite(index)}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-border space-y-2">
        <Button
          onClick={handleSendInvites}
          disabled={invites.length === 0}
          className="w-full"
        >
          Send {invites.length || ""} invite{invites.length !== 1 ? "s" : ""}
        </Button>
        <Button variant="ghost" onClick={onClose} className="w-full text-muted-foreground">
          Skip for now
        </Button>
      </div>
    </div>
  );
};

export default InviteUserPanel;
