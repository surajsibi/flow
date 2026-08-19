import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import TrustSection from "@/components/TrustSection";
import ProductMap from "@/components/ProductMap";
import ApplicationsSection from "@/components/ApplicationsSection";
import TrialFlow from "@/components/TrialFlow";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <TrustSection />
      <ProductMap />
      <ApplicationsSection />
      <TrialFlow />
      <Footer />
    </div>
  );
};

export default Index;
