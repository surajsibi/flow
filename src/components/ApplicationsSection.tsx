import ApplicationCard from "./ApplicationCard";

const applications = [
  {
    title: "Inventory Management",
    tagline: "Track stock across warehouses",
    description: "Real-time visibility into your inventory. Works standalone or seamlessly integrates with your e-commerce and POS systems.",
    usedBy: ["Retailers", "Warehouses", "Manufacturers"],
    worksWith: ["POS", "Order Management", "E-commerce"],
  },
  {
    title: "Point of Sale",
    tagline: "In-store transactions made simple",
    description: "Fast, reliable checkout for physical stores. Syncs inventory automatically and supports multiple payment methods.",
    usedBy: ["Retailers", "Small businesses"],
    worksWith: ["Inventory", "E-commerce", "Payments"],
  },
  {
    title: "HRMS",
    tagline: "People management, simplified",
    description: "From onboarding to offboarding. Manage employee records, track performance, and handle documentation in one place.",
    usedBy: ["Growing teams", "Enterprises"],
    worksWith: ["Payroll", "Attendance", "Expense Management"],
  },
  {
    title: "Order Management",
    tagline: "Fulfillment without the chaos",
    description: "Track orders from placement to delivery. Manage multiple channels, automate workflows, and keep customers informed.",
    usedBy: ["Retailers", "Warehouses"],
    worksWith: ["Inventory", "Shipping", "E-commerce"],
  },
];

const ApplicationsSection = () => {
  return (
    <section className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mb-12 md:mb-16">
          <span className="pill pill-primary mb-4">Applications</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Powerful alone. Better together.
          </h2>
          <p className="text-muted-foreground text-lg">
            Each application solves one problem exceptionally well. Connect them to build your perfect platform.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {applications.map((app, index) => (
            <ApplicationCard
              key={app.title}
              {...app}
              delay={index * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ApplicationsSection;
