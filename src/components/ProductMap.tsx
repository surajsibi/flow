import { useState } from "react";
import { ChevronRight } from "lucide-react";

interface Product {
  id: string;
  name: string;
  category: "problem" | "application" | "platform";
  description: string;
  connections: string[];
}

const products: Product[] = [
  // Problems
  { id: "sell-online", name: "Sell Online & Offline", category: "problem", description: "Reach customers everywhere", connections: ["b2c-ecommerce", "pos", "inventory"] },
  { id: "manage-team", name: "Manage Your Team", category: "problem", description: "HR and payroll simplified", connections: ["hrms", "payroll", "attendance"] },
  { id: "track-operations", name: "Track Operations", category: "problem", description: "End-to-end visibility", connections: ["inventory", "orders", "warehouse"] },
  
  // Applications
  { id: "b2c-ecommerce", name: "B2C E-commerce", category: "application", description: "Online storefront", connections: ["ecommerce-suite"] },
  { id: "pos", name: "Point of Sale", category: "application", description: "In-store transactions", connections: ["ecommerce-suite"] },
  { id: "inventory", name: "Inventory", category: "application", description: "Stock management", connections: ["ecommerce-suite", "operations-suite"] },
  { id: "orders", name: "Order Management", category: "application", description: "Fulfillment workflow", connections: ["ecommerce-suite", "operations-suite"] },
  { id: "hrms", name: "HRMS", category: "application", description: "Employee management", connections: ["hr-suite"] },
  { id: "payroll", name: "Payroll", category: "application", description: "Salary processing", connections: ["hr-suite"] },
  { id: "attendance", name: "Attendance", category: "application", description: "Time tracking", connections: ["hr-suite"] },
  { id: "warehouse", name: "Warehouse", category: "application", description: "Storage operations", connections: ["operations-suite"] },
  
  // Platforms
  { id: "ecommerce-suite", name: "E-Commerce Suite", category: "platform", description: "Complete retail solution", connections: [] },
  { id: "hr-suite", name: "HR Suite", category: "platform", description: "Full HR platform", connections: [] },
  { id: "operations-suite", name: "Operations Suite", category: "platform", description: "Business operations", connections: [] },
];

const ProductMap = () => {
  const [activeProduct, setActiveProduct] = useState<string | null>(null);
  
  const problems = products.filter(p => p.category === "problem");
  const applications = products.filter(p => p.category === "application");
  const platforms = products.filter(p => p.category === "platform");
  
  const isConnected = (productId: string) => {
    if (!activeProduct) return false;
    const active = products.find(p => p.id === activeProduct);
    if (!active) return false;
    return active.connections.includes(productId) || active.id === productId;
  };

  return (
    <section id="products" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="pill pill-primary mb-4">Product Map</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            See how everything connects
          </h2>
          <p className="text-muted-foreground text-lg">
            Hover over any item to see its relationships. Start with a problem, discover applications, build your platform.
          </p>
        </div>

        <div className="relative overflow-x-auto pb-8">
          <div className="min-w-[800px] grid grid-cols-3 gap-8 items-start">
            {/* Problems Column */}
            <div className="space-y-4">
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-6 pl-4">
                Your Challenge
              </div>
              {problems.map((product) => (
                <div
                  key={product.id}
                  onMouseEnter={() => setActiveProduct(product.id)}
                  onMouseLeave={() => setActiveProduct(null)}
                  className={`map-node flex items-center justify-between ${
                    isConnected(product.id) ? "map-node-active" : ""
                  }`}
                >
                  <div>
                    <div className="font-medium">{product.name}</div>
                    <div className="text-xs opacity-70">{product.description}</div>
                  </div>
                  <ChevronRight className="h-4 w-4 opacity-50" />
                </div>
              ))}
            </div>

            {/* Applications Column */}
            <div className="space-y-4">
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-6 pl-4">
                Applications
              </div>
              <div className="grid grid-cols-2 gap-3">
                {applications.map((product) => (
                  <div
                    key={product.id}
                    onMouseEnter={() => setActiveProduct(product.id)}
                    onMouseLeave={() => setActiveProduct(null)}
                    className={`map-node text-center ${
                      isConnected(product.id) ? "map-node-active" : ""
                    }`}
                  >
                    <div className="font-medium text-sm">{product.name}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Platforms Column */}
            <div className="space-y-4">
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-6 pl-4">
                Platforms
              </div>
              {platforms.map((product) => (
                <div
                  key={product.id}
                  onMouseEnter={() => setActiveProduct(product.id)}
                  onMouseLeave={() => setActiveProduct(null)}
                  className={`map-node ${
                    isConnected(product.id) ? "map-node-active" : ""
                  }`}
                >
                  <div className="font-medium">{product.name}</div>
                  <div className="text-xs opacity-70">{product.description}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {activeProduct && (
          <div className="text-center mt-8 animate-fade-in">
            <p className="text-muted-foreground">
              <span className="text-foreground font-medium">
                {products.find(p => p.id === activeProduct)?.name}
              </span>
              {" "}connects with {products.find(p => p.id === activeProduct)?.connections.length || 0} other products
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductMap;
