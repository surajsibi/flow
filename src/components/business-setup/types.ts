export interface AttachedApp {
  id: string;
  name: string;
  icon: string;
  type: "platform" | "application";
}

export interface BusinessUnit {
  id: string;
  name: string;
  description?: string;
}

export interface Division {
  id: string;
  name: string;
  country: string;
  businessUnits: BusinessUnit[];
  apps: AttachedApp[];
}

export interface Company {
  id: string;
  name: string;
  country: string;
  divisions: Division[];
  businessUnits: BusinessUnit[];
  apps: AttachedApp[];
}

export interface BusinessSpace {
  id: string;
  name: string;
  country: string;
  companies: Company[];
  users: SpaceUser[];
  createdAt: Date;
}

export interface SpaceUser {
  id: string;
  email: string;
  name?: string;
  role: "owner" | "admin" | "member";
  accessLevel: "business" | "company" | "division";
  accessTargetId?: string;
}

export interface AvailableApp {
  id: string;
  name: string;
  description: string;
  icon: string;
  type: "platform" | "application";
  category: string;
}

export const availableApps: AvailableApp[] = [
  {
    id: "hrms-platform",
    name: "HRMS Platform",
    description: "Complete people management suite",
    icon: "👥",
    type: "platform",
    category: "People",
  },
  {
    id: "ecommerce-platform",
    name: "E-commerce Platform",
    description: "Sell online with ease",
    icon: "🛒",
    type: "platform",
    category: "Commerce",
  },
  {
    id: "inventory",
    name: "Inventory",
    description: "Track stock across locations",
    icon: "📦",
    type: "application",
    category: "Operations",
  },
  {
    id: "pos",
    name: "Point of Sale",
    description: "In-store transactions",
    icon: "💳",
    type: "application",
    category: "Commerce",
  },
  {
    id: "order-management",
    name: "Order Management",
    description: "Fulfillment & tracking",
    icon: "📋",
    type: "application",
    category: "Operations",
  },
  {
    id: "payroll",
    name: "Payroll",
    description: "Salary & compliance",
    icon: "💰",
    type: "application",
    category: "People",
  },
  {
    id: "auth",
    name: "Authentication",
    description: "Secure user access",
    icon: "🔐",
    type: "application",
    category: "Developer",
  },
  {
    id: "notifications",
    name: "Notifications",
    description: "Multi-channel messaging",
    icon: "🔔",
    type: "application",
    category: "Developer",
  },
];
