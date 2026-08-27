import { Navbar01 } from "@/src/components/ui/shadcn-io/navbar-01";
import Footer from "@/src/components/footer";
import { EoIreHeroSection } from "@/src/sections/solutions/eo-ir/eo-ir-hero-section";
import { EoIrProductSolutions } from "@/src/sections/solutions/eo-ir/eo-ir-product-solutions";

export default function EoIrPage() {
  return (
    <div className="min-h-screen w-full">
      <Navbar01 />
        <EoIreHeroSection />
        <EoIrProductSolutions />
      <Footer />
    </div>
  );
}