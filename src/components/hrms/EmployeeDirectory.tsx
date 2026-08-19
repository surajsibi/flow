import { useState } from "react";
import { 
  X, Search, Plus, Users, Calendar, DollarSign, 
  Settings, Bell, ChevronDown, MoreHorizontal,
  Home, FileText, Clock, Building2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { sampleEmployees, departments, quickStats, Employee } from "./sampleData";
import ContextualHint from "./ContextualHint";
import AddEmployeePanel from "./AddEmployeePanel";

interface EmployeeDirectoryProps {
  onClose: () => void;
  startMode: string;
}

const statusColors = {
  active: "bg-green-500",
  "on-leave": "bg-amber-500",
  remote: "bg-blue-500",
};

const statusLabels = {
  active: "Active",
  "on-leave": "On Leave",
  remote: "Remote",
};

const EmployeeDirectory = ({ onClose, startMode }: EmployeeDirectoryProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState<string | null>(null);
  const [showAddPanel, setShowAddPanel] = useState(false);
  const [showHint, setShowHint] = useState(true);

  const filteredEmployees = sampleEmployees.filter((emp) => {
    const matchesSearch = 
      emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.designation.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesDepartment = !selectedDepartment || emp.department === selectedDepartment;
    
    return matchesSearch && matchesDepartment;
  });

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Top Navigation Bar */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-border bg-card">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Users className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-semibold text-foreground">HRMS</span>
          </div>
          
          {/* Main Nav */}
          <nav className="hidden md:flex items-center gap-1 ml-6">
            {[
              { icon: Home, label: "Overview", active: false },
              { icon: Users, label: "People", active: true },
              { icon: Calendar, label: "Leave", active: false },
              { icon: Clock, label: "Attendance", active: false },
              { icon: DollarSign, label: "Payroll", active: false },
              { icon: FileText, label: "Documents", active: false },
            ].map((item) => (
              <button
                key={item.label}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  item.active 
                    ? "bg-primary/10 text-primary" 
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <button className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary" />
          </button>
          <button className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors">
            <Settings className="w-5 h-5" />
          </button>
          <Avatar className="w-8 h-8 ml-2">
            <AvatarFallback className="bg-primary/10 text-primary text-sm">
              YO
            </AvatarFallback>
          </Avatar>
          <button 
            onClick={onClose}
            className="ml-4 p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar - Department Filter */}
        <aside className="hidden lg:block w-64 border-r border-border bg-card/50 p-4">
          <div className="mb-6">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              Quick Stats
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: "Total", value: quickStats.totalEmployees },
                { label: "Active", value: quickStats.activeToday },
                { label: "On Leave", value: quickStats.onLeave },
                { label: "Remote", value: quickStats.workingRemote },
              ].map((stat) => (
                <div key={stat.label} className="p-3 rounded-lg bg-secondary/50">
                  <div className="text-lg font-semibold text-foreground">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              Departments
            </h3>
            <div className="space-y-1">
              <button
                onClick={() => setSelectedDepartment(null)}
                className={`w-full flex items-center justify-between p-2.5 rounded-lg text-sm transition-colors ${
                  !selectedDepartment 
                    ? "bg-primary/10 text-primary font-medium" 
                    : "text-foreground hover:bg-secondary"
                }`}
              >
                <span>All Departments</span>
                <span className="text-xs text-muted-foreground">{quickStats.totalEmployees}</span>
              </button>
              {departments.map((dept) => (
                <button
                  key={dept.id}
                  onClick={() => setSelectedDepartment(dept.name)}
                  className={`w-full flex items-center justify-between p-2.5 rounded-lg text-sm transition-colors ${
                    selectedDepartment === dept.name 
                      ? "bg-primary/10 text-primary font-medium" 
                      : "text-foreground hover:bg-secondary"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-2 h-2 rounded-full" 
                      style={{ backgroundColor: dept.color }}
                    />
                    <span>{dept.name}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{dept.headCount}</span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Employee List */}
        <main className="flex-1 overflow-auto p-6">
          {/* Page Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground">
                Employee Directory
              </h1>
              <p className="text-muted-foreground">
                {filteredEmployees.length} team members
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search employees..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 w-64"
                />
              </div>
              <Button onClick={() => setShowAddPanel(true)} className="gap-2">
                <Plus className="w-4 h-4" />
                Add Employee
              </Button>
            </div>
          </div>

          {/* Contextual Hint */}
          {showHint && (
            <ContextualHint 
              message="Click on any employee to view their full profile, or add your first team member"
              onDismiss={() => setShowHint(false)}
            />
          )}

          {/* Employee Grid/List */}
          <div className="grid gap-3">
            {filteredEmployees.map((employee) => (
              <EmployeeRow key={employee.id} employee={employee} />
            ))}
          </div>

          {filteredEmployees.length === 0 && (
            <div className="text-center py-12">
              <Users className="w-12 h-12 mx-auto text-muted-foreground/50 mb-4" />
              <h3 className="font-medium text-foreground mb-1">No employees found</h3>
              <p className="text-sm text-muted-foreground">
                Try adjusting your search or filters
              </p>
            </div>
          )}
        </main>

        {/* Add Employee Panel */}
        {showAddPanel && (
          <AddEmployeePanel onClose={() => setShowAddPanel(false)} />
        )}
      </div>
    </div>
  );
};

const EmployeeRow = ({ employee }: { employee: Employee }) => {
  return (
    <div className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card hover:bg-card/80 hover:border-primary/20 transition-all cursor-pointer group">
      <Avatar className="w-11 h-11">
        <AvatarFallback className="bg-primary/10 text-primary font-medium">
          {employee.avatar}
        </AvatarFallback>
      </Avatar>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="font-medium text-foreground truncate">{employee.name}</h3>
          <div className={`w-2 h-2 rounded-full ${statusColors[employee.status]}`} />
          <span className="text-xs text-muted-foreground hidden sm:inline">
            {statusLabels[employee.status]}
          </span>
        </div>
        <p className="text-sm text-muted-foreground truncate">
          {employee.designation} • {employee.department}
        </p>
      </div>

      <div className="hidden md:block text-right">
        <p className="text-sm text-foreground">{employee.email}</p>
        <p className="text-xs text-muted-foreground">
          Joined {new Date(employee.joinDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
        </p>
      </div>

      <button className="p-2 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-secondary text-muted-foreground hover:text-foreground transition-all">
        <MoreHorizontal className="w-4 h-4" />
      </button>
    </div>
  );
};

export default EmployeeDirectory;
