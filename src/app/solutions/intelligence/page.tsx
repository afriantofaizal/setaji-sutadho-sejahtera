import { Navbar01 } from "@/src/components/ui/shadcn-io/navbar-01";
import Footer from "@/src/components/footer";
import { IntelligenceHeroSection } from "@/src/sections/solutions/intelligence/intelligence-hero-section";
import { IntelligenceProductSolutions } from "@/src/sections/solutions/intelligence/intelligence-product-solutions";

export default function IntelligencePage() {
  return (
    <div className="min-h-screen w-full">
      <Navbar01 />
        <IntelligenceHeroSection />
        <IntelligenceProductSolutions />
      <Footer />
    </div>
  );
}