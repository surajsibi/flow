import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, ArrowRight } from "lucide-react";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-lg border-b border-border shadow-subtle"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-display font-bold text-lg">N</span>
            </div>
            <span className="font-display font-semibold text-xl text-foreground">Nexus</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            <a href="#solutions" className="nav-link">Solutions</a>
            <a href="#products" className="nav-link">Products</a>
            <a href="#developers" className="nav-link">Developers</a>
            <a href="#pricing" className="nav-link">Pricing</a>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
              Sign in
            </Button>
            <Button className="group bg-foreground text-background hover:bg-foreground/90">
              Start free
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-2">
              <a href="#solutions" className="px-4 py-3 text-foreground hover:bg-secondary rounded-lg transition-colors">
                Solutions
              </a>
              <a href="#products" className="px-4 py-3 text-foreground hover:bg-secondary rounded-lg transition-colors">
                Products
              </a>
              <a href="#developers" className="px-4 py-3 text-foreground hover:bg-secondary rounded-lg transition-colors">
                Developers
              </a>
              <a href="#pricing" className="px-4 py-3 text-foreground hover:bg-secondary rounded-lg transition-colors">
                Pricing
              </a>
              <div className="pt-4 mt-2 border-t border-border flex flex-col gap-2">
                <Button variant="outline" className="w-full justify-center">
                  Sign in
                </Button>
                <Button className="w-full justify-center bg-foreground text-background">
                  Start free
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
