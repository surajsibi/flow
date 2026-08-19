export interface Employee {
  id: string;
  name: string;
  email: string;
  avatar: string;
  department: string;
  designation: string;
  status: "active" | "on-leave" | "remote";
  joinDate: string;
  reportingTo?: string;
}

export interface Department {
  id: string;
  name: string;
  headCount: number;
  color: string;
}

export const sampleEmployees: Employee[] = [
  {
    id: "emp-001",
    name: "Priya Sharma",
    email: "priya.sharma@acme.com",
    avatar: "PS",
    department: "Engineering",
    designation: "Engineering Manager",
    status: "active",
    joinDate: "2022-03-15",
  },
  {
    id: "emp-002",
    name: "Rahul Verma",
    email: "rahul.verma@acme.com",
    avatar: "RV",
    department: "Engineering",
    designation: "Senior Developer",
    status: "remote",
    joinDate: "2022-06-01",
    reportingTo: "emp-001",
  },
  {
    id: "emp-003",
    name: "Ananya Patel",
    email: "ananya.patel@acme.com",
    avatar: "AP",
    department: "HR",
    designation: "HR Lead",
    status: "active",
    joinDate: "2021-11-20",
  },
  {
    id: "emp-004",
    name: "Vikram Singh",
    email: "vikram.singh@acme.com",
    avatar: "VS",
    department: "Sales",
    designation: "Sales Director",
    status: "active",
    joinDate: "2021-08-10",
  },
  {
    id: "emp-005",
    name: "Meera Krishnan",
    email: "meera.k@acme.com",
    avatar: "MK",
    department: "Engineering",
    designation: "UI/UX Designer",
    status: "on-leave",
    joinDate: "2023-01-09",
    reportingTo: "emp-001",
  },
  {
    id: "emp-006",
    name: "Arjun Reddy",
    email: "arjun.r@acme.com",
    avatar: "AR",
    department: "Sales",
    designation: "Account Executive",
    status: "active",
    joinDate: "2023-04-17",
    reportingTo: "emp-004",
  },
  {
    id: "emp-007",
    name: "Sneha Gupta",
    email: "sneha.g@acme.com",
    avatar: "SG",
    department: "Marketing",
    designation: "Marketing Manager",
    status: "active",
    joinDate: "2022-09-05",
  },
  {
    id: "emp-008",
    name: "Karthik Nair",
    email: "karthik.n@acme.com",
    avatar: "KN",
    department: "Engineering",
    designation: "DevOps Engineer",
    status: "remote",
    joinDate: "2023-02-28",
    reportingTo: "emp-001",
  },
  {
    id: "emp-009",
    name: "Divya Menon",
    email: "divya.m@acme.com",
    avatar: "DM",
    department: "HR",
    designation: "Recruiter",
    status: "active",
    joinDate: "2023-07-12",
    reportingTo: "emp-003",
  },
  {
    id: "emp-010",
    name: "Amit Kumar",
    email: "amit.k@acme.com",
    avatar: "AK",
    department: "Finance",
    designation: "Finance Lead",
    status: "active",
    joinDate: "2021-05-03",
  },
];

export const departments: Department[] = [
  { id: "dept-eng", name: "Engineering", headCount: 4, color: "hsl(var(--primary))" },
  { id: "dept-hr", name: "HR", headCount: 2, color: "hsl(221, 83%, 53%)" },
  { id: "dept-sales", name: "Sales", headCount: 2, color: "hsl(142, 71%, 45%)" },
  { id: "dept-mkt", name: "Marketing", headCount: 1, color: "hsl(280, 65%, 60%)" },
  { id: "dept-fin", name: "Finance", headCount: 1, color: "hsl(25, 95%, 53%)" },
];

export const quickStats = {
  totalEmployees: 10,
  activeToday: 7,
  onLeave: 1,
  workingRemote: 2,
  pendingApprovals: 3,
  upcomingBirthdays: 2,
};
